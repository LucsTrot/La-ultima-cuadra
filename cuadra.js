// Vínculos entre sobrevivientes, casas ocupadas, compañía en expediciones y desafío diario.

/* ---------- vínculos ---------- */
const NIV=[0,2,5,9,14],nivel=g=>NIV.filter(x=>(g.xp||0)>=x).length,anim=g=>g.an??60;
const lazo=(a,b)=>S.rel?.[Math.min(a.i,b.i)+'-'+Math.max(a.i,b.i)]||0;
const animo=(g,n)=>g.an=lim(anim(g)+n,0,100);
const animaTodos=n=>S.gente.forEach(g=>animo(g,n));
const cara=g=>{const a=anim(g);return a<25?'por el piso':a<45?'bajo':a<=75?'bien':'muy arriba'};
function rinde(g){let k=1+.12*(nivel(g)-1);const a=anim(g);k*=a<25?.7:a>75?1.15:1;if(g.t!='descanso')for(const o of S.gente)if(o!=g&&o.t==g.t){const l=lazo(g,o);k*=l>=2?1.12:l<=-2?.85:1}return k}
function duelo(g){const n=P_(g)[0];for(const o of S.gente)animo(o,lazo(o,g)>=2?-35:-12);if(S.ped?.i==g.i)S.ped=null;if(S.comp==g.i)S.comp=null}
function vinculosManana(r){S.rel??={};
 for(const g of S.gente){animo(g,(g.ham?-20:3)+(g.t=='descanso'?8:0)+(g.hp<40?-6:0));if(g.t!='descanso'&&g.hp>=30)gana(g,1,r)}
 for(let a=0;a<S.gente.length;a++)for(let b=a+1;b<S.gente.length;b++){const x=S.gente[a],y=S.gente[b];if(x.t!=y.t||Math.random()<.3)continue;const q=(Math.min(x.i,y.i)*7+Math.max(x.i,y.i)*13)%5,p=q==0?.25:q==4?.88:.6,k=Math.min(x.i,y.i)+'-'+Math.max(x.i,y.i),v=S.rel[k]||0,w=lim(v+(Math.random()<p?1:-1),-3,3);S.rel[k]=w;
  if(w==2&&v<2){r.push(`${P_(x)[0]} y ${P_(y)[0]} se hicieron muy cercanos.`);animo(x,10);animo(y,10)}if(w==-2&&v>-2){r.push(`${P_(x)[0]} y ${P_(y)[0]} no se soportan.`);animo(x,-8);animo(y,-8)}}
 if(S.ped){const g=S.gente.find(g=>g.i==S.ped.i);if(g){animo(g,-10);r.push(`${P_(g)[0]} esperaba otra respuesta a su pedido.`)}S.ped=null}
 for(const g of S.gente.slice())if(anim(g)<=5){S.gente.splice(S.gente.indexOf(g),1);S.caidos.push(P_(g)[0]+', se fue sin ánimo');r.push(`${P_(g)[0]} juntó sus cosas y se fue. No daba más.`)}}
function gana(g,n,r){const v=nivel(g);g.xp=(g.xp||0)+n;if(nivel(g)>v&&r)r.push(`${P_(g)[0]} subió a nivel ${nivel(g)}.`)}
function nuevoPedido(){S.ped=null;if(!S.gente.length||Math.random()>.5)return;const g=S.gente[ent(0,S.gente.length-1)],t=['descanso','salir','regalo'][ent(0,2)];S.ped={i:g.i,t,c:t=='regalo'?[{f:3},{p:1},{b:15},{m:20}][ent(0,3)]:0}}
const PEDTXT={descanso:'Pide un día para descansar. Dejale esa tarea esta noche.',salir:'Quiere salir de expedición con vos hoy.',regalo:'Necesita algo y le cuesta pedirlo:'};
function cumplePed(t,i){const p=S.ped;if(!p||p.t!=t||p.i!=i)return;const g=S.gente.find(g=>g.i==i);S.ped=null;if(!g)return;animo(g,25);gana(g,1);aviso(`${P_(g)[0]} te lo agradece`,'Mejoró mucho su ánimo.')}
function fichaVinculo(g){const p=S.ped?.i==g.i&&S.ped,ls=S.gente.filter(o=>o!=g&&Math.abs(lazo(g,o))>1);
 return`<p style="grid-column:1/-1">Nivel ${nivel(g)}. Ánimo ${cara(g)}. Rinde al ${Math.round(rinde(g)*100)}%.${ls.map(o=>lazo(g,o)>0?` Se lleva muy bien con ${P_(o)[0]}.`:` <span class="no">No soporta a ${P_(o)[0]}.</span>`).join('')}</p>${p?`<div class="cost" style="grid-column:1/-1"><p style="color:var(--teal)">${PEDTXT[p.t]}</p>${p.c?cst(p.c)+btn('regalar',g.i,'Dárselo',!puede(p.c),'go'):''}</div>`:''}`}

