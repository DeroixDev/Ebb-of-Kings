// Kampfkern ohne Grafik: fester Takt 1/30 s, eigener Zufall. Läuft gleich im Spiel und im Balance-Test.
export const DT=typeof process!=="undefined"&&process.env?.GROB?1/14:1/30;
export const KL={
 inf:{n:4,hp:159,at:12.2,ar:55,ra:1.35,sp:2.5,cd:1.15,c:5,g:'zweikl'},
 zwei:{n:4,hp:159,at:25.1,ar:24,ra:1.6,sp:2.6,cd:1.5,c:4,g:'inf'},
 speer:{n:4,hp:170,at:21.3,ar:34,ra:2.2,sp:2.4,cd:1.3,c:5,g:'reit'},
 zweikl:{n:4,hp:149,at:15.4,ar:20,ra:1.35,sp:3.3,cd:.85,c:4,g:'magie'},
 reit:{n:2,hp:168,at:22.8,ar:34,ra:2.5,sp:6,cd:1.4,c:3,big:1,g:'fern'},
 fern:{n:4,hp:86,at:18.9,ar:8,ra:15,sp:2.2,cd:1.9,c:4,f:1,g:'zwei'},
 magie:{n:2,hp:83,at:23.3,ar:8,ra:12,sp:2.1,cd:2.3,c:3,f:2,g:'speer'},
 // Heiler: außerhalb des Kreises. Jeder Angriff heilt zugleich den Schwächsten in der Nähe
 heil:{n:2,hp:104,at:14,ar:14,ra:11,sp:2.2,cd:2,c:3,f:2,heil:1.35}};
export const KB={inf:1.46,zwei:1.25,speer:1.25,zweikl:1.25,reit:1.25,fern:2.3,magie:2.3};export const grow=L=>1+(Math.sqrt(1+.68*(L-1))-1)/3.4;
// Seltenheit: 0 gewöhnlich, 1 selten, 2 episch, 3 legendär, 4 mythisch
export const SEL={V4:0,H1:0,T2:0,S3:0,D3:0,V1:1,V2:1,H2:1,D4:1,X4:1,S1:2,T4:2,D2:2,H4:2,X3:2,T3:2,S2:3,H3:3,V3:3,S4:3,X2:3,X1:4,D1:4,T1:4,V6:0,S5:0,H5:1,D5:1,T6:1,X5:2,V5:2,D6:2,T5:3,H6:3,S6:3,X6:4},SM=[1,1.05,1.1,1.16,1.23];
const ohne=typeof process!=="undefined"&&process.env?.NOSEL,sm=id=>ohne?1:SM[SEL[id]??0];
// Truppgröße wächst mit jedem Stern: vier Mann mehr, bei Reitern und Beschwörern zwei
export const mann=(k,rk=0,x=0)=>KL[k].n*(Math.min(4,rk)+1)+(x?Math.max(1,Math.round(x*KL[k].n/4)):0),rkm=rk=>1+.03*Math.min(4,rk||0);
// Feste Feinabstimmung je Held aus dem Balance-Lauf
export const TUNE={X2:1.008,X3:0.949,T2:0.993,X4:1.04,T3:0.941,H3:1.082,H4:1.093,D4:1.05,H2:0.978,D1:0.863,V4:1.051,V3:0.988,S4:0.972,D2:0.966,V1:1.006,V2:1.042,S1:0.943,S3:0.948,S2:0.972,H1:0.983,T1:0.969,T4:1.003,X1:0.979,D3:1.068,V5:0.869,D5:0.97,H5:1.06,S6:0.897,X6:0.91,T6:0.965,D6:1.15,T5:1.045,S5:1.089,X5:1.145,H6:1.095,V6:0.915};
export const cell=(side,col,row)=>({x:(side?1:-1)*(5+col*5),z:(row-1.5)*5.1+.3});
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// heer: [{id,k(lasse),lv,rk,col,row,b(onus)}]
export function create(A,B,seed=1,opt={}){const S={U:[],Q:[],Z:[],P:[],ev:[],t:0,r:rng(seed),win:0,dmg:[0,0],auto:[!!opt.auto,true],heil:opt.heil??1,T:opt.T||90,eil:opt.eil,opt};
 [A,B].forEach((H,side)=>H.forEach(h=>add(S,h,side)));if(opt.wagen)wagen(S,opt.wagen);S.seed=seed;S.hp0=[0,1].map(s=>S.U.reduce((a,u)=>a+(u.side===s&&!u.wag?u.mx:0),0));return S}
