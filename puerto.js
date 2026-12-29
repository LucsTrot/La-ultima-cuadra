// El puerto: marea que sube por olas, ahogados, arponeros, bombas de achique y un barco que se hunde.

/* ---------- agua ---------- */
const MAR_BAJA=28.6*T; // borde del muelle: de acá para abajo siempre es mar
const enPuerto=()=>zonaAct()=='puerto';
const marAlta=()=>(22.2-Math.min(2.6,Math.max(0,S.n-11)*.45))*T; // hasta dónde llega esta noche
const bombas=()=>S.ed.filter(b=>b.t=='bomba'),alcBomba=b=>EDIF.bomba.rng+13*(b.l-1);
const secado=(x,y)=>bombas().some(b=>Math.hypot(b.x*T+8-x,b.y*T+8-y)<alcBomba(b));
function mojado(x,y){ // sirve para la base y para el barco
 if(W?.base)return enPuerto()&&y>(W.mar??MAR_BAJA)&&(y>MAR_BAJA||!secado(x,y));
 return!!W?.hunde&&(W.hunde.d>0?x<W.hunde.x:x>W.hunde.x)}
const frenoZ=z=>(z.hel>tiempo?.4:1)*(z.ace>tiempo?1.5:1)*(enPasto(z)&&z.t!='perro'?.8:1)*(W.agua?.7:mojado(z.x,z.y)?z.t=='ahogado'?1.75:.68:1);
const frenoJ=()=>W.agua?.76:mojado(J.x,J.y)?.72:1;
const sumergido=z=>z.t=='ahogado'&&!z.dor&&!z.fin&&mojado(z.x,z.y)&&!(z.vis>tiempo);
function pasoAgua(dt){for(const z of zs)if(z.t=='ahogado'&&(dist(z,J)<34&&!J.muerto||z.ar>0||z.fu>0))z.vis=tiempo+1.6;
 if(J.gan){const g=J.gan;g.t-=dt;if(g.t<=0||g.z.fin||J.dash>0||J.muerto||arriba())J.gan=null;else{const a=Math.atan2(g.z.y-J.y,g.z.x-J.x);if(dist(g.z,J)>16)mover(J,Math.cos(a)*125*dt,Math.sin(a)*125*dt,4,'p')}}
 if(W.hunde){const h=W.hunde;h.x+=h.d*h.v*dt;if(mojado(J.x,J.y)){h.g=(h.g??1.2)-dt;if(h.g<=0){h.g=1.3;lastima(6)}}else h.g=1.2}}
function pasoMar(dt){if(!enPuerto())return;W.mar??=MAR_BAJA;const N=noche,alta=N.ol%2==0&&N.ol>0&&N.tregua<=0,q=alta?marAlta():N.ol?25.6*T:MAR_BAJA;
 if(alta&&N.avMar!=N.ol){N.avMar=N.ol;son('cuerno');aviso('Sube la marea',`Oleada ${N.ol} de ${N.tot}. Lo eléctrico que quede bajo el agua se apaga.`)}
 W.mar+=lim(q-W.mar,-15*dt,15*dt);
 for(const b of S.ed){const c=centro(b);if(!mojado(c.x,c.y))continue;if(b.t=='aceite'&&!b.vac){b.en=0;b.vac=1}
  if(b.t=='alambre'&&b.pw){b.chq=(b.chq||0)-dt;if(b.chq<=0){b.chq=.9;let n=0;for(const z of zs)if(!z.fin&&Math.hypot(z.x-c.x,z.y-c.y)<46&&mojado(z.x,z.y)){z.vis=tiempo+1;daña(z,(15+S.n)*(1+.4*(b.l-1)));n++}if(n){son('chispa');fx.push({x:c.x,y:c.y,t:.1,luz:1});for(let i=0;i<5;i++)fx.push({x:c.x+azar(-34,34),y:c.y+azar(-26,26),vx:0,vy:-8,t:.2,c:'#c8f4ff',s:2})}}}}}

