// El campo: pastizal alto que se prende y corre con el viento, jaurías, zombies en llamas, zanjas y un maizal.

/* ---------- pastizal: 1 alto, 2 ardiendo, 3 quemado ---------- */
const enCampo=()=>zonaAct()=='campo';
const VDIR=[[0,-1],[0,1],[1,0],[-1,0]]; // mismo orden que DIRS: hacia dónde sopla
const viento=()=>hashS('viento'+S.n)%4;
const enPasto=o=>W?.pasto?.[id(lim(o.x/T|0,0,W.w-1),lim(o.y/T|0,0,W.h-1))]==1;
function prendeCelda(x,y){if(!dentro(x,y)||!W.pasto)return;const i=id(x,y);if(W.pasto[i]!=1||W.grid[i]||W.sol[i])return;W.pasto[i]=2;(W.fq??=[]).push({x,y,i,t:azar(2.6,4)});if(W.base)(S.pq??={})[i]=S.n;if(W.fq.length==1)son('fuego')}
function prendePasto(x,y,r){if(!W.pasto)return;for(let a=(x-r)/T|0;a<=(x+r)/T;a++)for(let b=(y-r)/T|0;b<=(y+r)/T;b++)if(Math.hypot(a*T+8-x,b*T+8-y)<r+6)prendeCelda(a,b)}
const enciendeEn0=enciendeEn;enciendeEn=function(x,y,r){enciendeEn0(x,y,r);prendePasto(x,y,r)};
const MADERA=['muro','puerta','huerta','desarme'];
function pasoPasto(dt){if(!W.pasto)return;W.fq??=[];W.ftk=(W.ftk||0)-dt;const tic=W.ftk<=0,V=VDIR[viento()];if(tic)W.ftk=.4;
 for(const c of W.fq){c.t-=dt;if(c.t<=0){W.pasto[c.i]=3;c.fin=1}else if(Math.random()<.16)fx.push({x:c.x*T+azar(0,15),y:c.y*T+azar(2,15),vx:V[0]*26+azar(-6,6),vy:V[1]*18+azar(-45,-18),t:azar(.2,.55),c:['#ffe45c','#ff9a3d','#e2483d','#6a5a50'][ent(0,3)],s:ent(2,4)})}
 if(tic){const nue=[];
  for(const c of W.fq)if(!c.fin)for(const[a,b]of VDIR){const X=c.x+a,Y=c.y+b,av=a*V[0]+b*V[1];if(!dentro(X,Y))continue;if(W.pasto[id(X,Y)]==1&&Math.random()<(av>0?.42:av<0?.05:.15)*(llueve()?.3:1))nue.push([X,Y]);
   const q=W.base&&W.grid[id(X,Y)];if(q&&MADERA.includes(q.t))rompe(q,4);if(q?.t=='aceite')enciende(q)}
  for(const[x,y]of nue)prendeCelda(x,y);
  if(W.base)for(const b of S.ed)if(b.t=='aceite'&&b.en>0)for(const[a,c]of VDIR)prendeCelda(b.x+a,b.y+c);
  for(const z of zs){if(z.fin)continue;const p=W.pasto[id(lim(z.x/T|0,0,W.w-1),lim(z.y/T|0,0,W.h-1))];if(p==2&&z.t!='brasa'){prendeZ(z,2);daña(z,5+S.n*.55)}else if(p==1&&z.fu>0&&Math.random()<(z.t=='brasa'?.1:.05))prendeCelda(z.x/T|0,z.y/T|0)}
  const quemaA=o=>W.pasto[id(lim(o.x/T|0,0,W.w-1),lim(o.y/T|0,0,W.h-1))]==2;
  if(!J.muerto&&quemaA(J)&&!arriba())lastima(6);if(modo!='noche'&&modo!='exped')return;
  for(const g of pisables())if(quemaA(g))hiere(g,5);
  if(W.lug!='ruta')for(const c of W.cofres||[])if(!c.ab&&quemaA(c)){c.ab=1;txt.push({x:c.x,y:c.y-10,s:'Se quemó',t:1.2,c:'#ff8f80'})}}
 W.fq=W.fq.filter(c=>!c.fin)}