export function add(S,h,side){const k=KL[h.k],b=h.b||{},m=grow(h.lv)*rkm(h.rk)*(h.m||1)*(TUNE[h.id]||1)*sm(h.id),p=cell(side,h.col,h.row),a=side?-1.5708:1.5708;
 const st={hp:k.hp*m*(1+(b.hp||0)),at:k.at*m*(1+(b.at||0)),ar:k.ar+(b.ar||0),sp:k.sp*(1+(b.sp||0)),ra:k.ra*(1+(k.f?(b.ra||0):0)),cd:k.cd/(1+(b.as||0)),cr:.05+(b.cr||0),ls:b.ls||0,th:b.th||0,ch:h.capt?0:1+(b.ch||0),sk:1+(b.sk||0),erst:b.erst||0,wacht:b.wacht||0,last:b.last||0,gift:b.gift||0,schutz:b.schutz||0,zorn:b.zorn||0};
 const q={i:S.Q.length,id:h.id,k:h.k,K:k,side,lv:h.lv,rk:h.rk||0,st,capt:h.capt,boss:h.boss,ch:h.capt?0:.25+(b.start||0),d:0,tk:0,u:[],cast:0};const n=h.solo?0:h.rest?h.rest.n:mann(h.k,h.rk,b.n||0),c=k.big?(n<=4?n:n<=6?3:4):n<=5?n:n<=9?4:n<=15?5:6,gap=k.big?1.4:.9,rg=k.big?2.2:.95;
 const mk=(hero,f,d)=>{const u={i:S.U.length,q,side,hero,k,x:p.x+Math.sin(a)*d+Math.cos(a)*f+(S.r()-.5)*.14,z:p.z+Math.cos(a)*d-Math.sin(a)*f+(S.r()-.5)*.14,a,hp:st.hp*(hero?(h.capt?2.4:h.boss?9:4.2):1),vx:0,vz:0,ph:S.r()*6,am:0,at:-1,cd:S.r()*k.cd,fall:0,sd:S.r(),hit:0,tg:null,tt:S.r()*.4,s:hero?(h.boss?1.55:h.capt?1.12:k.big?1.1:1.2):.95+S.r()*.09,slow:0,stun:0,hast:0,vul:0,arm:0,inv:0,blind:0,brn:0,dash:null,n:0,rev:hero&&b.rev?1:0};u.mx=u.hp;S.U.push(u);q.u.push(u);return u};
 for(let i=0;i<n;i++){const r=Math.floor(i/c),f=i%c-(Math.min(c,n-r*c)-1)/2;mk(0,f*gap,-r*rg-(k.f?0:.9))}q.h=mk(1,0,k.f?1.2:.5);q.n0=h.solo?0:mann(h.k,h.rk,b.n||0);if(h.rest)q.h.hp*=h.rest.hp;if(h.von===1){for(const u of q.u)u.x=-u.x-12;for(const u of q.u)u.a=1.5708}S.Q.push(q);return q}
