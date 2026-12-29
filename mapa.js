// Lugares para saquear (cambian cada día), recursos del entorno y misiones.
Object.assign(LUGARES,{
 plaza:{n:'Plaza',d:'Árboles para talar y puestos abandonados.',desde:1,z:8,w:32,h:24,cof:5,gen:'abierto',loot:{m:[6,11,4],f:[1,2,4],c:[4,8,2]}},
 corralon:{n:'Corralón',d:'Pilas de madera y materiales.',desde:2,z:11,w:32,h:22,cof:8,gen:'salon',loot:{m:[10,18,5],c:[8,14,4]}},
 super:{n:'Supermercado',d:'Góndolas llenas de comida.',desde:2,z:13,w:34,h:24,cof:8,gen:'salon',loot:{f:[1,3,6],med:[1,1,1],m:[4,8,2]}},
 servicio:{n:'Estación de servicio',d:'Autos para desarmar, repuestos y piezas.',desde:3,z:13,w:32,h:24,cof:6,gen:'abierto',loot:{c:[10,16,4],p:[1,2,2],b:[8,16,2]}},
 hospital:{n:'Hospital',d:'Botiquines de sobra, y no solo botiquines.',desde:6,z:24,w:38,h:28,cof:11,loot:{med:[1,2,5],f:[1,3,2],p:[1,2,2],c:[8,14,2]}}});
const LOOK={kiosco:['#a08a6c','#937d60','#c98a5c'],ferreteria:['#7c7470','#726a66','#b0603c'],farmacia:['#b7bdb4','#a5aca3','#8fc0b5'],comisaria:['#6f7a86','#65707b','#54698c'],cuartel:['#77785c','#6c6d52','#686c47'],
 plaza:['#7d7a45','#78753f','#8a8179'],corralon:['#8f7d64','#86745c','#a8713f'],super:['#c2b8a4','#b4a994','#c0443c'],servicio:['#5c5660','#57515b','#d8a23c'],hospital:['#b9c6c4','#abb8b6','#79a0a8']};
const MUEBLES={kiosco:['heladera','estante'],ferreteria:['estante','mesa'],farmacia:['estante','heladera'],comisaria:['mesa','armario'],cuartel:['armario','cama'],corralon:['tablas','estante'],super:['estante','estante','heladera'],hospital:['cama','cama','armario'],plaza:[],servicio:['heladera']};
const COND={
 normal:{n:'',d:''},
 oscuro:{n:'Sin luz',d:'No se ve nada. 25% más de botín.',l:1.25,p:2},
 lleno:{n:'Infestado',d:'Muchos más zombies. 50% más de botín.',z:1.6,l:1.5,p:2},
 calmo:{n:'Tranquilo',d:'La mitad de zombies. 25% menos de botín.',z:.5,l:.75,p:2},
 fuego:{n:'En llamas',d:'El fuego avanza y hay menos tiempo. 40% más de botín.',l:1.4,t:.7,p:1.3},
 agua:{n:'Inundado',d:'Todos se mueven más lento. 20% más de botín.',l:1.2,p:1.5},
 pasado:{n:'Ya lo revolviste',d:'Queda bastante menos. En unos días se recupera.',l:.55,p:0}};
const sorteo=(l,w)=>{let s=l.reduce((a,x)=>a+w(x),0)*Math.random();for(const x of l)if((s-=w(x))<=0)return x;return l[l.length-1]};
function armaZona(){
 S.visto??={};const ab=lugAbiertos(),fr=k=>!S.visto[k]||S.n-S.visto[k]>=3,l=[],
 pon=c=>{const q=c.filter(k=>ab.includes(k)&&!l.includes(k));if(!q.length)return;const f=q.filter(fr),u=f.length?f:q;l.push(u[ent(0,u.length-1)])};
 for(const m of misActivas())if(MIS[m].lug&&!l.includes(MIS[m].lug))l.push(MIS[m].lug);
 pon(['ferreteria','corralon','plaza','servicio','oficinas','deposito','galpon','hangar']);pon(['kiosco','super','farmacia','plaza','shopping','mercado','estancia','bunker']);if(FIRMA[zonaAct()])pon([FIRMA[zonaAct()]]);while(l.length<Math.min(4,ab.length))pon(ab);
 S.zona={d:S.n,l:l.map(k=>({k,c:fr(k)?S.n==1?'normal':sorteo(Object.keys(COND),c=>c=='normal'?5:COND[c].p):'pasado'}))}}
