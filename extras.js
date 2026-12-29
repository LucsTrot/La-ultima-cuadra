// Accesorios, cuerpo a cuerpo, molotov, jefes, clima, música, personajes y récords.

/* ---------- accesorios y arma de mano ---------- */
const ACCES={
 silenciador:{n:'Silenciador',d:'Los dormidos casi no te escuchan. 10% menos de daño.',cost:{c:30,p:2},no:['escopeta','granadas']},
 incendiarias:{n:'Balas incendiarias',d:'Prenden fuego al zombie y al aceite. 15% menos de daño.',cost:{c:35,p:3},no:['granadas']},
 cargador:{n:'Cargador doble',d:'80% más de tiros, recarga 15% más lenta.',cost:{c:40,m:15,p:1},no:[]},
 canon:{n:'Caño largo',d:'Más precisión y alcance, y 10% de daño triple.',cost:{c:35,m:10,p:2},no:['granadas']},
 punta:{n:'Punta de acero',d:'Cada bala atraviesa dos zombies más.',cost:{c:45,p:3},no:['escopeta','granadas']}};
const accDe=k=>S.acc?.[k]?.on,tieneAcc=(k,a)=>!!S.acc?.[k]?.l?.includes(a);
const MANO=[{n:'Bate',dmg:30,cd:.5,r:24,k:150},{n:'Machete',dmg:52,cd:.42,r:25,k:90,cost:{m:20,c:35}},{n:'Maza con clavos',dmg:95,cd:.62,r:28,k:230,cost:{m:60,c:60,p:3}}];
function golpea(){const M=MANO[S.mel||0];if(J.mcd>0||J.muerto||modo=='dia')return;J.mcd=M.cd;J.gol=.16;J.rel=0;son('barre');
 for(const z of zs)if(!z.fin){const dx=z.x-J.x,dy=z.y-J.y,d=Math.hypot(dx,dy);if(d>M.r+z.r)continue;const g=Math.atan2(dy,dx)-J.ang;if(d>9&&Math.abs(Math.atan2(Math.sin(g),Math.cos(g)))>1.1)continue;
  daña(z,M.dmg*(1+.12*perk('dmg'))*(z.dor?3:1),{j:1,mel:1,k:M.k,kx:dx/(d||1),ky:dy/(d||1)});son('golpe')}
 if(W.base&&!zs.length)return}
const COSTO_MOL={m:14,c:4};let vuelo=[],llamas=[];
function tiraMol(){if(!['noche','exped'].includes(modo)||J.muerto||!(S.mol>0)||J.mol>0)return;S.mol--;J.mol=.5;const d=Math.min(150,Math.hypot(R.wx-J.x,R.wy-J.y)),a=J.ang;vuelo.push({x0:J.x,y0:J.y,x1:J.x+Math.cos(a)*d,y1:J.y+Math.sin(a)*d,t:0,T:.25+d/330})}
function pasoFuego(dt){J.mcd=(J.mcd||0)-dt;J.gol=(J.gol||0)-dt;J.mol=(J.mol||0)-dt;
 for(const v of vuelo){v.t+=dt;if(v.t>=v.T){v.fin=1;llamas.push({x:v.x1,y:v.y1,r:27,t:llueve()?2.5:5,k:0});enciendeEn(v.x1,v.y1,27);son('fuego');for(const z of zs)if(z.dor&&dist(z,{x:v.x1,y:v.y1})<80)z.dor=0}}vuelo=vuelo.filter(v=>!v.fin);
 for(const l of llamas){l.t-=dt;l.k-=dt;for(let i=0;i<2;i++){const a=azar(0,6.3),d=azar(0,l.r);fx.push({x:l.x+Math.cos(a)*d,y:l.y+Math.sin(a)*d*.8,vx:0,vy:azar(-45,-15),t:azar(.2,.45),c:['#ffe45c','#ff9a3d','#e2483d'][ent(0,2)],s:ent(2,4)})}
  if(l.k<=0){l.k=.4;for(const z of zs)if(!z.fin&&dist(z,l)<l.r+z.r){daña(z,15+S.n*1.5);prendeZ(z,2.5)}if(dist(J,l)<l.r*.8)lastima(7);for(const g of pisables())if(dist(g,l)<l.r*.8)hiere(g,7)}}llamas=llamas.filter(l=>l.t>0)}
