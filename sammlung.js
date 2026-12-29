/* Zentrale Sammlung: eigene Wörter und Sätze je Lektion, zusätzlich zu den Haltestellen */
const MEHR=[
{n:1,w:'pán=Herr|paní=Frau (als Anrede)|kamarád=Freund|kamarádka=Freundin|učitel=Lehrer|učitelka=Lehrerin|student=Student|jméno=Name|příjmení=Nachname|Němec=Deutscher|Němka=Deutsche|Čech=Tscheche|Češka=Tschechin|česky=auf Tschechisch|německy=auf Deutsch|anglicky=auf Englisch|kdo=wer|co=was|kde=wo|odkud=woher|jak=wie|a=und|ale=aber|nebo=oder|taky=auch|dobře=gut (Wie?)|špatně=schlecht (Wie?)|tady=hier',
s:'Kdo je to?=Wer ist das?|To je můj kamarád.=Das ist mein Freund.|Eva je moje kamarádka.=Eva ist meine Freundin.|Jak se to řekne česky?=Wie sagt man das auf Tschechisch?|Co to znamená?=Was bedeutet das?|Mluvte pomalu, prosím.=Sprechen Sie bitte langsam.|Mám otázku.=Ich habe eine Frage.|Učím se česky.=Ich lerne Tschechisch.|Nemluvím dobře česky.=Ich spreche nicht gut Tschechisch.|Jsem tady poprvé.=Ich bin zum ersten Mal hier.|To je všechno.=Das ist alles.|Hezký den!=Schönen Tag!'},
{n:2,w:'ulice=Straße|most=Brücke|kostel=Kirche|hrad=Burg|zámek=Schloss|divadlo=Theater|kino=Kino|hotel=Hotel|letiště=Flughafen|jízdenka=Fahrkarte|mapa=Karte, Stadtplan|vchod=Eingang|východ=Ausgang, auch: Osten|další zastávka=nächste Haltestelle|kam=wohin|třináct=13, dreizehn|šestnáct=16, sechzehn|sedmnáct=17, siebzehn|osmnáct=18, achtzehn|auto=Auto|vlak=Zug|autobus=Bus|tramvaj=Straßenbahn|letadlo=Flugzeug|kolo=Fahrrad|otevřeno=geöffnet|zavřeno=geschlossen',
s:'Jednu jízdenku do Prahy, prosím.=Eine Fahrkarte nach Prag, bitte.|Kdy jede další vlak?=Wann fährt der nächste Zug?|Jede tato tramvaj do centra?=Fährt diese Straßenbahn ins Zentrum?|Musím přestoupit?=Muss ich umsteigen?|Je to pět minut pěšky.=Es sind fünf Minuten zu Fuß.|Kde můžu koupit jízdenku?=Wo kann ich eine Fahrkarte kaufen?|Ztratil jsem se.=Ich habe mich verlaufen. (Mann)|Jak se dostanu na nádraží?=Wie komme ich zum Bahnhof?|Obchod je zavřený.=Das Geschäft ist geschlossen.|Vystupujete?=Steigen Sie aus?'},
{n:3,w:'snídaně=Frühstück|oběd=Mittagessen|večeře=Abendessen|vejce=Ei|máslo=Butter|mléko=Milch|cukr=Zucker|sůl=Salz|houska=Semmel|rohlík=Hörnchen|kuře=Hähnchen|šunka=Schinken|jablko=Apfel|rajče=Tomate|okurka=Gurke|koláč=Kolatsche, Hefekuchen|dort=Torte|číšník=Kellner|účet=Rechnung|stůl=Tisch|talíř=Teller|sklenice=Glas|lžíce=Löffel|vidlička=Gabel|nůž=Messer|sladký=süß|slaný=salzig|chutný=lecker',
s:'Mám hlad.=Ich habe Hunger.|Mám žízeň.=Ich habe Durst.|Co mi doporučíte?=Was empfehlen Sie mir?|Jsem vegetarián.=Ich bin Vegetarier.|Bez masa, prosím.=Ohne Fleisch, bitte.|Chutná mi to.=Das schmeckt mir.|Nechutná mi to.=Das schmeckt mir nicht.|Ještě něco?=Noch etwas?|Dáte si něco k pití?=Möchten Sie etwas trinken?|Je tady volno?=Ist hier frei?|Máme rezervaci na sedmou hodinu.=Wir haben eine Reservierung für sieben Uhr.|Jedno malé pivo a jednu vodu, prosím.=Ein kleines Bier und ein Wasser, bitte.'},
{n:4,w:'člověk=Mensch|lidé=Leute|muž=Mann|žena=Frau|kluk=Junge|holka=Mädchen|dítě=Kind|miminko=Baby|vnuk=Enkel|vnučka=Enkelin|bratranec=Cousin|sestřenice=Cousine|tchyně=Schwiegermutter|tchán=Schwiegervater|ženatý=verheiratet (Mann)|vdaná=verheiratet (Frau)|svobodný=ledig (Mann)|pes=Hund|kočka=Katze|kůň=Pferd|pták=Vogel|byt=Wohnung|pokoj=Zimmer|zahrada=Garten|vysoký=hoch, groß gewachsen|hodný=lieb, brav|chytrý=klug|líný=faul|práce=Arbeit',
s:'Jsem ženatý.=Ich bin verheiratet. (Mann)|Mám dvě děti.=Ich habe zwei Kinder.|Moje dcera chodí do školy.=Meine Tochter geht zur Schule.|Bydlíme v malém domě.=Wir wohnen in einem kleinen Haus.|Jak se jmenuje tvůj bratr?=Wie heißt dein Bruder?|Kolik máš sourozenců?=Wie viele Geschwister hast du?|Moji rodiče bydlí v Brně.=Meine Eltern wohnen in Brünn.|Máme velkou zahradu.=Wir haben einen großen Garten.|Kde pracuje tvoje sestra?=Wo arbeitet deine Schwester?|Náš pes je velmi starý.=Unser Hund ist sehr alt.|Eva je hezká a chytrá.=Eva ist hübsch und klug.'},
{n:5,w:'hodina=Stunde|minuta=Minute|den=Tag|noc=Nacht|schůzka=Treffen, Verabredung|narozeniny=Geburtstag|svátek=Feiertag, Namenstag|dovolená=Urlaub|prázdniny=Ferien|vždycky=immer|často=oft|někdy=manchmal|málokdy=selten|nikdy=nie|teď=jetzt|potom=danach|už=schon|ještě=noch|pozítří=übermorgen|předevčírem=vorgestern|příští týden=nächste Woche|minulý týden=letzte Woche|první=erster, erste|druhý=zweiter|třetí=dritter, dritte|začátek=Anfang|konec=Ende|volný=frei|kdy=wann|proč=warum|protože=weil',
s:'Vstávám v šest hodin.=Ich stehe um sechs Uhr auf.|Kdy začíná film?=Wann beginnt der Film?|Kurz trvá jednu hodinu.=Der Kurs dauert eine Stunde.|V sobotu nemusím pracovat.=Am Samstag muss ich nicht arbeiten.|Přijdu později.=Ich komme später.|Promiňte, že jdu pozdě.=Entschuldigen Sie, dass ich zu spät komme.|Kdy máš dovolenou?=Wann hast du Urlaub?|Nemám čas, protože musím pracovat.=Ich habe keine Zeit, weil ich arbeiten muss.|Co děláš dnes večer?=Was machst du heute Abend?|Nikdy nesnídám.=Ich frühstücke nie.|Chtěl bych si rezervovat stůl.=Ich möchte einen Tisch reservieren. (Mann)'},
{n:6,w:'život=Leben|svatba=Hochzeit|dětství=Kindheit|válka=Krieg|král=König|historie=Geschichte (Vergangenheit)|kniha=Buch|film=Film|písnička=Lied|hudba=Musik|dopis=Brief|obraz=Bild|loni=letztes Jahr|před týdnem=vor einer Woche|dlouho=lange|najednou=plötzlich|nakonec=schließlich|nejdřív=zuerst|unavený=müde|šťastný=glücklich|zajímavý=interessant|nudný=langweilig|důležitý=wichtig|když=wenn, als',
s:'Co se stalo?=Was ist passiert?|Kde ses narodil?=Wo bist du geboren? (zu einem Mann)|Loni jsme byli v Itálii.=Letztes Jahr waren wir in Italien.|Nejdřív jsem snídal, potom jsem šel do práce.=Zuerst habe ich gefrühstückt, danach ging ich zur Arbeit. (Mann)|Zapomněl jsem to.=Ich habe es vergessen. (Mann)|Neměl jsem čas.=Ich hatte keine Zeit. (Mann)|Film byl zajímavý, ale dlouhý.=Der Film war interessant, aber lang.|Nakonec jsme zůstali doma.=Schließlich sind wir zu Hause geblieben.|Kdo to napsal?=Wer hat das geschrieben?|Viděl jsi ten film?=Hast du den Film gesehen? (zu einem Mann)|Volala mi sestra.=Meine Schwester hat mich angerufen.|Bylo to hezké.=Es war schön.|Včera celý den pršelo.=Gestern hat es den ganzen Tag geregnet.'},
{n:7,w:'hory=Berge|moře=Meer|řeka=Fluss|les=Wald|vesnice=Dorf|cesta=Weg, Reise|kufr=Koffer|pas=Reisepass|občanka=Personalausweis|hranice=Grenze|země=Land|hlavní město=Hauptstadt|výlet=Ausflug|počasí=Wetter|slunce=Sonne|déšť=Regen|sníh=Schnee|vítr=Wind|mrak=Wolke|bouřka=Gewitter|deštník=Regenschirm|sever=Norden|jih=Süden|západ=Westen|teplota=Temperatur|venku=draußen|uvnitř=drinnen',
s:'Kam pojedete na dovolenou?=Wohin fahren Sie in den Urlaub?|Zítra bude pršet.=Morgen wird es regnen.|O víkendu bude hezky.=Am Wochenende wird es schön.|Je mi zima.=Mir ist kalt.|Je mi horko.=Mir ist heiß.|Vezmi si deštník.=Nimm einen Regenschirm mit.|Byl jsi někdy v Praze?=Warst du schon einmal in Prag? (zu einem Mann)|Rádi cestujeme.=Wir reisen gern.|V zimě jezdíme na hory.=Im Winter fahren wir in die Berge.|Líbí se mi Praha.=Mir gefällt Prag.|Jak bylo na dovolené?=Wie war es im Urlaub?|Venku je minus pět stupňů.=Draußen sind minus fünf Grad.|Jedeme na výlet k řece.=Wir machen einen Ausflug an den Fluss.'}
];