/* ---------- construcción, zombies ---------- */
EDIF.bomba={n:'Bomba de achique',d:'Mantiene seco todo lo que tiene alrededor cuando sube la marea. No necesita generador. Máximo 4.',cost:{m:8,c:24,p:1},hp:220,solid:1,casa:1,rng:50,max:4,zona:'puerto'};
ED.bomba=l=>lienzo(16,20,r=>{r('#1c1020',1,5,14,15);r('#3f6f82',2,6,12,9);r('#8fc0cc',2,6,12,1);r(MET[2],2,15,12,4);r('#1c1020',5,8,6,6);r('#d5eef2',6,9,4,4);r('#e2483d',8,9,1,3);r('#1c1020',10,0,5,7);r(MET[0],11,1,3,6);for(let i=0;i<l;i++)r('#f0cf6a',3+i*3,17,2,1)});
EDS.bomba=[0,1,2,3].map(l=>l?ED.bomba(l):null);EDU.bomba=EDS.bomba[1].toDataURL();
Object.assign(ZOMB,{
 ahogado:{n:'Ahogado',hp:78,sp:19,dmg:14,r:5,w:2.4,desde:6,zona:'puerto'},
 arponero:{n:'Arponero',hp:88,sp:16,dmg:11,r:6,w:3.2,desde:6,zona:'puerto'}});
SPR.ahogado=flash(cuerpo(ZT,P('#2f5a52','#7fb0a8','#3a6a74','#2a4e58','#2c4450',{E:'#b8fff0',R:'#5f9a3e',M:'#1f3a3a'})));
SPR.arponero=flash(cuerpo(ZT,P('#d8a23c','#8fae7a','#d8a23c','#a87a26','#33424e')).map(f=>{const d=lienzo(f.d.width+5,f.d.height,(r,g)=>{g.drawImage(f.d,0,0);r('#1c1020',8,8,11,3);r(MET[3],9,9,9,1);r('#1c1020',16,6,2,7);r(MET[3],17,7,1,5)});return{d,i:espejo(d)}}));
function tiraArpon(z,O){const a=Math.atan2(O.y-z.y,O.x-z.x);z.cd=3.4;bs.push({x:z.x,y:z.y-6,vx:Math.cos(a)*165,vy:Math.sin(a)*165,t:.75,acid:1,gan:z,d:ZOMB.arponero.dmg});son('barre')}
function engancha(b){if(b.gan&&!b.gan.fin&&!arriba()&&!J.muerto&&modo!='dia'){J.gan={z:b.gan,t:.75};txt.push({x:J.x,y:J.y-16,s:'¡Enganchado!',t:.8,c:'#ff8f80'})}}

/* ---------- dibujo del agua ---------- */
const gente0=dibGente;dibGente=function(L){dibAgua();gente0(L)};
function dibAgua(){const base=W.base&&enPuerto();if(!base&&!W.hunde)return;const x0=Math.max(0,cam.x/T-1|0),x1=Math.min(W.w,(cam.x+VW)/T+2|0),y0=Math.max(0,cam.y/T-1|0),y1=Math.min(W.h,(cam.y+VH)/T+2|0),t=calmo?0:tiempo;
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const X=x*T,Y=y*T;if(!base&&W.sol[id(x,y)]==1)continue;
  if(base&&Y+T>W.mar&&Y<=W.mar&&!secado(X+8,Y+8)){const o=Math.sin(x*.9+t*1.6)*2;cx.fillStyle='#3f7f92a8';cx.fillRect(X,W.mar+o|0,T,Y+T-W.mar-o+.5|0);cx.fillStyle='#d5eef2';cx.fillRect(X,W.mar+o|0,T,1);continue}
  if(!mojado(X+8,Y+8))continue;const hondo=base&&Y>MAR_BAJA;cx.fillStyle=hondo?'#2c5a70':'#3f7f92a8';cx.fillRect(X,Y,T,T);if(((x*7+y*13+(t*1.5|0))%6)==0){cx.fillStyle='#8fc0cc99';cx.fillRect(X+(x*5+y*3)%9,Y+(x*3+y*7)%13,6,1)}}
 if(base){for(const b of bombas()){cx.strokeStyle=W.mar<MAR_BAJA-T||obra=='bomba'||elegido==b?'#8fc0cc':'#8fc0cc44';cx.lineWidth=1;cx.beginPath();cx.arc(b.x*T+8,b.y*T+8,alcBomba(b),0,7);cx.stroke()}
  if(modo=='dia'||noche?.tregua>0){const y=marAlta();cx.fillStyle='#8fc0cc';for(let x=0;x<W.w*T;x+=10)cx.fillRect(x+(t*6%10),y|0,5,1)}}
 for(const z of zs)if(!z.fin&&mojado(z.x,z.y)){const s=sumergido(z),p=(tiempo*1.8+z.pf)%1;cx.strokeStyle=s?`rgba(213,238,242,${.75*(1-p)})`:'rgba(213,238,242,.35)';cx.lineWidth=1;cx.beginPath();cx.ellipse(z.x,z.y+5,3+p*7,2+p*4,0,0,7);cx.stroke();if(s&&(tiempo*1.3+z.pf*3)%2<.5){cx.fillStyle='#b8fff0';cx.fillRect(z.x-2|0,z.y+2|0,1,1);cx.fillRect(z.x+2|0,z.y+2|0,1,1)}}}