/* ---------- compañía ---------- */
const companero=()=>S.gente.find(g=>g.i==S.comp&&g.hp>=40);
function chipsComp(){const l=S.gente.filter(g=>g.hp>=40);if(!l.length)return'';const c=companero();return`<div class="it" style="grid-template-columns:1fr"><h3>¿Con quién salís?</h3><div class="tar">${btn('comp','','Solo vos',0,c?'':'on')}${l.map(g=>btn('comp',g.i,P_(g)[0],0,c==g?'on':'')).join('')}</div><p>${c?`Dispara y carga: ${P_(c)[2]=='saqueo'?50:25}% más de botín en las cajas. Si muere afuera, no vuelve.`:'Si alguien te acompaña, te cubre y traen más.'}</p></div>`}
function ponComp(){const g=companero();if(!g)return;gs.push({p:g,r:4,x:J.x-16,y:J.y+4,pf:0,fl:0,dir:1,cd:0,q:'p',comp:1});cumplePed('salir',g.i)}
const plusComp=()=>{const g=gs.find(g=>g.comp);return g?P_(g.p)[2]=='saqueo'?1.5:1.25:1};
function tiraComp(g,dt){g.cd-=dt;if(g.cd>0)return;let m=null,d=105;for(const z of zs)if(!z.fin&&!z.dor&&!sumergido(z)){const q=dist(z,g);if(q<d&&ve(g,z)){d=q;m=z}}if(!m)return;g.cd=.5;const a=Math.atan2(m.y-g.y-2,m.x-g.x);g.a=a;g.dir=Math.cos(a)>=0?1:-1;bs.push({x:g.x+Math.cos(a)*8,y:g.y-3+Math.sin(a)*8,vx:Math.cos(a)*360,vy:Math.sin(a)*360,t:.4,d:12*(1+.06*S.n)*rinde(g.p)*(P_(g.p)[2]=='guardia'?1.6:1),pi:1,ya:[],k:12});fx.push({x:g.x+Math.cos(a)*9,y:g.y-3+Math.sin(a)*9,t:.04,luz:1});son('torreta')}
function vuelveComp(mal){const e=gs.find(g=>g.comp);if(!e)return'';const n=P_(e.p)[0];gana(e.p,1);animo(e.p,mal?-10:8);if(mal){e.p.hp=Math.max(5,e.p.hp-20);return`${n} te sacó de ahí como pudo.`}if(dist(e,J)>140){e.p.hp=Math.max(5,e.p.hp-25);return`${n} volvió por su cuenta y con heridas.`}return''}

/* ---------- casas de la cuadra ---------- */
const LOTES=[{x:3,y:4,n:'del noroeste'},{x:38,y:3,n:'del noreste'},{x:3,y:21,n:'del suroeste'},{x:39,y:20,n:'del sureste'}],LHP=900,COSTO_LOTE={m:75,c:60,p:3};
const TLOTE={enfermeria:{n:'Enfermería',d:'Tu gente se cura 25 más por día y vos te levantás antes si caés.',c:'#c0dcd8'},taller:{n:'Taller',d:'Mejorar armas y hacer accesorios cuesta 20% menos.',c:'#d8a23c'},
 torre:{n:'Torre de vigilancia',d:'Un tirador fijo que cubre todo ese lado.',c:'#c0443c'},refugio:{n:'Refugio',d:'Lugar para dos personas más.',c:'#7a86b8'},invernadero:{n:'Invernadero',d:'3 de comida cada mañana.',c:'#6fa050'}};
LUGARES.casona={n:'Casa abandonada',d:'',desde:999,z:7,w:21,h:18,cof:3,loot:{m:[4,8,3],f:[1,2,3],c:[4,8,3],b:[6,12,2]}};LOOK.casona=['#94806a','#887460','#b0705c'];MUEBLES.casona=['cama','mesa','heladera','estante'];
for(const k in TLOTE)TLOTE[k].s=lienzo(68,66,(r,g)=>{g.drawImage(CASAS[3],0,0);g.globalAlpha=.45;r(TLOTE[k].c,1,7,66,28);g.globalAlpha=1;r('#1c1020',22,12,24,18);r(TLOTE[k].c,23,13,22,16);r('#fff5',23,13,22,1);const i='#241726';
 if(k=='enfermeria'){r('#e2483d',32,15,4,12);r('#e2483d',28,19,12,4)}if(k=='taller'){r(i,27,16,14,4);r(i,32,20,4,8)}if(k=='torre'){r(i,33,15,2,12);r(i,28,20,12,2);r('#f1e6cf',32,19,4,4)}if(k=='refugio'){r(i,28,20,12,7);r(i,30,18,8,2);r(i,33,16,2,2);r('#f1e6cf',33,23,2,4)}if(k=='invernadero'){r(i,33,18,2,9);r(i,28,17,5,4);r(i,35,15,5,4)}});