/* ---------- construcción y zombies ---------- */
EDIF.zanja={n:'Zanja',d:'El fuego no la cruza y los perros quedan empantanados. A los demás los frena un poco. Se puede caminar por encima.',cost:{m:4},hp:220,casa:1,zona:'campo'};
ED.zanja=l=>lienzo(16,16,r=>{r('#94784f',0,0,16,16);r('#6a4d36',0,2,16,12);r('#33242f',0,4,16,8);r('#241726',0,6,16,5);r('#b08a5c',0,1,16,1);r('#5a3a28',3,12,4,1);r('#5a3a28',10,3,3,1);for(let i=0;i<l-1;i++){r('#1c1020',4+i*5,4,3,7);r(MAD[3],5+i*5,3,1,7)}});
EDS.zanja=[0,1,2,3].map(l=>l?ED.zanja(l):null);EDU.zanja=EDS.zanja[1].toDataURL();
Object.assign(ZOMB,{
 perro:{n:'Perro infectado',hp:17,sp:54,dmg:6,r:4,w:4.2,desde:6,zona:'campo',tb:['militar']},
 brasa:{n:'Brasa',hp:88,sp:21,dmg:12,r:5,w:3,desde:6,zona:'campo'}});
const perroSpr=k=>{const a=lienzo(20,14,r=>{const c='#6a4a3a',o='#4a3028',n='#1c1020';r(n,3,3,12,7);r(n,12,0,7,8);r(n,0,2+k,4,3);r(c,4,4,10,5);r(o,4,7,10,2);r(c,1,3+k,3,1);r(c,13,1,3,6);r(c,16,3,2,3);r(n,13,0,1,1);r('#ffe45c',15,2,1,1);r('#a3262b',17,5,1,1);r('#a3262b',7,5,3,2);r('#e9e4da',8,5,1,1);for(const x of k?[3,6,11,14]:[4,7,10,13]){r(n,x-1,8,3,6);r(o,x,8,1,5)}});return{d:a,i:espejo(a)}};
SPR.perro=flash([perroSpr(0),perroSpr(1)]);
SPR.brasa=flash(cuerpo(ZT,P('#1f1412','#4a2c24','#3a2420','#ff9a3d','#241816',{E:'#fff3c0',M:'#ffb347',R:'#ff7a2d',A:'#5a3428'})));
const crea0=creaZ;creaZ=function(t,x,y,dor){crea0(t,x,y,dor);if(t=='brasa')zs[zs.length-1].fu=99};
const quema0=quema;quema=function(z,dt){if(z.t!='brasa')return quema0(z,dt);z.fu=99;if(!z.fin&&Math.random()<.3)fx.push({x:z.x+azar(-4,4),y:z.y-azar(0,10),vx:0,vy:-30,t:.3,c:Math.random()<.5?'#ff9a3d':'#ffe45c',s:2})};
function apagaBrasa(z){llamas.push({x:z.x,y:z.y,r:17,t:llueve()?1:2.2,k:.35});prendePasto(z.x,z.y,14)}
const nace0=nace;nace=function(t){const solo=t=='perro1',k=zs.length;if(solo)t='perro';nace0(t);if(t=='perro'&&!solo&&zs.length>k&&zs[k].t=='perro')jauria(zs[k],3)};
function jauria(z,n){for(let i=0;i<n;i++){const x=lim(z.x+azar(-14,14),6,W.w*T-6),y=lim(z.y+azar(-14,14),6,W.h*T-6);if(libre(x,y,3,'z'))creaZ('perro',x,y)}}