const ext1=dibExtras;dibExtras=function(){ext1();const soga=(a,b,x,y)=>{cx.strokeStyle='#1c1020';cx.lineWidth=2;cx.beginPath();cx.moveTo(a,b);cx.lineTo(x,y);cx.stroke();cx.strokeStyle='#d2a24c';cx.lineWidth=1;cx.beginPath();cx.moveTo(a,b);cx.lineTo(x,y);cx.stroke()};
 for(const b of bs)if(b.gan)soga(b.gan.x,b.gan.y-5,b.x,b.y);if(J.gan&&modo!='dia')soga(J.gan.z.x,J.gan.z.y-5,J.x,J.y-3)};

/* ---------- mapa del puerto ---------- */
const pila=(tw,th,c,s)=>lienzo(tw*T,th*T+14,(r,g)=>{const w=tw*T,h=th*T+14;semilla=s;r('#1c1020',0,0,w,h);const f=h-22;r(c[2],1,1,w-2,f);for(let y=3;y<f;y+=4)r(c[0],1,y,w-2,2);r(c[2],1,1,w-2,1);
 for(let k=0;k<2;k++){const y=f+1+k*11,q=k?c:c[3];r('#1c1020',0,y,w,11);r(q[0],1,y,w-2,10);r(q[2],1,y,w-2,1);for(let x=3;x<w-3;x+=4)r(q[1],x,y+2,2,7);if(tw>3)r('#1c1020',(w/2|0),y,1,10);r('#f1e6cf',5+(rs()*Math.max(1,w-20)|0),y+3,8,3)}});
const COLP=[['#b8503c','#8f3a2b','#d9735c'],['#4a7f88','#386169','#6fa5ad'],['#c98a3c','#9c6828','#e2aa58'],['#6a7a52','#51603d','#8a9a70']];
const PILAS=[[8,0,8,2],[30,0,8,2],[0,8,7,2],[0,12,7,2],[39,7,7,2],[39,11,7,2],[0,17,6,2],[40,16,6,2],[0,25,7,2],[39,24,7,2]];
const PILAS_S=PILAS.map((p,i)=>pila(p[2],p[3],[...COLP[i%4],COLP[(i+1+(i>>2))%4]],51+i*5));
const GRUA=lienzo(70,96,r=>{const a='#d8a23c',b='#a8782a';for(const x of[8,38]){r('#1c1020',x-1,30,8,66);r(a,x,30,6,65);r(b,x+4,30,2,65)}for(let y=40;y<90;y+=14){r('#1c1020',12,y,28,4);r(b,13,y+1,26,2)}r('#1c1020',0,18,70,13);r(a,1,19,68,11);r(b,1,27,68,3);r('#1c1020',18,4,18,16);r('#8fc0cc',20,6,14,9);r('#1c1020',60,30,1,24);r('#1c1020',56,53,9,6);r(MET[0],57,54,7,4)});
Object.assign(MSPR,{
 pallet:caja3(16,18,r=>{for(let i=0;i<4;i++){r('#1c1020',0,1+i*4,16,5);r(MAD[i%2],1,2+i*4,14,3);r(MAD[3],1,2+i*4,14,1)}r('#1c1020',5,3,1,13);r('#1c1020',10,3,1,13)}),
 cajon:caja3(16,18,r=>{r('#1c1020',0,2,16,15);r('#3f6f82',1,3,14,13);r('#8fc0cc',1,3,14,2);r('#1c1020',2,5,12,5);for(const x of[3,7,10]){r('#b4c0c6',x,6,3,2);r('#e2483d',x,6)}r('#2c5a70',1,13,14,1)}),
 muelle:lienzo(16,24,r=>{r('#1c1020',3,9,10,14);r(MAD[1],4,10,8,12);r(MAD[3],4,10,8,2);r('#1c1020',9,0,2,11);r(MAD[3],9,0,1,11);r('#f1e6cf',10,0,5,1);r('#f1e6cf',14,0,1,9);r('#e2483d',13,9,3,2)})});
