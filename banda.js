// Los Caranchos: una banda rival. Peaje, tregua, alianza, asaltos de día y su guarida.
Object.assign(ZOMB,{
 saqueador:{n:'Saqueador',hp:62,sp:38,dmg:9,r:5,w:0,desde:999,hum:1,xp:4},
 pistolero:{n:'Pistolero',hp:85,sp:28,dmg:7,r:5,w:0,desde:999,hum:1,xp:6},
 capo:{n:'El Carancho',hp:620,sp:27,dmg:11,r:6,w:0,desde:999,hum:1,arm:2,xp:60}});
const humSpr=pal=>flash(cuerpo(JT,{S:'#e8b58c',E:'#241726',b:'#0003',F:'#33242f',...pal}));
SPR.saqueador=humSpr({H:'#1c1020',B:'#3a3a44',G:'#8a6a3a',P:'#2b2430'});SPR.pistolero=humSpr({H:'#8a2a26',B:'#1f1a24',G:'#1f1a24',P:'#4b4238'});SPR.capo=humSpr({H:'#e9e4da',B:'#111018',G:'#a3262b',P:'#1c1020'});

/* ---------- cómo pelean ---------- */
function apunta(z,O){z.apu=z.t=='capo'?.75:.95;z.pa=Math.atan2(O.y-z.y,O.x-z.x)}
function vaCubrirse(z,O){let m=null,d=1e9;for(let i=0;i<14;i++){const p={x:z.x+azar(-58,58),y:z.y+azar(-50,50)};if(libre(p.x,p.y,5,'z')&&!ve(p,O)){const q=dist(p,z);if(q<d){d=q;m=p}}}
 if(!m){const a=Math.atan2(z.y-O.y,z.x-O.x)+(Math.random()<.5?1.2:-1.2);m={x:z.x+Math.cos(a)*34,y:z.y+Math.sin(a)*34}}z.cub=m;z.ct=azar(1.4,2.2)}
const espV=pasoEspecial;pasoEspecial=function(z,dt,O,dj,vivo){const D=ZOMB[z.t];if(!D.hum)return espV(z,dt,O,dj,vivo);
 if(z.t=='saqueador'){
  if(z.bolsa){const l=Math.hypot(z.x-casaC.x,z.y-casaC.y)||1,f=W.sol[id(lim((z.x+z.hx*12)/T|0,0,W.w-1),lim((z.y+z.hy*12)/T|0,0,W.h-1))];if(f){const a=azar(0,6.3);z.hx=Math.cos(a)*.6+(z.x-casaC.x)/l;z.hy=Math.sin(a)*.6+(z.y-casaC.y)/l;const m=Math.hypot(z.hx,z.hy)||1;z.hx/=m;z.hy/=m}
   const b=W.grid[id(lim((z.x+z.hx*9)/T|0,0,W.w-1),lim((z.y+z.hy*9)/T|0,0,W.h-1))];if(b&&EDIF[b.t].solid&&z.cd<=0){z.cd=.7;rompe(b,D.dmg*2);son('golpe')}
   mover(z,z.hx*z.sp*1.25*dt,z.hy*z.sp*1.25*dt,4,'a');z.dir=z.hx>0?1:-1;if(z.x<14||z.y<14||z.x>W.w*T-14||z.y>W.h*T-14||(z.ft=(z.ft||0)+dt)>14){z.fin=1;aviso('Se escapó un saqueador',`Se llevó ${z.bolsa.q} de ${RES[z.bolsa.k].toLowerCase()}.`)}return true}
  if(W.base){const dx=Math.max(CX*T-z.x,0,z.x-(CX+4)*T),dy=Math.max(CY*T-z.y,0,z.y-(CY+3)*T);if(Math.hypot(dx,dy)<13){const k=['m','c','b','f'].sort((a,b)=>S.res[b]*(b=='f'?8:1)-S.res[a]*(a=='f'?8:1))[0],q=Math.min(S.res[k],k=='f'?3:18+S.n);S.res[k]-=q;z.bolsa={k,q};const l=Math.hypot(z.x-casaC.x,z.y-casaC.y)||1;z.hx=(z.x-casaC.x)/l;z.hy=(z.y-casaC.y)/l;son('cofre');txt.push({x:z.x,y:z.y-16,s:`−${q} ${RES[k].toLowerCase()}`,t:1.4,c:'#ff8f80'});return true}}
  return false}
 if(z.apu>0){z.apu-=dt;if(z.apu>.35&&vivo)z.pa=Math.atan2(O.y-3-z.y+5,O.x-z.x);if(z.apu<=0){z.raf=z.t=='capo'?2:3;z.rt=0}return true}
 if(z.raf>0){z.rt-=dt;if(z.rt<=0){const c=z.t=='capo';z.rt=c?.32:.13;z.raf--;for(let i=0;i<(c?4:1);i++){const a=z.pa+azar(-1,1)*(c?.2:.06);bs.push({x:z.x+Math.cos(a)*7,y:z.y-4+Math.sin(a)*7,vx:Math.cos(a)*235,vy:Math.sin(a)*235,t:.6,acid:1,plomo:1,hum:1,d:D.dmg*(1+.02*S.n)})}fx.push({x:z.x+Math.cos(z.pa)*9,y:z.y-4,t:.05,luz:1});son('torreta');z.ar=.1;if(!z.raf)vaCubrirse(z,O)}return true}
 if(z.cub){z.ct-=dt;const dx=z.cub.x-z.x,dy=z.cub.y-z.y,l=Math.hypot(dx,dy);if(l>4){mover(z,dx/l*z.sp*1.5*dt,dy/l*z.sp*1.5*dt,4,'z');z.dir=dx>0?1:-1}else z.pf=0;if(z.ct<=0){z.cub=null;z.cd=azar(.1,.5)}return true}
 if(vivo&&dj<132&&ve(z,O)){z.dir=O.x>z.x?1:-1;if(z.cd<=0){z.cd=1.6;apunta(z,O)}return dj<118}return false};