/* ---------- Verben ----------
   Infinitiv|Deutsch|Lektion|Gruppe|Stamm|Vergangenheit er|sie (falls anders)|Zusatz
   Gruppen: a -ám, i -ím, u -uju, e -u/-eš, x unregelmäßig */
const VGRUPPE={a:'Gruppe 1: -ám, -áš, -á',i:'Gruppe 2: -ím, -íš, -í',u:'Gruppe 3: -uju, -uješ, -uje',e:'Gruppe 4: -u, -eš, -e',x:'Unregelmäßig'};
const VERBEN=`být|sein|1|x|jsem,jsi,je,jsme,jste,jsou|byl
dělat|machen|1|a|děl|dělal
mít|haben|1|a|m|měl
jmenovat se|heißen|1|u|jmen|jmenoval
učit se|lernen|1|i|uč|učil
děkovat|danken|1|u|děk|děkoval
prosit|bitten|1|i|pros|prosil
jít|gehen (zu Fuß)|2|e|jd|šel|šla
jet|fahren|2|e|jed|jel
hledat|suchen|2|a|hled|hledal
čekat|warten|2|a|ček|čekal
vědět|wissen|2|x|vím,víš,ví,víme,víte,vědí|věděl
pít|trinken|3|e|pij|pil||í
číst|lesen|3|e|čt|četl
jíst|essen|3|x|jím,jíš,jí,jíme,jíte,jedí|jedl
platit|zahlen|3|i|plat|platil
vařit|kochen|3|i|vař|vařil
snídat|frühstücken|3|a|sníd|snídal
bydlet|wohnen|4|i|bydl|bydlel||j
pracovat|arbeiten|4|u|prac|pracoval
studovat|studieren|4|u|stud|studoval
mluvit|sprechen|4|i|mluv|mluvil
rozumět|verstehen|4|i|rozum|rozuměl||ějí
žít|leben|4|e|žij|žil||í
hrát|spielen|4|e|hraj|hrál||í
znát|kennen|4|a|zn|znal
vidět|sehen|4|i|vid|viděl
chtít|wollen|5|x|chci,chceš,chce,chceme,chcete,chtějí|chtěl
moct|können, dürfen|5|e|můž|mohl||m
muset|müssen|5|i|mus|musel||j
spát|schlafen|5|i|sp|spal
vstávat|aufstehen|5|a|vstáv|vstával
uklízet|aufräumen|5|i|uklíz|uklízel||ejí
nakupovat|einkaufen|5|u|nakup|nakupoval
sportovat|Sport machen|5|u|sport|sportoval
potřebovat|brauchen|5|u|potřeb|potřeboval
těšit se|sich freuen|5|i|těš|těšil
umět|können (gelernt)|6|i|um|uměl||ějí
psát|schreiben|6|e|píš|psal||í
dívat se|schauen|6|a|dív|díval
poslouchat|zuhören, hören|6|a|poslouch|poslouchal
zpívat|singen|6|a|zpív|zpíval
volat|anrufen, rufen|6|a|vol|volal
myslet|denken|6|i|mysl|myslel
ptát se|fragen|6|a|pt|ptal
říkat|sagen|6|a|řík|říkal
cestovat|reisen|7|u|cest|cestoval
lyžovat|Ski fahren|7|u|lyž|lyžoval
plavat|schwimmen|7|e|plav|plaval
brát|nehmen|7|e|ber|bral
sedět|sitzen|7|i|sed|seděl
stát|stehen, kosten|7|i|stoj|stál`.split('\n').map(z=>{const[inf,de,L,g,st,l,f,x]=z.split('|');return{inf,de,L:+L,g,st,l,f:f||l+'a',x:x||''}});
const PERS=[['já','ich'],['ty','du'],['on, ona','er, sie'],['my','wir'],['vy','ihr, Sie'],['oni','sie (mehrere)']];
const ZEIT={p:'Gegenwart',m:'Vergangenheit',f:'Zukunft'};
const ENDE={a:['ám','áš','á','áme','áte','ají'],i:['ím','íš','í','íme','íte','í'],u:['uju','uješ','uje','ujeme','ujete','ujou'],e:['u','eš','e','eme','ete','ou']};
/* Liefert [{cz,de,a,alt}] für ein Verb und eine Zeit */
const beuge=(v,z)=>{
  const refl=v.inf.endsWith(' se'),inf=v.inf.replace(' se',''),se=refl?' se':'';
  const row=(i,a,alt=[],p=PERS[i])=>({cz:p[0],de:p[1],a:a+se,alt:alt.map(x=>x+se)});
  if(z==='p'){
    const f=v.g==='x'?v.st.split(','):ENDE[v.g].map(e=>v.st+e),alt=[[],[],[],[],[],[]];
    if(v.g==='u'){alt[0]=[v.st+'uji'];alt[5]=[v.st+'ují']}
    if(v.x==='í'){alt[0]=[v.st+'i'];alt[5]=[v.st+'í']}
    if(v.x==='j')alt[5]=[v.st+'ejí'];
    if(v.x==='m'){alt[0]=['mohu'];alt[5]=['mohou']}
    if(/ejí|ějí/.test(v.x)){alt[5]=[f[5]];f[5]=v.st+v.x}
    return f.map((a,i)=>row(i,a,alt[i]))}
  if(z==='f'){
    const f=v.inf==='jít'?['půjdu','půjdeš','půjde','půjdeme','půjdete','půjdou']:v.inf==='jet'?['pojedu','pojedeš','pojede','pojedeme','pojedete','pojedou']:['budu','budeš','bude','budeme','budete','budou'].map(b=>v.inf==='být'?b:b+se+' '+inf);
    return f.map((a,i)=>({cz:PERS[i][0],de:PERS[i][1],a,alt:[]}))}
  /* alt: die Form, die eine Frau oder eine Frauengruppe sagt */
  const pl=v.f.slice(0,-1)+'i',py=v.f.slice(0,-1)+'y';
  return[row(0,v.l+' jsem',[v.f+' jsem']),refl?{cz:'ty',de:'du',a:v.l+' ses',alt:[v.f+' ses']}:row(1,v.l+' jsi',[v.f+' jsi']),row(2,v.l,[],['on','er']),row(2,v.f,[],['ona','sie (eine Frau)']),row(3,pl+' jsme',[py+' jsme']),row(4,pl+' jste',[py+' jste'],['vy','ihr']),row(5,pl)]};