function dibExtras(){for(const l of llamas){cx.fillStyle='#ff9a3d44';cx.beginPath();cx.ellipse(l.x,l.y,l.r,l.r*.8,0,0,7);cx.fill()}
 for(const v of vuelo){const p=v.t/v.T,x=v.x0+(v.x1-v.x0)*p,y=v.y0+(v.y1-v.y0)*p-Math.sin(p*3.14)*26;cx.fillStyle='#1c1020';cx.fillRect(x-3|0,y-3|0,6,7);cx.fillStyle='#5f9a3e';cx.fillRect(x-2|0,y-1|0,4,4);cx.fillStyle='#ffe45c';cx.fillRect(x-1|0,y-4|0,3,3)}
 if(J.gol>0){const M=MANO[S.mel||0],p=1-J.gol/.16,a=J.ang-1.1+2.2*p;cx.strokeStyle='#fff8';cx.lineWidth=4;cx.beginPath();cx.arc(J.x,J.y-3,M.r-3,J.ang-1.1,a);cx.stroke();cx.save();cx.translate(J.x,J.y-3);cx.rotate(a);cx.fillStyle='#1c1020';cx.fillRect(4,-3,M.r-4,5);cx.fillStyle=S.mel==1?MET[3]:MAD[3];cx.fillRect(5,-2,M.r-6,3);if(S.mel==2){cx.fillStyle=MET[3];for(let i=0;i<3;i++)cx.fillRect(14+i*4,-4,1,7)}cx.restore()}}
function panelArmas(){let h=`<p>Con F pegás con el arma de mano: no hace ruido y a los dormidos les hace el triple. Cada arma de fuego lleva un accesorio por vez.</p>`;
 const m=S.mel||0,N=MANO[m+1];h+=`<div class="it" style="grid-template-columns:1fr"><div><h3>De mano: ${MANO[m].n}</h3><p>Daño ${MANO[m].dmg}${N?`. Sigue: ${N.n}, daño ${N.dmg}.`:'. Es la mejor que hay.'}</p></div>${N?`<div class="cost">${cst(conTaller(N.cost))}${btn('mano','','Cambiar',!puede(conTaller(N.cost)))}</div>`:''}</div>
 <div class="it" style="grid-template-columns:1fr"><div><h3>Molotov: tenés ${S.mol||0}</h3><p>Con G la tirás hacia el mouse. Quema el piso y prende el aceite. Máximo 6.</p></div><div class="cost">${cst(COSTO_MOL)}${btn('molotov','','Armar una',!puede(COSTO_MOL)||S.mol>=6)}</div></div>`;
 return h+Object.keys(ARMAS).map(k=>{const A=ARMAS[k],l=S.w[k],lock=S.lv<A.casa,mx=l>=MAXARMA,c=!mx&&costoArma(k),a=stat(k),s2=l&&!mx?a.dmg/(1+.25*(l-1))*(1+.25*l):0;
  const ac=!l?'':`<details ${S.verAcc==k?'open':''} data-k="${k}"><summary>Accesorio: ${accDe(k)?ACCES[accDe(k)].n:'ninguno'}</summary>${Object.keys(ACCES).filter(x=>!ACCES[x].no.includes(k)).map(x=>{const X=ACCES[x],t=tieneAcc(k,x);return`<div class="ac"><b>${X.n}</b><p>${X.d}</p><div class="cost">${t?'':cst(conTaller(X.cost))}${btn('acces',k+':'+x,t?accDe(k)==x?'Sacar':'Poner':'Fabricar',!t&&!puede(conTaller(X.cost)),accDe(k)==x?'go':'')}</div></div>`}).join('')}</details>`;
  return`<div class="it" style="grid-template-columns:1fr"><div><h3>${A.n}${l?`, nivel ${l}`:''}</h3><p>${A.d}</p><p>Daño ${Math.round(a.dmg)}${A.pel?` × ${A.pel}`:''}${s2?` → ${Math.round(s2)}`:''} · ${A.rate} por segundo · cargador ${a.mag}</p></div>${lock?`<p>Se habilita con la casa nivel ${A.casa}.</p>`:mx?'<p>Está al máximo.</p>':`<div class="cost">${cst(c)}${btn('arma',k,l?'Mejorar':'Fabricar',!puede(c),l?'':'go')}</div>`}${ac}</div>`}).join('')}

/* ---------- jefes ---------- */
Object.assign(ZOMB,{
 llamador:{n:'Llamador',hp:950,sp:13,dmg:34,r:12,w:0,desde:99,jefe:1},
 apagador:{n:'Apagador',hp:1150,sp:12,dmg:44,r:12,w:0,desde:99,jefe:1}});