function murioHum(z){if(z.bolsa){S.res[z.bolsa.k]+=z.bolsa.q;txt.push({x:z.x,y:z.y-20,s:`Recuperaste ${z.bolsa.q}`,t:1.4,c:'#79c2b5'})}if(z.t=='capo'){z.rv=1;S.ban.capo=1;S.ban.e='vencida';S.pend.push({id:'rendicion',d:S.n+1});suelta(z,'p',5);suelta(z,'b',50);aviso('Cayó el Carancho','La banda se desarma. Ya no te van a molestar.')}}

/* ---------- asalto de día ---------- */
const noDia=empiezaNoche;empiezaNoche=function(){if(modo=='dia'&&!S.diario&&S.asalto==S.n)return empiezaAsalto();return noDia()};
function empiezaAsalto(){guardar();respaldo=JSON.stringify(S);obra=elegido=null;J.hp=vidaMax();bajo=[];J.gan=null;const F=S.ban.fu,d=mezcla([0,2,3]).slice(0,S.n>12?2:1);
 noche={asalto:1,mod:'asalto',dirs:d,ol:0,tot:F<=1?3:2,cola:[],tregua:8,sp:0};modo='noche';zs=[];bs=[];its=[];ponGente();for(const k in S.w)S.mag[k]??=0;if(!S.mag[S.cur])recarga();vuelo=[];llamas=[];son('cuerno');
 aviso('Vienen los Caranchos','Los pistoleros se cubren y tiran. Los saqueadores van directo a la casa: si caen, recuperás lo robado.');ui()}