/* ---------- Fälle ---------- */
const FALL=[null,
{n:'Nominativ',f:'kdo? co?',d:'Wer? Was?',u:'Die Grundform aus dem Wörterbuch. Sie steht beim Subjekt und nach <b>to je</b> und <b>to jsou</b>. Als Subjekt steht nach <b>dva, tři, čtyři</b> die Mehrzahl: <b>dva bratři</b> bydlí v Brně. Nach mám gilt dagegen der Akkusativ: mám <b>dva bratry</b>.',p:''},
{n:'Genitiv',f:'koho? čeho?',d:'Wessen? Von wem?',u:'Zeigt Besitz und Herkunft, steht beim Datum und nach Mengen: <b>sklenice vody</b>. Auch nach <b>kolik</b> und Zahlen ab fünf: <b>pět korun</b>. Männliche Dinge haben meist -u, einige -a: <b>do lesa, prvního května</b>. Bei Adjektiven auf -í heißt es <b>první, prvního</b>.',p:'z (aus), do (nach, in, bis), od (von), u (bei), bez (ohne), vedle (neben), blízko (nahe)'},
{n:'Dativ',f:'komu? čemu?',d:'Wem?',u:'Wem gibst, hilfst oder sagst du etwas? Auch beim Alter und Befinden: <b>je mi třicet let, je mi zima</b>. Verben: pomáhat, telefonovat, rozumět. Vor -e und -ě wechselt oft der Konsonant: <b>matka, matce. Praha, Praze. sestra, sestře</b>.',p:'k, ke (zu), proti (gegen), naproti (gegenüber), díky (dank), kvůli (wegen)'},
{n:'Akkusativ',f:'koho? co?',d:'Wen? Was?',u:'Das direkte Objekt: Was siehst, hast, trinkst oder kaufst du? Bei männlichen Personen und Tieren sieht er in der Einzahl aus wie der Genitiv, bei Dingen wie der Nominativ. Männer auf -a bekommen -u: <b>táta, tátu</b>. Ein e in der letzten Silbe fällt oft weg: <b>pes, psa</b>.',p:'na (auf, wohin?), pro (für), přes (über), za (in, zeitlich), v (an Wochentagen)'},
{n:'Vokativ',f:'',d:'Anrede',u:'Nur zum Ansprechen und Rufen: <b>Petře! Evo!</b> Ohne Vokativ klingt es für Tschechen falsch. Familiennamen von Frauen auf -ová bleiben gleich. <b>Mami</b> und <b>Tati</b> sind Koseformen, möglich sind auch <b>Mámo</b> und <b>Táto</b>.',p:''},
{n:'Lokativ',f:'o kom? o čem?',d:'Wo? Worüber?',u:'Steht nur mit Präposition. Er antwortet meist auf <b>kde?</b> (wo?) oder darauf, worüber man spricht. Vor -e und -ě wechselt oft der Konsonant: <b>banka, v bance. Praha, v Praze</b>.',p:'v, ve (in), na (auf, an), o (über), po (nach), při (bei)'},
{n:'Instrumental',f:'kým? čím?',d:'Womit? Mit wem?',u:'Das Mittel steht ohne Präposition: <b>vlakem, kartou, tužkou</b>. In Begleitung mit <b>s</b>: <b>s bratrem</b>. Před, za, nad, pod und mezi stehen hier auf die Frage wo. Auf die Frage wohin folgt der Akkusativ: <b>pod stůl</b>.',p:'s, se (mit), před (vor), za (hinter), nad (über), pod (unter), mezi (zwischen)'}];
/* Muster: Adjektivstamm, Adjektivtyp, Einzahl und Mehrzahl in der Reihenfolge der 7 Fälle */
const ADJ={
ma:['ý,ého,ému,ého,ý,ém,ým','í,ých,ým,é,í,ých,ými'],mi:['ý,ého,ému,ý,ý,ém,ým','é,ých,ým,é,é,ých,ými'],
f:['á,é,é,ou,á,é,ou','é,ých,ým,é,é,ých,ými'],n:['é,ého,ému,é,é,ém,ým','á,ých,ým,á,á,ých,ými']};
const MUSTER=[
['männlich, belebt','mlad','ma','student,studenta,studentovi,studenta,studente,studentovi,studentem','studenti,studentů,studentům,studenty,studenti,studentech,studenty'],
['männlich, belebt, weich','mlad','ma','muž,muže,mužovi,muže,muži,mužovi,mužem','muži,mužů,mužům,muže,muži,mužích,muži'],
['männlich, unbelebt','nov','mi','vlak,vlaku,vlaku,vlak,vlaku,vlaku,vlakem','vlaky,vlaků,vlakům,vlaky,vlaky,vlacích,vlaky'],
['männlich, unbelebt, weich','nov','mi','počítač,počítače,počítači,počítač,počítači,počítači,počítačem','počítače,počítačů,počítačům,počítače,počítače,počítačích,počítači'],
['weiblich auf -a','mlad','f','žena,ženy,ženě,ženu,ženo,ženě,ženou','ženy,žen,ženám,ženy,ženy,ženách,ženami'],
['weiblich auf -e','nov','f','restaurace,restaurace,restauraci,restauraci,restaurace,restauraci,restaurací','restaurace,restaurací,restauracím,restaurace,restaurace,restauracích,restauracemi'],
['weiblich auf Konsonant','nov','f','tramvaj,tramvaje,tramvaji,tramvaj,tramvaji,tramvaji,tramvají','tramvaje,tramvají,tramvajím,tramvaje,tramvaje,tramvajích,tramvajemi'],
['sächlich auf -o','nov','n','město,města,městu,město,město,městě,městem','města,měst,městům,města,města,městech,městy'],
['sächlich auf -e','velk','n','moře,moře,moři,moře,moře,moři,mořem','moře,moří,mořím,moře,moře,mořích,moři'],
['sächlich auf -e, Tierkinder und rajče','mal','n','kuře,kuřete,kuřeti,kuře,kuře,kuřeti,kuřetem','kuřata,kuřat,kuřatům,kuřata,kuřata,kuřatech,kuřaty'],
['sächlich auf -í','nov','n','nádraží,nádraží,nádraží,nádraží,nádraží,nádraží,nádražím','nádraží,nádraží,nádražím,nádraží,nádraží,nádražích,nádražími']
].map(([art,st,typ,sg,pl])=>({art,sg:sg.split(',').map((x,i)=>st+ADJ[typ][0].split(',')[i]+' '+x),pl:pl.split(',').map((x,i)=>st+ADJ[typ][1].split(',')[i]+' '+x)}));
const PRON=['já,ty,on,ona,my,vy,oni','mě,tě / tebe,ho / něj,jí / ní,nás,vás,jich / nich','mi / mně,ti / tobě,mu / němu,jí / ní,nám,vám,jim / nim','mě,tě / tebe,ho / něj,ji / ni,nás,vás,je / ně','','(o) mně,(o) tobě,(o) něm,(o) ní,(o) nás,(o) vás,(o) nich','(se) mnou,(s) tebou,(s) ním,(s) ní,(s) námi,(s) vámi,(s) nimi'].map(x=>x?x.split(','):[]);
/* Ebenfalls richtig, wenn man die Form selbst schreibt */
const FALLALT={Mami:['Mámo','Maminko'],Tati:['Táto','Tatínku'],bratrovi:['bratru'],doktorovi:['doktoru'],Petrovi:['Petru'],'koncertě':['koncertu']};
/* Fall|Lektion|Satz|Deutsch|richtig|Grundform|falsch|falsch */
const FALLSATZ=`1|2|V Praze jsou staré ___.|In Prag gibt es alte Häuser.|domy|dům|domů|domech
1|3|Na stole jsou dvě ___.|Auf dem Tisch stehen zwei Kaffee.|kávy|káva|kávu|kávou
1|4|Moji ___ bydlí v Brně.|Meine Brüder wohnen in Brünn.|bratři|bratr|bratry|bratrů
1|4|To jsou naše ___.|Das sind unsere Kinder.|děti|dítě|dětí|dětem
1|5|Dvě ___ stojí před domem.|Zwei Autos stehen vor dem Haus.|auta|auto|aut|autem
2|1|Jsem z ___.|Ich komme aus Deutschland.|Německa|Německo|Německu|Německem
2|2|Jedu do ___.|Ich fahre nach Prag.|Prahy|Praha|Prahu|Praze
2|2|Jdu do ___.|Ich gehe in die Schule.|školy|škola|školu|škole
2|2|Jedu do ___.|Ich fahre nach Brünn.|Brna|Brno|Brně|Brnem
2|3|Dám si sklenici ___.|Ich nehme ein Glas Wasser.|vody|voda|vodu|vodou
2|3|Kávu bez ___, prosím.|Einen Kaffee ohne Zucker, bitte.|cukru|cukr|cukrem|cukry
2|4|To je auto mého ___.|Das ist das Auto meines Bruders.|bratra|bratr|bratrovi|bratrem
2|4|Bydlím u ___.|Ich wohne bei der Schwester.|sestry|sestra|sestře|sestru
2|5|Pracuju od pondělí do ___.|Ich arbeite von Montag bis Freitag.|pátku|pátek|pátkem|pátky
2|5|Dnes je prvního ___.|Heute ist der erste Mai.|května|květen|květnu|květnem
2|7|Byl jsem u ___.|Ich war beim Arzt.|doktora|doktor|doktorovi|doktorem
2|7|Hotel je blízko ___.|Das Hotel ist in der Nähe des Zentrums.|centra|centrum|centru|centrem
2|7|Kolik ___ máš?|Wie viele Bücher hast du?|knih|kniha|knihám|knihami
3|4|Kolik je tvému ___ let?|Wie alt ist dein Bruder?|bratrovi|bratr|bratra|bratrem
3|5|Musím k ___.|Ich muss zum Arzt.|doktorovi|doktor|doktora|doktorem
3|5|Telefonuju ___.|Ich telefoniere mit der Schwester.|sestře|sestra|sestru|sestrou
3|6|Dal jsem ___ knihu.|Ich habe der Mutter ein Buch gegeben.|matce|matka|matku|matkou
3|6|Koupil jsem ___ dárek.|Ich habe Petr ein Geschenk gekauft.|Petrovi|Petr|Petra|Petrem
3|6|Rozumíš tomu ___?|Verstehst du den Text?|textu|text|textem|texty
3|7|Jedeme k ___.|Wir fahren ans Meer.|moři|moře|mořem|mořích
3|7|Jdi k ___.|Geh zum Fenster.|oknu|okno|okna|oknem
3|7|Naproti ___ je park.|Gegenüber der Schule ist ein Park.|škole|škola|školu|školou
3|7|Pomáhám ___.|Ich helfe den Kindern.|dětem|děti|dětí|dětmi
4|3|Dám si ___.|Ich nehme eine Suppe.|polévku|polévka|polévce|polévkou
4|3|Piju ___.|Ich trinke Kaffee.|kávu|káva|kávě|kávou
4|3|Jím ___.|Ich esse Reis.|rýži|rýže|rýží|rýžím
4|3|Chtěl bych ___.|Ich hätte gern ein Schnitzel.|řízek|řízek|řízku|řízkem
4|4|Mám ___.|Ich habe einen Bruder.|bratra|bratr|bratrovi|bratrem
4|4|Máme velkého ___.|Wir haben einen großen Hund.|psa|pes|psovi|psem
4|4|Znáš moji ___?|Kennst du meine Schwester?|sestru|sestra|sestře|sestrou
4|4|Vidím ___.|Ich sehe ein Auto.|auto|auto|autu|autem
4|5|Přijdu ve ___.|Ich komme am Mittwoch.|středu|středa|středě|středy
4|5|Čekám na ___.|Ich warte auf den Bus.|autobus|autobus|autobusu|autobusem
4|5|Čekám na ___.|Ich warte auf Eva.|Evu|Eva|Evy|Evě
4|6|Četl jsem ___.|Ich habe ein Buch gelesen.|knihu|kniha|knize|knihou
4|7|Jdeme na ___.|Wir gehen aufs Konzert.|koncert|koncert|koncertě|koncertu
5|1|Ahoj, ___!|Hallo, Petr!|Petře|Petr|Petra|Petrovi
5|1|Ahoj, ___!|Hallo, Eva!|Evo|Eva|Evu|Evě
5|1|Dobrý den, pane ___!|Guten Tag, Herr Novák!|Nováku|Novák|Nováka|Novákem
5|1|Dobrý den, paní ___!|Guten Tag, Frau Nováková!|Nováková|Nováková|Novákovou|Novákové
5|3|Pane ___, zaplatím!|Herr Ober, ich möchte zahlen!|vrchní|vrchní|vrchního|vrchním
5|4|___, kde jsi?|Mama, wo bist du?|Mami|máma|Mámu|Mámy
5|4|___, pojď sem!|Papa, komm her!|Tati|táta|Tátu|Tátou
5|4|Ahoj, ___!|Hallo, Tomáš!|Tomáši|Tomáš|Tomáše|Tomášem
5|4|Milá ___!|Liebe Jana! (im Brief)|Jano|Jana|Janu|Janě
6|2|Jedu do práce na ___.|Ich fahre mit dem Rad zur Arbeit.|kole|kolo|kola|kolem
6|4|Bydlím v ___.|Ich wohne in Deutschland.|Německu|Německo|Německa|Německem
6|4|Pracuju v ___.|Ich arbeite in der Bank.|bance|banka|banku|bankou
6|5|Vánoce jsou v ___.|Weihnachten ist im Dezember.|prosinci|prosinec|prosince|prosincem
6|5|Sejdeme se v ___.|Wir treffen uns im Restaurant.|restauraci|restaurace|restaurací|restauracím
6|6|Kniha je o ___.|Das Buch handelt von Prag.|Praze|Praha|Prahy|Prahu
6|7|Byl jsem v ___.|Ich war im Kino.|kině|kino|kina|kinem
6|7|Byli jsme na ___.|Wir waren auf dem Konzert.|koncertě|koncert|koncertem|koncerty
6|7|Čtu ve ___.|Ich lese im Zug.|vlaku|vlak|vlakem|vlaky
6|7|Mluvíme o tvém ___.|Wir sprechen über deinen Bruder.|bratrovi|bratr|bratra|bratrem
6|7|Byli jsme na ___.|Wir waren in den Bergen.|horách|hory|hor|horami
7|2|Jedu ___.|Ich fahre mit dem Zug.|vlakem|vlak|vlaku|vlacích
7|2|Jedu ___.|Ich fahre mit dem Auto.|autem|auto|auta|autu
7|2|Jedu ___.|Ich fahre mit der Straßenbahn.|tramvají|tramvaj|tramvaje|tramvajích
7|3|Kávu s ___, prosím.|Einen Kaffee mit Milch, bitte.|mlékem|mléko|mléka|mléku
7|3|Čaj s ___, prosím.|Einen Tee mit Zitrone, bitte.|citronem|citron|citronu|citronů
7|3|Zaplatím ___.|Ich zahle mit Karte.|kartou|karta|kartu|kartě
7|4|Bydlím s ___.|Ich wohne mit dem Bruder zusammen.|bratrem|bratr|bratra|bratrovi
7|4|Jdu do kina se ___.|Ich gehe mit der Schwester ins Kino.|sestrou|sestra|sestru|sestře
7|5|Sejdeme se před ___.|Wir treffen uns vor dem Kino.|kinem|kino|kina|kině
7|6|Psal jsem ___.|Ich schrieb mit dem Bleistift.|tužkou|tužka|tužku|tužce
7|7|Auto stojí za ___.|Das Auto steht hinter dem Haus.|domem|dům|domu|domě
7|7|Banka je mezi školou a ___.|Die Bank ist zwischen der Schule und der Post.|poštou|pošta|poštu|poště
7|7|Jedu na dovolenou s ___.|Ich fahre mit den Kindern in den Urlaub.|dětmi|děti|dětí|dětem`.split('\n').map(z=>{const[c,L,q,de,a,base,...o]=z.split('|');return{c:+c,L:+L,q,de,a,base,o}});