/* ---------- dibujo ---------- */
const PASTO=[0,1,2,3].map(i=>lienzo(18,22,r=>{semilla=301+i*17;for(let k=0;k<17;k++){const x=1+rs()*15|0,h=10+rs()*10|0,c=['#a89a4a','#c4b45c','#8d8240','#d8c870'][rs()*4|0];r('#5e5a2e',x,22-h+3,1,h-3);r(c,x,22-h,1,h-4);if(rs()<.5)r('#e6d88a',x,21-h,1,2);if(rs()<.4)r(c,x+1,24-h,1,4)}}));
const MAIZ=[0,1].map(i=>lienzo(18,30,r=>{semilla=401+i*13;for(const x of[3,8,13]){const h=24+rs()*5|0;r('#38522d',x,30-h,2,h);r('#5f9a3e',x,30-h,1,h);for(let y=30-h+4;y<27;y+=5){r('#5f9a3e',x-3,y,3,1);r('#7fb84e',x+2,y+2,3,1)}r('#e6d88a',x,29-h,1,3);if(rs()<.7)r('#f0cf6a',x+1,16,2,5)}}));
const gente1=dibGente;dibGente=function(L){dibPasto(L);gente1(L)};
function dibPasto(L){if(!W.pasto)return;const x0=Math.max(0,cam.x/T-1|0),x1=Math.min(W.w,(cam.x+VW)/T+2|0),y0=Math.max(0,cam.y/T-1|0),y1=Math.min(W.h,(cam.y+VH)/T+3|0),V=VDIR[viento()],t=calmo?0:tiempo,M=W.lug=='maizal'?MAIZ:PASTO;
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=id(x,y),p=W.pasto[i];if(!p||W.grid[i]||W.sol[i])continue;const X=x*T,Y=y*T;
  if(p==3){cx.fillStyle='#2b2024a0';cx.fillRect(X,Y,T,T);cx.fillStyle='#4a3a38';cx.fillRect(X+(x*7+y*3)%12,Y+(x*5+y*11)%13,3,1);cx.fillRect(X+(x*3+y*5)%13,Y+(x*11+y*7)%14,1,2);continue}
  if(p==2){cx.fillStyle='#ff9a3d66';cx.fillRect(X,Y,T,T)}
  const s=M[(x*3+y*5)%M.length],o=Math.round(Math.sin(t*2.2-(x*V[0]+y*V[1])*.7+x*.3)*.8+V[0]*.8);L.push([Y+T,()=>{const cerca=!J.muerto&&Math.abs(J.x-X-8)<15&&J.y<Y+T&&J.y>Y-14;if(cerca)cx.globalAlpha=.45;cx.drawImage(s,X-1+o,Y+T-s.height);cx.globalAlpha=1;if(p==2&&!calmo){cx.fillStyle=['#ff9a3d','#ffe45c'][(tiempo*9+x+y|0)%2];cx.fillRect(X+4,Y+2,3,9);cx.fillRect(X+9,Y-1,3,12)}}])}}

