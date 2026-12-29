// Mapa de ruta: zonas con reglas propias, mudanza y viaje en camioneta.
// Zona nueva = una entrada en ZONAS, su mapa en armarBase y sus zombies/lugares con zona:'clave'.
const NOCHES_ZONA=5; // noches en cada zona antes de poder irse; en la última, antes del rescate
const ZONAS={
 barrio:{n:'El barrio',x:9,y:70,d:'Donde empezó todo.'},
 centro:{n:'El centro',x:31,y:34,d:'Salen de las alcantarillas, adentro de tu defensa, y algunos pasan por debajo de los muros.'},
 puerto:{n:'El puerto',x:54,y:66,d:'La marea sube de noche y tapa parte del terreno. Hay algo nadando.'},
 campo:{n:'El campo',x:74,y:32,d:'Pastizales altos que se prenden fuego y corren con el viento. Y jaurías.',f:1.2},
 militar:{n:'La base militar',x:87,y:64,d:'La artillería sigue disparando sola, contra ellos y contra vos. De acá salen los helicópteros.',f:.52,h:.85}};
const DE_TIERRA=['largo','ripio','trigal','bosque'];
const RUTAS={
 corto:{a:'centro',n:'La autopista',d:'Corta y repleta de zombies. Dos barricadas.',w:140,z:1.5,paradas:2,cof:1},
 largo:{a:'centro',n:'Las vías viejas',d:'Más larga y más tranquila. Tres barricadas, con tres cajas en cada una.',w:215,z:.8,paradas:3,cof:3},
 puente:{a:'puerto',n:'El puente',d:'Corto y angosto: vienen todos de frente o de atrás. Dos barricadas.',w:150,z:1.5,paradas:2,cof:1},
 costa:{a:'puerto',n:'La costanera',d:'Larga, con más cajas. Del agua salen ahogados.',w:220,z:.95,paradas:3,cof:3},
 ripio:{a:'campo',n:'El camino de ripio',d:'Corto. Te persiguen jaurías enteras. Dos barricadas.',w:155,z:1.15,paradas:2,cof:1},
 trigal:{a:'campo',n:'El trigal',d:'Largo, con más cajas. Salen de adentro del trigo, que se prende fuego. Tres barricadas.',w:225,z:.95,paradas:3,cof:3},
 minas:{a:'militar',n:'La ruta minada',d:'Corta. Hay minas en el camino: disparales antes de pasarles por encima. Dos barricadas.',w:160,z:1,paradas:2,cof:1},
 bosque:{a:'militar',n:'El bosque',d:'Largo y cerrado, con más cajas y soldados sueltos. Tres barricadas.',w:230,z:.8,paradas:3,cof:3}};
const ORDEN=Object.keys(ZONAS),ordenZ=()=>S?.orden||ORDEN,sigZona=()=>ordenZ()[ordenZ().indexOf(zonaAct())+1],nochesAca=()=>S.n-(S.zd||1),LLEGADA={};
const conEl=n=>n.replace(/^El /,'el ').replace(/^La /,'la '),alZona=n=>n.replace(/^El /,'al ').replace(/^La /,'a la ');
const zonaAct=()=>S?.zn||'barrio',enZona=o=>!o.zona||o.zona==zonaAct()||!!o.tb?.includes(zonaAct());
const puedeIrse=()=>!!S&&!S.diario&&!!ZONAS[sigZona()]&&nochesAca()>=NOCHES_ZONA;

/* ---------- zombies del centro ---------- */
Object.assign(ZOMB,{
 cavador:{n:'Cavador',hp:62,sp:27,dmg:15,r:5,w:2.6,desde:6,zona:'centro',base:1},
 escudo:{n:'Antidisturbios',hp:95,sp:16,dmg:13,r:6,w:3,desde:6,zona:'centro'}});
SPR.cavador=flash(cuerpo(ZT,P('#f0cf6a','#9aa67c','#c96f33','#9a5226','#4b4238',{A:'#6a4a35'})));
SPR.escudo=flash(cuerpo(ZT,P('#26303c','#8fae7a','#2f3c50','#222c3c','#1f2835',{R:'#4e5964'})).map(f=>{const d=lienzo(f.d.width+3,f.d.height,(r,g)=>{g.drawImage(f.d,0,0);r('#1c1020',11,3,5,13);r('#8fc0cc',12,4,3,11);r('#d5eef2',12,4,1,8);r('#4e5964',12,9,3,1)});return{d,i:espejo(d)}}));
let bajo=[]; // cavadores que van por debajo
function destapa(z,golpe){z.fin=1;for(let r=0;r<48;r+=6)for(let a=0;a<6.3;a+=.8){const x=z.x+Math.cos(a)*r,y=z.y+Math.sin(a)*r;if(!libre(x,y,4,'z'))continue;
  creaZ('cavador',x,y);const q=zs[zs.length-1];q.cd=golpe?2.6:.5;if(golpe){q.mar=tiempo+2.6;q.hp*=.6}q.act=tiempo;for(let i=0;i<12;i++)fx.push({x,y:y+4,vx:azar(-70,70),vy:azar(-80,-10),t:azar(.25,.5),c:i%2?'#6a5a50':'#8a7a6c',s:3});son('rompe');return}noche?.cola.push('cavador')}