ZOMB.coloso.jefe=1;
const jefeSpr=pal=>flash(PIES.map(p=>{const a=agrandar(sprite([...ZT,...p],pal),2);return{d:a,i:espejo(a)}}));
SPR.llamador=jefeSpr(P('#e9e4da','#b79ac0','#5a2a5c','#401d44','#2f1a30',{E:'#ff4a3a',M:'#ff4a3a',R:'#e9e4da'}));
SPR.apagador=jefeSpr(P('#1a2a38','#6f9aa8','#1f3a4c','#142836','#101c28',{E:'#8ff4ff',M:'#8ff4ff',R:'#8ff4ff'}));
const jefeDe=n=>['coloso','llamador','apagador'][(n/5-1)%3];
const JTXT={coloso:'Un gigante que rompe todo llega en la última oleada.',llamador:'Llega en la última oleada y no para de llamar a más zombies. Bajalo rápido.',apagador:'Llega en la última oleada y apaga las torretas, generadores y luces que tenga cerca.'};
const modInfo=n=>modDe(n)=='jefe'?{n:ZOMB[jefeDe(n)].n,d:JTXT[jefeDe(n)]}:MODS[modDe(n)];
const apagado=(x,y)=>zs.some(z=>z.t=='apagador'&&!z.fin&&Math.hypot(z.x-x,z.y-y)<105);
function pasoJefes(dt){for(const z of zs.slice())if(z.t=='llamador'&&!z.fin&&!z.dor){z.ll=(z.ll??3)-dt;if(z.ll<=0){z.ll=6.5;son('cuerno');fx.push({x:z.x,y:z.y-10,r:40,t:.4,T:.4,boom:1,c:'#b79ac0'});if(zs.length<85)for(let i=0;i<3;i++){const x=z.x+azar(-26,26),y=z.y+azar(-20,20);if(libre(x,y,4,'z'))creaZ(Math.random()<.3?'corredor':'caminante',x,y)}}}}

/* ---------- clima ---------- */
const llueve=()=>S?.clima=='lluvia'&&(W?.base||LUGARES[W?.lug]?.gen=='abierto');
let gotas=[],rayo=0,sigRayo=8;
function dibLluvia(dt){if(!llueve())return;while(gotas.length<VW*VH/900)gotas.push([Math.random()*VW,Math.random()*VH,azar(.7,1.3)]);cx.fillStyle='rgba(40,60,90,.16)';cx.fillRect(0,0,VW,VH);cx.fillStyle='rgba(190,215,230,.42)';
 for(const g of gotas){if(!calmo){g[1]+=330*g[2]*dt;g[0]-=60*dt}if(g[1]>VH){g[1]=-6;g[0]=Math.random()*(VW+60)}cx.fillRect(g[0]|0,g[1]|0,1,5*g[2]|0)}
 if(calmo)return;sigRayo-=dt;if(sigRayo<=0){sigRayo=azar(9,22);rayo=.22;son('trueno')}if(rayo>0){rayo-=dt;cx.fillStyle=`rgba(220,235,255,${rayo*1.1})`;cx.fillRect(0,0,VW,VH)}}