/* ---------- mapa del campo ---------- */
const GALPON=lienzo(7*T,5*T+14,r=>{const w=7*T,h=5*T+14;r('#1c1020',0,0,w,h);for(let y=1;y<48;y++)r(y<24?'#a8413a':'#8a332f',1,y,w-2,1);for(let x=6;x<w-3;x+=9)r('#6e2826',x,1,1,47);r('#c9635a',1,1,w-2,2);r('#1c1020',1,24,w-2,1);r('#c0503f',1,49,w-2,h-50);for(let x=5;x<w;x+=7)r('#96382f',x,49,1,h-50);r('#e9e4da',38,60,36,1);r('#1c1020',38,61,36,h-62);r('#6a2a26',40,63,32,h-65);for(let i=0;i<28;i++){r('#e9e4da',41+i,64+i*.9|0,2,1);r('#e9e4da',69-i,64+i*.9|0,2,1)}});
const SILO=lienzo(3*T,82,r=>{r('#1c1020',0,8,48,74);r('#1c1020',8,0,32,12);r(MET[3],10,2,28,8);r(MET[1],1,10,46,71);r(MET[0],1,10,28,71);r(MET[3],5,10,8,71);for(let y=18;y<80;y+=9)r(MET[2],1,y,46,1);r('#1c1020',36,20,5,61);for(let y=22;y<80;y+=5)r(MET[3],37,y,3,1)});
const MOLINO=lienzo(40,84,r=>{r('#1c1020',18,22,4,62);for(let i=0;i<58;i+=2){r(MET[1],19-i/8|0,26+i,2,2);r(MET[1],19+i/8|0,26+i,2,2)}for(let i=0;i<8;i++){const a=i*Math.PI/4;for(let q=4;q<18;q+=2){r('#1c1020',19+Math.cos(a)*q|0,18+Math.sin(a)*q|0,4,4);r(MET[3],20+Math.cos(a)*q|0,19+Math.sin(a)*q|0,2,2)}}r('#e2483d',18,17,5,5)});
Object.assign(MSPR,{
 fardo:caja3(20,18,r=>{r('#1c1020',0,2,20,15);r('#c9a24c',1,3,18,13);r('#e6c870',1,3,18,2);r('#a8863c',1,12,18,4);for(let i=0;i<14;i++)r('#a8863c',2+(i*7)%16,5+(i*5)%8,2,1);r('#1c1020',6,3,1,13);r('#1c1020',13,3,1,13)}),
 lenia:caja3(16,18,r=>{for(let y=0;y<3;y++)for(let x=0;x<3-(y==0);x++){const X=(y==0?3:0)+x*5,Y=2+y*5;r('#1c1020',X,Y,6,6);r(MAD[3],X+1,Y+1,4,4);r(MAD[1],X+2,Y+2,2,2)}}),
 zapallo:lienzo(16,14,r=>{r('#0003',1,11,14,3);r('#4d6b3a',0,8,16,4);r('#1c1020',3,2,11,10);r('#d9763c',4,3,9,8);r('#f0a058',5,3,2,7);r('#a8502c',10,3,1,8);r('#4d6b3a',8,0,2,3)}),
 res:caja3(16,26,r=>{r('#1c1020',7,0,2,6);r(MET[3],5,3,6,2);r('#1c1020',3,5,10,19);r('#b0503c',4,6,8,17);r('#d98a78',5,7,2,14);r('#e9e4da',8,9,3,1);r('#e9e4da',8,13,3,1);r('#e9e4da',8,17,3,1)})});
Object.assign(NODO,{fardo:{v:'desarmar el fardo',mix:{m:[4,7,4],f:[1,1,1]},u:2,t:.8,vu:4},lenia:{v:'cargar la leña',k:'m',g:[7,10],u:3,t:.8,vu:5},zapallo:{v:'cosechar',k:'f',g:[1,2],u:1,t:.6,vu:2},res:{v:'cortar la carne',k:'f',g:[1,2],u:1,t:1.1}});
function mapaBase(suelo,sem){const w=W=baseW=mundo(BW,BH);w.base=1;semilla=sem;w.suelo=lienzo(BW*T,BH*T,suelo);
 w.edi=(s,x,y,a,b)=>{w.props.push({s,x:(x+a/2)*T-s.width/2|0,y:(y+b)*T-s.height,b:(y+b)*T});for(let q=0;q<a;q++)for(let k=0;k<b;k++)if(y+k<BH&&x+q<BW)w.sol[(y+k)*BW+x+q]=1};
 w.pon=(t,tx,ty,tw=1,th=1)=>{const sp=t=='ruina'?RUINA:t=='auto'?AUTOS[(tx+ty)%2]:t=='arbol'?ARBOLES[(tx+ty)%3]:MSPR[t];w.props.push({s:sp,x:tx*T+tw*T/2-sp.width/2,y:(ty+th)*T-sp.height+(t=='arbol'?3:0),b:(ty+th)*T});for(let a=0;a<tw;a++)for(let b=0;b<th;b++)w.sol[(ty+b)*BW+tx+a]=1;nodo(w,t,w.props[w.props.length-1],tx,ty,tw,th)};
 for(const L of LOTES)w.pon('ruina',L.x,L.y,4,3);return w}