/* Erklärung, wenn das Wort im gefragten Fall wie die Grundform aussieht */
const GLEICH=x=>x.a!==x.base?'':x.c===4?(/o$/.test(x.a)?'Sächliche Wörter bleiben im Akkusativ gleich.':'Männliche Dinge bleiben im Akkusativ gleich.'):/ová$/.test(x.a)?'Familiennamen auf -ová bleiben bei der Anrede gleich.':'Wörter auf -í bleiben bei der Anrede gleich.';

/* ---------- Satzbau ---------- */
const SATZBAU=[
['Das Pronomen fällt weg','Die Verbendung sagt schon, wer gemeint ist. Já, ty und so weiter brauchst du nur zur Betonung.',[['Bydlím v Praze.','Ich wohne in Prag.'],['Já platím, ne ty!','Ich zahle, nicht du!']]],
['Fragen klingen nur anders','Die Wortstellung bleibt meist gleich, nur die Stimme geht hoch. Fragewörter stehen am Anfang.',[['Máš čas.','Du hast Zeit.'],['Máš čas?','Hast du Zeit?'],['Kde máš auto?','Wo hast du das Auto?']]],
['Verneinen mit ne-','Das ne- klebt am Verb. Wörter wie nic, nikdy und nikdo verlangen es zusätzlich, es wird also doppelt verneint. Aus je wird <b>není</b>. In der Vergangenheit und Zukunft steht es so: <b>neměl jsem, nebudu pracovat</b>.',[['Nemám čas.','Ich habe keine Zeit.'],['Nikdy nepiju kávu.','Ich trinke nie Kaffee.'],['Nikdo tady není.','Hier ist niemand.']]],
['Die zweite Stelle','Kleine Wörter wie se, si, jsem, mi und ho stehen direkt nach dem ersten Satzglied. Reihenfolge: jsem, dann se oder si, dann mi, dann ho oder to.',[['Včera jsem se učil česky.','Gestern habe ich Tschechisch gelernt.'],['Petr mi to řekl.','Petr hat es mir gesagt.'],['Jak se to jmenuje?','Wie heißt das?']]],
['Zwei Verben stehen zusammen','Nach chtít, moct, muset und umět kommt der Infinitiv gleich dahinter, nicht wie im Deutschen am Satzende.',[['Musím koupit chleba.','Ich muss Brot kaufen.'],['Chci jet zítra do Brna.','Ich will morgen nach Brünn fahren.']]],
['Nebensätze ohne Umstellung','Nach že (dass), protože (weil) und když (wenn, als) bleibt das Verb vorn. Davor steht ein Komma.',[['Vím, že máš čas.','Ich weiß, dass du Zeit hast.'],['Jsem doma, protože prší.','Ich bin zu Hause, weil es regnet.']]],
['Das Wichtige kommt zum Schluss','Die Fälle zeigen, wer was tut. Darum ist die Reihenfolge freier: Bekanntes zuerst, Neues am Ende.',[['Petr koupil auto.','Petr hat ein Auto gekauft.'],['Auto koupil Petr.','Das Auto hat Petr gekauft.']]]
];