const enUso=t=>S.lotes?Object.values(S.lotes).some(l=>l.t==t):false,lotesUso=()=>LOTES.map((L,i)=>({...L,i,l:S.lotes?.[i]})).filter(L=>L.l?.t);
const conTaller=c=>enUso('taller')?Object.fromEntries(Object.entries(c).map(([k,v])=>[k,Math.ceil(v*.8)])):c;
const cercaLote=(x,y)=>y<=27&&y>=1&&x>=1&&x<=BW-2&&lotesUso().some(L=>x>=L.x-4&&x<=L.x+7&&y>=L.y-3&&y<=L.y+6);
const loteEn=i=>{const x=i%BW,y=i/BW|0;return LOTES.findIndex(L=>x>=L.x&&x<L.x+4&&y>=L.y&&y<L.y+3)};
function sincLotes(){LOTES.forEach((L,i)=>{const l=S.lotes?.[i],n=baseW.nodos.find(n=>n.x==L.x&&n.y==L.y);if(!n)return;n.lote=l?.t?1:0;n.p.s=l?.t?TLOTE[l.t].s:RUINA;for(let a=0;a<4;a++)for(let b=0;b<3;b++)baseW.sol[(L.y+b)*BW+L.x+a]=l?.t?5:1});baseW.sucio=true}
function pegaLote(i,d){const k=loteEn(i),l=S.lotes?.[k];if(!l?.t)return;l.hp-=d;l.fl=.1;if(l.hp<=0){const n=TLOTE[l.t].n;S.lotes[k]={};sincLotes();son('boom');sacudon=6;aviso(`Perdiste: ${n.toLowerCase()}`,'La casa quedó en ruinas. Podés volver a armarla.')}}
function pasoLotes(dt){for(const L of lotesUso()){if(L.l.fl>0)L.l.fl-=dt;if(L.l.t=='torre')tiraTorre(L.l,(L.x+2)*T,L.y*T-2,165,20*(1+.05*S.n),2.2,dt)}}
function dibLotes(){for(const L of lotesUso()){if(L.l.hp<LHP-1)vida(L.x*T+16,L.y*T-20,32,L.l.hp/LHP,'#79c2b5');if(obra&&puedeObra()){cx.strokeStyle='#f1e6cf55';cx.lineWidth=1;cx.strokeRect(Math.max(1,L.x-4)*T+.5,Math.max(1,L.y-3)*T+.5,(Math.min(BW-1,L.x+8)-Math.max(1,L.x-4))*T,(Math.min(28,L.y+7)-Math.max(1,L.y-3))*T)}}}
function panelLotes(){return`<h3>La cuadra</h3><p>Hay cuatro casas abandonadas. Limpiarlas gasta una salida. Las que ocupes hay que defenderlas: los zombies también van por ellas.</p>`+LOTES.map((L,i)=>{const l=S.lotes?.[i];
 return`<div class="it" style="grid-template-columns:1fr"><h3>Casa ${L.n}${l?.t?`: ${TLOTE[l.t].n.toLowerCase()}`:''}</h3>${!l?`<p>Adentro hay unos ${7+(S.n/3|0)+Math.ceil(S.n/2)} zombies.</p><div class="cost">${btn('limpiar',i,'Entrar a limpiarla',S.viajes<1,'go')}</div>`:l.t?`<p>${TLOTE[l.t].d}</p><p>Resistencia ${Math.ceil(l.hp)} de ${LHP}.</p>`:`<p>Está limpia. ¿Qué armás?</p><div class="cost">${cst(COSTO_LOTE)}</div><div class="tar">${Object.keys(TLOTE).filter(t=>!enUso(t)).map(t=>btn('ocupar',i+':'+t,TLOTE[t].n,!puede(COSTO_LOTE))).join('')}</div>`}</div>`}).join('')+`<p>${Object.values(TLOTE).map(t=>`<b>${t.n}:</b> ${t.d}`).join('<br>')}</p>`}
function preparaCasona(i){exped.lote=i;exped.t=110;for(let q=0;q<Math.ceil(S.n/2);q++){const[x,y]=W.lib[ent(0,W.lib.length-1)];creaZ(tipoAzar(S.n),x*T+8,y*T+8,1)}for(const z of zs)z.lim=1;aviso('Casa '+LOTES[i].n,'Eliminá a todos los que están adentro y volvé a la camioneta.')}
const faltanLimpiar=()=>zs.filter(z=>z.lim&&!z.fin).length;
function pasoCasona(){if(exped?.lote==null||exped.limpia)return;if(!faltanLimpiar()){exped.limpia=1;S.lotes??={};S.lotes[exped.lote]={};son('gana');aviso('Casa limpia','Volvé a la camioneta. En la pestaña Casa elegís qué armar.')}}