const olaV=lanzaOleada;lanzaOleada=function(){if(!noche.asalto)return olaV();const N=noche;N.ol++;N.tregua=0;obra=null;const q=Math.round((5+S.n*.6)*(1+.3*(N.ol-1))*DIF[S.dif].z);for(let i=0;i<q;i++)N.cola.push(i%5<2?'saqueador':'pistolero');if(S.ban.fu<=1&&N.ol==N.tot)N.cola.push('capo');N.sp=0;N.vel=Math.max(.35,9/q);aviso(`Asalto: grupo ${N.ol} de ${N.tot}`,'Vienen por el '+N.dirs.map(d=>DIRS[d]).join(' y '));son('cuerno');ui()};
const naceB=nace;nace=function(t){if(!noche.asalto)return naceB(t);const d=noche.dirs[ent(0,noche.dirs.length-1)];for(let i=0;i<40;i++){const x=d==0?ent(6,W.w-7):d==2?W.w-2:1,y=d==0?1:ent(5,W.h-9);if(!W.sol[id(x,y)]&&W.flujo?.[id(x,y)]<1e8){creaZ(t,x*T+8,y*T+8);return}}noche.cola.push(t)};
const marB=pasoMar;pasoMar=function(dt){if(noche?.asalto)return;marB(dt)};
function finAsalto(){its.forEach(i=>S.res[i.k]+=i.n);its=[];bs=[];zs=[];noche=null;modo='dia';S.asalto=0;const B=S.ban,b=25+S.n*3,c=15+S.n*2;if(B.e=='hostil'){B.fu--;B.v=S.n+3}S.res.b+=b;S.res.c+=c;S.res.p+=2;J.muerto=0;J.hp=vidaMax();J.x=casaC.x;J.y=(CY+3)*T+12;calcLuz();ponGente();son('gana');guardar();ui();pausa=true;
 modal(`<h2>Rechazaste el asalto</h2><p>Dejaron tirado ${ic('b',' '+b)} ${ic('c',' '+c)} ${ic('p',' 2')}.</p><p>${B.e=='vencida'?'Sin el Carancho, los demás se dispersan.':`Les queda gente para ${B.fu==1?'un asalto más, y en ese viene el Carancho en persona':B.fu+' asaltos más'}.${B.fu<=2?' Ya sabés dónde está su guarida: desde mañana aparece en Saqueo. Si bajás al Carancho ahí, se termina todo.':''}`}</p><p>Todavía falta la noche: repará lo que rompieron.</p><div class="row">${btn('volver','','Listo',0,'go')}</div>`)}

/* ---------- la guarida ---------- */
LUGARES.guarida={n:'La guarida de los Caranchos',d:'Está armada hasta los dientes. Si cae el Carancho, se termina la banda.',desde:9999,zona:'-',z:0,w:40,h:26,cof:11,gen:'pilas',loot:{b:[30,50,5],p:[2,4,4],c:[16,26,3],f:[2,5,3],med:[1,2,2]}};
LOOK.guarida=['#6a5a50','#625248','#a3262b'];MUEBLES.guarida=['tablas','armario','mesa'];
const nGuarida=()=>8+Math.round(S.n*.4);
const expB=armarExped;armarExped=function(k,c){expB(k,c);if(k!='guarida')return;zs=[];const l=W.lib.filter(([x,y])=>Math.hypot(x*T+8-W.salida.x,y*T+8-W.salida.y)>150);const pon=t=>{const[x,y]=l[ent(0,l.length-1)];creaZ(t,x*T+8,y*T+8,1)};for(let i=0;i<nGuarida();i++)pon(i%4==3?'saqueador':'pistolero');pon('capo')};
const zonaB=armaZona;armaZona=function(){zonaB();if(!S.diario&&S.ban?.e=='hostil'&&S.ban.fu<=2)S.zona.l.unshift({k:'guarida',c:'normal'})};

/* ---------- aliados en el techo ---------- */
const ALI=[{dx:.4},{dx:3.6}];
const torresB=pasoTorres;pasoTorres=function(dt){torresB(dt);if(S.ban?.e=='aliada'&&noche&&!noche.asalto)for(const a of ALI)tiraTorre(a,(CX+a.dx)*T,CY*T+4,135,11*(1+.06*S.n),1.6,dt)};
const extrasB=dibExtras;dibExtras=function(){extrasB();if(W.base&&noche&&!S.diario&&S.ban?.e=='aliada')for(const a of ALI){const F=SPR.pistolero[0],s=Math.cos(a.a??1.57)>=0?F.d:F.i;cx.drawImage(s,(CX+a.dx)*T-s.width/2|0,CY*T+6-s.height|0)}};

/* ---------- trato con ellos ---------- */
const pasaB=(e,d)=>{S.ban.e=e;S.ban.v=S.n+d};
const NEGO=[{t:'Pagarles',get c(){return{m:12+S.n*2,f:3}},f:()=>{pasaB('tregua',4);return'Cargan todo y se van. "Nos vemos en unos días", dice el Carancho.'}},
 {t:'Proponer una alianza',get c(){return{b:30+S.n*2,p:2}},f:()=>{pasaB('aliada',5);return'Se dan la mano. Desde esta noche, dos de ellos tiran desde tu techo. Cada tanto van a pedir su parte.'}},
 {t:'Decirles que no',f:()=>{pasaB('hostil',1);return'El Carancho sonríe. "Entonces lo venimos a buscar." No tardan en volver.'}}];