function pasoBajo(dt){for(const z of bajo){const dx=casaC.x-z.x,dy=casaC.y-z.y,l=Math.hypot(dx,dy)||1,v=ZOMB.cavador.sp*(noche.mod=='luna'?1.3:1)*dt;z.x+=dx/l*v;z.y+=dy/l*v;
  if(Math.random()<.35)fx.push({x:z.x+azar(-5,5),y:z.y+azar(-3,3),vx:azar(-8,8),vy:-14,t:.4,c:'#8a7a6c',s:2});z.h=(z.h||0)-dt;if(z.h<=0){z.h=.16;(W.huellas??=[]).push([z.x,z.y,3])}
  const b=W.grid[id(lim(z.x/T|0,0,W.w-1),lim(z.y/T|0,0,W.h-1))];if(b?.t=='losa'){rompe(b,18);destapa(z,1);txt.push({x:z.x,y:z.y-14,s:'¡Losa!',t:.8,c:'#79c2b5'})}else if(l<48||!J.muerto&&dist(z,J)<24)destapa(z)}
 bajo=bajo.filter(z=>!z.fin);if(W.huellas){for(const h of W.huellas)h[2]-=dt;W.huellas=W.huellas.filter(h=>h[2]>0)}}
function frenaEscudo(z,d,o){ // de frente casi no le entra; un golpe de mano le abre la guardia
 if(o.mel){z.ab=tiempo+1.8;return d}if(z.ab>tiempo||o.kx==null||z.fx==null||o.kx*z.fx+o.ky*z.fy>-.45)return d;fx.push({x:z.x+z.fx*7,y:z.y-5,vx:azar(-40,40),vy:azar(-50,0),t:.18,c:'#d5eef2',s:2});return d*.15}

/* ---------- losa de hormigón ---------- */
EDIF.losa={n:'Losa de hormigón',d:'Los cavadores no pueden pasar por abajo: salen ahí mismo, lastimados y mareados. Se puede caminar por encima.',cost:{m:3,c:5},hp:260,casa:1,zona:'centro'};
ED.losa=l=>lienzo(16,16,r=>{r('#6f6a72',0,0,16,16);r('#a9a5a8',1,1,14,14);r('#c3c0c2',1,1,14,1);r('#8b878c',1,14,14,1);r('#8b878c',4,5,3,1);r('#8b878c',9,10,4,1);if(l>1){r(MET[1],1,4,14,1);r(MET[1],1,11,14,1)}if(l>2){r(MET[1],4,1,1,14);r(MET[1],11,1,1,14)}});
EDS.losa=[0,1,2,3].map(l=>l?ED.losa(l):null);EDU.losa=EDS.losa[1].toDataURL();

/* ---------- alcantarillas ---------- */
const ALC=[[15,10],[30,9],[13,20],[32,20],[18,25],[27,24]],TAPA=12,COSTO_TAPA={m:6,c:14};
const alcActivas=n=>ALC.map((_,i)=>i).sort((a,b)=>hashS(n+'-'+a)-hashS(n+'-'+b)).slice(0,Math.min(6,2+(Math.max(0,n-6)/2|0)));
const hayAlc=()=>zonaAct()=='centro'&&!!W?.base;
const alcEn=(x,y)=>zonaAct()=='centro'?ALC.findIndex(a=>a[0]==x&&a[1]==y):-1;
const ALC_U=lienzo(16,16,r=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);if(d<8)r(d>6.6?'#e2483d':d>5.4?'#6d7a85':'#0b070d',x,y)}}).toDataURL();
function alcCerca(){if(!hayAlc())return-1;return ALC.findIndex(([x,y],i)=>!(S.alc?.[i]>=TAPA)&&Math.hypot(x*T+8-J.x,y*T+8-J.y)<20)}
function tapaAlc(i,dt){if(!puede(COSTO_TAPA))return;W.at=W.ai==i?(W.at||0)+dt:dt;W.ai=i;J.usa=Math.min(.99,W.at/.9);if(W.at<.9)return;W.at=0;pagar(COSTO_TAPA);S.alc??={};S.alc[i]=TAPA;son('martillo');txt.push({x:J.x,y:J.y-16,s:'Tapada',t:1,c:'#79c2b5'});if(modo=='dia'){guardar();ui()}}
function naceAlc(t){ // true si el zombie intentó salir por una alcantarilla
 if(zonaAct()!='centro'||ZOMB[t].jefe||t=='cavador'||Math.random()>.34)return false;const l=alcActivas(S.n),i=l[ent(0,l.length-1)],[x,y]=ALC[i],X=x*T+8,Y=y*T+8;
 if(S.alc?.[i]>0){S.alc[i]--;son('golpe');fx.push({x:X,y:Y-3,vx:0,vy:-20,t:.3,c:MET[3],s:3});if(!S.alc[i]){aviso('Reventaron una tapa','Están saliendo de la alcantarilla.');son('rompe')}if(Math.random()<.5)noche.cola.push(t);return true} // la mitad queda atrapada abajo
 if(noche.ol==1&&!noche.avAlc){noche.avAlc=1;aviso('¡Salen de abajo!','Hay una alcantarilla abierta adentro de tu terreno.')}
 creaZ(t,X+azar(-3,3),Y+azar(-2,4));for(let k=0;k<6;k++)fx.push({x:X,y:Y,vx:azar(-40,40),vy:azar(-50,-10),t:.35,c:'#5f7a4a',s:2});return true}
