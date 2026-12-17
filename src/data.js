import{stufe,EMAX,band,BB}from'./stufen.js';
import{HE,R}from'./helden.js';import{KL,kraft,SEL,mann,rkm}from'./sim.js';
export const H=Object.fromEntries(HE.map(h=>[h.id,h]));
export const KN={inf:'Schilde',zwei:'Brecher',speer:'Spieße',zweikl:'Klingen',reit:'Reiter',fern:'Schützen',magie:'Beschwörer',heil:'Heiler'};
export const KW={inf:'halten dünne Klingen auf',zwei:'schlagen Schildreihen auf',speer:'stoppen Reiter',zweikl:'kommen an Beschwörer heran',reit:'überrennen Schützen',fern:'treffen langsame Brecher',magie:'verbrennen enge Spießreihen',heil:'heilen bei jedem Angriff'};
// Was die Fähigkeit tut, in einem Satz
export const SKI={V5:'Heilt alle Verbündeten auf dem Feld. Niemand ist mehr verlangsamt oder blind.',V6:'Der Trupp springt in die hinterste Reihe und betäubt dort alle.',S5:'Die dichteste Gruppe verfehlt 5 s jeden zweiten Schlag. Sein Trupp schießt schneller.',S6:'Heilt 5 s lang alle, die im Wasser stehen. Gegner darin sind langsam.',H5:'Trupp schlägt 6 s schneller und härter und heilt sich mit jedem Treffer.',H6:'Drei Bahnen aus Licht. Getroffene sind 3 s halb so schnell.',T5:'Springt zu den fünf schwächsten Gegnern. Durchschlägt Rüstung.',T6:'Zieht Gegner ringsum auf sich. Der Trupp wirft 6 s lang Schaden zurück.',D5:'Heilt Verbündete ringsum. Sie halten 5 s mehr aus.',D6:'Fünf Bolzen im Fächer durch alle Reihen. Durchschlagen Rüstung.',X5:'Markiert die drei stärksten Gegner. Sie nehmen 8 s ein Drittel mehr Schaden.',X6:'Dornen um sie herum, 6 s lang. Gegner darin bluten und sind langsam.',V1:'Stößt Gegner ringsum weg. Verbündete halten 6 s mehr aus.',V2:'Schleudert alle Gegner ringsum weg und betäubt sie.',V3:'Der Trupp stürmt mitten durch die Reihen.',V4:'Schuss durch die ganze Reihe. Durchschlägt Rüstung.',S1:'Wirbelt 4 s durch die Gegner und ist unverwundbar.',S2:'Staubwolke für 6 s. Gegner darin verfehlen jeden zweiten Schlag.',S3:'Splitter in einer Linie. Gegner bluten 4 s nach.',S4:'Verbrennt 3 s lang die dichteste Gruppe.',H1:'Spalte in einer Linie. Getroffene sind 4 s halb so schnell.',H2:'Verbündete sind 6 s schneller, Gegner 3 s langsamer.',H3:'Der Trupp schiebt eine ganze Reihe vor sich her.',H4:'Friert den zähesten Gegner 4 s ein. Sehr hoher Schaden.',T1:'Ein Schnitt in langer Linie. Durchschlägt Rüstung.',T2:'Pfeilregen auf die dichteste Gruppe, 2 s lang.',T3:'Trupp 7 s gepanzert. Doppelter Schaden gegen Reiter.',T4:'Heilt Verbündete um 26 % und betäubt Gegner kurz.',D1:'Schiebt Gegner zurück. Verbündete halten 5 s mehr aus.',D2:'Getroffene nehmen 8 s lang 33 % mehr Schaden.',D3:'Sechs schnelle Treffer auf die schwächsten Gegner.',D4:'Reitet zu den Schützen durch. 5 s lang 50 % mehr Angriff.',X1:'Flutet das Feld. Alle Gegner sind 5 s halb so schnell.',X2:'Zieht Gegner auf einen Punkt zusammen.',X3:'Zieht den stärksten Helden heran und betäubt ihn.',X4:'Der Ansturm reißt alle Getroffenen mit.'};
// Ausrüstung: w Waffe, r Rüstung, z Zeichen
export const IT=`w1|Werftmesser|1|at:.1
w2|Bootshaken|1|at:.08,as:.05
w3|Küstenklinge|1|at:.12
w4|Muschelschliff|2|at:.15,cr:.05
w5|Salzgehärteter Stahl|2|at:.19
w6|Harpunenspitze|2|at:.12,erst:.6
w7|Zahn eines Wals|3|at:.22,ls:.06
w8|Gewitterdraht|3|at:.16,as:.13
w9|Kielbrecher|3|at:.28
w10|Nadel, die nach unten zeigt|4|at:.28,cr:.15
w11|Die letzte Welle|4|at:.25,sk:.35
w12|Kette des Hafenkönigs|4|at:.3,gift:.22
r1|Segeltuchwams|1|hp:.1
r2|Taugeflecht|1|hp:.07,ar:6
r3|Plankenpanzer|1|hp:.12
r4|Krebsschale|2|hp:.12,ar:12
r5|Lotsenmantel|2|hp:.16,sp:.07
r6|Austernkette|2|hp:.15,ar:7
r7|Rippe des Leviathans|3|hp:.23,ar:12
r8|Rochenhaut|3|hp:.18,th:.18
r9|Nebeltuch|3|hp:.17,schutz:.3
r10|Platte aus der Tiefe|4|hp:.32,ar:20
r11|Kleid der ertrunkenen Braut|4|hp:.24,rev:1
r12|Haut aus Perlmutt|4|hp:.26,ls:.06,ar:8
z1|Münze mit Loch|1|at:.05,hp:.05
z2|Möwenfeder|1|sp:.08,hp:.03
z3|Knotenschnur|1|ar:9
z4|Signalpfeife|2|ch:.16
z5|Seeglas|2|cr:.09
z6|Brotbeutel des Smutje|2|n:1
z7|Sextant|3|ra:.15,at:.09
z8|Trommel der Rudermeisterin|3|as:.13
z9|Flaschenpost|3|start:.5
z10|Auge des Sturms|4|ch:.35
z11|Ein einzelner Schuh|4|last:.9,hp:.1
z12|Krone aus Treibgut|4|n:2,at:.08`.split('\n').map(l=>{const[id,n,s,b]=l.split('|');return{id,n,s:+s,p:id[0],b:Object.fromEntries(b.split(',').map(x=>{const[k,v]=x.split(':');return[k,+v]}))}});
export const I=Object.fromEntries(IT.map(i=>[i.id,i]));
export const PN={w:'Waffe',r:'Rüstung',z:'Zeichen'},RN=['Gewöhnlich','Selten','Episch','Legendär','Mythisch'],RF=['#56b870','#4a96ea','#a765e6','#f2b135','#f0483a'],SN=['',...RN],SF=['',...RF];
const pc=v=>(v>0?'+':'')+Math.round(v*100)+' %';
export const BT={hp:v=>pc(v)+' Leben',at:v=>pc(v)+' Angriff',ar:v=>'+'+Math.round(v)+' Rüstung',sp:v=>pc(v)+' Tempo',ra:v=>pc(v)+' Reichweite',as:v=>pc(v)+' Schlagtempo',cr:v=>pc(v)+' kritische Treffer',ls:v=>'Heilt '+Math.round(v*100)+' % des Schadens',th:v=>'Wirft '+Math.round(v*100)+' % Nahschaden zurück',ch:v=>'Fähigkeit lädt '+Math.round(v*100)+' % schneller',sk:v=>pc(v)+' Fähigkeitsschaden',erst:v=>'Erster Schlag '+pc(v),last:v=>'Letzte drei kämpfen '+pc(v),gift:v=>'Gegner bluten nach',schutz:v=>Math.round(v*100)+' % weniger Geschossschaden',rev:()=>'Held steht einmal wieder auf',start:v=>'Fähigkeit startet '+Math.round((.25+v)*100)+' % geladen',n:v=>'+'+v+' Krieger',zorn:v=>'Verwundet '+pc(v)+' Angriff'};
export const sch=l=>1+.1*l;
export const ibon=(id,l)=>{const o={};for(const[k,v]of Object.entries(I[id].b))o[k]=['hp','at','ar'].includes(k)?v*sch(l):v;return o};
// Drill ab Stufe 10, 20, 30
const D1={inf:[['Schildwall',{ar:18}],['Vorstoß',{sp:.12,at:.08}]],zwei:[['Schwere Hände',{at:.14}],['Dickschädel',{hp:.14}]],speer:[['Volle Reihe',{n:1}],['Lange Schäfte',{at:.12}]],zweikl:[['Blutrausch',{zorn:.45}],['Leichte Füße',{sp:.15,cr:.05}]],reit:[['Keil',{erst:1}],['Harnisch',{ar:20}]],fern:[['Weiter Zug',{ra:.15}],['Schnelle Hand',{as:.13}]],magie:[['Zorn',{sk:.22}],['Ruhe',{ch:.2}]],heil:[['Ruhige Hand',{as:.14}],['Gebet',{ch:.2}]]};
export const drill=k=>[D1[k],[['Veteranen',{hp:.12}],['Schleifstein',{at:.12}]],[['Zweiter Atem',{ch:.22}],['Eid',{last:.6,ar:10}]]];
export const RS=[1,2,4,6],SP=[25,40,70,130,220],scK=(s,l)=>Math.round([0,12,26,55,110][s]*(1+l*.55)),bauK=[0,60,200,600,1800];
// Sechs Gebiete mit je 16 Orten
export const K=16,N=96,gi=i=>Math.min(5,i>>4);
export const G=[
{n:'Strandlinie',r:'sahrun',boss:'S2',um:'morgen',o:['Letzte Boje','Muschelfeld','Flutmarke','Der gestrandete Wal','Dünenpass','Zollposten','Trockene Rinne','Salzwaage','Reusengrund','Brunnenwacht','Karawanenplatz','Das leere Boot','Scherbenbank','Zelt der Tänzerin','Weiße Düne','Khaleshs Furt']},
{n:'Frostkante',r:'hjorn',boss:'H3',um:'frost',o:['Blaues Eis','Schollenfeld','Fischerhütten','Das Lied im Eis','Nordwehe','Schildfeld','Windkehle','Rabenfels','Packeis','Elchweide','Firngrat','Die eingefrorene Kogge','Grimmbach','Brannocs Feuer','Langer Schatten','Torvalds Höhe']},
{n:'Säulenfeld',r:'dorvane',boss:'D1',um:'mittag',o:['Straße der Siegel','Gestürzter Tempel','Theaterruine','Die Zählerin','Bronzetor','Arena','Markt ohne Dach','Aquädukt','Gärten von Dor','Kaserne','Rennbahn','Der Münzbrunnen','Triumphbogen','Palastwache','Thronstraße','Ismaras Thron']},
{n:'Roter Graben',r:'tairen',boss:'T1',um:'abend',o:['Korallenwald','Rote Treppe','Papierdrachen','Der Glockenstein','Nebelbrücke','Schützennest','Teehaus','Hundert Spieße','Bambusschlucht','Klosterhof','Laternenpfad','Der Schrein','Klingenprobe','Kloster im Fels','Krähennest','Tempeltor']},
{n:'Alter Hafen',r:'varholm',boss:'V3',um:'sturm',o:['Versunkene Mole','Kranwerk','Netzlager','Das Logbuch','Ankerplatz','Regenkammer','Werft','Pulverturm','Zollhaus','Kettentor','Speicherstadt','Der Leuchtturm','Seemauer','Königskai','Sturmtor','Graulichts Wache']},
{n:'Der Grund',r:'versunken',boss:'X1',um:'tiefe',o:['Schwarzes Ufer','Laternenfeld','Kielgasse','Die Mannschaftsliste','Singendes Netz','Siebte Rippe','Tangwald','Sog','Kanonenriff','Wrackfriedhof','Stille Tiefe','Das Perlentor','Knochenbank','Admiralsdeck','Letztes Licht','Thron der Flut']}];
// Begegnungen ohne Kampf
export const ER=[
{t:'Ein verlassenes Lager. Das Feuer brennt noch.',a:['Durchsuchen',{ei:60}],b:['Wache halten',{pe:30}]},
{t:'Ein Ruderboot liegt kieloben im Sand.',a:['Umdrehen',{it:1,p:'w'}],b:['Planken nehmen',{ei:90}]},
{t:'Unter dem Eis liegt etwas.',a:['Aufhacken',{it:2,p:'r'}],b:['Weiterziehen',{sa:1500}]},
{t:'Ein Handelsschiff, seit Jahren im Eis.',a:['Frachtraum',{ei:220}],b:['Kapitänskajüte',{ki:'h'}]},
{t:'Eine alte Frau bewacht eine Bronzeplatte.',a:['Mit ihr reden',{pe:50}],b:['Platte heben',{ei:380}]},
{t:'Im Brunnen glitzern Münzen.',a:['Hineinsteigen',{sa:6000}],b:['Selbst etwas hineinwerfen',{ki:'h'}]},
{t:'Opfergaben liegen um den Stein.',a:['Salz nehmen',{sa:11000}],b:['Zeichen nehmen',{it:3,p:'z'}]},
{t:'Der Schrein nimmt, oder er gibt.',a:['Waffe nehmen',{it:3,p:'w'}],b:['Verneigen',{ki:'e'}]},
{t:'In der Kajüte stehen ein Schrank und eine Kiste.',a:['Schrank öffnen',{pe:90}],b:['Kiste öffnen',{ki:'e'}]},
{t:'Das Leuchtfeuer ist erloschen.',a:['Wieder anzünden',{pe:110}],b:['Das Öl mitnehmen',{sa:60000}]},
{t:'Ein Ertrunkener bietet einen Tausch an.',a:['Rüstung wählen',{it:4,p:'r'}],b:['Perlen wählen',{pe:150}]},
{t:'Hinter dem Tor liegt der letzte Schatz.',a:['Waffe nehmen',{it:4,p:'w'}],b:['Truhe nehmen',{ki:'k'}]}];
export const erI=i=>gi(i)*2+(i%K>7?1:0);
export const typ=i=>{const j=i%K;return j===3||j===11?'er':j===15?'boss':j===5||j===9||j===13?'elite':'k'};
const rn=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Gegner: Stufe und Sterne entlang der Strecke
const EP=[[0,1.2],[4,3],[9,5],[15,8.3],[24,12.3],[31,16.3],[40,20.3],[47,24.4],[56,29],[63,33.5],[72,38.5],[79,43.5],[88,49.5],[95,56]];
export const EL=[...Array(N)].map((_,i)=>{const k=EP.findIndex(p=>p[0]>=i);if(EP[k][0]===i)return EP[k][1];const a=EP[k-1],b=EP[k];return +(a[1]+(b[1]-a[1])*(i-a[0])/(b[0]-a[0])).toFixed(1)});
export const ER_=i=>Math.min(4,Math.floor((i+4)/22));
export const plaetze=o=>Math.min(8,3+Math.floor(o/18));
const FR={inf:0,speer:0,zwei:0,zweikl:1,reit:1,fern:2,magie:2,heil:2};
// e: Kraftstufe. Was über Stufe 1000 hinausgeht, steckt als Zuschlag in Leben und Angriff.
export function stelle(ids,e,x={}){const lv=stufe(e),mehr=e>EMAX?(1+.1*(e-1))/(1+.1*(EMAX-1))-1:0,u={},A=[];const R=rn(x.seed||1);for(const z of ids){const id=z.id||z,k=H[id].k;let c=FR[k],o=c===0?[1,2,0,3]:c===2?[1,2,0,3]:[0,3,1,2];if(R()<.5)o=[...o].reverse().map(v=>v);let p=null;for(const cc of[c,c===1?0:1,c===2?0:2,0,1,2]){for(const r of o)if(!u[cc+','+r]){p=[cc,r];break}if(p)break}if(!p)break;u[p.join()]=1;A.push({id,k,lv,rk:x.rk||0,m:z.id?1.1:1.22,col:p[0],row:p[1],capt:1,...(mehr?{b:{hp:mehr,at:mehr}}:{}),...(z.id?z:{})})}return A}
export function feind(i,lv,rk,mn=0){const g=gi(i),j=i%K,R0=rn(i*977+13),re=HE.filter(h=>h.r===G[g].r&&h.id!==G[g].boss).map(h=>h.id),an=HE.filter(h=>h.r!==G[g].r&&h.r!=='versunken').map(h=>h.id),n=Math.max(mn,i<2?2:plaetze(i)),t=typ(i),L=[];
 if(t==='boss')L.push({id:G[g].boss,capt:0,boss:1});if(t==='elite')L.push({id:re[((j-5)/4+g)%re.length],capt:0});if(t==='boss'&&g>1)L.push({id:re[g%re.length],capt:0});if(g>3&&j>8)L.push({id:re[(j+1)%re.length],capt:0});
 const pool=[...re,G[g].boss];while(L.length<n){const id=R0()<(g===5?1:.72)?pool[R0()*pool.length|0]:(R0()<.25&&g>0?['X1','X3','X2'][R0()*3|0]:an[R0()*an.length|0]);if(L.filter(x=>(x.id||x)===id).length<2)L.push(id)}
 return stelle(L,lv??EL[i]??1,{seed:i+3,rk:rk??ER_(i)})}