// Wagen im Geleitzug: gehört zu uns, kämpft nicht, rollt weiter, solange nichts im Weg steht
const WK={hp:1,at:0,ar:40,ra:0,sp:1.15,cd:9,c:1,big:1};
function wagen(S,w){const q={i:S.Q.length,id:'WG',k:'wagen',K:WK,side:0,lv:1,st:{hp:w.hp,at:0,ar:40,sp:1.15,ra:0,cd:9,cr:0,ls:0,th:0,ch:0,sk:1},capt:1,ch:0,d:0,tk:0,u:[],cast:0,wag:1};const u={i:S.U.length,q,side:0,hero:0,k:WK,x:-8,z:.3,vx:0,vz:0,a:1.5708,hp:w.hp,mx:w.hp,ph:0,am:0,at:-1,cd:9,fall:0,sd:.5,hit:0,tg:null,tt:9,s:1.5,slow:0,stun:0,hast:0,vul:0,arm:0,inv:0,blind:0,brn:0,dash:null,n:0,rev:0,wag:1};q.h=u;q.u.push(u);S.U.push(u);S.Q.push(q);S.wag=u}
const D2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2,al=u=>u.hp>0;
const foes=(S,s)=>S.U.filter(u=>u.side!==s&&u.hp>0),mates=(S,s)=>S.U.filter(u=>u.side===s&&u.hp>0);
const inR=(L,x,z,r)=>L.filter(u=>(u.x-x)**2+(u.z-z)**2<r*r);
const inL=(L,x,z,a,len,w)=>{const sx=Math.sin(a),cz=Math.cos(a);return L.filter(u=>{const dx=u.x-x,dz=u.z-z,f=dx*sx+dz*cz,g=Math.abs(dx*cz-dz*sx);return f>-.5&&f<len&&g<w})};
const ballung=(S,s,r)=>{let b=null,bn=-1;const F=foes(S,s);for(const u of F){let n=0;for(const o of F)if(D2(u,o)<r*r)n++;if(n>bn){bn=n;b=u}}return b||{x:0,z:0}};
const push=(u,x,z,f)=>{const dx=u.x-x,dz=u.z-z,d=Math.hypot(dx,dz)||1,g=u.k.big?.5:u.arm>0?.35:1;u.vx+=dx/d*f*g;u.vz+=dz/d*f*g};
export function hurt(S,o,d,q,o2={}){if(o.hp<=0||o.inv>0)return 0;const s=o.q.st;if(o2.von){if(q.K.g===o.q.k)d*=KB[q.k];if(q.k==='speer'&&q.tor>0&&o.k.big)d*=2.2;if(o2.von.blind>0&&S.r()<.5){S.ev.push(['fehl',o]);return 0}if(s.schutz&&o2.fern)d*=1-s.schutz;if(S.r()<q.st.cr){d*=1.8;o2.kr=1}}
 if(o.vul>0)d*=1.33;const ar=(s.ar+(o.arm>0?60:0))*(o2.brech?.4:1);d*=100/(100+ar)*(.92+S.r()*.16);o.hp-=d;o.hit=1;S.dmg[q.side]+=d;q.d+=d;o.q.ch=Math.min(1,o.q.ch+d/o.mx*.012*s.ch);
 if(o2.von){const ls=q.st.ls+(q.saug>0?.22:0);if(ls)o2.von.hp=Math.min(o2.von.mx,o2.von.hp+d*ls*S.heil);const th=s.th+(o.q.tor>0?.5:0);if(th&&!o2.fern){o2.von.hp-=d*th;if(o2.von.hp<=0)tot(S,o2.von,o.q)}if(q.st.gift)o.brn=Math.max(o.brn,2),o.bq=q,o.bd=q.st.at*q.st.gift}
 if(o.hero||o2.gross||o2.kr)S.ev.push(['zahl',o,d,o2.kr?1:0]);if(o.hp<=0)tot(S,o,q);return d}