const zonaDe=k=>S.zona.l.find(z=>z.k==k);

/* ---------- muebles y recursos ---------- */
const caja3=(w,h,fn)=>lienzo(w,h,r=>{r('#0003',0,h-3,w,3);fn(r)});
const MSPR={
 estante:caja3(16,24,r=>{r('#1c1020',0,1,16,22);r(MAD[1],1,2,14,20);for(let y=0;y<3;y++){r('#3a2620',2,4+y*6,12,4);for(let i=0;i<4;i++)r(['#e2483d','#79c2b5','#f0cf6a','#c3b0b4','#7f9a56'][(i*2+y)%5],2+i*3,5+y*6,2,3);r(MAD[3],1,8+y*6,14,1)}}),
 heladera:caja3(16,24,r=>{r('#1c1020',0,0,16,23);r('#d8dcd6',1,1,14,21);r('#79a0a8',3,3,10,11);r('#a9cfd4',3,3,3,11);r('#e2483d',5,8,2,4);r('#f0cf6a',8,7,2,5);r('#a5aca3',1,17,14,1)}),
 mesa:caja3(16,18,r=>{r('#1c1020',0,3,16,14);r(MAD[0],1,4,14,7);r(MAD[3],1,4,14,1);r(MAD[2],1,11,14,5);r('#d8d3cc',3,5,5,3);r('#59636d',10,2,4,5)}),
 armario:caja3(16,24,r=>{r('#1c1020',0,0,16,23);r(MET[1],1,1,14,21);r(MET[2],7,1,2,21);r(MET[3],1,1,14,1);for(const x of[3,10]){r(MET[2],x,4,3,1);r(MET[2],x,6,3,1);r('#f0cf6a',x+(x<5?3:-1),12,1,2)}}),
 cama:caja3(16,20,r=>{r('#1c1020',1,0,14,19);r('#d8dcd6',2,1,12,17);r('#fff',4,2,8,4);r('#79a0a8',2,8,12,9);r('#5d8590',2,8,12,1);r('#7a2430',8,12,3,3)}),
 tablas:caja3(16,16,r=>{for(let i=0;i<3;i++){r('#1c1020',0,1+i*4,16,6);r(MAD[i%2],1,2+i*4,14,4);r(MAD[3],1,2+i*4,14,1);r(MAD[2],13,3+i*4,2,2)}}),
 arbusto:lienzo(16,16,r=>{r('#0003',2,13,12,3);r('#1c1020',1,4,14,10);r('#1c1020',4,2,8,13);r('#4d6b3a',2,5,12,8);r('#4d6b3a',5,3,6,11);r('#6a8a48',3,5,5,3);r('#6a8a48',6,3,4,2);for(const[x,y]of[[4,8],[8,6],[11,9],[7,11]])r('#e2483d',x,y,2,2)}),
 columna:caja3(16,34,r=>{r('#1c1020',2,0,12,33);r('#b5b0a6',3,1,10,31);r('#d0ccc2',3,1,3,31);r('#5d7a8c',3,12,10,5);r('#8a857c',2,28,12,4)}),
 tocon:lienzo(16,12,r=>{r('#1c1020',3,3,10,8);r('#6a4a35',4,6,8,4);r('#c78f55',4,3,8,4);r('#a8713f',6,4,4,2)}),
 surtidor:caja3(16,26,r=>{r('#1c1020',2,0,12,25);r('#e2483d',3,1,10,7);r('#d8dcd6',3,8,10,15);r('#1c1020',5,10,6,4);r('#79c2b5',6,11,4,2);r('#1c1020',13,9,2,9)}),
 trofeo:sprite(["aaaaaaaa","abbbbbba","abccccba","abcbbcba","abccccba","abbbbbba","aaaaaaaa"],{a:'#f0cf6a',b:'#8a5830',c:'#fff3c0'}),
 antena:lienzo(16,40,r=>{r('#1c1020',2,24,12,15);r(MET[1],3,25,10,13);r('#79c2b5',5,28,6,3);r('#1c1020',7,2,2,23);for(const y of[5,10,15])r(MET[0],3,y,10,1);r('#e2483d',6,0,4,3)})
};
const NODO={
 arbol:{v:'talar',k:'m',g:[5,8],u:3,t:.8,vu:5},auto:{v:'desarmar',k:'c',g:[6,9],u:3,t:1,vu:8},arbusto:{v:'juntar frutos',k:'f',g:[1,2],u:1,t:.6,vu:3},
 ruina:{v:'revisar la casa',mix:{m:[4,7,4],c:[4,8,4],f:[1,2,3],b:[6,12,3],med:[1,1,1]},u:2,t:1.2,vu:4,queda:1},
 estante:{v:'desarmar',k:'m',g:[2,4],u:1,t:1.1},mesa:{v:'desarmar',k:'m',g:[2,4],u:1,t:1.1},tablas:{v:'cargar',k:'m',g:[4,7],u:2,t:1},
 heladera:{v:'desarmar',k:'c',g:[2,5],u:1,t:1.2},armario:{v:'desarmar',k:'c',g:[2,5],u:1,t:1.2},cama:{v:'desarmar',k:'c',g:[2,3],u:1,t:1}};