export function abgrund(t){const R0=rn(t*7919+5),n=Math.min(8,3+Math.floor(t/4)),L=[],all=HE.map(h=>h.id);if(t%5===0)L.push({id:all[(t/5*7)%all.length|0],capt:0,boss:1});while(L.length<n){const id=all[R0()*all.length|0];if(!L.some(x=>(x.id||x)===id))L.push(t>10&&R0()<.25?{id,capt:0}:id)}return stelle(L,3+t*1.15+Math.pow(t,1.35)*.12,{seed:t,rk:Math.min(4,Math.floor(t/9))})}
export const sold=i=>Math.round(52*Math.pow(1.05,i)),eisen=i=>Math.round(7*Math.pow(1.034,i));
export const sr=g=>[[1,2],[1,2],[2,3],[2,3],[3,4],[3,4]][g];
// Kisten: Preis in Perlen, Chancen je Seltenheit. Jede zehnte Königskiste enthält sicher legendär oder besser.
export const KI={h:{n:'Holzkiste',p:60,c:[.70,.25,.045,.005,0]},e:{n:'Eisenkiste',p:160,c:[.30,.44,.21,.045,.005]},k:{n:'Königskiste',p:420,c:[0,.36,.43,.17,.04]}};
export const wuerfel=(k,r,sicher)=>{const c=KI[k].c;if(sicher)return r<.2?4:3;let a=0;for(let i=4;i>=0;i--){a+=c[i];if(r<a)return i}return c.findIndex(x=>x>0)};
// Erfolge: id, Name, Bedingung, Perlen, Prüfung
const hoch=s=>Math.max(0,...Object.values(s.h).map(h=>h.l));
export const ERF=[['e1','Erster Schritt','Einen Ort gewinnen',15,s=>s.ort>=1],['e2','Unter der Linie','Strandlinie durchqueren',40,s=>s.ort>=16],['e3','Kalte Füße','Frostkante durchqueren',50,s=>s.ort>=32],['e4','Älter als Schiffe','Säulenfeld durchqueren',60,s=>s.ort>=48],['e5','Wer nicht redet','Roten Graben durchqueren',70,s=>s.ort>=64],['e6','Verkauft','Alten Hafen durchqueren',80,s=>s.ort>=80],['e7','Ganz unten','Den Grund erreichen',150,s=>s.ort>=96||s.flut>0],['e8','Acht Banner','Acht Helden anführen',40,s=>Object.keys(s.h).length>=8],['e9','Volles Deck',`Alle ${HE.length} Helden`,200,s=>Object.keys(s.h).length>=HE.length],['e10','Geschliffen','Ein Teil auf +10',50,s=>Object.values(s.it).some(l=>l>=10)],['e11','Sammlung','24 Ausrüstungsteile',60,s=>Object.keys(s.it).length>=24],['e12','Unberührt','Gewinnen ohne einen Gefallenen',30,s=>s.z.rein>0],['e13','Kurzer Prozess','Sieg in unter 15 Sekunden',30,s=>s.z.blitz>0],['e14','Eine Farbe','Mit vier Trupps eines Reichs gewinnen',40,s=>s.z.farbe>0],['e15','Haarscharf','Mit weniger als 10 % Leben gewinnen',40,s=>s.z.knapp>0],['e16','Ebene zehn','Abgrund, Ebene 10',50,s=>s.ab>=10],['e17','Ebene fünfzig','Abgrund, Ebene 50',200,s=>s.ab>=50],['e18','Gute Feinde','Zehn Rivalen schlagen',60,s=>s.z.riv>=10],['e19','Neue Farben','Ein Held trägt das Indigobanner',60,s=>hoch(s)>250],['e20','Gezeiten','Das Meer zurückkehren lassen',150,s=>s.flut>=1],['e21','Purpur','Ein Held trägt das Purpurbanner',120,s=>hoch(s)>500],['e22','Glut','Ein Held trägt das Glutbanner',250,s=>hoch(s)>750],['e23','Tausend','Ein Held auf Stufe 1000',600,s=>hoch(s)>=1000],['e24','Alter Hase','Spielerstufe 100',100,s=>s.pl>=100],['e25','Legende der Küste','Spielerstufe 250',200,s=>s.pl>=250],['e26','König der Ebbe','Spielerstufe 500',800,s=>s.pl>=500]];
export const QP=15,TAG=[['t1','Gewinne 5 Kämpfe',5,'sieg'],['t2','Verbessere einen Helden 3 Mal',3,'lv'],['t3','Löse 10 Ults selbst aus',10,'cast'],['t4','Verbessere Ausrüstung',1,'sc'],['t5','Starte eine Expedition',1,'str'],['t6','Kämpfe im Endlosmodus',1,'abk']];
export const SETS=[{n:'Strandgut',t:['w2','r1','z1'],b:{hp:.06,at:.06}},{n:'Küstenwache',t:['w3','r3','z3'],b:{ar:24}},{n:'Walfang',t:['w7','r7','z6'],b:{ls:.06,hp:.1}},{n:'Sturmfront',t:['w8','r9','z8'],b:{as:.1,sp:.08}},{n:'Hafenkönig',t:['w12','r10','z12'],b:{at:.16,hp:.16}},{n:'Die Ertrunkenen',t:['w11','r11','z11'],b:{sk:.3,ch:.2}}];
export const setB=(x,n)=>{const o={};for(const k in x.b)o[k]=x.b[k]*(n>2?1:.5);return o};
export const bonus=(h,s)=>{const o={};const add=b=>{for(const k in b)o[k]=(o[k]||0)+b[k]};for(const p of['gw','gr','gz'])if(h[p]&&s.it[h[p]]!=null)add(ibon(h[p],s.it[h[p]]));const D=drill(H[h.id].k);(h.d||[]).forEach((v,i)=>{if(v)add(D[i][v-1][1])});for(const x of SETS){const n=x.t.filter(i=>(h.gw===i||h.gr===i||h.gz===i)&&s.it[i]!=null).length;if(n>1)add(setB(x,n))}if(s.flut)add({hp:.06*s.flut,at:.06*s.flut});const bn=band(h.l||1);if(bn)add({hp:BB*bn,at:BB*bn});return o};
// Verbündete: stehen alle Genannten im selben Heer, bekommt jeder von ihnen den Bonus
export const VB=[['Die Seemauer',['V1','V2','V5'],{hp:.12},'+12 % Leben'],['Über die Reling',['V6','X3'],{at:.12},'+12 % Angriff'],['Salz und Wasser',['S2','S6'],{hp:.08,sp:.08},'+8 % Leben und Tempo'],['Zwei Schützen, ein Ziel',['V4','S5'],{cr:.12},'+12 % kritische Treffer'],['Kinder des Nordens',['H1','H2','H5'],{at:.12},'+12 % Angriff'],['Unter dem Nordlicht',['H4','H6'],{sk:.2},'+20 % Wirkung der Fähigkeiten'],['Die letzte Stufe',['T1','T5'],{as:.1},'+10 % Schlagtempo'],['Klostermauer',['T3','T4','T6'],{ar:22},'+22 Rüstung'],['Der Hofstaat',['D1','D5'],{hp:.1},'+10 % Leben'],['Offene Wette',['D3','D4','S1'],{at:.12},'+12 % Angriff'],['Vermessene Siege',['D2','D6'],{at:.08,ar:10},'+8 % Angriff, +10 Rüstung'],['Die alte Mannschaft',['X1','X2','X3'],{at:.12},'+12 % Angriff'],['Unter dem Kiel',['X5','X6'],{ch:.15},'Fähigkeiten laden 15 % schneller'],['Sturmreiter',['V3','H3','X4'],{erst:.5},'+50 % beim ersten Treffer'],['Feuer und Laterne',['S4','V5'],{ch:.12},'Fähigkeiten laden 12 % schneller']];
export function verbuendet(L){const mit=L.map(()=>[]),V=[];VB.forEach((v,x)=>{const I=v[1].map(id=>L.findIndex(t=>t.id===id&&!t.capt));if(I.every(i=>i>=0)){V.push(x);for(const i of I)mit[i].push(v[2])}});
 return{V,L:L.map((t,i)=>{if(!mit[i].length)return t;const b={...t.b};for(const x of mit[i])for(const k in x)b[k]=(b[k]||0)+x[k];return{...t,b}})}}
// Regel eines Modus auf ein Heer legen: r = {k:[Klassen], b:{Bonus}}
export const mitRegel=(L,r)=>r?.b?L.map(t=>r.k&&!r.k.includes(t.k)?t:(b=>{for(const k in r.b)b[k]=(b[k]||0)+r.b[k];return{...t,b}})({...t.b})):L;
export const trupp=(s,id,col,row)=>{const h=s.h[id];return{id,k:H[id].k,lv:h.l,rk:Math.min(4,h.k||0),col,row,b:bonus({...h,id},s)}};
export{HE,R,KL,kraft,SEL,mann,rkm};
