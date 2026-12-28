/* Wiederholung in 8 Stufen. Reine Logik ohne Anzeige.

   Gespeichert wird je Karte: s Stufe 1-8, d fällig am Tag, t fällig nach Kartenzähler,
   l zuletzt gezeigt nach Kartenzähler, r nach einem Fehler heute noch einmal, h die letzten 6 Antworten (1 gewusst, 0 nicht).

   Gewusst:        eine Stufe hoch, die Karte kommt seltener. Sie verschwindet nie.
   Beim ersten Mal gewusst: gleich Stufe 3.
   Nicht gewusst:  drei Stufen zurück und nach 3 Karten noch einmal.
   Vorgezogen:     Vor dem Termin gewusst ändert nichts.
   Fertig:         Ist nichts fällig, die Tagesmenge neuer Karten erreicht und keine Karte in Arbeit lange genug her, kommt null.
   Abstand:        Vorgezogene Karten kommen frühestens nach GAP anderen wieder.
   Schwierig:      2 Fehler in den letzten 6 Antworten halbieren die Abstände. */
const SRS={
STEPS:[null,{k:3},{k:8},{k:20},{d:1},{d:3},{d:7},{d:21},{d:60}],
MAXACTIVE:10,GAP:5,
hard:b=>!!b&&(b.h.match(/0/g)||[]).length>=2,
short:b=>b.s<4||!!b.r,
flag(b){return!b?'neu':SRS.hard(b)?'schwierig':b.s<4?'lernt':b.s<7?'festigt':'sitzt'},
due:(b,tick,day)=>SRS.short(b)?b.d<day||b.t<=tick:b.d<=day,
plan(old,ok,tick,day){
  const h=((old?.h||'')+(ok?1:0)).slice(-6),b={...(old||{s:0,d:day,t:0}),h,l:tick};
  if(ok){
    if(!old)b.s=3;
    else if(old.r)b.r=0;
    else if(!SRS.short(old)&&!SRS.due(old,tick,day))return b;
    else b.s=Math.min(8,old.s+1);
  }else{
    b.s=Math.max(1,b.s-3);b.r=b.s>3?1:0;b.t=tick+3;b.d=day;return b;
  }
  const w=SRS.STEPS[b.s];
  if(w.k){b.t=tick+w.k;b.d=day}
  else{b.t=0;b.d=day+(SRS.hard(b)?Math.ceil(w.d/2):w.d)}
  return b},
/* Nächste Karte. pool: [{id,kind,L}], st: {box,tick,last,reach,fresh}, max: neue Karten pro Tag, free: ohne Ende weiterüben */
next(pool,st,day,max,free=false,rnd=Math.random){
  if(pool.length>1)pool=pool.filter(c=>c.id!==st.last);
  const B=c=>st.box[c.id],seen=pool.filter(B),due=seen.filter(c=>SRS.due(B(c),st.tick,day));
  const by=(...f)=>(a,b)=>{for(const g of f){const x=g(B(a))-g(B(b));if(x)return x}return 0};
  const near=due.filter(c=>SRS.short(B(c))).sort(by(b=>b.d,b=>b.t));
  if(near.length)return near[0];
  const far=due.sort(by(b=>SRS.hard(b)?0:1,b=>b.s,b=>b.d)),active=seen.filter(c=>SRS.short(B(c)));
  const fresh=()=>{
    const all=pool.filter(c=>!B(c));if(!all.length)return null;
    const kind='WWSVWF'[st.fresh%6],now=st.fresh%3!==2;
    const les=c=>now?c.L===st.reach:c.L<st.reach;
    const list=[c=>c.kind===kind&&les(c),c=>c.kind===kind,les,()=>true].map(f=>all.filter(f)).find(l=>l.length);
    return list[Math.floor(rnd()*Math.min(12,list.length))]};
  const neu=active.length<SRS.MAXACTIVE&&st.fresh<max;
  if(far.length&&(!neu||st.tick%4!==3))return far[0];
  const f=neu&&fresh();if(f||far[0])return f||far[0];
  /* Nichts fällig: Karten in Arbeit vorziehen, aber nie zu dicht. Der Rest kommt morgen. */
  const old=b=>b.l||0,a=active.filter(c=>st.tick-old(B(c))>=SRS.GAP).sort(by(b=>b.t))[0];
  return a||(free&&seen.sort(by(old,b=>b.d))[0])||null},
when(b,old,tick,day){
  if(SRS.short(b))return`in ${Math.max(1,b.t-tick)} Karten`;
  const n=b.d-day;return n<=1?'morgen':`in ${n} Tagen`}
};