function nodo(w,k,p,tx,ty,tw=1,th=1){w.nodos??=[];w.nodos.push({k,p,x:tx,y:ty,tw,th,u:0,pr:0,key:tx+','+ty})}
function sincNodos(){ // aplica al mapa lo que ya se usó y hace rebrotar
 for(const n of baseW.nodos){const D=NODO[n.k];let q=S.nat[n.key];
  if(q?.d&&S.n-q.d>=D.vu){let ocup=false;for(let a=0;a<n.tw;a++)for(let b=0;b<n.th;b++)if(baseW.grid[(n.y+b)*BW+n.x+a])ocup=true;if(!ocup){delete S.nat[n.key];q=null}}
  n.u=q?.u||0;const fin=n.u>=D.u&&!D.queda;n.p.oculto=fin;for(let a=0;a<n.tw;a++)for(let b=0;b<n.th;b++)if(n.y+b<BH)baseW.sol[(n.y+b)*BW+n.x+a]=fin?0:1}
 sincLotes()}
function nodoCerca(){let m=null,d=13;for(const n of W.nodos||[]){if(n.lote||n.u>=NODO[n.k].u)continue;const dx=Math.max(n.x*T-J.x,0,J.x-(n.x+n.tw)*T),dy=Math.max(n.y*T-J.y,0,J.y-(n.y+n.th)*T),q=Math.hypot(dx,dy);if(q<d){d=q;m=n}}return m}
function trabaja(n,dt){const D=NODO[n.k],h=ben('hacha')&&n.k=='arbol'?2:1;if(modo=='dia'&&S.fz<1)return;
 n.pr+=dt/D.t*h;J.usa=Math.min(.99,n.pr);n.gp=(n.gp||0)-dt;if(n.gp<=0){n.gp=.28;son('martillo');fx.push({x:(n.x+n.tw/2)*T+azar(-6,6),y:(n.y+n.th)*T-6,vx:azar(-40,40),vy:-40,t:.3,c:D.k=='c'?MET[3]:MAD[3],s:2})}
 if(n.pr<1)return;n.pr=0;n.u++;let k=D.k,g=D.g;if(D.mix){k=sorteo(Object.keys(D.mix),x=>D.mix[x][2]);g=D.mix[k]}
 const q=ent(g[0],g[1])*(k=='m'?h:1),b=exped?exped.botin:S.res;b[k]=(b[k]||0)+q;txt.push({x:(n.x+n.tw/2)*T,y:n.y*T-4,s:`+${q} ${RES[k].toLowerCase()}`,t:1.3,c:'#f1e6cf'});son('item');avanza('nodo',n.k);
 const fin=n.u>=D.u;if(exped){if(!perk('trapo')&&!mo('trapo'))for(const z of zs)if(z.dor&&dist(z,J)<95)z.dor=0;if(fin&&!D.queda){n.p.oculto=1;for(let a=0;a<n.tw;a++)for(let c=0;c<n.th;c++)W.sol[id(n.x+a,n.y+c)]=0;W.flujo=null}}
 else{S.fz--;S.nat[n.key]={u:n.u,...(fin?{d:S.n}:{})};if(fin)sincNodos();guardar();ui()}
 if(fin&&n.k=='arbol'){son('rompe');talado()}}