function cierraMapa(w){for(let a=0;a<4;a++)for(let b=0;b<3;b++)w.sol[(CY+b)*BW+CX+a]=2;sincNodos();w.limpio=lienzo(BW*T,BH*T,(r,g)=>g.drawImage(w.suelo,0,0));sincro()}
const patio=r=>{for(let a=0;a<2200;a++){const x=(CX+2+(rs()+rs()-1)*8)*T|0,y=(CY+2+(rs()+rs()-1)*6.4)*T|0;r(['#94784f','#86693f','#a08459'][a%3],x,y,6,3)}};
function armarCampo(){const w=mapaBase(r=>{r('#8d8240',0,0,BW*T,BH*T);for(let i=0;i<9000;i++)r(['#99904a','#7d7438','#a89a4a'][i%3],rs()*BW*T|0,rs()*BH*T|0,rs()<.3?3:1,1);
   r('#94784f',14.6*T,10.6*T,16.8*T,13.8*T);patio(r);for(let i=0;i<700;i++)r(i%2?'#86693f':'#a08459',(14.6+rs()*16.6)*T|0,(10.6+rs()*13.7)*T|0,4,2);
   r('#94784f',0,28*T,BW*T,4*T);for(let i=0;i<1800;i++)r(['#86693f','#a08459','#7a6a5a'][i%3],rs()*BW*T|0,(28+rs()*4)*T|0,4,2);r('#7a6040',0,29*T,BW*T,3);r('#7a6040',0,30.8*T,BW*T,3);r('#94784f',22*T,23*T,2*T,6*T);
   for(let x=0;x<BW*T;x+=20)if(x<21*T||x>25*T){r('#1c1020',x,27.4*T,3,9);r(MAD[1],x,27.4*T,2,8);r('#6d7a85',x,27.6*T,20,1)}},377);
 w.edi(GALPON,10,1,7,4);w.edi(SILO,28,1,3,3);w.edi(SILO,31,1,3,3);w.edi(MOLINO,8,22,2,1);
 for(const[x,y]of[[21,3],[2,14],[42,12],[34,29]])w.pon('auto',x,y,2);for(const[x,y]of[[1,2],[8,8],[36,8],[44,8],[1,18],[44,17],[36,25],[9,27],[1,26],[44,26],[3,33],[17,34],[29,33],[42,33]])w.pon('arbol',x,y);
 for(const[x,y]of[[12,9],[33,10],[12,22],[33,22],[6,11],[39,15]])w.pon('fardo',x,y);for(const[x,y]of[[16,10],[30,24],[10,16],[35,17]])w.pon('lenia',x,y);for(const[x,y]of[[18,25],[19,25],[20,26],[26,25],[27,26]])w.pon('zapallo',x,y);
 cierraMapa(w);w.pasto=new Uint8Array(BW*BH);w.fq=[];for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){if(y>27&&y<32||x>14&&x<31&&y>10&&y<24||x>21&&x<24&&y>22)continue;w.pasto[y*BW+x]=(x*31+y*17+x*y*7)%9?1:0}pastoDia()}