function tot(S,o,q){if(o.rev){o.rev=0;o.hp=o.mx*.45;o.inv=1.2;S.ev.push(['auf',o]);return}o.hp=0;o.fall=.001;q.tk++;{const h=q.h,d=Math.hypot(o.x-h.x,o.z-h.z)||1,w=q.K.big?7:q.k==='zwei'?4.5:q.k==='magie'?3.5:2;o.fx=(o.x-h.x)/d*w+(q.side?-1:1)*w*.5;o.fz=(o.z-h.z)/d*w*.7}q.ch=Math.min(1,q.ch+.03*q.st.ch);S.ev.push(['tod',o]);if(o.hero){S.ev.push(['held',o]);if(!o.side&&!S.f1)S.f1=[o.q.id,S.t]}}
const heal=(S,u,f)=>{if(u.wag)return;const v=Math.min(u.mx-u.hp,u.mx*f)*S.heil;if(v>0){u.hp+=v;S.ev.push(['heil',u])}};
const zone=(S,q,x,z,r,t,int,d,art,o={})=>S.Z.push({q,side:q.side,x,z,r,t,int,c:0,d,art,...o});
const sturm=(S,q,m,t,d,o={})=>{for(const u of q.u)if(al(u)){const T=u.tg||{x:u.x+(q.side?-8:8),z:u.z};const a=Math.atan2(T.x-u.x,T.z-u.z);u.a=a;u.dash={a,v:m,t,d,h:new Set(),...o}}};
const ziel=q=>q.h.tg&&al(q.h.tg)?q.h.tg:null;
// Jede Fähigkeit ist ein eigener Ablauf. a = Angriff des Trupps, h = Held
export const SK={
V1(S,q,a,h){for(const o of inR(foes(S,q.side),h.x,h.z,4)){hurt(S,o,a*3,q,{gross:1});push(o,h.x,h.z,8)}for(const u of inR(mates(S,q.side),h.x,h.z,5))u.arm=6;S.ev.push(['welle',h.x,h.z,4.4,'#9cc4ff'])},
V2(S,q,a,h){for(const o of inR(foes(S,q.side),h.x,h.z,4.6)){hurt(S,o,a*2.3,q,{gross:1});push(o,h.x,h.z,12);o.stun=Math.max(o.stun,.7)}S.ev.push(['wirbel',h,1,3.2])},
V3(S,q,a){sturm(S,q,15,1.05,a*1.6);S.ev.push(['sturm',q])},
V4(S,q,a,h){const t=ballung(S,q.side,2),w=Math.atan2(t.x-h.x,t.z-h.z);h.a=w;for(const o of inL(foes(S,q.side),h.x,h.z,w,26,1))hurt(S,o,a*8,q,{gross:1,brech:1});S.ev.push(['strahl',h.x,h.z,w,26,'#fff0c8',.5])},
S1(S,q,a,h){h.inv=4;zone(S,q,h.x,h.z,2.9,4,.35,a*1.0,'klingen',{f:h});S.ev.push(['wirbel',h,4,2.6])},
S2(S,q,a,h){const t=ballung(S,q.side,4.5);zone(S,q,t.x,t.z,5.2,6,.5,a*.14,'staub',{blind:.7});S.ev.push(['staub',t.x,t.z,5.2,6])},
S3(S,q,a,h){const t=ziel(q)||ballung(S,q.side,3),w=Math.atan2(t.x-h.x,t.z-h.z);for(const o of inL(foes(S,q.side),h.x,h.z,w,10.5,1.9)){hurt(S,o,a*3.2,q,{gross:1});o.brn=4;o.bq=q;o.bd=a*.35}S.ev.push(['glas',h.x,h.z,w,10.5,'#aef2ea'])},
S4(S,q,a){const t=ballung(S,q.side,3.8);zone(S,q,t.x,t.z,4,3,.3,a*.62,'sonne');S.ev.push(['sonne',t.x,t.z,4,3])},
H1(S,q,a,h){const t=ballung(S,q.side,2.5),w=Math.atan2(t.x-h.x,t.z-h.z);h.a=w;for(const o of inL(foes(S,q.side),h.x,h.z,w,13,1.7)){hurt(S,o,a*2.5,q,{gross:1});o.slow=4}S.ev.push(['riss',h.x,h.z,w,13])},
H2(S,q,a,h){for(const u of inR(mates(S,q.side),h.x,h.z,8))u.hast=6;for(const o of inR(foes(S,q.side),h.x,h.z,5))o.slow=3;S.ev.push(['welle',h.x,h.z,8,'#ffb27a'],['ruf',q])},
H3(S,q,a){sturm(S,q,11,1.5,a*1.1,{schieb:9});S.ev.push(['sturm',q])},
H4(S,q,a,h){const F=foes(S,q.side).sort((x,y)=>y.hp-x.hp)[0];if(F){F.stun=4;hurt(S,F,a*13,q,{gross:1,brech:1});S.ev.push(['frost',F,4],['strahl',h.x,h.z,Math.atan2(F.x-h.x,F.z-h.z),Math.sqrt(D2(F,h)),'#bfeaff',.35]);for(const o of inR(foes(S,q.side),F.x,F.z,2.5)){o.slow=4;hurt(S,o,a*1.4,q)}}},
T1(S,q,a,h){const t=ballung(S,q.side,2.5),w=Math.atan2(t.x-h.x,t.z-h.z);h.a=w;h.inv=.6;for(const o of inL(foes(S,q.side),h.x,h.z,w,15,1.4))hurt(S,o,a*3.5,q,{gross:1,brech:1});S.ev.push(['schnitt',h.x,h.z,w,15])},
T2(S,q,a){const t=ballung(S,q.side,3.8);zone(S,q,t.x,t.z,4.2,2,.2,a*.62,'pfeile');S.ev.push(['pfeile',t.x,t.z,4.2,2])},
T3(S,q){q.tor=7;for(const u of q.u)if(al(u))u.arm=7;S.ev.push(['tor',q])},
T4(S,q,a,h){const m=ballung(S,q.side,5);for(const u of mates(S,q.side))if(D2(u,h)<81||D2(u,m)<64)heal(S,u,.26);for(const o of inR(foes(S,q.side),m.x,m.z,3.5))o.stun=1.4;S.ev.push(['welle',h.x,h.z,8,'#ffe0a0'],['welle',m.x,m.z,5,'#ffe0a0'],['glocke'])},
D1(S,q,a,h){for(const u of inR(mates(S,q.side),h.x,h.z,6))u.arm=5;const w=q.side?-1.5708:1.5708;for(const o of inR(foes(S,q.side),h.x+(q.side?-2:2),h.z,5.2)){hurt(S,o,a*1.5,q,{gross:1});o.vx+=Math.sin(w)*11}S.ev.push(['wand',h.x,h.z,w,5])},
D2(S,q,a){const t=ballung(S,q.side,3.5);for(const o of inR(foes(S,q.side),t.x,t.z,3.9)){o.vul=8;hurt(S,o,a*2.7,q,{gross:1,brech:1})}S.ev.push(['siegel',t.x,t.z,3.9])},
D3(S,q,a,h){q.zug=6;q.zt=0;h.inv=2.2;S.ev.push(['ruf',q])},
D4(S,q,a){for(const u of q.u)if(al(u)){u.hast=5;u.hinten=5}q.wut=5;S.ev.push(['sturm',q])},
X1(S,q){for(const o of foes(S,q.side))o.slow=5.5;for(const u of mates(S,q.side))if(u.hp>0)heal(S,u,.05);S.ev.push(['flut',5.5])},
X2(S,q,a){const t=ballung(S,q.side,5.5);for(const o of inR(foes(S,q.side),t.x,t.z,7)){o.zug={x:t.x,z:t.z,t:1.1};hurt(S,o,a*1.25,q);o.slow=3}S.ev.push(['netz',t.x,t.z,7])},
X3(S,q,a,h){const F=foes(S,q.side).filter(u=>u.hero).sort((x,y)=>y.mx-x.mx)[0]||foes(S,q.side)[0];if(F){F.zug={x:h.x+(q.side?-1.2:1.2),z:h.z,t:.8};F.stun=2.6;F.vul=5;hurt(S,F,a*7,q,{gross:1});S.ev.push(['kette',h,F])}for(const o of inR(foes(S,q.side),h.x,h.z,3.2))hurt(S,o,a*1.6,q)},
X4(S,q,a){sturm(S,q,13,1.1,a*1.25,{mit:1});S.ev.push(['sturm',q])},
V5(S,q,a,h){for(const u of mates(S,q.side)){heal(S,u,.2);u.slow=0;u.blind=0}S.ev.push(['kreis',h.x,h.z,9,'#ffe2a0'],['kreis',h.x,h.z,5,'#fff6d8'],['glocke'])},
V6(S,q,a){const F=foes(S,q.side),t=F.filter(o=>o.k.f).sort((x,y)=>q.side?x.x-y.x:y.x-x.x)[0]||ballung(S,q.side,3);for(const u of q.u)if(al(u)){u.zug={x:t.x+(S.r()-.5)*3,z:t.z+(S.r()-.5)*3,t:.8};u.inv=.9;u.tg=t;u.tt=1;u.hinten=4}for(const o of inR(F,t.x,t.z,3.2)){hurt(S,o,a*2.6,q,{gross:1});o.stun=Math.max(o.stun,1)}S.ev.push(['sturm',q],['kreis',t.x,t.z,3.4,'#9cc4ff'])},
S5(S,q,a){const t=ballung(S,q.side,4.5);for(const o of inR(foes(S,q.side),t.x,t.z,5)){o.blind=5;hurt(S,o,a*1.5,q)}for(const u of q.u)u.hast=6;S.ev.push(['staub',t.x,t.z,5,3],['kreis',t.x,t.z,5,'#ffd98a'])},
S6(S,q,a,h){const M=mates(S,q.side).sort((x,y)=>x.hp/x.mx-y.hp/y.mx)[0]||h;zone(S,q,M.x,M.z,5.5,5,.5,a*.1,'oase',{heil:.045,slow:.6});S.ev.push(['oase',M.x,M.z,5.5,5])},
H5(S,q){q.wut=6;q.saug=6;for(const u of q.u)if(al(u))u.hast=6;S.ev.push(['ruf',q])},
H6(S,q,a,h){const t=ballung(S,q.side,3),w=Math.atan2(t.x-h.x,t.z-h.z);h.a=w;for(const d of[-.32,0,.32]){for(const o of inL(foes(S,q.side),h.x,h.z,w+d,17,1.5)){hurt(S,o,a*2.6,q,{gross:1});o.slow=Math.max(o.slow,3)}S.ev.push(['glas',h.x,h.z,w+d,17,'#7dffce'])}},
T5(S,q,a,h){const F=foes(S,q.side).filter(o=>D2(o,h)<260).sort((x,y)=>x.hp-y.hp).slice(0,5);h.inv=1.5;for(const o of F){S.ev.push(['schnitt',h.x,h.z,Math.atan2(o.x-h.x,o.z-h.z),Math.sqrt(D2(o,h))+1]);h.x=o.x-(q.side?-.9:.9);h.z=o.z;hurt(S,o,a*5.5,q,{gross:1,brech:1})}},
T6(S,q,a,h){q.tor=6;for(const u of q.u)if(al(u))u.arm=6;for(const o of inR(foes(S,q.side),h.x,h.z,7.5)){o.tg=h;o.tt=5;hurt(S,o,a*1.1,q)}S.ev.push(['tor',q],['welle',h.x,h.z,7,'#e0b070'])},
D5(S,q,a,h){for(const u of inR(mates(S,q.side),h.x,h.z,9)){heal(S,u,.15);u.arm=Math.max(u.arm,5)}S.ev.push(['kreis',h.x,h.z,9,'#ffcf7a'],['ruf',q])},
D6(S,q,a,h){const t=ballung(S,q.side,3),w=Math.atan2(t.x-h.x,t.z-h.z);h.a=w;for(const d of[-.3,-.15,0,.15,.3]){for(const o of inL(foes(S,q.side),h.x,h.z,w+d,22,.9))hurt(S,o,a*2.7,q,{gross:1,brech:1});S.ev.push(['strahl',h.x,h.z,w+d,22,'#ffe0a0',.3])}},
X5(S,q,a){for(const o of foes(S,q.side).sort((x,y)=>(y.hero?2:1)*y.hp-(x.hero?2:1)*x.hp).slice(0,3)){o.vul=8;o.slow=3;hurt(S,o,a*5,q,{gross:1,brech:1});S.ev.push(['kreis',o.x,o.z,1.8,'#4dffd0'])}S.ev.push(['glocke'])},
X6(S,q,a,h){zone(S,q,h.x,h.z,5,6,.4,a*.42,'riff',{f:h,slow:.6});for(const u of q.u)if(al(u))u.arm=6;S.ev.push(['riff',h,5,6],['welle',h.x,h.z,5,'#4dffd0'])}};
export const ready=q=>q.ch>=1&&q.h.hp>0&&q.h.stun<=0;
export function cast(S,q){if(S.win||!ready(q))return false;q.ch=0;q.cast=1.1;S.ev.push(['ruf1',q]);SK[q.id](S,q,q.st.at*q.st.sk,q.h);return true}
const waehl=(S,u)=>{let b=null,bd=1e9;for(const o of S.U){if(o.side===u.side||o.hp<=0)continue;let d=(o.x-u.x)**2+((o.z-u.z)**2)*1.25;if(u.k.big&&S.t<9&&o.k.f)d*=u.sd<.8?.3:.6;if(u.hinten>0&&o.k.f)d*=.02;if(u.k.f&&u.k.g===o.q.k)d*=.75;if(d<bd){bd=d;b=o}}return b};
const LAD={fern:17,magie:17,heil:17,reit:16,inf:15,zwei:15,speer:16,zweikl:14};
export function step(S){const dt=DT;S.t+=dt;if(S.win){for(const u of S.U){u.hit=0;if(u.hp<=0)u.fall+=dt*1.5;else{u.am*=.85;u.at=(u.at<0?u.sd:u.at)+dt*.55;if(u.at>1)u.at=0}}return}
 const n=[0,0];for(const u of S.U)if(u.hp>0)n[u.side]++;if(S.wag&&(S.wag.hp<=0||S.wag.x>16)){S.win=S.wag.hp>0?1:2;S.ev.push(['ende']);return}if(S.wag)n[0]--;if(!n[0]||!n[1]||S.t>S.T){if(S.wag){S.win=n[1]?2:1;S.ev.push(['ende']);return}if(S.eil){S.win=n[1]?2:1;S.ev.push(['ende']);return}const f=s=>S.U.reduce((a,u)=>a+(u.side===s?Math.max(0,u.hp):0),0)/S.hp0[s];S.win=S.opt?.immer?1:!n[1]?1:!n[0]?2:f(0)>=f(1)?1:2;S.ev.push(['ende']);return}
 for(const q of S.Q){if(q.h.hp>0&&S.t>1)q.ch=Math.min(1,q.ch+dt/LAD[q.k]*q.st.ch);if(q.tor>0)q.tor-=dt;if(q.wut>0)q.wut-=dt;if(q.saug>0)q.saug-=dt;if(q.cast>0)q.cast-=dt;if(S.auto[q.side]&&ready(q)&&S.t>2.5&&(S.t*30|0)%10===q.i%10){const g=q.h.tg;if(g&&D2(g,q.h)<(q.K.f?400:(q.k==='reit'?190:30)))cast(S,q)}
  if(q.zug>0){q.zt-=dt;if(q.zt<=0&&q.h.hp>0){q.zt=.28;q.zug--;const F=foes(S,q.side).filter(o=>D2(o,q.h)<90).sort((x,y)=>x.hp-y.hp)[0];if(F){S.ev.push(['spur',q.h.x,q.h.z,F.x,F.z]);q.h.x=F.x-(q.side?-.9:.9);q.h.z=F.z;q.h.a=Math.atan2(F.x-q.h.x,F.z-q.h.z);hurt(S,F,q.st.at*q.st.sk*3.6,q,{gross:1})}}}}
 for(const z of S.Z){z.t-=dt;z.c-=dt;if(z.f){z.x=z.f.x;z.z=z.f.z}if(z.c<=0){z.c=z.int;for(const o of inR(foes(S,z.side),z.x,z.z,z.r)){hurt(S,o,z.d,z.q);if(z.blind)o.blind=z.blind;if(z.slow)o.slow=Math.max(o.slow,z.slow)}if(z.heil)for(const u of inR(mates(S,z.side),z.x,z.z,z.r))heal(S,u,z.heil)}}S.Z=S.Z.filter(z=>z.t>0);
 for(const u of S.U){u.hit=Math.max(0,u.hit-dt*7);if(u.hp<=0){u.fall+=dt*1.5;if(u.fx||u.fz){u.x+=u.fx*dt;u.z+=u.fz*dt;u.fx*=.9;u.fz*=.9;if(Math.abs(u.fx)+Math.abs(u.fz)<.05)u.fx=u.fz=0}continue}
  if(u.wag){u.z=.3;if(u.wx!=null)u.x=u.wx;let w=0;for(const o of S.U)if(o.side&&o.hp>0&&o.x>u.x-.5&&D2(o,u)<9)w=1;u.am+=((w?0:1)-u.am)*.1;if(S.t>1){u.x+=S.wag.q.st.sp*u.am*dt;u.ph+=u.am*dt}u.wx=u.x;continue}
  for(const k of['slow','stun','hast','vul','arm','inv','blind','hinten'])if(u[k]>0)u[k]-=dt;if(u.brn>0){u.brn-=dt;u.hp-=u.bd*dt;if(u.bq)u.bq.d+=u.bd*dt;if(u.hp<=0){tot(S,u,u.bq||u.q);continue}}
  const s=u.q.st,m=(u.slow>0?.5:1)*(u.hast>0?1.4:1);
  if(u.zug&&u.zug.t>0){u.zug.t-=dt;u.x+=(u.zug.x-u.x)*dt*4.2;u.z+=(u.zug.z-u.z)*dt*4.2;if(u.zug.t<=0)u.zug=null}
  if(u.dash){const d=u.dash;d.t-=dt;u.x+=Math.sin(d.a)*d.v*dt;u.z+=Math.cos(d.a)*d.v*dt;u.am=1;u.ph+=dt*20;for(const o of S.U)if(o.side!==u.side&&o.hp>0&&!d.h.has(o.i)&&D2(o,u)<3.2){d.h.add(o.i);hurt(S,o,d.d,u.q,{von:u,gross:u.hero});if(d.schieb){o.vx+=Math.sin(d.a)*d.schieb;o.vz+=Math.cos(d.a)*d.schieb}else if(d.mit)o.zug={x:u.x+Math.sin(d.a)*5,z:u.z+Math.cos(d.a)*5,t:.6};else push(o,u.x,u.z,5)}if(d.t<=0||Math.abs(u.x)>25)u.dash=null;u.x=Math.max(-26,Math.min(26,u.x));continue}
  if(u.stun>0){u.am*=.8;u.at=-1;u.vx*=.85;u.vz*=.85;u.x+=u.vx*dt;u.z+=u.vz*dt;continue}
  u.tt-=dt;if(u.tt<0||!u.tg||u.tg.hp<=0){u.tg=waehl(S,u);u.tt=.35+S.r()*.3}const t=u.tg;if(!t)continue;const dx=t.x-u.x,dz=t.z-u.z,d=Math.hypot(dx,dz)||1,ra=s.ra*(u.hero&&!u.k.f?1.15:1);let want=0,da=((Math.atan2(dx,dz)-u.a+9.4248)%6.2832)-3.1416;u.a+=da*Math.min(1,dt*(u.k.big?5:8));
  if(S.t>.9&&d>ra)want=s.sp*m*(u.k.f?1:d>7?1.25:1);const cd=s.cd/(u.hast>0?1.35:1)*(u.slow>0?1.3:1);
  if(u.at>=0){const p=u.at;u.at+=dt/(cd*.8);if(p<.47&&u.at>=.47){let a=s.at*(u.hero?2.2:1)*(u.q.wut>0?1.5:1);if(s.zorn&&u.hp<u.mx*.5)a*=1+s.zorn;if(s.last&&u.q.u.filter(al).length<=3)a*=1+s.last;if(s.erst&&!u.n)a*=1+s.erst;u.n++;if(u.k.heil){let w=null,wb=.985;for(const o of S.U)if(o.side===u.side&&o.hp>0&&!o.wag&&o!==u){const r=o.hp/o.mx;if(r<wb&&D2(o,u)<150){wb=r;w=o}}if(w){w.hp=Math.min(w.mx,w.hp+a*u.k.heil*S.heil);S.ev.push(['heal',w])}}if(u.k.f){S.P.push({o:u,t,p:0,du:.35+d*.042,x0:u.x,z0:u.z,h:u.k.f===2?.6:d*.17,mg:u.k.f===2,a})}else if(d<ra+1.1){hurt(S,t,a,u.q,{von:u});S.ev.push(['hieb',u,t]);if(u.hero||u.q.k==='zwei')for(const o of S.U)if(o.side!==u.side&&o!==t&&o.hp>0&&D2(o,t)<(u.hero?2.2:1.1))hurt(S,o,a*(u.hero?.5:.35),u.q,{von:u})}}if(u.at>=1){u.at=-1;u.cd=cd*.2*(1+S.r())}if(!u.k.big)want*=.12}
  else{u.cd-=dt;if(d<=ra&&u.cd<=0&&S.t>.9)u.at=0}
  const ac=Math.min(1,dt*(u.k.big?2.6:7));u.vx+=(Math.sin(u.a)*want-u.vx)*ac;u.vz+=(Math.cos(u.a)*want-u.vz)*ac;const sp=Math.hypot(u.vx,u.vz);u.am+=(Math.min(1,sp/(u.k.big?4.2:2.2))-u.am)*Math.min(1,dt*9);if(sp>.1)u.ph+=dt*(u.k.big?3.5+sp*1.15:2+sp*2.9);u.x+=u.vx*dt;u.z+=u.vz*dt}
 const U=S.U;for(let i=0;i<U.length;i++){const a=U[i];if(a.hp<=0)continue;for(let j=i+1;j<U.length;j++){const b=U[j];if(b.hp<=0)continue;const dx=b.x-a.x;if(dx>2||dx<-2)continue;const dz=b.z-a.z,R=(a.k.big?.85:.48)*a.s+(b.k.big?.85:.48)*b.s,e=dx*dx+dz*dz;if(e<R*R&&e>1e-5){const d=Math.sqrt(e),f=(R-d)/d*.42,wa=a.hero?.35:1,wb=b.hero?.35:1;a.x-=dx*f*wa;a.z-=dz*f*wa;b.x+=dx*f*wb;b.z+=dz*f*wb}}}
 const P=S.P;S.P=[];for(const p of P){p.p+=dt/p.du;if(p.p<1){S.P.push(p);continue}if(p.mg){S.ev.push(['glut',p.t.x,p.t.z,p.o.q.id]);for(const o of U)if(o.side!==p.o.side&&o.hp>0&&D2(o,p.t)<2.4)hurt(S,o,p.a*(o===p.t?1:.6),p.o.q,{von:p.o,fern:1})}else{hurt(S,p.t,p.a,p.o.q,{von:p.o,fern:1});S.ev.push(['pfeil',p.t])}}}
export function run(A,B,seed){const S=create(A,B,seed,{auto:1});while(!S.win){step(S);S.ev.length=0}return S}
export const kraft=h=>{const k=KL[h.k],b=h.b||{},m=grow(h.lv)*rkm(h.rk)*(h.m||1)*sm(h.id);return Math.round(m*m*Math.pow(((Math.min(4,h.rk||0)+1)*4+(b.n||0)+3)/7,1.5)*(1+(b.hp||0))*(1+(b.at||0))*(1+(b.ar||0)/150+(b.as||0)+(b.cr||0)*.8+(b.ls||0)+(b.ch||0)*.3)*100)};