/* ---------- generador de lugares ---------- */
function armarExped(k,cond='normal'){
 const L=LUGARES[k],C=COND[cond],n=L.w+ent(-3,3),h=L.h+ent(-2,2),w=W=mundo(n,h);w.lug=k;w.cond=cond;w.nodos=[];w.agua=cond=='agua';
 const set=(x,y,v)=>w.sol[y*n+x]=v,at=(x,y)=>w.sol[y*n+x],PY=h-5,G=L.gen||'cuartos',mx=ent(7,n-8);semilla=1+Math.random()*1e8|0;
 const recta=(a,b,c,d)=>{for(let x=a;x<=c;x++)for(let y=b;y<=d;y++)if(x==a||x==c||y==b||y==d)set(x,y,1)};
 for(let x=0;x<n;x++)for(let y=0;y<h;y++)if(!x||!y||x==n-1||y==h-1||y==PY&&x)set(x,y,1);
 const mueb=[];
 if(G=='cuartos')(function corta(x0,y0,x1,y1){const a=x1-x0,b=y1-y0;if(a<9&&b<8||a<7&&b<6)return;
  if((a>b||b<8)&&a>=9){const x=x0+4+(rs()*(a-7)|0);for(let y=y0;y<=y1;y++)set(x,y,1);const d=y0+1+(rs()*(b-2)|0);set(x,d,0);set(x,d+1,0);if(b>8)set(x,y0,0);corta(x0,y0,x-1,y1);corta(x+1,y0,x1,y1)}
  else if(b>=8){const y=y0+3+(rs()*(b-6)|0);for(let x=x0;x<=x1;x++)set(x,y,1);const d=x0+1+(rs()*(a-2)|0);set(d,y,0);set(d+1,y,0);corta(x0,y0,x1,y-1);corta(x0,y+1,x1,y1)}
 })(1,1,n-2,PY-1);
 if(G=='salon'){ // depósito al fondo y góndolas con pasillos
  const f=ent(5,6);for(let x=1;x<n-1;x++)set(x,f,1);for(const x of[ent(3,n>>1),ent((n>>1)+1,n-5)]){set(x,f,0);set(x+1,f,0)}if(rs()<.7){const x=ent(9,n-10);for(let y=1;y<f;y++)set(x,y,1);set(x,2,0);set(x,3,0)}
  const ver=rs()<.5,ty=MUEBLES[k];if(ver)for(let x=3;x<n-3;x+=3)for(let y=f+2;y<PY-2;y++){if((y-f)%6!=0&&rs()<.9)mueb.push([x,y,ty[0]])}else for(let y=f+2;y<PY-2;y+=3)for(let x=3;x<n-3;x++)if(x%7>1&&rs()<.9)mueb.push([x,y,ty[0]])}
 if(G=='abierto')for(let i=0,c=0;i<40&&c<3;i++){const a=ent(3,n-10),b=ent(2,PY-8),x1=a+ent(5,6),y1=b+4;let ok=true;for(let x=a-2;x<=x1+2;x++)for(let y=b-1;y<=y1+2;y++)if(x>0&&y>0&&at(x,y))ok=false;if(!ok)continue;c++;recta(a,b,x1,y1);set(a+2,y1,0);set(a+3,y1,0)}
 const pilas=[];if(G=='pilas')for(let y=2;y<PY-3;y+=4)for(let x=ent(1,4);x+5<n-1;x+=ent(6,8)){pilas.push([x,y]);for(let a=0;a<5;a++)for(let b=0;b<2;b++)set(x+a,y+b,1)}
 if(G=='subte'){const v=(PY>>1)-2;w.vias=[v,v+3];for(let x=5;x<n-3;x+=6)for(const y of[v-2,v+5])mueb.push([x,y,'columna'])}
 const ent_=G=='cuartos'?[mx-1,mx,4,n-5]:G=='salon'||G=='subte'||G=='pilas'?[mx-1,mx,mx+1]:Array.from({length:n-2},(_,i)=>i+1).filter(x=>x%6<4);
 for(const x of ent_){set(x,PY,0);if(G=='cuartos'){set(x,PY-1,0);if(x==mx-1||x==mx)set(x,PY-2,0)}}
 J.x=(mx+2)*T;J.y=(h-2.4)*T;const [p0,p1,pared]=LOOK[k];
 w.suelo=lienzo(n*T,h*T,r=>{r('#4c4650',0,0,n*T,h*T);for(let i=0;i<900;i++)r(rs()<.5?'#57505b':'#423c46',rs()*n*T|0,(PY+rs()*5)*T|0,2,1);
  for(let y=1;y<PY;y++)for(let x=1;x<n-1;x++){r((x+y)&1?p1:p0,x*T,y*T,T,T);if(G=='abierto'){for(let i=0;i<3;i++)r(k=='plaza'?['#8b8750','#5e6a37','#6f6d3d'][i]:['#645e68','#4c4650','#6b6570'][i],x*T+(rs()*13|0),y*T+(rs()*14|0),i==1?1:3,i==1?3:1)}else if(rs()<.12){r('#0002',x*T+(rs()*10|0),y*T+(rs()*10|0),5,3);r('#fff2',x*T+(rs()*12|0),y*T+(rs()*12|0),3,2)}}
  if(k=='plaza')for(let y=2;y<PY+1;y++)r('#a39a90',(mx-1)*T,y*T,2*T,T-1);
  if(w.vias){const y=w.vias[0]*T,H=4*T;r('#2b2430',T,y,(n-2)*T,H);for(let x=T;x<(n-1)*T;x+=10)r('#4b3a34',x,y+6,5,H-12);for(const q of[14,20,42,48])r(MET[0],T,y+q,(n-2)*T,2);r('#f0cf6a',T,y-3,(n-2)*T,3);r('#f0cf6a',T,y+H,(n-2)*T,3)}
  if(cond=='agua')for(let y=1;y<PY;y++)for(let x=1;x<n-1;x++){r('#3f6f8299',x*T,y*T,T,T);if(rs()<.35)r('#8fc0cc88',x*T+(rs()*9|0),y*T+(rs()*14|0),6,1)}
  for(let x=0;x<n;x++)for(let y=0;y<h;y++)if(at(x,y)==1){r('#33242f',x*T,y*T,T,T);r('#46333f',x*T,y*T,T,2);if(y+1<h&&at(x,y+1)!=1){r(pared,x*T,y*T+7,T,9);r('#0003',x*T,y*T+13,T,3);r('#1c1020',x*T,y*T+6,T,1)}}});
 for(const[x,y]of pilas){const s=PILA_E[(x+y)%4];w.props.push({s,x:x*T,y:(y+2)*T-s.height,b:(y+2)*T})}
 // muebles, árboles y autos: nunca tapan un paso porque piden todo libre alrededor
 const solo=(x,y,tw=1)=>{if(w.vias&&y>=w.vias[0]-1&&y<=w.vias[1]+1)return false;for(let a=-1;a<=tw;a++)for(let b=-1;b<2;b++)if(x+a<1||y+b<1||x+a>n-2||y+b>PY-1||at(x+a,y+b))return false;return true};
 const pon=(t,x,y,tw=1)=>{const s=t=='arbol'?ARBOLES[(x+y)%3]:t=='auto'?AUTOS[(x+y)%2]:MSPR[t],p={s,x:x*T+tw*T/2-s.width/2,y:(y+1)*T-s.height+(t=='arbol'?3:0),b:(y+1)*T};w.props.push(p);for(let a=0;a<tw;a++)set(x+a,y,3);if(NODO[t])nodo(w,t,p,x,y,tw)};
 for(const[x,y,t]of mueb)if(!at(x,y))pon(t,x,y);
 const tipos=MUEBLES[k];for(let i=0,c=0;i<500&&c<(G=='cuartos'?n*h/38:G=='salon'?6:4)&&tipos.length;i++){const x=ent(2,n-3),y=ent(2,PY-3);if(solo(x,y)){pon(tipos[ent(0,tipos.length-1)],x,y);c++}}
 if(G=='abierto'){for(let i=0,c=0;i<400&&c<(k=='plaza'?16:4);i++){const x=ent(2,n-3),y=ent(3,PY-2);if(solo(x,y)&&Math.abs(x-mx)>1){pon('arbol',x,y);c++}}for(let i=0,c=0;i<300&&c<(k=='plaza'?1:6);i++){const x=ent(2,n-5),y=ent(3,PY-2);if(solo(x,y,2)&&Math.abs(x-mx)>2){pon('auto',x,y,2);c++}}if(k=='servicio')for(let i=0;i<3;i++){const y=PY-3;if(solo(mx-4+i*4,y))pon('surtidor',mx-4+i*4,y)}}
 const f=flujoDesde([[J.x/T|0,J.y/T|0]],()=>1),lib=[];for(let y=1;y<PY-1;y++)for(let x=1;x<n-1;x++)if(!at(x,y)&&f[y*n+x]<1e8)lib.push([x,y]);
 w.salida={x:(mx-1)*T+17,y:(h-1.8)*T};w.props.push({s:CAMIONETA,x:(mx-1)*T,y:(h-1.2)*T-22,b:(h-1.2)*T});
 w.cofres=[];const lejos=lib.filter(([x,y])=>Math.hypot(x-mx,y-h)>8&&!at(x,y+1));
 for(let i=0;i<L.cof&&lejos.length;i++){const[a]=lejos.splice(rs()*lejos.length|0,1);w.cofres.push({x:a[0]*T+8,y:a[1]*T+8,ab:0,t:0});for(let q=lejos.length;q--;)if(Math.abs(lejos[q][0]-a[0])<2&&Math.abs(lejos[q][1]-a[1])<2)lejos.splice(q,1)}
 w.lib=lib.filter(([x,y])=>Math.hypot(x-mx,y-h)>10);if(!w.lib.length)w.lib=lib;
 zs=[];for(let i=0;i<Math.round((L.z+(S.n/3|0))*(C.z||1));i++){const[x,y]=w.lib[ent(0,w.lib.length-1)];creaZ(tipoAzar(S.n),x*T+8,y*T+8,1)}
 if(cond=='fuego'){w.fuego=[];w.fset=new Set();for(let i=0;i<3;i++)fuegoEn(...w.lib[ent(0,w.lib.length-1)]);w.fp=2}
 ponObjetivo(lejos.length?lejos:w.lib,mx,h)}