/* ---------- Alle Karten ----------
   kind: W Wort, S Satz, V Verb, F Fall. Die id nie ändern: daran hängt die Stufe. */
const KARTEN=(()=>{
  const m=new Map(),add=(L,[cz,de])=>{if(!m.has(cz))m.set(cz,{id:cz,kind:/[.?!]$/.test(cz)?'S':'W',L,cz,de})};
  for(const l of LEKTIONEN){
    l.stops.forEach(s=>s.words.forEach(w=>add(l.n,w)));
    const x=MEHR.find(e=>e.n===l.n);W(x.w).forEach(w=>add(l.n,w));W(x.s).forEach(w=>add(l.n,w))}
  for(const v of VERBEN)for(const z of 'pmf')m.set('v:'+v.inf+':'+z,{id:'v:'+v.inf+':'+z,kind:'V',L:Math.max(v.L,{p:1,m:6,f:7}[z]),v,z,cz:v.inf,de:v.de+', '+ZEIT[z]});
  for(const f of FALLSATZ){const id=`f:${f.c}:${f.q}:${f.a}`;m.set(id,{id,kind:'F',L:f.L,f,cz:f.q.replace('___',f.a),de:f.de})}
  return[...m.values()].sort((a,b)=>a.L-b.L)})();

/* Satzbau: weitere richtige Reihenfolgen, Satz=andere|andere */
const STELLUNG=Object.fromEntries(`Eva je moje kamarádka.=Moje kamarádka je Eva
Eva a Petr jsou tady.=Tady jsou Eva a Petr|Petr a Eva jsou tady|Tady jsou Petr a Eva
Učím se česky.=Česky se učím
Nemluvím dobře česky.=Česky nemluvím dobře|Dobře česky nemluvím
Jsem tady poprvé.=Tady jsem poprvé|Poprvé jsem tady
Je tady Petr?=Je Petr tady
Kde je tady lékárna?=Kde tady je lékárna
Muzeum je vlevo.=Vlevo je muzeum
Hotel je vpravo.=Vpravo je hotel
Jděte rovně a doleva.=Jděte doleva a rovně
Je to pět minut pěšky.=Pěšky je to pět minut|Je to pěšky pět minut
Kde můžu koupit jízdenku?=Kde můžu jízdenku koupit
Jak se dostanu na nádraží?=Jak se na nádraží dostanu
Dám si rybu a rýži.=Dám si rýži a rybu
Můžu platit kartou?=Kartou můžu platit
Stojí to sto korun.=Sto korun to stojí
Chutná mi to.=To mi chutná
Nechutná mi to.=To mi nechutná
Mám syna a dceru.=Mám dceru a syna
Bydlím v Německu.=V Německu bydlím
Mluvím trochu česky.=Trochu mluvím česky|Česky mluvím trochu|Mluvím česky trochu
Moje dcera chodí do školy.=Do školy chodí moje dcera
Bydlíme v malém domě.=V malém domě bydlíme
Moji rodiče bydlí v Brně.=V Brně bydlí moji rodiče
Kde pracuje tvoje sestra?=Kde tvoje sestra pracuje
Eva je hezká a chytrá.=Eva je chytrá a hezká
Ráno piju kávu.=Kávu piju ráno|Piju ráno kávu|Piju kávu ráno
Večer čtu knihu.=Knihu čtu večer|Čtu večer knihu|Čtu knihu večer
Mám narozeniny druhého června.=Druhého června mám narozeniny|Narozeniny mám druhého června
Dnes je prvního ledna.=Je dnes prvního ledna|Prvního ledna je dnes
Dnes je pátého října.=Je dnes pátého října|Pátého října je dnes
Chceme jet do Prahy.=Do Prahy chceme jet|Chceme do Prahy jet
Máš zítra čas?=Máš čas zítra|Zítra máš čas
Bohužel nemám čas.=Nemám bohužel čas|Nemám čas bohužel
Sejdeme se v šest.=V šest se sejdeme
Vstávám v šest hodin.=V šest hodin vstávám
Kdy začíná film?=Kdy film začíná
V sobotu nemusím pracovat.=Nemusím v sobotu pracovat|Nemusím pracovat v sobotu|Pracovat v sobotu nemusím
Co děláš dnes večer?=Co dnes večer děláš
Co jsi dělal včera?=Co jsi včera dělal
Včera jsem byl doma.=Byl jsem včera doma|Byl jsem doma včera|Doma jsem byl včera
Byl jsem doma.=Doma jsem byl
Díval jsem se na televizi.=Na televizi jsem se díval
Učil jsem se česky.=Česky jsem se učil
Byli jsme v Praze.=V Praze jsme byli
Co jste dělali o víkendu?=Co jste o víkendu dělali
Víš, kde je Eva?=Víš, kde Eva je
Narodil se v Praze.=V Praze se narodil
Umřel v roce 1415.=V roce 1415 umřel
Loni jsme byli v Itálii.=Byli jsme loni v Itálii|Byli jsme v Itálii loni|V Itálii jsme byli loni
Nakonec jsme zůstali doma.=Zůstali jsme nakonec doma|Doma jsme nakonec zůstali
Volala mi sestra.=Sestra mi volala
Včera celý den pršelo.=Celý den včera pršelo|Včera pršelo celý den|Pršelo včera celý den
Zítra bude pršet.=Pršet bude zítra
O víkendu bude hezky.=Bude hezky o víkendu|Hezky bude o víkendu|Bude o víkendu hezky
Byl jsi někdy v Praze?=Byl jsi v Praze někdy
V zimě jezdíme na hory.=Jezdíme v zimě na hory|Na hory jezdíme v zimě|Jezdíme na hory v zimě
Líbí se mi Praha.=Praha se mi líbí
Venku je minus pět stupňů.=Je venku minus pět stupňů|Minus pět stupňů je venku`.split('\n').map(z=>{const[a,b]=z.split('=');return[a,b.split('|')]}));