Object.assign(EVENTOS,{
 caranchos:{pend:1,n:'Los Caranchos',d:'Tres camionetas negras frenan en la puerta. Baja un tipo canoso, de campera larga. "Soy el Carancho. Esta zona es nuestra, y vivir acá se paga."',ops:NEGO},
 peaje:{pend:1,n:'Vuelven a cobrar',d:()=>'Las camionetas negras otra vez. El Carancho ni se baja: golpea la puerta con los dedos y espera.',ops:NEGO},
 cuota:{pend:1,n:'La parte de los Caranchos',d:'Tus aliados vienen a buscar lo suyo. También ofrecen un trabajo en conjunto.',ops:[
  {t:'Darles comida',c:{f:4},f:()=>{pasaB('aliada',5);return'Comen en tu vereda y cuentan chistes malos. La alianza sigue.'}},
  {t:'Mandar a alguien a un golpe con ellos',si:()=>S.gente.length>0||'No hay nadie para mandar',f:()=>{pasaB('aliada',5);const g=alguien();da({p:3,b:40});return suerte(.6)?`${P_(g)[0]} vuelve con 3 piezas y 40 balas.`:`${mella(g,45)} vuelve con heridas, 3 piezas y 40 balas.`}},
  {t:'Cortar la alianza',f:()=>{pasaB('hostil',2);return'"Mala idea", dice el Carancho. Se bajan del techo y se van.'}}]},
 asaltoAv:{pend:1,n:'Vienen los Caranchos',d:()=>`Un pibe pasa corriendo: "¡Vienen para acá, antes de que anochezca!". ${S.ban.fu<=1?'Esta vez viene el Carancho en persona.':'Las paredes te cubren de los tiros. Poné torretas y dejá a alguien de guardia.'}`,ops:[
  {t:'Esperarlos',f:()=>{S.asalto=S.n;return'Tenés el día para prepararte. El asalto empieza cuando termines, antes de la noche.'}},
  {t:'Pagar para que no vengan',get c(){return{c:25+S.n*4,b:25+S.n*2}},f:()=>{pasaB('tregua',4);return'Mandás todo con el pibe. A la tarde no aparece nadie.'}}]},
 rendicion:{pend:1,n:'Lo que quedó de la banda',d:'Dos caranchos llegan caminando, con las manos en alto. Sin su jefe no tienen a dónde ir. Traen lo que les quedaba.',ops:[
  {t:'Dejar que se quede uno',si:()=>hayLugar()||'No queda lugar en la casa',f:()=>{da({b:40,p:3});return`${entraAlguien(80)} se queda y trabaja callado. El otro sigue camino. Te dejaron 40 balas y 3 piezas.`}},
  {t:'Quedarte con las armas',f:()=>{da({b:80,p:6});return'Dejan 80 balas y 6 piezas en el piso y se van sin mirar atrás.'}}]}});
function eventoBanda(){const B=S.ban;if(!B){if(S.n<7||S.tut)return null;S.ban={e:'nada',fu:3,v:0};return'caranchos'}if(S.n<B.v||S.asalto==S.n||esFinal(S.n))return null;return{tregua:'peaje',aliada:'cuota',hostil:'asaltoAv',nada:'caranchos'}[B.e]||null}
const txtBanda=()=>{const B=S.ban;return!B||B.e=='nada'?'':`<h3>Los Caranchos</h3><p>${{tregua:`Hay tregua. Vuelven a cobrar el día ${B.v}.`,aliada:`Son aliados y dos tiran desde tu techo. Pasan a buscar su parte el día ${B.v}.`,hostil:`Están en guerra con vos. Les queda gente para ${B.fu} ${B.fu==1?'asalto':'asaltos'}. ${B.fu<=2?'Su guarida está en Saqueo.':''}`,vencida:'La banda ya no existe.'}[B.e]}</p>`};