function fuegoEn(x,y){const i=y*W.w+x;if(W.sol[i]||W.fset.has(i))return;W.fset.add(i);W.fuego.push([x,y])}
function pasoLugar(dt){
 pasoTren(dt);if(modo!='exped')return;
 if(W.fuego){W.fp-=dt;if(W.fp<=0){W.fp=Math.max(.35,1.3-W.fuego.length*.012);const[x,y]=W.fuego[ent(0,W.fuego.length-1)],d=[[1,0],[-1,0],[0,1],[0,-1]][ent(0,3)];if(y+d[1]<W.h-5)fuegoEn(x+d[0],y+d[1])}
  for(let i=0;i<Math.min(8,W.fuego.length/5+1);i++){const[x,y]=W.fuego[ent(0,W.fuego.length-1)];fx.push({x:x*T+azar(0,15),y:y*T+azar(4,16),vx:0,vy:azar(-45,-15),t:azar(.2,.5),c:['#ffe45c','#ff9a3d','#e2483d'][ent(0,2)],s:ent(2,4)})}
  if(W.fset.has(id(J.x/T|0,J.y/T|0)))lastima(6);if(modo!='exped')return;for(const z of zs)if(W.fset.has(id(z.x/T|0,z.y/T|0)))prendeZ(z,1)}
 for(const z of zs)if(z.t=='nido'&&!z.dor&&!z.fin){z.nv=(z.nv??2)-dt;if(z.nv<=0&&zs.length<45){z.nv=4.5;creaZ('corredor',z.x+azar(-14,14),z.y+16)}}}

