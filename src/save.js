import{stufe,PMAX,platzP}from'./stufen.js';
// Spielstand: sofort im Browser, danach privat im Konto. Geschrieben wird erst, wenn der Stand im Konto gelesen ist.
const K='ebb-of-kings-1',SID=Math.random().toString(36).slice(2,9);
export const neu=()=>({v:1,f:3,pl:1,px:0,po:[],t:0,sid:'',name:'',los:0,h:{},sa:250,ei:20,pe:30,ort:0,mk:{},ev:{},it:{w1:0},auf:[],flut:0,ende:'',ab:0,abk:0,z:{sieg:0,verl:0,cast:0,rein:0,blitz:0,farbe:0,knapp:0,riv:0},erf:{},tag:{d:'',p:{},c:{}},ki:{h:1,e:0,k:0},kf:'',kz:0,str:[],idle:0,riv:{p:0,d:'',n:0},tu:{h:0,d:'',n:0,m:0,k:{}},abt:{d:'',g:{}},wo:{w:'',p:{},c:{},bo:{d:0,n:0,c:0,z:0,t:''},fl:{s:0,e:0}},set:{m:.55,f:.8,q:1,v:1,auto:0,nr:1},tut:0});
// Alter Stand (48 Orte, Rang gegen Perlen) wird einmal auf die neue Strecke übertragen
const um=s=>{if(s.f>=2)return s;const a=s.ort||0,m=s.mk||{},o=a>=48?96:(a>>3)*16+(a%8)*2,mk={},ev={};for(let i=0;i<o;i++){const j=i%16;if(j===3||j===11)ev[i]='a';else mk[i]=m[(i>>4)*8+((i%16)>>1)]||1}s.ort=o;s.mk=mk;s.ev=ev;s.pe=(s.pe||0);for(const h of Object.values(s.h||{}))if((h.k||0)>4){h.k=4;s.pe+=180}s.ki={h:2,e:1+(a>>3),k:a>>3?1:0};delete s.haf;s.f=2;return s};
// Feinere Stufen: aus 54 wird rund 530, gleich stark. Die Spielerstufe folgt dem, was schon geschafft ist, ihre Belohnungen liegen bereit.
const um3=s=>{if(s.f===3)return s;let m=1;for(const h of Object.values(s.h||{})){h.l=stufe(h.l||1);m=Math.max(m,h.l)}s.pl=Math.max(1,Math.min(PMAX,Math.max(platzP(s.flut?96:s.ort||0),Math.ceil((m-10)/2))));s.px=0;s.po=[...Array(s.pl-1)].map((_,i)=>i+2);s.f=3;return s};
const fuell=s=>{if(s.los)um3(um(s));else s.f=3;const n=neu();for(const k in n)if(s[k]===undefined||(typeof n[k]==='object'&&!Array.isArray(n[k])&&typeof s[k]!=='object'))s[k]=n[k];for(const k of['z','set','ki'])s[k]={...n[k],...s[k]};return s};
export let st=neu(),konto='wartet',uid=null,db=null,user=null,darf=null;let ref=null,frei=false,busy=false,dirty=false,onC=()=>{};
const lies=()=>{try{const s=JSON.parse(localStorage.getItem(K));return s&&s.v===1?fuell(s):null}catch(e){return null}};
let echt=null;export const imTest=()=>!!echt;
export function testAn(n){if(!echt)echt=st;n.set=echt.set;st=fuell(n);st.set=echt.set}
export function testAus(){if(!echt)return;st=echt;echt=null}
export const weiter=s=>s.flut*1000+s.ort*10+Object.values(s.h).reduce((a,h)=>a+h.l,0)*.01;
export function laden(){const s=lies();if(s)st=s;return!!s&&s.los}
export function merke(){if(echt)return;st.t=Date.now();st.sid=SID;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}dirty=true;schub()}
let tm=0;function schub(){if(!frei||busy||tm)return;tm=setTimeout(async()=>{tm=0;if(!dirty)return;busy=true;dirty=false;try{await ref.set(JSON.parse(JSON.stringify(echt||st)));konto='gesichert'}catch(e){konto='fehler';dirty=true;setTimeout(schub,15000)}busy=false;onC();if(dirty)schub()},1800)}
export async function verbinde(cb){onC=cb;const c=window.claude;if(!c?.use){konto='lokal';cb();return}const zu=setTimeout(()=>{if(konto==='wartet'){konto='lokal';cb()}},12000);
 try{[db,user]=await Promise.all([c.use('db'),c.use('user')]);uid=db&&user?await user.id():null;if(!db||!uid){konto='lokal';clearTimeout(zu);cb();return}ref=db.doc('data/users/'+uid+'/spielstand');darf=await user.can?.('data.write')??null;let erst=true;
 ref.onSnapshot(sn=>{const fest=!sn.metadata?.fromCache;if(!fest&&erst)return;const d=sn.exists?fuell(JSON.parse(JSON.stringify(sn.data()))):null;if(erst){erst=false;clearTimeout(zu);const da=echt||st,hier=da.los?da:null;if(d&&d.los&&(!hier||(d.t>hier.t))){const im=echt;if(im)echt=d;else st=d;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}frei=true;konto='gesichert';cb(im?'':'geladen')}else{frei=true;konto='gesichert';if(hier){dirty=true;schub()}cb()}return}
  if(d&&d.sid!==SID&&d.t>(echt||st).t){const im=echt;if(im)echt=d;else st=d;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}cb(im?'':'anderswo')}},()=>{konto=frei?'fehler':'lokal';clearTimeout(zu);cb()})}catch(e){konto='lokal';clearTimeout(zu);cb()}}
// Notiz an Claude: liegt privat im Konto neben dem Spielstand
export async function notiz(o){if(!db||!uid)throw 0;const r=db.doc('data/users/'+uid+'/notizen'),q=await r.get(),n=q.exists?[...(q.data().n||[])]:[];n.push(o);await r.set({n:n.slice(-80)});return n.length}
export function loesche(){const n=neu();n.set=st.set;st=n;merke()}
export async function heere(){if(!db)return[];try{const q=await Promise.race([db.collection('heere').limit(60).get(),new Promise((_,r)=>setTimeout(()=>r(0),7000))]);return q.docs.filter(d=>d.id!==uid&&d.exists!==false).map(d=>({u:d.id,...d.data()}))}catch(e){return[]}}
let lH='';export async function stelleHeer(o){if(echt||!db||!uid||darf===false)return;const j=JSON.stringify(o);if(j===lH)return;lH=j;try{await db.doc('heere/'+uid).set(o)}catch(e){lH=''}}