const defs0=dibDefensas;dibDefensas=function(){defs0();if(!hayAlc())return;const act=alcActivas(S.n);
 ALC.forEach(([x,y],i)=>{const X=x*T,Y=y*T,on=act.includes(i),h=S.alc?.[i]||0;cx.fillStyle='#1c1020';cx.beginPath();cx.ellipse(X+8,Y+8,8,7,0,0,7);cx.fill();cx.fillStyle=h?MET[1]:'#0b070d';cx.beginPath();cx.ellipse(X+8,Y+8,6,5,0,0,7);cx.fill();
  if(h){cx.fillStyle=MET[3];cx.fillRect(X+3,Y+7,10,1);cx.fillRect(X+3,Y+10,10,1);cx.fillStyle='#f0cf6a';for(const[a,b]of[[4,4],[11,4],[4,11],[11,11]])cx.fillRect(X+a,Y+b,1,1);if(h<TAPA)vida(X+2,Y-3,12,h/TAPA,'#79c2b5')}
  if(on){cx.strokeStyle=h?'#79c2b5':'#e2483d';cx.lineWidth=1;cx.globalAlpha=calmo?1:.6+.4*Math.sin(tiempo*4+i);cx.beginPath();cx.ellipse(X+8,Y+8,10,9,0,0,7);cx.stroke();cx.globalAlpha=1;if(!h&&!calmo&&!pausa&&Math.random()<.12)fx.push({x:X+azar(4,12),y:Y+4,vx:azar(-4,4),vy:-22,t:.8,c:'#c3b0b488',s:3})}});
 for(const[x,y,t]of W.huellas||[]){cx.globalAlpha=Math.min(1,t/1.5);cx.fillStyle='#3a3038';cx.fillRect(x-4|0,y-1|0,8,4);cx.fillStyle='#8a7a6c';cx.fillRect(x-3|0,y-2|0,5,2);cx.globalAlpha=1}
 for(const z of bajo){cx.fillStyle='#1c1020';cx.fillRect(z.x-7|0,z.y-4|0,14,9);cx.fillStyle='#8a7a6c';cx.fillRect(z.x-6|0,z.y-3|0,12,6);cx.fillStyle='#b0a08e';cx.fillRect(z.x-4|0,z.y-4|0,7,3)}};

/* ---------- mapa del centro ---------- */
const edificio=(tw,th,c,s)=>lienzo(tw*T,th*T+10,(r,g)=>{const w=tw*T,h=th*T+10,f=h-40;semilla=s;r('#1c1020',0,0,w,h);r(c[0],1,1,w-2,f);r(c[1],3,3,w-6,2);r(c[2],3,f-3,w-6,2);
 for(let i=0;i<tw*th/4;i++){const x=6+rs()*(w-26)|0,y=6+rs()*Math.max(1,f-20)|0;r('#1c1020',x,y,12,9);r(MET[1],x+1,y+1,10,7);r(MET[2],x+3,y+3,6,3)}
 r(c[3],1,f+1,w-2,39);r(c[2],1,f+1,w-2,2);for(let x=5;x<w-10;x+=12)for(let y=f+5;y<h-17;y+=11){const v=rs();r('#1c1020',x,y,8,8);r(v<.22?'#ffd977':v<.4?'#3a2c33':'#4e6472',x+1,y+1,6,6);if(v>.4)r('#7d95a0',x+1,y+1,2,3)}
 for(let x=4;x<w-18;x+=26){const q=['#c0443c','#5f8f86','#c98a3c','#7a5a86'][rs()*4|0];r('#1c1020',x,h-15,22,15);r('#33424e',x+1,h-12,20,12);r(q,x,h-16,22,5);for(let i=0;i<22;i+=6)r('#f1e6cf',x+i,h-16,3,5)}});
const MANZANAS=[[0,0,16,3],[29,0,17,3],[0,8,8,3],[38,8,8,3],[0,17,8,3],[38,16,8,3],[0,25,8,3],[38,25,8,3]];
const COLE=[['#7a6a72','#94838a','#57494f','#a08a80'],['#5d6873','#788692','#434d57','#8b98a0'],['#8a6a58','#a58470','#634a3d','#b59a80']];
const EDIFS=MANZANAS.map((m,i)=>edificio(m[2],m[3],COLE[i%3],31+i*7));
Object.assign(MSPR,{
 contenedor:caja3(16,20,r=>{r('#1c1020',0,4,16,15);r('#4d7a4a',1,6,14,11);r('#6a9a62',1,6,14,2);r('#1c1020',0,3,16,3);r('#3a5c3a',1,3,14,2);r('#38522d',4,9,1,8);r('#38522d',11,9,1,8);r('#1c1020',2,17,3,3);r('#1c1020',11,17,3,3)}),
 puesto:caja3(16,24,r=>{r('#1c1020',0,2,16,21);r('#4d6b5a',1,3,14,19);r('#e2483d',0,2,16,4);for(let i=0;i<16;i+=4)r('#f1e6cf',i,2,2,4);r('#33242f',2,8,12,8);for(let i=0;i<4;i++)r(['#f0cf6a','#79c2b5','#d8dcd6','#e2483d'][i],3+i*3,10,2,4);r(MAD[0],1,17,14,2)}),
 barricada:caja3(16,40,r=>{for(let i=0;i<4;i++){r('#1c1020',0,2+i*9,16,10);r(MAD[i%2],1,3+i*9,14,4);r(MAD[3],1,3+i*9,14,1);r(MET[1],2,8+i*9,12,2);r('#1c1020',3+i*2,4+i*9,2,7)}})});