/* ---------- misiones ---------- */
Object.assign(ZOMB,{nido:{n:'Nido',hp:520,sp:0,dmg:0,r:11,w:0,desde:99}});
SPR.nido=flash([0,1].map(k=>{const a=lienzo(34,30,r=>{r('#1c1020',3,8,28,20);r('#1c1020',8,3+k,18,26-k);r('#6e2f45',4,9,26,18);r('#6e2f45',9,4+k,16,23-k);r('#8f4558',6,10,10,6);r('#8f4558',11,5+k,8,4);r('#4e2031',6,22,22,5);for(const[x,y]of[[9,15],[17,11],[22,18],[13,21]]){r('#1c1020',x-1,y-1,6,6);r('#d9ff5c',x,y,4-k,4);r('#8fae3c',x+1,y+2,2,2)}});return{d:a,i:a}}));
const MIS={
 vecinos:{n:'Los de la otra cuadra',d:'Un grupo de vecinos aguanta en un galpón y necesita materiales.',desde:2,da:{m:40,f:5},b:'Cada mañana te dejan 8 balas en la puerta.'},
 hacha:{n:'Leña para todos',d:'Talá cinco árboles enteros, en el barrio o en una plaza.',desde:2,cuenta:['tala',5],b:'Te quedás con un hacha buena: talás el doble de rápido y sacás el doble de madera.'},
 semillas:{n:'Semillas',d:'En el supermercado quedó un cajón de semillas. Encontralo y traelo.',desde:2,lug:'super',obj:'item',b:'Cada huerta da 1 de comida más por mañana.'},
 camion:{n:'El motor de la camioneta',d:'En la estación de servicio hay un motor como el tuyo. Traelo entero.',desde:3,lug:'servicio',obj:'item',b:'Una salida más por día, para siempre.'},
 chaleco:{n:'El chaleco del comisario',d:'Quedó en la comisaría, en algún cuarto del fondo.',desde:4,lug:'comisaria',obj:'item',b:'Recibís 15% menos de daño.'},
 nido:{n:'El nido del hospital',d:'De ahí salen todas las noches. Destruilo.',desde:6,lug:'hospital',obj:'nido',b:'Vienen 12% menos de zombies todas las noches.'},
 antena:{n:'Encender la antena',d:'Está en el cuartel. Tarda en arrancar y el ruido llama a la horda.',desde:7,lug:'cuartel',obj:'antena',b:'Al subir de nivel elegís entre cuatro cartas en vez de tres.'},
 trofeo:{n:'El gigante de la plaza',d:'Un coloso duerme entre los árboles. No va a dormir para siempre.',desde:8,lug:'plaza',obj:'coloso',b:'30 más de vida máxima.'},
 planos:{n:'Los planos de la ferretería',d:'El dueño diseñaba sistemas de riego. Sirven para otra cosa.',desde:5,lug:'ferreteria',obj:'item',b:'Tus torretas alcanzan 20% más lejos.'}};