/* ---------- desafío diario ---------- */
const hoy=()=>{const d=new Date;return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const hashS=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const mul=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let sembrado=0;function conSemilla(tag,fn){if(!S?.diario||sembrado)return fn();const m=Math.random;sembrado=1;Math.random=mul(hashS(S.diario+tag));try{return fn()}finally{Math.random=m;sembrado=0}}
for(const k of['diaNuevo','eligeEvento','opcion','armarExped','ponCautivo','lanzaOleada','amanece']){const f=globalThis[k];globalThis[k]=(...a)=>conSemilla(k+S.n+(typeof a[0]=='string'?a[0]:k=='lanzaOleada'?noche.ol:''),()=>f(...a))}
const giro=k=>S?.giro==k;
const leeDes=()=>{try{return JSON.parse(localStorage.getItem('cuadra-des2'))||{}}catch(e){return{}}},apodo=()=>{try{return localStorage.getItem('cuadra-apodo')||''}catch(e){return''}};
const esc_=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),lindo=f=>f.split('-').reverse().slice(0,2).join('/');
async function conTope(p){return Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('tiempo')),10000))])}
async function subePuntaje(f,d){if(!window.claude?.use)return false;const[db,us]=await conTope(Promise.all([claude.use('db'),claude.use('user')]));if(!db||!us)return false;const uid=await conTope(us.id());if(!uid)return false;const ref=db.doc('puntajes/'+uid),s=await conTope(ref.get()),v=s.exists?s.data():{},dias={...(v.uno||{})};if(dias[f])return true;dias[f]={a:d.a,p:d.p,no:d.no,z:d.z};for(const k of Object.keys(dias).sort().slice(0,-10))delete dias[k];await conTope(ref.set({...v,uno:dias}));return true}
async function traeTabla(f){if(!window.claude?.use)return null;const db=await conTope(claude.use('db'));if(!db)return null;const q=await conTope(db.collection('puntajes').limit(300).get());return q.docs.map(x=>x.data()?.uno?.[f]).filter(x=>x&&Number.isFinite(x.p)).sort((a,b)=>b.p-a.p).slice(0,20)}
async function pintaTabla(f){const el=()=>$('tabla');try{const l=await traeTabla(f);if(!el())return;if(!l){el().innerHTML=enClaude()?'<p>La tabla compartida no está disponible en esta vista.</p>':'<p>Acá no hay tabla compartida. Cuando termines, copiá tu resultado y mandáselo a tu grupo para comparar.</p>';return}el().innerHTML=l.length?`<ol>${l.map(x=>`<li><b>${esc_(String(x.a||'Anónimo').slice(0,16))}</b> <span>${Number(x.p)} puntos, ${Number(x.no)||0} de 5 oleadas</span></li>`).join('')}</ol>`:'<p>Todavía no jugó nadie hoy. Podés ser el primer nombre.</p>'}catch(e){if(el())el().innerHTML='<p>No se pudo cargar la tabla. Probá de nuevo en un rato.</p>'}}
const enClaude=()=>!!window.claude?.use; // afuera de Claude no hay tabla compartida: cada quien copia su resultado
const guardaDia=()=>{const s=leer('cuadra-dia');return s?.diario==hoy()&&s.desv==2?s:null};
Object.assign(ACC,{
 regalar:i=>{const p=S.ped;if(p&&p.i==i&&p.c&&pagar(p.c)){cumplePed('regalo',+i);guardar();ui()}},comp:i=>{S.comp=i===''?null:+i;guardar();ui()},
 limpiar:i=>{if(modo=='dia'&&S.viajes>0&&!S.lotes?.[i])parte('casona','normal',+i)},
 ocupar:v=>{const[i,t]=v.split(':'),l=S.lotes?.[i];if(l&&!l.t&&!enUso(t)&&pagar(COSTO_LOTE)){S.lotes[i]={t,hp:LHP};sincLotes();son('gana');aviso(TLOTE[t].n,'Podés construir defensas alrededor.');guardar();ui()}},
 desafio:()=>dlgDesafio(),jugardes:()=>{const g=guardaDia();g?entra(g):empezarDes()},
 copiar:async f=>{const d=leeDes()[f],b=document.querySelector('[data-a=copiar]');if(!d)return;try{await navigator.clipboard.writeText(textoRes(f,d));if(b)b.textContent='Copiado'}catch(e){if(b)b.outerHTML=`<p>${esc_(textoRes(f,d))}</p>`}}});
tSon();
// el juego arranca al final de tutorial.js