Object.assign(NODO,{contenedor:{v:'revisar el contenedor',mix:{m:[3,6,3],c:[5,9,5],f:[1,2,3],b:[5,10,2]},u:2,t:.9,vu:3},puesto:{v:'desarmar el puesto',k:'m',g:[6,9],u:3,t:.8,vu:5},barricada:{v:'desarmar la barricada',k:'m',g:[5,9],u:1,t:1.5}});
function armarCentro(){
 const w=W=baseW=mundo(BW,BH);w.base=1;semilla=177;
 w.suelo=lienzo(BW*T,BH*T,r=>{r('#4c4650',0,0,BW*T,BH*T);for(let i=0;i<7000;i++)r(rs()<.5?'#57505b':'#423c46',rs()*BW*T|0,rs()*BH*T|0,2,1);
  // playón donde está la casa
  for(let y=7;y<28;y++)for(let x=10;x<36;x++){r((x+y)&1?'#8b8582':'#837d7b',x*T,y*T,T,T);if(rs()<.16)r('#756f6e',x*T+rs()*10|0,y*T+rs()*12|0,5,2);if(rs()<.05)r('#5e6a37',x*T+rs()*12|0,y*T+rs()*12|0,2,3)}
  for(let i=0;i<8;i++){r('#d8d3cc',(11+i*3)*T,8*T,2,2*T+8);r('#d8d3cc',(11+i*3)*T,25*T,2,2*T)}
  for(let a=0;a<1200;a++){const x=(CX+2+(rs()+rs()-1)*5)*T|0,y=(CY+2.5+(rs()+rs()-1)*4)*T|0;r(['#94784f','#86693f','#a08459'][a%3],x,y,4,2)}
  for(let y=2;y<96;y+=20)r('#d8c98f',22.5*T,y,2,11);for(let x=4;x<9*T;x+=26){r('#d8c98f',x,14*T,14,2);r('#d8c98f',x+37*T,13*T+8,14,2)}for(let x=4;x<BW*T;x+=32)r('#d8c98f',x,31*T,16,2);
  for(let i=0;i<9;i++)r('#d8d3cc',(17.4+i*1.3)*T,6*T+2,11,9);
  for(const[x,y,a,b]of MANZANAS){r('#a39a90',x*T-10,y*T-6,a*T+20,b*T+16);for(let q=-10;q<a*T+10;q+=16)r('#8a8179',x*T+q,(y+b)*T,1,10)}});
 MANZANAS.forEach(([x,y,a,b],i)=>{w.props.push({s:EDIFS[i],x:x*T,y:(y+b)*T-EDIFS[i].height,b:(y+b)*T});for(let q=0;q<a;q++)for(let k=0;k<b;k++)w.sol[(y+k)*BW+x+q]=1});
 const pon=(t,tx,ty,tw=1,th=1)=>{const sp=t=='ruina'?RUINA:t=='auto'?AUTOS[(tx+ty)%2]:t=='arbol'?ARBOLES[(tx+ty)%3]:MSPR[t];w.props.push({s:sp,x:tx*T+tw*T/2-sp.width/2,y:(ty+th)*T-sp.height+(t=='arbol'?3:0),b:(ty+th)*T});for(let a=0;a<tw;a++)for(let b=0;b<th;b++)w.sol[(ty+b)*BW+tx+a]=1;nodo(w,t,w.props[w.props.length-1],tx,ty,tw,th)};
 for(const L of LOTES)pon('ruina',L.x,L.y,4,3);
 for(const[x,y]of[[18,3],[25,5],[4,13],[40,14],[10,30],[31,32],[20,33],[2,30],[42,29]])pon('auto',x,y,2);
 for(const[x,y]of[[9,8],[36,9],[9,24],[36,23],[14,29],[30,28]])pon('contenedor',x,y);for(const[x,y]of[[16,6],[29,6],[9,18],[36,18],[24,29]])pon('puesto',x,y);for(const[x,y]of[[11,12],[34,13],[11,23],[34,25]])pon('arbol',x,y);
 for(let a=0;a<4;a++)for(let b=0;b<3;b++)w.sol[(CY+b)*BW+CX+a]=2;
 sincNodos();w.limpio=lienzo(BW*T,BH*T,(r,g)=>g.drawImage(w.suelo,0,0));sincro()}

/* ---------- lugares del centro ---------- */
Object.assign(LUGARES,{
 oficinas:{n:'Oficinas',d:'Pisos de escritorios. Mucha chatarra y algún cajón con sorpresas.',desde:1,zona:'centro',z:12,w:34,h:24,cof:9,loot:{c:[11,19,5],m:[8,14,4],med:[1,1,1],p:[1,2,2]}},
 shopping:{n:'Shopping',d:'Locales a medio saquear: comida, madera y balas.',desde:1,zona:'centro',z:15,w:38,h:25,cof:10,gen:'salon',loot:{m:[10,17,5],f:[2,4,4],b:[12,22,3]}},
 subte:{n:'Subte',d:'No hay luz y los trenes siguen pasando solos. Si suena la bocina, salí de las vías.',desde:1,zona:'centro',z:14,w:42,h:24,cof:9,gen:'subte',loot:{c:[12,20,4],p:[1,3,3],b:[14,26,3],f:[1,3,2]}},
 banco:{n:'Banco',d:'La bóveda está llena de piezas, y de gente que se encerró a tiempo.',desde:1,zona:'centro',z:20,w:32,h:24,cof:9,loot:{p:[2,3,5],b:[18,34,3],c:[8,14,2]}},
 ruta:{n:'La ruta',d:'',desde:999,z:0,w:0,h:0,cof:0,gen:'abierto',loot:{m:[12,20,4],c:[12,20,4],f:[2,4,3],b:[16,28,3],p:[1,3,2],med:[1,1,1]}}});