const ben=k=>S.ben?.[k]?1:0,misActivas=()=>Object.keys(S.mis||{}).filter(k=>!ben(k));
const premio=()=>[{b:20+S.n*4},{p:2},{med:2},{f:5},{c:20+S.n*3}][ent(0,4)];
function nuevoEncargo(){const n=S.n,l=[['mata',10+n*6],['caja',5],['nodo',4]];if(n>1)l.push(['casa',1]);const[t,q]=l[ent(0,l.length-1)];S.enc={t,q,v:0,pr:premio()}}
const encTxt=e=>({mata:`Bajá ${e.q} zombies hoy, de día o de noche.`,caja:`Abrí ${e.q} cajas en expediciones.`,nodo:`Juntá recursos del entorno ${e.q} veces.`,casa:'Que ningún zombie toque la casa esta noche.'})[e.t];
function avanza(t,x){const e=S.enc;if(e&&!e.ok&&e.t==t&&t!='casa'&&++e.v>=e.q)cobraEnc();}
function cobraEnc(){const e=S.enc;e.ok=1;e.v=e.q;for(const k in e.pr)S.res[k]+=e.pr[k];son('gana');aviso('Encargo cumplido',Object.entries(e.pr).map(([k,v])=>`${v} de ${RES[k].toLowerCase()}`).join(', '))}
function cumple(k){if(ben(k)||!S.mis[k])return;S.ben[k]=1;if(k=='camion')S.viajes++;son('gana');aviso('Misión cumplida: '+MIS[k].n,MIS[k].b)}
function talado(){if(S.mis?.hacha&&!ben('hacha')&&++S.mis.hacha.v>=5)cumple('hacha')}
function ponObjetivo(l,mx,h){W.obj=null;const m=misActivas().find(k=>MIS[k].lug==W.lug);if(!m)return;const O=MIS[m].obj,[x,y]=l.slice().sort((a,b)=>Math.hypot(b[0]-mx,b[1]-h)-Math.hypot(a[0]-mx,a[1]-h))[ent(0,Math.min(5,l.length-1))];
 const o=W.obj={m,o:O,x:x*T+8,y:y*T+8,t:0};if(O=='nido'||O=='coloso'){creaZ(O,o.x,o.y,1);const z=zs[zs.length-1];z.mis=m;o.z=z;if(O=='coloso')z.hp=z.mx=z.mx*.7}}
function tocaObj(dt){const o=W.obj;if(o.o=='item'){J.usa=Math.min(.99,o.t+=dt/1);if(o.t>=1){o.ya=1;son('gana');aviso('¡Lo tenés!','Ahora llevalo a la camioneta.')}}
 else{if(!o.on){o.on=1;exped.t=Math.min(exped.t,.01);aviso('La antena está arrancando','Mantené E. Si soltás, no se pierde lo avanzado.')}J.usa=Math.min(.99,o.t+=dt/9);if(o.t>=1){o.ya=1;cumple(o.m)}}}