/* ---------- música ---------- */
let musica=true,mus=null,sigNota=0,paso=0,lluviaS=null;try{musica=localStorage.getItem('cuadra-musica')!='0'}catch(e){}
const nota=(f,t,d,v,ty)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mus);o.start(t);o.stop(t+d+.02)};
let bufR=null;const golpeR=(t,d,v,f,ty)=>{if(!bufR){bufR=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const c=bufR.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=AC.createBufferSource(),g=AC.createGain(),l=AC.createBiquadFilter();s.buffer=bufR;l.type=ty;l.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(l).connect(g).connect(mus);s.start(t,Math.random()*.5,d+.02)};
const ACORDES=[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],hz=n=>220*Math.pow(2,n/12);
function intensidad(){if(pausa||!S)return 0;if(modo=='noche'){if(noche.tregua>0)return 1;if(zs.some(z=>ZOMB[z.t].jefe))return 4;return zs.length>22||S.chp<casaMax()*.4||J.hp<vidaMax()*.35?3:2}if(modo=='exped')return exped.viaje?exped.viaje.para?2:3:exped.t<=0?3:exped.t<20?2:1;return 0}
function pasoMusica(){if(!AC||AC.state!='running')return;if(!mus){mus=AC.createGain();mus.gain.value=.55;mus.connect(AC.destination)}
 const on=musica&&!mudo;mus.gain.setTargetAtTime(on?.55:0,AC.currentTime,.1);
 const ll=!mudo&&S&&modo!='menu'&&llueve();if(ll&&!lluviaS&&(bufR||(golpeR(AC.currentTime,.01,.0011,500,'lowpass'),1))){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=bufR;s.loop=true;f.type='bandpass';f.frequency.value=1400;f.Q.value=.4;g.gain.value=.035;s.connect(f).connect(g).connect(AC.destination);s.start();lluviaS=s}else if(!ll&&lluviaS){lluviaS.stop();lluviaS=null}
 if(!on)return;if(sigNota<AC.currentTime)sigNota=AC.currentTime+.05;
 while(sigNota<AC.currentTime+.18){const I=intensidad(),s=60/[78,92,118,128,138][I]/2,t=sigNota,p=paso%32,c=ACORDES[p>>3],q=p&7;
  if(I==0){if(q==0)nota(hz(c[0]-12),t,s*7,.05,'triangle');if([0,3,6].includes(q)&&(p<24||q))nota(hz(c[[0,3,6].indexOf(q)]+12),t,s*3,.028,'triangle')}
  if(I==1){if(q%4==0)nota(hz(c[0]-24),t,s*3.5,.075,'triangle');if(q==6)nota(hz(c[1]),t,s*2,.02,'sine');if(q==2&&p>16)nota(hz(c[2]+12),t,s*4,.016,'sine')}
  if(I>1){nota(hz(c[0]-24+(q==3||q==6?12:0)),t,s*.85,.055,'sawtooth');if(q%4==0){nota(58,t,.14,.2,'sine');golpeR(t,.04,.05,900,'lowpass')}if(q%4==2)golpeR(t,.11,.07,1800,'highpass');if(q%2)golpeR(t,.03,.025,6000,'highpass')}
  if(I>2)nota(hz(c[p%3]+12+(p%8>5?12:0)),t,s*.6,.022,'square');
  if(I==4){if(q==0)nota(hz(c[0]-6),t,s*3,.04,'sawtooth');if(q==4)nota(hz(c[0]-5),t,s*2,.034,'sawtooth')}
  sigNota+=s;paso++}}

/* ---------- personajes y récords ---------- */
const PJ={
 nico:{n:'Nico, el vecino',d:'Arranca con alguien que lo acompaña.',f:['#5b3420','#e8b58c','#d9483c','#d2a24c','#3d5577']},
 vero:{n:'Vero, la mecánica',d:'Torretas, generadores y lanzallamas le cuestan 20% menos. 30 más de chatarra.',f:['#241d28','#d9a57c','#d9a23c','#59636d','#33424e']},
 beto:{n:'Beto, el cazador',d:'Empieza con escopeta y 30 balas más, pero tiene 20 menos de vida.',f:['#8d8a88','#e8b58c','#6a7a42','#5a3a28','#4b4238'],de:'Llegá a la noche 5.',ok:r=>r.mejor>=5},
 ines:{n:'Inés, la médica',d:'Tres botiquines, y cada uno cura 80 en vez de 50.',f:['#a4573a','#f0c4a0','#e9e4da','#e2483d','#79a0a8'],de:'Llegá a la noche 8.',ok:r=>r.mejor>=8},
 ramon:{n:'Ramón, el albañil',d:'Sus muros y puertas aguantan 35% más. 40 más de madera.',f:['#1f1a22','#b87f5a','#d9763c','#f0cf6a','#54606b'],de:'Bajá 500 zombies entre todas tus partidas.',ok:r=>r.kills>=500},
 lu:{n:'Lu, la corredora',d:'Se mueve 15% más rápido y tiene 9 fuerzas por día. 15 menos de vida.',f:['#c99a4a','#d9a57c','#6d4a9a','#79c2b5','#241d28'],de:'Llegá a la noche 15.',ok:r=>r.mejor>=15},
 tito:{n:'Tito, el sereno',d:'Arranca con machete, cuatro molotovs y 3 piezas.',f:['#d8d3cc','#c98f6a','#2f4a5c','#f0cf6a','#33303f'],de:'Jugá el desafío tres días seguidos.',ok:r=>r.racha>=3}};
for(const k in PJ){const[H,S_,B,G,p]=PJ[k].f;PJ[k].s=flash(cuerpo(JT,{H,S:S_,E:'#241726',B,b:'#0003',G,P:p,F:'#33242b'}));PJ[k].u=PJ[k].s[0].d.toDataURL()}
const soy=k=>S?.per==k;
const fzMax=()=>soy('lu')?9:6;
function leerRec(){let r;try{r=JSON.parse(localStorage.getItem('cuadra-rec'))}catch(e){}return{mejor:0,kills:0,partidas:0,dif:{},...r}}
function anota(noches){if(S.diario)return''; // guarda lo sobrevivido y los zombies nuevos desde la última vez
 const r=leerRec(),antes=r.mejor;r.mejor=Math.max(r.mejor,noches);const d=r.dif[S.dif]||0,nuevo=noches>d;if(nuevo)r.dif[S.dif]=noches;const suma=Math.max(0,S.kills-(S.ka||0));r.kills+=suma;S.ka=S.kills;
 const des=Object.keys(PJ).filter(k=>PJ[k].ok&&!PJ[k].ok({...r,mejor:antes,kills:r.kills-suma})&&PJ[k].ok(r));try{localStorage.setItem('cuadra-rec',JSON.stringify(r))}catch(e){}
 return(nuevo&&d?`Récord nuevo en ${DIF[S.dif].n}: ${noches} ${noches==1?'noche':'noches'}. `:'')+(des.length?`Desbloqueaste a ${des.map(k=>PJ[k].n).join(' y ')}. `:'')}
function dlgPersonaje(dif){const r=leerRec();modal(`<h2>¿Quién sos?</h2><div class="cards">${Object.entries(PJ).map(([k,p])=>{const no=p.ok&&!p.ok(r);return btn('empezar',dif+':'+k,`<img src="${p.u}" width="42" alt="" style="${no?'filter:brightness(0);opacity:.6':''}"><h3>${p.n}</h3><p>${p.d}</p>${no?`<p><b>${p.de}</b></p>`:''}`,no)}).join('')}</div><div class="row">${btn('menu','','Volver')}</div>`)}
function empezar(dif,per){S=nueva(dif);S.per=per;migra();const p=per;if(p=='vero')S.res.c+=30;if(p=='beto'){S.w.escopeta=1;S.mag.escopeta=6;S.cur='escopeta';S.res.b+=30}if(p=='ines')S.res.med=3;if(p=='tito'){S.mel=1;S.mol=4;S.res.p+=3}if(p=='ramon'){S.res.m+=40;for(const b of S.ed)b.hp=maxHP(b)}if(p=='nico')suma(nuevaPersona(80));if(p=='nico')S.rescates=0;S.fz=fzMax();
 const r=leerRec();r.partidas++;try{localStorage.setItem('cuadra-rec',JSON.stringify(r))}catch(e){}guardar();entra(S)}
function textoRec(){const r=leerRec();return r.mejor?`Récord: ${Object.entries(DIF).filter(([k])=>r.dif[k]).map(([k,d])=>`${r.dif[k]} ${r.dif[k]==1?'noche':'noches'} en ${d.n}`).join(', ')}. ${r.kills} zombies en total.`:''}
function migraExtras(){S.per??='nico';S.acc??={};S.mel??=0;S.mol??=0;S.clima??='seco';SPR.jugador=PJ[S.per].s}
const TOPE_MED=6;
Object.assign(ACC,{empezar:v=>empezar(...v.split(':')),
 mano:()=>{const N=MANO[(S.mel||0)+1];if(N&&pagar(conTaller(N.cost))){S.mel++;son('gana');guardar();ui()}},
 molotov:()=>{if(S.mol<6&&pagar(COSTO_MOL)){S.mol++;son('martillo');guardar();ui()}},
 acces:v=>{const[k,a]=v.split(':'),A=S.acc[k]??={l:[],on:null};if(A.l.includes(a))A.on=A.on==a?null:a;else if(pagar(conTaller(ACCES[a].cost))){A.l.push(a);A.on=a;son('gana')}S.verAcc=k;S.mag[k]=Math.min(S.mag[k]||0,stat(k).mag);guardar();ui()}});
document.addEventListener('toggle',e=>{const k=e.target.dataset?.k;if(k&&S){if(e.target.open)S.verAcc=k;else if(S.verAcc==k)S.verAcc=null}},true);
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||pausa||!S||!['noche','exped'].includes(modo))return;if(e.code=='KeyF')golpea();if(e.code=='KeyG'&&!e.repeat)tiraMol()});