Object.assign(LOOK,{oficinas:['#8f979c','#858d92','#5d7a8c'],shopping:['#c9bfae','#bdb2a0','#b05a7a'],subte:['#8d8a86','#827f7b','#c9b26a'],banco:['#a89a80','#9c8e74','#6d5a44']});
Object.assign(MUEBLES,{oficinas:['mesa','mesa','armario'],shopping:['estante','heladera'],subte:['armario','estante'],banco:['armario','mesa'],ruta:[]});
const LUG_CENTRO=['oficinas','shopping','subte','banco','farmacia','comisaria','hospital'];
const LUG_ZONA={centro:LUG_CENTRO},FIRMA={centro:'subte',puerto:'barco',campo:'maizal',militar:'arsenal'};
const lugAbiertos=()=>LUG_ZONA[zonaAct()]||Object.keys(LUGARES).filter(k=>LUGARES[k].desde<=S.n&&!LUGARES[k].zona);
const zona0=armaZona;armaZona=function(){zona0();for(const z of S.zona.l)if((z.k=='subte'||z.k=='bunker')&&z.c!='pasado')z.c='oscuro'};
function pasoTren(dt){const V=W.vias;if(!V)return;const R_=W.tren??={t:9,d:1},y0=V[0]*T,y1=(V[1]+1)*T;
 if(R_.x==null){const a=R_.t;R_.t-=dt;if(a>2.4&&R_.t<=2.4){son('cuerno');if(J.y>y0-14&&J.y<y1+14)aviso('¡Viene el tren!','Salí de las vías.')}if(R_.t<=0){R_.d=Math.random()<.5?1:-1;R_.x=R_.d>0?-190:W.w*T+190;R_.g=0}return}
 R_.x+=R_.d*430*dt;sacudon=Math.max(sacudon,2);const en=o=>Math.abs(o.x-R_.x)<92&&o.y>y0-1&&o.y<y1+1;for(const z of zs)if(!z.fin&&en(z))daña(z,1500,{});
 if(!R_.g&&en(J)){R_.g=1;J.inv=0;J.dash=0;lastima(55);if(modo!='exped')return;J.y=J.y<(y0+y1)/2?y0-7:y1+7}
 for(const g of gs.slice())if(en(g)&&!g.tr){g.tr=1;hiere(g,45);g.y=g.y<(y0+y1)/2?y0-7:y1+7}
 if(R_.x<-200||R_.x>W.w*T+200){R_.x=null;R_.t=azar(10,15);for(const g of gs)g.tr=0}}
const TREN=lienzo(184,46,r=>{r('#1c1020',0,0,184,46);for(let i=0;i<3;i++){const x=2+i*61;r('#c9b26a',x,2,58,40);r('#e6d28c',x,2,58,3);r('#8d7a45',x,34,58,8);r('#c0443c',x,28,58,5);for(let k=0;k<4;k++){r('#1c1020',x+4+k*14,10,10,13);r('#ffe9a0',x+5+k*14,11,8,11)}}r('#fff3c0',0,20,3,7);r('#fff3c0',181,20,3,7)});
const ext0=dibExtras;dibExtras=function(){ext0();const V=W.vias,t=W.tren;if(!V||!t)return;const y=(V[0]+V[1]+1)/2*T;if(t.x!=null)cx.drawImage(TREN,t.x-92|0,y-25|0);
 else if(t.t<2.4&&(calmo||(tiempo*6|0)%2)){cx.fillStyle='#ff4a3a';for(let x=3;x<W.w;x+=6){cx.fillRect(x*T,V[0]*T-3,5,3);cx.fillRect(x*T,(V[1]+1)*T,5,3)}}};

/* ---------- mudanza ---------- */
const topeCarga=()=>S.n>20?640:S.n>15?500:S.n>10?380:260;
function carga(){const r={m:S.res.m,c:S.res.c};let q={m:0,c:0,p:0};for(const b of S.ed){const v=vuelto(b);for(const k in v)q[k]=(q[k]||0)+v[k]}for(const L of lotesUso()){q.m+=35;q.c+=28}
 return{m:Math.min(topeCarga(),r.m+q.m|0),c:Math.min(topeCarga(),r.c+q.c|0),p:S.res.p+q.p}}
const nivelNuevo=()=>Math.max(Math.min(S.lv,2),S.lv-1);
function mudarse(zn,b,mal){const c=carga(),k=mal?.6:1;Object.assign(S.res,{m:Math.floor(c.m*k),c:Math.floor(c.c*k),p:c.p});for(const i in b)S.res[i]=(S.res[i]||0)+b[i];
 S.lv=nivelNuevo();S.chp=CASA[S.lv].hp;S.zn=zn;S.zd=S.n;S.ed=nueva('normal').ed;for(const e of S.ed)e.hp=maxHP(e);S.lotes={};S.nat={};S.alc={};S.pq={};S.visto={};S.zona=null;S.viajes=viajesMax();S.fz=fzMax();S.ruido=.7;S.herido=mal?1:0;if(S.tut)finTut();
 exped=null;noche=null;modo='dia';entra(S);dlgLlegada(b,mal)}
LLEGADA.centro=()=>({t:'Llegaste al centro',d:'Encontraste una casa en un playón entre los edificios. Acá las reglas son otras:',f:[
 [ALC_U,'Alcantarillas','Hay seis adentro de tu terreno. Las que tienen un anillo rojo se abren esa noche. Si las tapás con E, la mitad queda atrapada abajo hasta que revienten la tapa. O rodealas de púas y torretas y esperalos ahí.'],
 [SPR.cavador[0].d.toDataURL(),'Cavador','Pasa por debajo de los muros. Una losa de hormigón lo obliga a salir ahí mismo, y las explosiones también.'],
 [SPR.escudo[0].d.toDataURL(),'Antidisturbios','De frente casi no le entran las balas. Golpealo con F para abrirle la guardia, quemalo o agarralo de costado con torretas.']],p:''});