const objAMano=()=>W.obj&&!W.obj.ya&&(W.obj.o=='item'||W.obj.o=='antena')&&dist(W.obj,J)<22;
function dibObj(L){const o=W.obj;if(!o||o.ya||o.z)return;L.push([o.y+7,()=>{const s=o.o=='antena'?MSPR.antena:MSPR.trofeo;cx.drawImage(s,o.x-s.width/2|0,o.y+7-s.height+(o.o=='item'?Math.sin(tiempo*4)*2-2:0)|0)}])}
function panelMis(){const e=S.enc,barra=(v,q)=>`<div class="hp c"><i style="width:${Math.min(100,v/q*100)}%"></i></div>`;
 let h=e?`<div class="it" style="grid-template-columns:1fr"><h3>Encargo de hoy</h3><p>${encTxt(e)}</p>${e.t=='casa'||e.ok?'':barra(e.v,e.q)}<p>${e.ok?'Cumplido.':'Premio: '+Object.entries(e.pr).map(([k,v])=>ic(k,' '+v)).join(' ')}</p></div>`:'';
 const ac=misActivas(),l=Object.keys(MIS).filter(k=>!ben(k)&&MIS[k].desde<=S.n);h+=`<p>Podés llevar dos misiones a la vez. El beneficio es para siempre.</p>`;
 h+=l.sort((a,b)=>!!S.mis[b]-!!S.mis[a]).slice(0,5).map(k=>{const M=MIS[k],a=S.mis[k];return`<div class="it" style="grid-template-columns:1fr"><h3>${M.n}</h3><p>${M.d}</p><p style="color:var(--teal)">${M.b}</p>${a?(M.cuenta?barra(a.v,M.cuenta[1])+`<p>${a.v} de ${M.cuenta[1]}</p>`:M.da?`<div class="cost">${cst(M.da)}${btn('entregar',k,'Entregar',!puede(M.da),'go')}</div>`:`<p>En curso: ${LUGARES[M.lug].n}, marcado en Saqueo.</p>`):`<div class="cost">${btn('aceptar',k,'Aceptar',ac.length>1)}</div>`}</div>`}).join('');
 const q=Object.keys(MIS).filter(k=>!ben(k)&&MIS[k].desde>S.n).length,hechas=Object.keys(MIS).filter(ben);if(q)h+=`<p>Más adelante aparecen ${q} más.</p>`;
 if(hechas.length)h+=`<h3>Beneficios ganados</h3>`+hechas.map(k=>`<p>${MIS[k].b}</p>`).join('');return h}
function panelViaje(){return`<p>Te quedan <b>${S.viajes}</b> ${S.viajes==1?'salida':'salidas'}. Los lugares y su estado cambian cada día. Si caés afuera perdés la mitad del botín y empezás la noche herido.</p>`+chipsComp()+S.zona.l.map(z=>{const L=LUGARES[z.k],C=COND[z.c],m=misActivas().find(k=>MIS[k].lug==z.k);return`<div class="it" style="grid-template-columns:1fr"><div><h3>${L.n}${C.n?`: ${C.n.toLowerCase()}`:''}</h3><p>${L.d} ${C.d}</p><p>Unos ${z.k=='guarida'?nGuarida():Math.round((L.z+(S.n/3|0))*(C.z||1))} ${z.k=='guarida'?'caranchos armados':'zombies'} y ${L.cof} cajas.</p>${hayPista(z.k)?'<p style="color:var(--teal)">Mora dice que acá hay una pista.</p>':''}${m?`<p style="color:var(--teal)">Misión: ${MIS[m].n}.</p>`:''}</div><div class="cost">${Object.keys(L.loot).map(r=>ic(r)).join(' ')}${z.u?'<p style="margin-left:auto">Ya fuiste hoy.</p>':btn('salir',z.k,'Salir',S.viajes<1,'go')}</div></div>`}).join('')}
function migraMapa(){S.nat??={};S.mis??={};S.ben??={};S.fz??=fzMax();if(!S.enc)nuevoEncargo();if(!S.zona||S.zona.d!=S.n)armaZona()}
function diaNuevo(){if(S.diaMapa==S.n)return;S.diaMapa=S.n;S.fz=fzMax();S.clima=S.n>1&&Math.random()<.28?'lluvia':'seco';if(giro('lluvia'))S.clima='lluvia';nuevoEncargo();nuevoPedido();armaZona();sincNodos()}