Object.assign(NODO,{pallet:{v:'desarmar los pallets',k:'m',g:[6,9],u:3,t:.8,vu:4},cajon:{v:'revisar el cajón',mix:{f:[1,3,4],c:[5,9,3],b:[6,12,2]},u:2,t:.9,vu:3},muelle:{v:'pescar',k:'f',g:[1,2],u:2,t:2.2,vu:1}});
function armarPuerto(){const w=W=baseW=mundo(BW,BH);w.base=1;w.mar=MAR_BAJA;semilla=277;
 w.suelo=lienzo(BW*T,BH*T,r=>{r('#7f8583',0,0,BW*T,BH*T);for(let y=0;y<29;y++)for(let x=0;x<BW;x+=2){r((x/2+y)&1?'#868c89':'#797f7d',x*T,y*T,32,T);if(rs()<.2)r('#6a706e',x*T+rs()*26|0,y*T+rs()*13|0,6,2);if(rs()<.06)r('#4d6b5a',x*T+rs()*26|0,y*T+rs()*13|0,4,2)}
  for(let x=0;x<BW*T;x+=16){r('#d8c98f',x,7*T,9,2)}r('#5a5f60',18*T,0,2,7*T);r('#5a5f60',28*T,0,2,7*T);for(let x=0;x<BW*T;x+=24){r('#5a5f60',x,24*T,14,2);r('#5a5f60',x,26*T,14,2)}
  for(let a=0;a<1000;a++){const x=(CX+2+(rs()+rs()-1)*5)*T|0,y=(CY+2.5+(rs()+rs()-1)*4)*T|0;r(['#94784f','#86693f','#a08459'][a%3],x,y,4,2)}
  for(let x=0;x<BW*T;x+=8){r(MAD[(x>>3)%2],x,27*T,7,26);r(MAD[2],x+7,27*T,1,26)}r('#1c1020',0,27*T-1,BW*T,1);r('#1c1020',0,28.6*T,BW*T,3);r('#2c5a70',0,28.8*T,BW*T,BH*T);for(let i=0;i<400;i++)r('#3f7f92',rs()*BW*T|0,(29+rs()*7)*T|0,8,1);for(let x=20;x<BW*T;x+=70){r('#1c1020',x,27*T+6,8,10);r('#e2483d',x+1,27*T+7,6,3);r(MET[2],x+1,27*T+10,6,5)}});
 PILAS.forEach(([x,y,a,b],i)=>{w.props.push({s:PILAS_S[i],x:x*T,y:(y+b)*T-PILAS_S[i].height,b:(y+b)*T});for(let q=0;q<a;q++)for(let k=0;k<b;k++)w.sol[(y+k)*BW+x+q]=1});
 w.props.push({s:GRUA,x:7.4*T,y:28*T-96,b:28*T});for(const x of[8,9,10])w.sol[27*BW+x]=1;
 const pon=(t,tx,ty,tw=1,th=1)=>{const sp=t=='ruina'?RUINA:t=='auto'?AUTOS[(tx+ty)%2]:MSPR[t];w.props.push({s:sp,x:tx*T+tw*T/2-sp.width/2,y:(ty+th)*T-sp.height,b:(ty+th)*T});for(let a=0;a<tw;a++)for(let b=0;b<th;b++)w.sol[(ty+b)*BW+tx+a]=1;nodo(w,t,w.props[w.props.length-1],tx,ty,tw,th)};
 for(const L of LOTES)pon('ruina',L.x,L.y,4,3);
 for(const[x,y]of[[20,3],[26,5],[3,15],[41,14]])pon('auto',x,y,2);for(const[x,y]of[[9,9],[36,10],[9,21],[36,20],[17,5],[30,5]])pon('pallet',x,y);for(const[x,y]of[[10,15],[35,15],[12,24],[33,25]])pon('cajon',x,y);for(const[x,y]of[[16,27],[23,27],[31,27]])pon('muelle',x,y);
 for(let a=0;a<4;a++)for(let b=0;b<3;b++)w.sol[(CY+b)*BW+CX+a]=2;
 sincNodos();w.limpio=lienzo(BW*T,BH*T,(r,g)=>g.drawImage(w.suelo,0,0));sincro()}