function pastoDia(){S.pq??={};if(!enCampo()||!baseW?.pasto)return;baseW.fq=[];for(let i=0;i<baseW.pasto.length;i++)if(baseW.pasto[i]>1)baseW.pasto[i]=S.pq[i]?3:1;for(const i in S.pq)if(S.n-S.pq[i]>1){delete S.pq[i];baseW.pasto[i]=1}else baseW.pasto[i]=3}
const inicia0=iniciaDia;iniciaDia=function(){pastoDia();return inicia0()};
const notaZona=()=>enCampo()?` El viento sopla hacia el ${DIRS[viento()]}: para ese lado corre el fuego.`:zonaAct()=='militar'?' La artillería dispara durante toda la oleada: salí de los círculos rojos.':'';

/* ---------- lugares ---------- */
Object.assign(LUGARES,{
 maizal:{n:'Maizal',d:'No se ve nada entre las plantas. Podés prenderlo fuego con todos adentro, pero también se queman las cajas.',desde:1,zona:'campo',z:22,w:42,h:28,cof:12,gen:'abierto',loot:{f:[3,5,6],m:[10,18,3],b:[18,32,3],p:[1,2,2]}},
 galpon:{n:'Galpón',d:'Máquinas y herramientas para desarmar.',desde:1,zona:'campo',z:19,w:38,h:25,cof:11,gen:'salon',loot:{c:[16,26,5],m:[14,22,5],p:[1,3,2]}},
 matadero:{n:'Matadero',d:'Mucha carne colgada. Los perros también la huelen.',desde:1,zona:'campo',z:18,w:36,h:25,cof:9,loot:{f:[3,6,6],c:[12,20,3],med:[1,1,1]}},
 estancia:{n:'Casco de estancia',d:'La despensa, el botiquín y las armas de caza del patrón.',desde:1,zona:'campo',z:21,w:38,h:26,cof:11,loot:{b:[26,44,4],f:[2,4,3],p:[2,3,3],med:[1,2,2],m:[10,16,2]}}});
Object.assign(LOOK,{maizal:['#7a6040','#725938','#6a4a35'],galpon:['#94784f','#8a6f48','#a8413a'],matadero:['#b7b0a6','#aaa399','#a3564a'],estancia:['#a8713f','#9c6838','#e3d3ae']});
Object.assign(MUEBLES,{maizal:[],galpon:['tablas','fardo','armario'],matadero:['res','res','mesa'],estancia:['armario','mesa','cama','heladera']});
LUG_ZONA.campo=['maizal','galpon','matadero','estancia','farmacia','comisaria','hospital'];
const exped1=armarExped;armarExped=function(k,c){exped1(k,c);const w=W;if(k=='maizal'){w.pasto=new Uint8Array(w.w*w.h);w.fq=[];for(let y=2;y<w.h-6;y++)for(let x=2;x<w.w-2;x++)if(!w.sol[id(x,y)]&&y%6!=3&&x%11!=5)w.pasto[id(x,y)]=1}
 if(k=='matadero')for(let i=0;i<3;i++){const[x,y]=w.lib[ent(0,w.lib.length-1)];jauria({x:x*T+8,y:y*T+8},3)}};

/* ---------- carteles ---------- */
LLEGADA.campo=()=>({t:'Llegaste al campo',d:'Una casa de peones en el medio del pastizal. Acá manda el fuego:',f:[
 [PASTO[1].toDataURL(),'Pastizal','Los tapa y los frena, y las torretas los ven recién de cerca. Se prende con molotovs, explosiones y lanzallamas, y corre para donde sopla el viento. Lo quemado tarda dos días en volver a crecer.'],
 [EDU.zanja,'Zanja','El fuego no la cruza y a los perros los empantana. La madera que toca el pasto se quema: separala con zanjas o usá chapa.'],
 [SPR.perro[0].d.toDataURL(),'Perros infectados','Vienen de a cuatro, te huelen de lejos y van directo a vos.'],
 [SPR.brasa[0].d.toDataURL(),'Brasa','Camina prendido fuego y enciende el pasto que pisa. Al fuego casi no le hace caso, y cuando cae deja llamas.']],p:'Los zapallos se cosechan con E y vuelven a los dos días.'});
