// Stufen. Helden gehen bis 1000, Spieler bis 500. Intern rechnet die Balance mit der Kraftstufe e (früher 1 bis 60),
// angezeigt wird die feine Stufe L. Anfangs bringt jede Stufe viel, oben wird es ein langer Weg.
export const SMAX=1000,PMAX=500,BREIT=250;
const C=.17;export const ausE=e=>1+(e-1)+C*(e-1)**2,zuE=L=>1+(Math.sqrt(1+4*C*(L-1))-1)/(2*C),EMAX=zuE(SMAX);
export const stufe=e=>Math.max(1,Math.min(SMAX,Math.round(ausE(e))));
export const lvK=L=>{const e=zuE(L);return Math.max(8,Math.round(16*Math.pow(e,1.5)/(1+2*C*(e-1))*Math.max(1,L/500)**3))};
export const lvSum=(a,b)=>{let n=0;for(let l=a;l<b;l++)n+=lvK(l);return n};
// Vier Banner zu je 250 Stufen. Jedes neue Banner macht den Trupp dauerhaft stärker.
export const band=L=>Math.min(3,Math.floor((L-1)/BREIT)),BN=['Petrolbanner','Indigobanner','Purpurbanner','Glutbanner'],BF=['#0c7483','#4a3cc4','#ad1a68','#c4540a'],BB=.06;
export const TS=[25,80,170];
// Spielerstufe: deckelt die Helden auf das Doppelte, hebt Beute und Lager
export const hMax=P=>Math.min(SMAX,2*P+10),beute=P=>1+.002*(P-1),lager=P=>10+Math.floor(P/50);
// EP-Kurve aus dem Bot-Lauf: am Ende der Strecke etwa Stufe 250, danach wird jede Stufe deutlich teurer
export const epK=P=>Math.round((100+10*P)*Math.max(1,P/250)**4/10)*10;
export const epW=(i,flut=0)=>Math.round(20*1.053**(i+20*Math.min(5,flut)));
const PP=[1,11,33,68,123,168,231];export const platzP=o=>{const k=Math.min(5,o>>4);return Math.round(PP[k]+(PP[k+1]-PP[k])*Math.min(1,(o-k*16)/16))};
export const pBand=P=>Math.min(3,Math.floor((P-1)/125));
// Belohnungsleiste: jede Spielerstufe gibt etwas, runde Stufen geben Kisten
const pi=l=>Math.min(95,l/266*95);
export const lohnP=l=>l>=PMAX?{ki:'k',kn:5,pe:1000}:l%100===0?{ki:'k',kn:2,pe:150}:l%50===0?{ki:'k'}:l%25===0?{ki:'e',pe:30}:l%20===10?{ki:'h'}:l%5===0?{pe:(l%10?10:20)+Math.floor(l/50)*2}:l%2?{sa:Math.round(52*1.05**pi(l)*2.5/10)*10}:{ei:Math.round(7*1.034**pi(l)*3)};
export const TN=['Landratte','Strandläufer','Netzflicker','Leichtmatrose','Matrose','Lotgänger','Steuermaat','Bootsmann','Obermaat','Lotse','Steuermann','Navigator','Kapitän','Freibeuter','Kommodore','Flottenkapitän','Konteradmiral','Vizeadmiral','Admiral','Großadmiral','König der Ebbe'],titel=P=>TN[Math.floor(P/25)];