/* ---------- lugares ---------- */
Object.assign(LUGARES,{
 deposito:{n:'Playa de contenedores',d:'Un laberinto de contenedores lleno de materiales.',desde:1,zona:'puerto',z:17,w:42,h:26,cof:11,gen:'pilas',loot:{c:[14,24,5],m:[12,20,5],p:[1,2,2]}},
 barco:{n:'Barco que se hunde',d:'El mejor botín del puerto. El agua avanza desde una punta: si te alcanza, te frena y te lastima.',desde:1,zona:'puerto',z:20,w:44,h:22,cof:12,loot:{p:[2,3,4],b:[20,36,4],med:[1,2,2],c:[12,20,3]}},
 mercado:{n:'Mercado de pescado',d:'Heladeras y puestos. Mucha comida.',desde:1,zona:'puerto',z:16,w:36,h:24,cof:9,gen:'salon',loot:{f:[3,5,6],med:[1,1,1],m:[10,16,3]}},
 aduana:{n:'Aduana',d:'Lo que se decomisó antes de todo esto: armas, balas y piezas.',desde:1,zona:'puerto',z:21,w:34,h:25,cof:10,loot:{b:[24,42,5],p:[2,3,4],c:[10,18,2]}}});
Object.assign(LOOK,{deposito:['#7f8583','#767c7a','#5a5f60'],barco:['#7a5a48','#6d4f3f','#b0503c'],mercado:['#a9b8b8','#9cabab','#3f6f82'],aduana:['#9a9484','#8e8878','#54698c']});
Object.assign(MUEBLES,{deposito:['pallet','cajon'],barco:['armario','cama','cajon'],mercado:['heladera','cajon','heladera'],aduana:['armario','mesa','estante']});
LUG_ZONA.puerto=['deposito','barco','mercado','aduana','farmacia','comisaria','hospital'];
const exped0=armarExped;armarExped=function(k,c){J.gan=null;exped0(k,c);if(k!='barco')return;const w=W,der=W.salida.x>W.w*T/2;w.hunde={d:der?1:-1,x:der?0:W.w*T,v:Math.abs(W.salida.x-(der?0:W.w*T))/(exped.t*.95)}};
const PILA_E=[0,1,2,3].map(i=>pila(5,2,[...COLP[i],COLP[(i+1)%4]],90+i));

/* ---------- carteles ---------- */
LLEGADA.puerto=()=>({t:'Llegaste al puerto',d:'Hay una casa de sereno a pasos del muelle. Acá manda la marea:',f:[
 [EDU.bomba,'Marea','Sube en las oleadas pares, hasta la línea celeste que ves en el piso. Las torretas, generadores, reflectores y lanzallamas que quedan bajo el agua se apagan. Ponelos más al norte o protegelos con una bomba de achique.'],
 [SPR.ahogado[0].d.toDataURL(),'Ahogado','Bajo el agua va rápido y no se le puede tirar: solo ves las ondas. Sale cuando ataca o te tiene cerca. Si el agua toca un alambre electrificado, le llega la descarga.'],
 [SPR.arponero[0].d.toDataURL(),'Arponero','Te engancha de lejos y te arrastra. Cortás la soga esquivando con Espacio.']],p:'En el muelle podés pescar con E: dos veces por caña, todos los días.'});