function dlgLlegada(b,mal){pausa=true;const e=Object.entries(b).filter(([,v])=>v),L=LLEGADA[zonaAct()]();modal(`<h2>${L.t}</h2><p>${mal?'La camioneta quedó destrozada: perdiste parte de los materiales y esta noche arrancás con heridas. ':''}${e.length?'En la ruta juntaste '+e.map(([k,v])=>ic(k,' '+v)).join('  ')+'. ':''}${L.d}</p>
 ${L.f.map(([s,t,d])=>`<div class="it" style="grid-template-columns:42px 1fr"><img src="${s}" width="36" alt=""><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}
 <p>${L.p} Hay lugares nuevos para saquear. Por la mudanza, esta noche vienen menos.</p>${txtRegla(zonaAct())}<div class="row">${btn('volver','','A trabajar',0,'go')}</div>`)}

/* ---------- mapa de ruta ---------- */
const mapaImg=o=>lienzo(400,170,(r,g)=>{semilla=91;r('#7d7a45',0,0,400,170);for(let i=0;i<2600;i++)r(['#8b8750','#6f6d3d','#99935a'][i%3],rs()*400|0,rs()*170|0,rs()<.3?3:1,1);
 for(let x=150;x<290;x++){const y=128+Math.sin(x/17)*8|0;r('#3f6f82',x,y,1,170-y);if(rs()<.4)r('#8fc0cc',x,y+4+rs()*34|0,4,1);r('#c9b98f',x,y-2,1,2)}
 for(let y=0;y<62;y+=5){r('#c9a24c',262,y,76,2);r('#a8863c',262,y+2,76,1)}
 const pts=Object.values(ZONAS).map(z=>[z.x*4,z.y*1.7]),cam=(a,b,al,c,q)=>{for(let i=0;i<=120;i++){const t=i/120,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*al;if(q&&i%4>1)continue;r('#33242f',x-2|0,y-2|0,5,5);r(c,x-1|0,y-1|0,3,3)}};
 for(let k=0;k<4;k++){const a=pts[ORDEN.indexOf(o[k])],b=pts[ORDEN.indexOf(o[k+1])];cam(a,b,-18,'#c3b0b4');cam(a,b,22,'#a8713f',1)}
 for(let i=0;i<26;i++){const x=rs()*380|0,y=rs()*140|0;if(pts.some(p=>Math.hypot(p[0]-x-15,p[1]-y-19)<44)||x>130&&x<290&&y>70)continue;g.drawImage(ARBOLES[i%3],x,y,15,19)}
 const c=(i,s,dx,dy,w,h)=>g.drawImage(s,pts[i][0]+dx|0,pts[i][1]+dy|0,w,h);g.imageSmoothingEnabled=false;
 c(0,CASAS[1],-17,-26,34,33);c(0,RUINA,-34,-16,20,20);c(0,RUINA,18,-14,20,20);
 for(const[x,w,h,q]of[[-30,16,34,0],[-13,14,48,1],[2,16,40,2],[19,13,28,0]]){const X=pts[1][0]+x|0,Y=pts[1][1]+14|0;r('#1c1020',X,Y-h,w,h);r(COLE[q][3],X+1,Y-h+1,w-2,h-1);for(let a=3;a<w-3;a+=4)for(let b=4;b<h-4;b+=5)r(rs()<.3?'#ffd977':'#4e6472',X+a,Y-h+b,2,3)}
 {const X=pts[2][0]|0,Y=pts[2][1]|0;['#c0443c','#5f8f86','#c98a3c'].forEach((q,i)=>{r('#1c1020',X-26+i*16,Y-4,16,10);r(q,X-25+i*16,Y-3,14,8)});r('#1c1020',X+18,Y-34,3,40);r('#1c1020',X-8,Y-34,40,3);r('#d8a23c',X-7,Y-33,38,1);r('#1c1020',X-4,Y-31,1,14)}
 {const X=pts[3][0]|0,Y=pts[3][1]|0;r('#1c1020',X-14,Y-12,26,18);r('#a8413a',X-13,Y-11,24,16);r('#1c1020',X-16,Y-16,30,5);r('#6a4a35',X-15,Y-15,28,3);r('#1c1020',X+14,Y-22,11,28);r(MET[0],X+15,Y-21,9,26);r(MET[3],X+15,Y-21,2,26)}
 {const X=pts[4][0]|0,Y=pts[4][1]|0;r('#1c1020',X-22,Y-8,42,16);r('#686c47',X-21,Y-7,40,14);for(let i=0;i<8;i++)r('#4d5a3a',X-20+i*5,Y-4,2,8);r('#1c1020',X+8,Y-28,10,22);r('#8d9aa3',X+9,Y-27,8,6);r('#1c1020',X-23,Y+8,46,3)}});
const mapasU={},mapaU=()=>{const k=ordenZ().join();return mapasU[k]??=mapaImg(ordenZ()).toDataURL()};
const mapaHtml=()=>`<div class="mapa"><img src="${mapaU()}" alt="Mapa con las cinco zonas"><div>${Object.entries(ZONAS).map(([k,z])=>`<span class="${k==zonaAct()?'aca':''}" style="left:${z.x}%;top:${z.y+9}%">${ordenZ().indexOf(k)+1}. ${z.n}</span>`).join('')}</div></div>`;
function panelMapa(){const z=ZONAS[zonaAct()],sig=sigZona();return`${mapaHtml()}<h3>Estás en ${conEl(z.n)}</h3><p>${z.d}</p>${txtRegla(zonaAct())}${txtPel()}`+(!sig?`<p>${S.final?'El helicóptero ya vino. Podés seguir acá sin fin.':esFinal(S.n)?'<b>Es la última noche.</b> Cuando caiga el General, corré al helipuerto.':`El helicóptero llega al final de la quinta noche acá. Faltan ${NOCHES_ZONA-nochesAca()} noches, contando la de hoy.`}</p>`:puedeIrse()?`<p>El camino ${alZona(ZONAS[sig].n)} está abierto. Te conviene ir temprano: al llegar tenés el día entero para armar la casa nueva.</p>${btn('mapa','','Elegir el camino',0,'go')}`:`<p>Para que se abra el camino ${alZona(ZONAS[sig].n)} tenés que aguantar ${NOCHES_ZONA-nochesAca()==1?'una noche más':(NOCHES_ZONA-nochesAca())+' noches más'} acá.</p>`)}
function dlgMapa(){if(!puedeIrse()||modo!='dia')return;pausa=true;const c=carga();modal(`<h2>¿Por dónde vamos?</h2>${mapaHtml()}${txtRegla(sigZona())}<div class="cards">${Object.entries(RUTAS).filter(([,r])=>r.a==sigZona()).map(([k,r])=>btn('viajar',k,`<h3>${r.n}</h3><p>${r.d}</p>`)).join('')}</div>
 <p><b>Va con vos:</b> tu gente, las armas, tu nivel y tus cartas, los beneficios de misiones, la comida, las balas y los botiquines. De lo construido recuperás parte: en total cargás ${ic('m',' '+c.m)} ${ic('c',' '+c.c)} ${ic('p',' '+c.p)} (la camioneta lleva hasta ${topeCarga()} de madera y ${topeCarga()} de chatarra).</p>
 <p><b>Se queda:</b> la casa, las defensas y la cuadra. La casa nueva es de nivel ${nivelNuevo()}. No se puede volver.</p><div class="row">${btn('volver','','Todavía no')}</div>`)}

/* ---------- viaje en camioneta ---------- */
function salirDeViaje(k){if(!puedeIrse()||modo!='dia'||RUTAS[k]?.a!=sigZona())return;guardar();const R_=RUTAS[k],w=W=mundo(R_.w,22);pausa=false;modal('');obra=elegido=null;gs=[];bs=[];its=[];fx=[];zs=[];vuelo=[];llamas=[];
 w.lug='ruta';w.cond='normal';w.nodos=[];w.cofres=[];semilla=1+Math.random()*1e8|0;const set=(x,y,v)=>w.sol[y*w.w+x]=v;
 w.suelo=lienzo(w.w*T,22*T,r=>{r('#7d7a45',0,0,w.w*T,22*T);for(let i=0;i<w.w*70;i++)r(['#8b8750','#6f6d3d','#5e6a37'][i%3],rs()*w.w*T|0,rs()*22*T|0,rs()<.3?3:1,rs()<.2?3:1);
  if(k=='puente'){r('#2c5a70',0,0,w.w*T,22*T);for(let i=0;i<w.w*9;i++)r(i%3?'#3f7f92':'#8fc0cc',rs()*w.w*T|0,rs()*22*T|0,8,1);r('#1c1020',0,6*T-5,w.w*T,10*T+16);r('#a39a90',0,6*T-3,w.w*T,10*T+6)}
  if(k=='costa'){r('#c9b98f',0,15*T,w.w*T,2*T);r('#2c5a70',0,17*T,w.w*T,5*T);for(let i=0;i<w.w*5;i++)r(i%3?'#3f7f92':'#8fc0cc',rs()*w.w*T|0,(17+rs()*5)*T|0,8,1);r('#d5eef2',0,17*T,w.w*T,2)}
  if(k=='trigal'){r('#c9a24c',0,0,w.w*T,7*T);r('#c9a24c',0,15*T,w.w*T,7*T)}if(k=='bosque')for(let i=0;i<w.w*40;i++)r(i%2?'#4d5a3a':'#3f4a30',rs()*w.w*T|0,rs()*22*T|0,4,2);
  if(!DE_TIERRA.includes(k)){r('#4c4650',0,7*T,w.w*T,8*T);for(let i=0;i<w.w*20;i++)r(rs()<.5?'#57505b':'#423c46',rs()*w.w*T|0,(7+rs()*8)*T|0,2,1);r('#d8d3cc',0,7*T+4,w.w*T,1);r('#d8d3cc',0,15*T-5,w.w*T,1);for(let x=0;x<w.w*T;x+=36)r('#d8c98f',x,11*T-1,18,2)}
  else{r('#94784f',0,8*T,w.w*T,6*T);for(let i=0;i<w.w*30;i++)r(['#86693f','#a08459','#7a6a5a'][i%3],rs()*w.w*T|0,(8+rs()*6)*T|0,3,2);if(k=='largo'){for(let x=0;x<w.w*T;x+=12)r('#5a3a28',x,16*T,7,14);r(MET[1],0,16*T+2,w.w*T,2);r(MET[1],0,16*T+10,w.w*T,2)}}});
 const prop=(s,x,y,tw,th,dy=0)=>{const p={s,x:x*T+tw*T/2-s.width/2,y:(y+th)*T-s.height+dy,b:(y+th)*T};w.props.push(p);for(let a=0;a<tw;a++)for(let b=0;b<th;b++)if(x+a<w.w)set(x+a,y+b,1);return p};
 if(k=='puente')for(let x=0;x<w.w;x++)for(let y=0;y<22;y++)if(y<6||y>15)set(x,y,1);
 if(k!='puente')for(let x=1;x<w.w-5;x+=k=='bosque'?ent(1,3):ent(3,6)){const v=rs();if(v<.16&&k!='bosque')prop(RUINA,x,ent(0,1),4,3);else prop(ARBOLES[x%3],x,ent(1,3),1,1,3);if(k!='costa'&&rs()<.7)prop(ARBOLES[(x+1)%3],x+1,ent(19,20),1,1,3)}
 const paradas=[];for(let i=1;i<=R_.paradas;i++){const x=Math.round(w.w*i/(R_.paradas+1)),ns=[];for(const y of[7,9,11,13]){nodo(w,'barricada',prop(MSPR.barricada,x,y,1,2),x,y,1,2);ns.push(w.nodos[w.nodos.length-1])}
  paradas.push({x,ns});for(let c=0;c<R_.cof;c++)w.cofres.push({x:(x+[4,-3,2][c])*T+8,y:(k=='puente'||k=='costa'?[6.5,6.5,14.5]:[5.5,5.5,17])[c]*T+8,ab:0,t:0});for(let q=0;q<Math.round((4+S.n/3)*R_.z);q++)creaZ(tipoRuta(k),(x+azar(2,11))*T,ent(6,14)*T,1)}
 // despeja las cajas por si cayó un árbol encima
 for(const c of w.cofres)set(c.x/T|0,c.y/T|0,0);
 preparaRuta(k,paradas);
 const cam_={s:CAMIONETA,x:0,y:0,b:0};w.props.push(cam_);w.salida={x:5*T,y:11*T};
 exped={k:'ruta',botin:{},t:999,sp:0,fl:0,viaje:{k,hp:0,mx:260+45*S.lv,paradas,i:0,cam:cam_,sp:1.5,para:null}};exped.viaje.hp=exped.viaje.mx;J.hp=vidaMax();J.muerto=0;J.x=w.salida.x;J.y=w.salida.y;cam={x:J.x-VW/2,y:J.y-VH/2};modo='exped';if(!S.mag[S.cur])recarga();
 aviso(R_.n,'Cuidá la camioneta: dispará a los que se acerquen.');son('noche');ui()}
const arriba=()=>!!exped?.viaje&&!exped.viaje.para;
function pegaCamioneta(d){const v=exped.viaje;if(!v||J.inv>0)return;J.inv=.12;v.hp-=d*.8;sacudon=Math.max(sacudon,2);son('golpe');if(v.hp<=0){v.hp=0;son('boom');finViaje(true)}}
function pasoViaje(dt){const e=exped,v=e.viaje,s=W.salida,R_=RUTAS[v.k];
 if(!v.para){const p=v.paradas[v.i];if(p&&s.x+26>=p.x*T){v.para=p;p.av=0;aviso('Barricada','Bajate, desarmala con E y volvé a la camioneta.');son('cuerno')}else{s.x+=62*dt;if(Math.random()<.4)fx.push({x:s.x-16,y:s.y+8,vx:-20,vy:-8,t:.4,c:'#b0a08e',s:2})}
  J.x=s.x-4;J.y=s.y-4;J.paso=0;J.dash=0;
  for(const z of zs)if(!z.fin&&Math.abs(z.y-s.y)<13&&z.x>s.x+4&&z.x<s.x+24&&!(z.at>tiempo)){z.at=tiempo+.5;daña(z,70+S.n*4,{k:160,kx:.6,ky:z.y>s.y?.8:-.8});v.hp-=ZOMB[z.t].r>6?9:2;son('golpe');if(v.hp<=0){v.hp=0;return finViaje(true)}}}
 else{const p=v.para;if(p.ns.every(n=>n.u)){if(!p.av){p.av=1;aviso('Camino libre','Volvé a la camioneta.')}if(dist(J,s)<26){v.para=null;v.i++}}}
 v.cam.x=s.x-17;v.cam.y=s.y-12;v.cam.b=v.para?s.y+8:J.y+4;
 if(v.k=='costa'){v.ah=(v.ah||3)-dt;if(v.ah<=0&&zs.length<42){v.ah=2.6;const x=s.x+azar(10,VW*.45);if(x<W.w*T-20)creaZ('ahogado',x,17*T+8)}}
 pasoRuta(v,s,dt);if(!exped)return;
 e.sp-=dt;if(e.sp<=0&&zs.length<42){e.sp=(v.para?2.6:.95)/R_.z/(1+S.n*.025);const ad=Math.random()<.72,x=s.x+(ad?1:-1)*(VW*.5+azar(20,60));for(let i=0;i<8;i++){const y=ent(6,15)*T+8;if(x>12&&x<W.w*T-12&&libre(x,y,4,'z')){creaZ(!ad&&Math.random()<.7?'corredor':tipoRuta(v.k),x,y);break}}}
 for(const z of zs)if(z.x<s.x-VW*.9&&!v.para)z.fin=1;
 e.fl-=dt;if(e.fl<=0||!W.flujo){e.fl=.4;W.flujo=flujoDesde([[J.x/T|0,J.y/T|0]],()=>1)}
 if(s.x>(W.w-4)*T)finViaje(false)}
function finViaje(mal){const b=exped.botin;if(mal)for(const k in b)b[k]=Math.floor(b[k]/2);zs=[];bs=[];its=[];fx=[];J.muerto=0;son(mal?'pierde':'gana');mudarse(RUTAS[exped.viaje.k].a,b,mal)}
const faseViaje=()=>{const v=exped.viaje;return`<b>${RUTAS[v.k].n}</b> · camioneta ${Math.ceil(Math.max(0,v.hp)/v.mx*100)}% · recorrido ${Math.min(100,W.salida.x/(W.w*T)*100|0)}%${v.para?' · <span class="no">barricada</span>':''}`};

/* ---------- enganches ---------- */
const abre0=abreDia;abreDia=function(){abre0();if(puedeIrse()&&S.avZona!=sigZona()){S.avZona=sigZona();guardar();aviso('Se abrió el camino '+alZona(ZONAS[sigZona()].n),'Miralo en la pestaña Mapa.')}};
ACC.abredia=()=>abreDia();
Object.assign(ACC,{mapa:dlgMapa,viajar:k=>salirDeViaje(k)});
