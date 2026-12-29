// Motor: mundo, zombies, disparos, noches y expediciones.
const cv=document.getElementById('c'),cx=cv.getContext('2d');
const azar=(a,b)=>a+Math.random()*(b-a),ent=(a,b)=>Math.floor(azar(a,b+1)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- partida ---------- */
let S=null,W=null,baseW=null,modo='menu',pausa=false,noche=null,exped=null,obra=null,elegido=null;
let zs=[],bs=[],its=[],fx=[],txt=[],tiempo=0,sacudon=0,respaldo=null;
let J={x:0,y:0,hp:100,cd:0,rel:0,dash:0,dcd:0,inv:0,muerto:0,paso:0,dir:1,ang:0,usa:0};
const K={},R={x:0,y:0,b:false,wx:0,wy:0};
const BW=46,BH=36,CX=21,CY=16; // mapa base; la casa ocupa 4x3 desde (CX,CY)
const casaC={x:(CX+2)*T,y:(CY+1.5)*T};

function nueva(dif){return{v:1,dif,n:1,res:{m:70,c:35,f:4,b:60,med:1,p:0},lv:1,chp:CASA[1].hp,viajes:2,herido:0,kills:0,
 w:{pistola:1},cur:'pistola',mag:{pistola:12},perks:{},libre:0,
 ed:[[-2,-3],[-1,-3],[0,-3],[1,-3,'puerta'],[2,-3],[3,-3],[4,-3],[5,-3]].map(([x,y,t='muro'])=>({t,x:CX+x-1,y:CY+y,l:1,hp:EDIF[t].hp}))}}
const perk=k=>S.perks[k]||0;
const vidaMax=()=>Math.max(40,mo('vida')+100+20*perk('vida')+30*ben('trofeo')-(soy('beto')?20:soy('lu')?15:0));
const maxHP=b=>Math.round(EDIF[b.t].hp*(['muro','puerta','chapa'].includes(b.t)?(tiene('ramon')?1.35:1)*(1+mo('muro')):1)*(1+.6*(b.l-1)));
const casaMax=()=>Math.round(CASA[S.lv].hp*(pel(8)?.8:1));
const viajesMax=()=>2+mo('viaje')+perk('viaje')+ben('camion');
const conDesc=c=>Object.fromEntries(Object.entries(c).map(([k,v])=>[k,Math.ceil(v*Math.max(.45,1-.1*perk('obra')+mo('obra')))]));
const puede=c=>Object.entries(c).every(([k,v])=>S.res[k]>=v);
const pagar=c=>{if(!puede(c))return false;for(const k in c)S.res[k]-=c[k];return true};
const costoEd=t=>{const c=conDesc(EDIF[t].cost);if(tiene('vero')&&['torreta','generador','fuego'].includes(t))for(const k in c)c[k]=Math.ceil(c[k]*.8);return c};
const costoSubir=b=>conDesc(Object.fromEntries(Object.entries({...EDIF[b.t].cost,...(b.l==2&&(EDIF[b.t].dmg||b.t=='chapa')?{p:(EDIF[b.t].cost.p||0)+1}:{})}).map(([k,v])=>[k,Math.ceil(v*(k=='p'?1:1.2*b.l+.2))])));
const costoArma=k=>{const l=S.w[k];return conTaller(l?{c:18*l+(ARMAS[k].cost?.c||0)*.2*l|0,p:l}:ARMAS[k].cost)};
const stat=k=>{const a={...ARMAS[k],rate:ARMAS[k].rate*Math.max(.4,1+mo('cad'))},l=(S.w[k]||1)-1,x=accDe(k);return{...a,sil:x=='silenciador',inc:a.inc||x=='incendiarias',crit:x=='canon'?.1:0,vida:(a.vida||.75)*(x=='canon'?1.3:1),spr:a.spr*(x=='canon'?.4:1)*Math.max(.25,1+mo('punt')),pier:(a.pier||1)+(x=='punta'?2:0)+mo('pier'),dmg:a.dmg*(1+.25*l)*Math.max(.4,1+.12*perk('dmg')+mo('dmg'))*(mo('furia')&&J.hp<vidaMax()*.4?1+mo('furia'):1)*(giro('manos')?1.3:1)*(x=='silenciador'?.9:x=='incendiarias'?.85:1),mag:Math.round((x=='cargador'?1.8:1)*a.mag*Math.max(.4,1+mo('carg'))*(1+.15*l)),rel:a.rel*(x=='cargador'?1.15:1)*Math.pow(.85,perk('rel'))*(1-.05*l)/Math.max(.4,1+mo('rel'))}};
function costoReparar(){let f=1-S.chp/casaMax(),m=f*25*S.lv;for(const b of S.ed)m+=(1-b.hp/maxHP(b))*5*b.l;for(const L of lotesUso())m+=(1-L.l.hp/LHP)*30;return Math.ceil(m)}
function guardar(){if(S.cerrado)return;S.res.med=Math.min(TOPE_MED,S.res.med);try{localStorage.setItem(S.diario?'cuadra-dia':'cuadra',JSON.stringify(S))}catch(e){}}
function leer(k='cuadra'){try{const s=JSON.parse(localStorage.getItem(k));return s&&s.v==1?s:null}catch(e){return null}}

/* ---------- mundos ---------- */
function mundo(w,h){return{w,h,sol:new Uint8Array(w*h),grid:new Array(w*h).fill(null),props:[],flujo:null,sucio:true,suelo:null}}
const id=(x,y)=>y*W.w+x,dentro=(x,y)=>x>=0&&y>=0&&x<W.w&&y<W.h;
function armarBase(){
 if(zonaAct()=='centro')return armarCentro();if(zonaAct()=='puerto')return armarPuerto();if(zonaAct()=='campo')return armarCampo();if(zonaAct()=='militar')return armarMilitar();
 semilla=77;const w=W=baseW=mundo(BW,BH);w.base=1;
 w.suelo=lienzo(BW*T,BH*T,r=>{
  r('#7d7a45',0,0,BW*T,BH*T);
  for(let i=0;i<9000;i++){const x=rs()*BW*T|0,y=rs()*BH*T|0,v=rs();r(v<.4?'#8b8750':v<.8?'#6f6d3d':'#99935a',x,y,v<.2?3:1,1)}
  for(let i=0;i<260;i++){const x=rs()*BW*T|0,y=rs()*BH*T|0;r('#5e6a37',x,y,1,3);r('#5e6a37',x+2,y-1,1,4);r('#8c9a50',x+1,y,1,2)}
  // patio de tierra, vereda y calle
  for(let a=0;a<2600;a++){const x=(CX+2+(rs()+rs()-1)*7)*T|0,y=(CY+2.5+(rs()+rs()-1)*5)*T|0;r(['#94784f','#86693f','#a08459'][a%3],x,y,5,3)}
  const cy=29*T;r('#a39a90',0,cy-T,BW*T,T);r('#8a8179',0,cy-2,BW*T,2);for(let x=0;x<BW*T;x+=T)r('#8a8179',x,cy-T,1,T);
  r('#4c4650',0,cy,BW*T,4*T);for(let i=0;i<2400;i++)r(rs()<.5?'#57505b':'#423c46',rs()*BW*T|0,cy+rs()*4*T|0,2,1);
  for(let x=4;x<BW*T;x+=32)r('#d8c98f',x,cy+2*T-1,16,2);
  r('#a39a90',0,cy+4*T,BW*T,T);for(let x=0;x<BW*T;x+=T)r('#8a8179',x,cy+4*T,1,T);
  for(let y=CY+3;y<28;y++)r('#a39a90',(CX+1.5)*T,y*T,T,T-1);
 });
 const pon=(sp,tx,ty,tw,th,dy)=>{w.props.push({s:sp,x:tx*T+tw*T/2-sp.width/2,y:(ty+th)*T-sp.height+(dy||0),b:(ty+th)*T});for(let a=0;a<tw;a++)for(let b=0;b<th;b++)if(tx+a<BW&&ty+b<BH)w.sol[(ty+b)*BW+tx+a]=1;const t=sp==RUINA?'ruina':AUTOS.includes(sp)?'auto':sp==MSPR.arbusto?'arbusto':'arbol';nodo(w,t,w.props[w.props.length-1],tx,ty,tw,th)};
 pon(RUINA,3,4,4,3);pon(RUINA,38,3,4,3);pon(RUINA,3,21,4,3);pon(RUINA,39,20,4,3);
 pon(AUTOS[0],7,30,2,1);pon(AUTOS[1],33,31,2,1);
 for(const[x,y]of[[1,1],[10,2],[14,1],[30,1],[34,5],[1,11],[5,14],[9,9],[44,10],[37,13],[42,16],[34,24],[10,25],[14,26],[31,26],[1,26],[44,26],[36,9],[8,18],[27,2],[2,33],[20,34],[29,34],[41,34],[12,34]])pon(ARBOLES[(x+y)%3],x,y,1,1,3);
 for(const[x,y]of[[8,6],[16,4],[33,7],[40,11],[6,17],[13,22],[36,22],[29,25],[2,18]])pon(MSPR.arbusto,x,y,1,1,0);
 for(let a=0;a<4;a++)for(let b=0;b<3;b++)w.sol[(CY+b)*BW+CX+a]=2;
 sincNodos();w.limpio=lienzo(BW*T,BH*T,(r,g)=>g.drawImage(w.suelo,0,0));
 sincro();
}
function sincro(){calcLuz();baseW.grid.fill(null);for(const b of S.ed)baseW.grid[b.y*BW+b.x]=b;baseW.sucio=true}
const enPredio=(x,y)=>x>=CX-11&&x<=CX+14&&y>=CY-10&&y<=27||cercaLote(x,y);

/* ---------- caminos ---------- */
function flujoDesde(ini,costo){
 const n=W.w*W.h,D=new Float32Array(n).fill(1e9),bk=[[]];let c=0;
 for(const[x,y]of ini)if(dentro(x,y)){D[id(x,y)]=0;bk[0].push(id(x,y))}
 for(;c<bk.length;c++)for(let q=0;bk[c]&&q<bk[c].length;q++){const i=bk[c][q];if(D[i]<c)continue;const x=i%W.w,y=i/W.w|0;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(!dentro(X,Y)||W.sol[id(X,Y)])continue;const j=id(X,Y),d=c+costo(j);if(d<D[j]){D[j]=d;(bk[d]=bk[d]||[]).push(j)}}}
 return D}
function flujoBase(){const ini=[];for(let a=0;a<4;a++)for(let b=0;b<3;b++)ini.push([CX+a,CY+b]);for(const L of lotesUso())for(let a=0;a<4;a++)for(let b=0;b<3;b++)ini.push([L.x+a,L.y+b]);
 W.flujo=flujoDesde(ini,i=>{const b=W.grid[i];return b?EDIF[b.t].solid?3+Math.ceil(b.hp/45):2:1});W.sucio=false}
function choca(x,y,q){const tx=Math.floor(x/T),ty=Math.floor(y/T);if(!dentro(tx,ty))return true;const i=id(tx,ty);if(W.sol[i])return true;const b=W.grid[i];
 return !!b&&!!EDIF[b.t].solid&&!((q=='p'||q=='a')&&b.t=='puerta')&&!(q=='s'&&(b.t=='muro'||b.t=='chapa'||b.t=='puerta'))}
function libre(x,y,r,q){return!(choca(x-r,y-r,q)||choca(x+r,y-r,q)||choca(x-r,y+r,q)||choca(x+r,y+r,q))}
function mover(e,dx,dy,r,q){let m=0;const at=!libre(e.x,e.y,r,q);if(at||libre(e.x+dx,e.y,r,q)){e.x+=dx;m|=1}if(at||libre(e.x,e.y+dy,r,q)){e.y+=dy;m|=2}
 e.x=lim(e.x,r,W.w*T-r);e.y=lim(e.y,r,W.h*T-r);return m}
function ve(a,b){const d=dist(a,b),n=Math.ceil(d/8);for(let i=1;i<n;i++)if(W.sol[id((a.x+(b.x-a.x)*i/n)/T|0,(a.y+(b.y-a.y)*i/n)/T|0)])return false;return true}

/* ---------- zombies ---------- */
function tipoAzar(n){const c=Object.entries(ZOMB).filter(([,z])=>z.desde<=n&&z.w&&enZona(z)&&!(exped&&z.base));let t=c.map(([,z])=>z.desde==1?2.4:1/Math.sqrt(z.w)),s=t.reduce((a,b)=>a+b)*Math.random();for(let i=0;i<c.length;i++)if((s-=t[i])<=0)return c[i][0];return'caminante'}
function creaZ(t,x,y,dor){const z=ZOMB[t],h=z.hp*(1+.11*(S.n-1))*DIF[S.dif].h*(ZONAS[zonaAct()].h||1);zs.push({t,x,y,hp:h,mx:h,r:z.r,sp:z.sp*azar(.85,1.15)*(noche?.mod=='luna'?1.3:1),cd:azar(0,1),dor,pf:azar(0,9),fl:0,dir:1,ar:0,kx:0,ky:0,q:t=='saltador'?'s':'z'})}
function daña(z,d,o={}){
 const a=ZOMB[z.t].arm||0;if(W.base&&W.luces?.some(l=>dist(l,z)<l.r))d*=1.25;if(z.t=='escudo')d=frenaEscudo(z,d,o);
 let c=false;if(o.j&&Math.random()<.08*perk('crit')+mo('crit')+(tiene('beto')&&!soy('beto')?.06:0)+(o.crit||0)){d*=3;c=true}
 d=Math.max(d*.35,d-a);z.hp-=d;z.fl=.08;z.dor=0;if(o.k&&!ZOMB[z.t].jefe&&z.t!='nido'){z.kx+=o.kx*o.k;z.ky+=o.ky*o.k}
 if(o.j)txt.push({x:z.x,y:z.y-14,s:Math.round(d),t:.5,c:c?'#ffe45c':'#f1e6cf'});
 if(z.hp<=0&&!z.fin){z.fin=1;S.kills++;ganaXp(z,o);avanza('mata');if(z.mis)cumple(z.mis);if(z.t=='nido'){suelta(z,'p',4);suelta(z,'med',2);sacudon=8}mancha(z.x,z.y,z.r*1.6,z.t=='escupidor'?'#8fae3c':'#6e2430');son('muere');
  for(let i=0;i<8;i++)fx.push({x:z.x,y:z.y-6,vx:azar(-60,60),vy:azar(-70,20),t:azar(.2,.5),c:i%2?'#a3262b':'#6e2430',s:2});
  const v=Math.random();if(v<.1)suelta(z,'c',ent(1,3));else if(v<.24)suelta(z,'b',ent(3,7));else if(v<.244)suelta(z,'med',1);
  if(ZOMB[z.t].jefe){suelta(z,'p',4);suelta(z,'c',30);suelta(z,'b',40);sacudon=8}
  if(z.t=='gordo')boom(z.x,z.y,28,30,1);if(z.t=='brasa')apagaBrasa(z);}
}
const suelta=(z,k,n)=>its.push({x:z.x+azar(-6,6),y:z.y+azar(-6,6),k,n,t:0});
function mancha(x,y,r,c){const g=W.suelo.getContext('2d');g.fillStyle=c;g.globalAlpha=.38;for(let i=0;i<6;i++){const s=ent(1,4);g.fillRect(x+azar(-r,r)|0,y+azar(-r,r)*.7|0,s+1,s)}g.globalAlpha=1}
function boom(x,y,r,d,gas){if(!gas){enciendeEn(x,y,r);for(const z of bajo)if(Math.hypot(z.x-x,z.y-y)<r+8)destapa(z,1)}fx.push({x,y,r,t:.28,T:.28,boom:1,c:gas?'#a9c45a':'#ffb347'});son(gas?'muere':'boom');if(!gas)sacudon=Math.max(sacudon,4);
 for(const z of zs)if(!z.fin){const q=Math.hypot(z.x-x,z.y-y);if(q<r+z.r)daña(z,d*(1-.5*q/(r+z.r)),{j:!gas})}
 if(gas){if(Math.hypot(J.x-x,J.y-y)<r)lastima(18);if(W.base)for(const b of S.ed.slice())if(Math.hypot(b.x*T+8-x,b.y*T+8-y)<r)rompe(b,30)}
 const g=W.suelo.getContext('2d');g.fillStyle='#1c102044';for(let i=0;i<14;i++)g.fillRect(x+azar(-r,r)*.7|0,y+azar(-r,r)*.6|0,5,3)}
function rompe(b,d){b.hp-=d;b.fl=.1;if(b.hp<=0){S.ed.splice(S.ed.indexOf(b),1);if(elegido==b)elegido=null;W.grid[id(b.x,b.y)]=null;W.sucio=true;son('rompe');if(b.t=='generador')boom(b.x*T+8,b.y*T+8,46,90);for(let i=0;i<10;i++)fx.push({x:b.x*T+8,y:b.y*T+6,vx:azar(-60,60),vy:azar(-70,10),t:.5,c:MAD[i%4],s:3})}else if(Math.random()<.15)W.sucio=true}
function pegaCasa(d){S.chp-=d;if(noche)noche.toc=1;hiereTecho();W.cfl=.1;if(S.chp<=0&&noche?.heli)S.chp=1;if(S.chp<=0&&modo=='noche'){S.chp=0;perdiste()}}
function lastima(d){if(arriba())return pegaCamioneta(d);if(J.inv>0||J.muerto||J.dash>0)return;J.hp-=d*(ben('chaleco')?.85:1)*Math.max(.4,1+mo('recib'));J.inv=.35;sacudon=Math.max(sacudon,3);son('duele');mancha(J.x,J.y,5,'#a3262b');
 if(J.hp<=0){J.hp=0;if(modo=='exped'){vuelve(true)}else{J.muerto=enUso('enfermeria')?4:7;aviso('Caíste','Te levantás en la casa en unos segundos.')}}}

function pasoZ(z,dt){
 const D=ZOMB[z.t];z.fl-=dt;z.cd-=dt;z.pf+=dt*z.sp*.22;z.ar-=dt;
 z.kx*=.85;z.ky*=.85;if(Math.abs(z.kx)+Math.abs(z.ky)>2)mover(z,z.kx*dt,z.ky*dt,z.r-1,z.q);
 const O=presa(z),dj=dist(z,O),vivo=O!=J||!J.muerto;
 if(z.dor){if(vivo&&dj<78&&ve(z,O))z.dor=0;else return}
 if(W.base){const b=W.grid[id(lim(z.x/T|0,0,W.w-1),lim(z.y/T|0,0,W.h-1))];if(b?.t=='puas'){z.pu=(z.pu||0)-dt;if(z.pu<=0){z.pu=.4;daña(z,EDIF.puas.dmg*(1+.5*(b.l-1))*.4);rompe(b,2)}}
  z.le=b&&['alambre','aceite','zanja'].includes(b.t)?pisaZ(z,b,dt):1;
  if(z.hp<=0)return;
  // si queda trabado sin pegarle a nada, reaparece en el borde
  if(z.cd>0)z.act=tiempo;if(!(tiempo<z.rev)){if(z.rev&&Math.hypot(z.x-z.ox,z.y-z.oy)<5&&tiempo-(z.act||0)>4&&modo=='noche'){z.fin=1;noche.cola.push(z.t=='perro'?'perro1':z.t);return}z.rev=tiempo+5;z.ox=z.x;z.oy=z.y}}
 if(z.t=='nido'||z.mar>tiempo)return;if(pasoEspecial(z,dt,O,dj,vivo))return;
 if(z.t=='arponero'&&vivo&&dj<112&&dj>26&&ve(z,O)){if(z.cd<=0)tiraArpon(z,O);z.dir=O.x>z.x?1:-1;if(dj<92)return}
 if(z.t=='escupidor'&&vivo&&dj<88&&ve(z,O)){if(z.cd<=0){z.cd=2.2;const a=Math.atan2(O.y-z.y,O.x-z.x);bs.push({x:z.x,y:z.y-6,vx:Math.cos(a)*95,vy:Math.sin(a)*95,t:1.2,acid:1,d:D.dmg});son('escupe')}z.dir=O.x>z.x?1:-1;if(dj<70)return}
 let dx=0,dy=0;
 const caza=vivo&&(dj<(z.t=='perro'?130:W.base?64:40))&&ve(z,O);
 if(caza){dx=O.x-z.x;dy=O.y-z.y}
 else if(z.q=='s'&&W.base){dx=casaC.x-z.x;dy=casaC.y-z.y;const f=W.sol[id(lim((z.x+Math.sign(dx)*10)/T|0,0,W.w-1),lim((z.y+Math.sign(dy)*10)/T|0,0,W.h-1))]==1;if(f)[dx,dy]=sigue(z)}
 else [dx,dy]=sigue(z);
 const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;z.fx=dx;z.fy=dy;
 if(caza&&dj<z.r+7){if(z.cd<=0){z.cd=.9;if(O==J)lastima(D.dmg*(1+.03*S.n));else hiere(O,D.dmg);z.ar=.2}return}
 for(const o of zs)if(o!=z){const a=z.x-o.x,b=z.y-o.y,q=a*a+b*b,m=(z.r+o.r)*.8;if(q<m*m&&q>.01){const s=Math.sqrt(q);dx+=a/s*.55;dy+=b/s*.55}}
 const sobre=W.base&&z.q=='s'&&!libre(z.x,z.y,2,'z'),v=z.sp*(sobre?.5:1)*(z.le||1)*frenoZ(z)*dt,m=mover(z,dx*v,dy*v,Math.min(z.r-1,6),z.q);
 if(Math.abs(dx)>.15)z.dir=dx>0?1:-1;
 if(W.base&&z.cd<=0&&m!=3){ // algo lo frena: lo golpea
  for(const[a,b]of[[dx,dy],[Math.sign(dx),0],[0,Math.sign(dy)]]){const X=Math.floor((z.x+a*(z.r+6))/T),Y=Math.floor((z.y+b*(z.r+6))/T);if(!dentro(X,Y))continue;const i=id(X,Y),B=W.grid[i];
   if(W.sol[i]==5){z.cd=1;z.ar=.2;pegaLote(i,D.dmg);son('golpe');break}
   if(W.sol[i]==2){z.cd=1;z.ar=.2;pegaCasa(D.dmg);son('golpe');break}
   if(B&&EDIF[B.t].solid&&!(z.q=='s'&&(B.t=='muro'||B.t=='chapa'||B.t=='puerta'))){z.cd=1;z.ar=.2;rompe(B,D.dmg);son('golpe');break}}}
}
function sigue(z,F=W.flujo){const x=lim(z.x/T|0,0,W.w-1),y=lim(z.y/T|0,0,W.h-1);let bx=0,by=0,m=F[id(x,y)];
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const X=x+a,Y=y+b;if(!dentro(X,Y))continue;if(a&&b&&(choca(X*T+8,y*T+8,'z')||choca(x*T+8,Y*T+8,'z')||choca(X*T+8,Y*T+8,'z')))continue;const d=F[id(X,Y)]+(a&&b?.3:0);if(d<m){m=d;bx=a;by=b}}
 if(!bx&&!by)return W.base?[casaC.x-z.x,casaC.y-z.y]:[J.x-z.x,J.y-z.y];
 return[(x+bx)*T+8-z.x,(y+by)*T+8-z.y]}

/* ---------- jugador ---------- */
function recarga(){const a=stat(S.cur),m=S.mag[S.cur]||0;if(J.rel>0||m>=a.mag||(!a.inf&&S.res.b<(a.ammo||1)))return;J.rel=a.rel;son('recarga')}
function cambia(k){if(!S.w[k]||k==S.cur)return;S.cur=k;J.rel=0;J.cd=.15}
function cura(){if(modo=='menu'||J.muerto||S.res.med<1||J.hp>=vidaMax())return;S.res.med--;const cu=Math.round((tiene('ines')?80:50)*Math.max(.3,1+mo('cura'))*(pel(7)?.7:1));J.hp=Math.min(vidaMax(),J.hp+cu);son('cura');txt.push({x:J.x,y:J.y-18,s:'+'+cu,t:.8,c:'#79c2b5'})}
function esquiva(){if(J.dcd>0||J.muerto)return;let[x,y]=teclas();if(!x&&!y)x=J.dir;J.dx=x;J.dy=y;J.dash=.16;J.dcd=1.1*Math.max(.3,1+mo('esq'))}
const teclas=()=>{let x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),y=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0),l=Math.hypot(x,y)||1;return[x/l,y/l]};
function dispara(){
 const a=stat(S.cur);if(J.cd>0||J.rel>0)return;if(!(S.mag[S.cur]>0)){recarga();if(J.rel<=0&&!a.inf){aviso('Sin balas','La pistola nunca se queda sin munición: tecla 1.');J.cd=.5;R.b=false}return}
 S.mag[S.cur]--;J.cd=1/a.rate;tiroPrende();const o={x:J.x+Math.cos(J.ang)*9,y:J.y-3+Math.sin(J.ang)*9};
 for(let i=0;i<(a.pel||1);i++){const g=J.ang+azar(-a.spr,a.spr),v=a.boom?230:440;bs.push({...o,vx:Math.cos(g)*v,vy:Math.sin(g)*v,t:a.vida,inc:a.inc,crit:a.crit,d:a.dmg,pi:a.pier||1,ya:[],j:1,boom:a.boom,k:a.k||(a.pel?55:30),uni:a.uni?S.cur:0})}
 fx.push({...o,t:.05,luz:1});sacudon=Math.max(sacudon,a.pel||a.boom?2.5:.8);son(a.pel?'escopeta':a.boom?'lanza':S.cur=='precision'?'preciso':'tiro');
 for(const z of zs)if(z.dor&&dist(z,J)<(a.sil?30:100))z.dor=0;
 if(S.mag[S.cur]<=0)recarga()}
function pasoJ(dt){
 J.cd-=dt;J.inv-=dt;J.dcd-=dt;J.usa=0;
 if(J.muerto){J.muerto-=dt;if(J.muerto<=0){J.muerto=0;J.hp=Math.round(vidaMax()*.6);J.x=casaC.x;J.y=(CY+3)*T+10;J.inv=2}return}
 if(perk('regen')+mo('regen')&&modo!='dia')J.hp=Math.min(vidaMax(),J.hp+(perk('regen')+mo('regen'))*dt/2);
 let[x,y]=teclas(),v=72*Math.max(.55,1+.08*perk('vel')+mo('vel'))*(soy('lu')?1.15:1)*frenoJ();if(J.dash>0){J.dash-=dt;x=J.dx;y=J.dy;v=250;fx.push({x:J.x,y:J.y+5,vx:0,vy:0,t:.2,c:'#c3b0b4',s:2})}
 if(x||y){J.paso+=dt*9;mover(J,x*v*dt,y*v*dt,4,'p')}else J.paso=0;
 J.ang=Math.atan2(R.wy-J.y+3,R.wx-J.x);J.dir=Math.cos(J.ang)>=0?1:-1;
 if(J.rel>0){J.rel-=dt;if(J.rel<=0){const a=stat(S.cur),m=S.mag[S.cur]||0,f=a.mag-m;if(a.inf)S.mag[S.cur]=a.mag;else{const q=Math.min(f,S.res.b/(a.ammo||1)|0);S.res.b-=q*(a.ammo||1);S.mag[S.cur]=m+q}}}
 if(modo!='dia'&&R.b&&!obra){dispara()}
 if(W.base&&enPuerto())J.y=Math.min(J.y,29.6*T);
 if(K.KeyE)usar(dt);
}
function cercano(){ // qué puede hacer con E
 const al=obra||modo=='exped'||J.muerto?-1:alcCerca();if(al>=0)return{al};
 if(modo=='dia'){const n=!obra&&nodoCerca();return n?{n}:null}
 if(modo=='exped'){if(objAMano())return{o:1};if(W.cautivo&&!W.cautivo.ya&&dist(W.cautivo,J)<20)return{l:1};const c=W.cofres.find(c=>!c.ab&&dist(c,J)<20);if(c)return{c};if(arriba())return null;if(!exped.viaje&&dist(W.salida,J)<30)return{sale:1};const n=nodoCerca();if(n)return{n}}
 else if(modo=='noche'&&!J.muerto){let m=null,d=30;for(const b of S.ed){const q=Math.hypot(b.x*T+8-J.x,b.y*T+8-J.y);if(b.hp<maxHP(b)-1&&q<d){d=q;m=b}}if(m)return{b:m};if(S.chp<casaMax()-1&&Math.abs(J.x-casaC.x)<48&&Math.abs(J.y-casaC.y)<44)return{casa:1};const L=lotesUso().find(L=>L.l.hp<LHP-1&&Math.abs(J.x-(L.x+2)*T)<46&&Math.abs(J.y-(L.y+1.5)*T)<40);if(L)return{lote:L.l}}
 return null}
function usar(dt){const q=cercano();if(!q)return;
 if(q.al>=0)tapaAlc(q.al,dt);else if(q.o)tocaObj(dt);else if(q.n)trabaja(q.n,dt);
 else if(q.l){J.usa=W.cautivo.t+=dt/1.3;if(J.usa>=1)suelta_()}
 else if(q.c){J.usa=q.c.t+=dt/.8;if(q.c.t>=1){q.c.ab=1;avanza('caja');const L=LUGARES[W.lug].loot,ks=Object.keys(L);for(let i=0;i<2;i++){let s=Math.random()*ks.reduce((a,k)=>a+L[k][2],0);for(const k of ks)if((s-=L[k][2])<=0){const n=Math.max(1,Math.round(ent(L[k][0],L[k][1])*(COND[W.cond].l||1)*plusComp()*(giro('horda')?1.4:1)*Math.max(.4,1+.2*perk('loot')+mo('loot'))*(S.mapa==S.n?1.5:1)*masBotin()*(1+.03*(S.n-1)*(k!='p'&&k!='med'))));exped.botin[k]=(exped.botin[k]||0)+n;txt.push({x:q.c.x,y:q.c.y-10-i*9,s:`+${n} ${RES[k].toLowerCase()}`,t:1.4,c:'#f1e6cf'});break}}son('cofre')}}
 else if(q.sale){K.KeyE=false;vuelve(false)}
 else{J.rep=(J.rep||0)-dt;J.usa=.5;if(J.rep<=0){J.rep=.25;if(S.res.m<1)return;S.res.m--;if(q.b){q.b.hp=Math.min(maxHP(q.b),q.b.hp+22);W.sucio=true}else if(q.lote)q.lote.hp=Math.min(LHP,q.lote.hp+18);else S.chp=Math.min(casaMax(),S.chp+18);son('martillo')}}}

/* ---------- balas, torretas, objetos ---------- */
function pasoB(dt){for(const b of bs){b.t-=dt;for(let i=0;i<2&&b.t>0;i++){b.x+=b.vx*dt/2;b.y+=b.vy*dt/2;const tx=Math.floor(b.x/T),ty=Math.floor((b.y+3)/T);
  if(!dentro(tx,ty)||W.sol[id(tx,ty)]==1){b.t=0;if(b.boom){b.ex=1;(boom(b.x,b.y,b.boom,b.d),b.uni&&efectoUni(b))}else fx.push({x:b.x,y:b.y,vx:0,vy:-20,t:.12,c:'#d8c98f',s:2});break}
  if(b.inc&&W.base){const q=W.grid[id(tx,ty)];if(q?.t=='aceite')enciende(q)}
  if(b.hum&&W.base){if(W.sol[id(tx,ty)]==2){b.t=0;pegaCasa(b.d*.4);break}const q=W.grid[id(tx,ty)];if(q&&EDIF[q.t].solid){b.t=0;rompe(q,b.d*.6);break}}
  if(b.acid){if(!J.muerto&&Math.hypot(b.x-J.x,b.y-J.y+3)<7){engancha(b);lastima(b.d);b.t=0}else{const g=pisables().find(g=>Math.hypot(b.x-g.x,b.y-g.y+3)<7);if(g){hiere(g,b.d);b.t=0}}continue}
  for(const z of zs)if(!z.fin&&!b.ya.includes(z)&&!sumergido(z)){const al=ZOMB[z.t].jefe?14:7;if(Math.abs(b.x-z.x)<z.r+2&&b.y<z.y+7&&b.y>z.y-al-3){if(b.boom){b.t=0;b.ex=1;(boom(b.x,b.y,b.boom,b.d),b.uni&&efectoUni(b));break}
   const s=Math.hypot(b.vx,b.vy);b.ya.push(z);if(b.inc)prendeZ(z,2.5);daña(z,b.d,{j:b.j,crit:b.crit,k:b.k,kx:b.vx/s,ky:b.vy/s});if(b.uni)efectoUni(b,z);fx.push({x:b.x,y:b.y,vx:b.vx*.1,vy:azar(-30,10),t:.2,c:'#a3262b',s:2});if(--b.pi<=0){b.t=0;break}}}}
  if(b.t<=0&&b.boom&&!b.ex)(boom(b.x,b.y,b.boom,b.d),b.uni&&efectoUni(b))}
 bs=bs.filter(b=>b.t>0)}
function tiraTorre(o,x,y,rng,dmg,rate,dt){o.cd=(o.cd||0)-dt;if(o.cd>0)return;let m=null,d=rng;for(const z of zs)if(!z.fin&&!sumergido(z)){const q=Math.hypot(z.x-x,z.y-y)*(enPasto(z)?1.8:1);if(q<d){d=q;m=z}}if(!m)return;
 o.cd=1/rate/(noche?.mod=='apagon'?.5:1);const a=Math.atan2(m.y-4-y,m.x-x);o.a=a;bs.push({x:x+Math.cos(a)*8,y:y+Math.sin(a)*8,vx:Math.cos(a)*330,vy:Math.sin(a)*330,t:.4,d:dmg*Math.max(.4,1+.15*perk('torr')+mo('torr')),pi:1,ya:[],k:8});fx.push({x:x+Math.cos(a)*9,y:y+Math.sin(a)*9,t:.04,luz:1});son('torreta')}
function pasoTorres(dt){calcLuz();pasoDefensas(dt);pasoLotes(dt);for(const b of S.ed){const E=EDIF[b.t],x=b.x*T+8,y=b.y*T+4;if(b.of){b.fl-=dt;continue}if(!S.ed.includes(b))continue;if(b.fl>0)b.fl-=dt;
  if(b.t=='torreta')tiraTorre(b,x,y,(E.rng+10*(b.l-1))*(ben('planos')?1.2:1)*(1+mo('trng')),E.dmg*(1+.5*(b.l-1)),E.rate*ritmo(b),dt);
  if(b.t=='fuego'){const c=zs.filter(z=>!z.fin&&!sumergido(z)&&Math.hypot(z.x-x,z.y-y)<E.rng+6*(b.l-1));b.cd=(b.cd||0)-dt;if(c.length&&b.cd<=0){b.cd=(hayApagon()?.4:.2)/ritmo(b);enciendeEn(x+Math.cos(b.a=Math.atan2(c[0].y-y,c[0].x-x))*26,y+Math.sin(b.a)*26,14);b.a=Math.atan2(c[0].y-y,c[0].x-x);for(const z of c){const g=Math.atan2(z.y-y,z.x-x);if(Math.abs(Math.atan2(Math.sin(g-b.a),Math.cos(g-b.a)))<.7)prendeZ(z,2),daña(z,E.dmg*.2*(llueve()?.7:1)*(1+.5*(b.l-1))*Math.max(.4,1+.15*perk('torr')+mo('torr')))}
   for(let i=0;i<7;i++){const g=b.a+azar(-.4,.4),v=azar(90,170);fx.push({x:x+Math.cos(b.a)*7,y:y+Math.sin(b.a)*7,vx:Math.cos(g)*v,vy:Math.sin(g)*v,t:azar(.15,.32),c:['#ffe45c','#ff9a3d','#e2483d'][i%3],s:3})}fx.push({x:x+Math.cos(b.a)*20,y:y+Math.sin(b.a)*20,t:.2,luz:1})}}}
 if(S.lv>3&&!apagado(casaC.x,casaC.y))tiraTorre(W,casaC.x,CY*T+2,130,S.lv>4?48:16,3,dt)}
function pasoItems(dt){for(const i of its){i.t+=dt;const d=dist(i,J);if(!J.muerto&&d<34){i.x+=(J.x-i.x)*dt*9;i.y+=(J.y-i.y)*dt*9}if(!J.muerto&&d<9)toma(i)}its=its.filter(i=>!i.fin)}
function toma(i){i.fin=1;if(exped)exped.botin[i.k]=(exped.botin[i.k]||0)+i.n;else S.res[i.k]+=i.n;txt.push({x:i.x,y:i.y-8,s:`+${i.n}`,t:.7,c:'#f1e6cf'});son('item')}

/* ---------- noches ---------- */
function empiezaNoche(){
 if(modo!='dia')return;if(S.diario){S.ini??={};if(S.ini[S.n])S.pen=(S.pen||0)+1;S.ini[S.n]=1}if(S.ped?.t=='descanso'&&S.gente.some(g=>g.i==S.ped.i&&g.t=='descanso'))cumplePed('descanso',S.ped.i);guardar();respaldo=JSON.stringify(S);obra=elegido=null;
 const n=S.n,hambre=cenaGente();
 J.hp=Math.round(vidaMax()*(1-.2*hambre)*(S.herido?.6:1));S.herido=0;
 bajo=[];J.gan=null;noche={mod:modDe(n),dirs:dirsDe(n),ol:0,tot:S.diario?OLAS_N:Math.min(2+(n/2|0),6),cola:[],tregua:S.perro?13:5,sp:0};modo='noche';zs=[];bs=[];its=[];ponGente();recargaAceite();
 for(const k in S.w)S.mag[k]??=0;if(!S.mag[S.cur])recarga();
 aviso(nomNoche(),(hambre?'Faltó comida: arrancás más débil. ':'')+modInfo(n).n+': '+modInfo(n).d+(llueve()?' Además, llueve.':''));vuelo=[];llamas=[];son('noche');ui()}
function lanzaOleada(){
 const N=noche,n=S.n,f=DIF[S.dif].z;N.ol++;N.tregua=0;obra=null;
 let p=S.diario?olaPeso(N.ol):(5+n*2.6+n*n*.11)*(1+.22*(N.ol-1))*f*(ZONAS[zonaAct()].f||1)*S.ruido*masZ()*(giro('horda')?1.3:1)*(ben('nido')?.88:1);while(p>0){const t=S.diario?olaTipo(N.ol):N.mod=='corrida'&&Math.random()<.75?'corredor':tipoAzar(n);p-=ZOMB[t].w;N.cola.push(t)}
 if(N.mod=='jefe'&&N.ol==N.tot)for(let i=0;i<1+(n/15|0)+pel(5);i++)N.cola.unshift(jefeDe(n));if(N.mod=='final'&&N.ol==N.tot)N.cola.unshift(...(pel(10)?['general','coloso','llamador','apagador']:['general','coloso']));
 if(S.diario&&N.ol==N.tot)N.cola.unshift(reglas(S.diario).jefe);N.sp=0;N.vel=Math.max(.12,16/N.cola.length);aviso(`Oleada ${N.ol} de ${N.tot}`+(S.diario?': '+olaNombre(N.ol):''),'Vienen por el '+N.dirs.map(d=>DIRS[d]).join(', '));son('cuerno');ui()}
function nace(t){if(naceAlc(t))return;let d=noche.dirs[ent(0,noche.dirs.length-1)];if(enPuerto()){if(ZOMB[t].jefe){if(d==1)d=0}else if(d==1)t='ahogado';else if(t=='ahogado')d=1}for(let i=0;i<30;i++){const x=d<2?ent(6,W.w-7):d==2?W.w-2:1,y=d==0?1:d==1?W.h-2:ent(5,W.h-6);if(!W.sol[id(x,y)]&&W.flujo[id(x,y)]<1e8){if(t=='cavador')bajo.push({x:x*T+8,y:y*T+8});else creaZ(t,x*T+8,y*T+8);return}}noche.cola.push(t)}
function pasoNoche(dt){const N=noche;pasoBajo(dt);pasoMar(dt);pasoArtilleria(dt);if(N.heli)return pasoHeli(dt);
 if(N.tregua>0){N.tregua-=dt;if(N.tregua<=0)lanzaOleada();return}
 N.sp-=dt;if(N.cola.length&&N.sp<=0&&zs.length<110){N.sp=N.vel;nace(N.cola.shift())}
 if(!N.cola.length&&!zs.length&&!bajo.length&&modo=='noche'){if(N.ol>=N.tot)N.asalto?finAsalto():S.diario?finDesafio(1):N.mod=='final'?llamaHeli():amanece();else{N.tregua=(pel(4)?7:14)+mo('treg');recargaAceite();aviso('Tregua',N.tregua+' segundos para construir y reparar. Enter: que vengan ya.');ui()}}}
function amanece(){
 its.forEach(i=>S.res[i.k]+=i.n);{const g=baseW.suelo.getContext('2d');g.globalAlpha=.75;g.drawImage(baseW.limpio,0,0);g.globalAlpha=1}its=[];bs=[];recargaAceite();const n=S.n,g={};
 g.f=S.ed.filter(b=>b.t=='huerta').reduce((a,b)=>a+1+b.l+ben('semillas')+(S.clima=='lluvia'?1:0),0);g.b=ben('vecinos')*8;if(S.enc?.t=='casa'&&!S.enc.ok&&!noche.toc)cobraEnc();const de=S.ed.filter(b=>b.t=='desarme').reduce((a,b)=>a+9*b.l,0);g.m=de+6;g.c=de+4;
 for(const k in g)S.res[k]+=g[k];S.parte=mananaGente();S.ruido=1;gs=[];S.n++;S.viajes=viajesMax();J.hp=vidaMax();J.muerto=0;noche=null;obra=null;W.mar=MAR_BAJA;J.gan=null;modo='perk';son('gana');
 S.ops=1;S.gan=g;S.rec=anota(n);guardar();if(S.final==1){S.final=2;guardar();dlgRescate()}else dlgPerk()}
function perdiste(){S.rec=anota(S.n-1);modo='fin';son('pierde');zs.forEach(z=>z.sp*=.4);S.diario?finDesafio():dlgFin()}

/* ---------- expediciones ---------- */
function sale(k){if(modo!='dia'||S.viajes<1||!zonaDe(k)||zonaDe(k).u)return;const Z=zonaDe(k);Z.u=1;S.visto[k]=S.n;parte(k,Z.c)}
function parte(k,c,lote){S.viajes--;guardar();obra=elegido=null;exped={k,botin:{},t:TIEMPO_EXP*(COND[c].t||1)*(reglaZ()=='depositos'?.75:1),sp:0};J.base=[J.x,J.y];J.hp=vidaMax();bs=[];its=[];fx=[];vuelo=[];llamas=[];armarExped(k,c);modo='exped';gs=[];if(lote==null)ponCautivo();ponComp();if(!S.mag[S.cur])recarga();
 aviso(LUGARES[k].n+(COND[c].n?': '+COND[c].n.toLowerCase():''),W.obj?'Misión: '+MIS[W.obj.m].n+'. Seguí la flecha amarilla.':'Abrí cajas con E y volvé a la camioneta antes de que llegue la horda.');if(lote!=null)preparaCasona(lote);ui()}
function pasoExped(dt){if(exped.viaje)return pasoViaje(dt);const e=exped;const a=e.t;e.t-=dt;if(a>0&&e.t<=0){aviso('Llega la horda','¡A la camioneta!');son('cuerno')}
 if(e.t<=0){e.sp-=dt;if(e.sp<=0&&zs.length<70){e.sp=Math.max(.5,2.2+e.t*.03);const c=W.lib.filter(([x,y])=>Math.hypot(x*T-J.x,y*T-J.y)>110);if(c.length){const[x,y]=c[ent(0,c.length-1)];creaZ(tipoAzar(S.n+1),x*T+8,y*T+8)}}}
 e.fl=(e.fl||0)-dt;if(e.fl<=0||!W.flujo){e.fl=.35;W.flujo=flujoDesde([[J.x/T|0,J.y/T|0]],()=>1)}}
function vuelve(mal){if(exped.viaje)return finViaje(mal);const ob=!mal&&W.obj?.o=='item'&&W.obj.ya&&W.obj.m;const sg=gs.find(g=>g.sigue);let dg=vuelveComp(mal);if(sg){const n=P_(sg.p)[0];if(!mal&&dist(sg,J)<90&&hayLugar()){suma(sg.p);dg+=` ${n} se suma a la casa. Dale una tarea en Gente.`}else dg+=` ${n} no llegó a la camioneta.`}const b=exped.botin;if(mal){for(const k in b)b[k]=Math.floor(b[k]/2);S.herido=1}for(const k in b)S.res[k]+=b[k];const L=exped.k;exped=null;W=baseW;zs=[];bs=[];its=[];fx=[];[J.x,J.y]=J.base;J.hp=vidaMax();J.muerto=0;J.rel=0;modo='dia';ponGente();guardar();if(ob)cumple(ob);ui();dlgBotin(L,b,mal,dg)}

/* ---------- construcción ---------- */
const puedeObra=()=>modo=='dia'||modo=='noche'&&noche.tregua>0;
function motivo(t,x,y){const E=EDIF[t];if(t=='torreta'&&giro('manos'))return'Hoy no hay torretas';if(!enPredio(x,y))return'Fuera del terreno';if(alcEn(x,y)>=0)return'Hay una alcantarilla';if(enHeli(x,y))return'Es el helipuerto';const i=y*BW+x;if(baseW.sol[i]||baseW.grid[i])return'Ocupado';if(S.lv<E.casa)return`Necesitás casa nivel ${E.casa}`;if(E.max&&S.ed.filter(b=>b.t==t).length>=E.max)return`Máximo ${E.max}`;if(!puede(costoEd(t)))return'Faltan materiales';
 if(E.solid&&t!='puerta'&&Math.abs(J.x-x*T-8)<12&&Math.abs(J.y-y*T-8)<12)return'Estás parado ahí';if(modo=='noche'&&zs.some(z=>Math.abs(z.x-x*T-8)<14&&Math.abs(z.y-y*T-8)<14))return'Hay un zombie';return''}
function pone(t,x,y){const m=motivo(t,x,y);if(m)return m;pagar(costoEd(t));const b={t,x,y,l:1,hp:EDIF[t].hp};b.hp=maxHP(b);S.ed.push(b);baseW.grid[y*BW+x]=b;baseW.sucio=true;calcLuz();son('martillo');for(let i=0;i<5;i++)fx.push({x:x*T+8,y:y*T+12,vx:azar(-40,40),vy:azar(-30,5),t:.3,c:'#c3b0b4',s:2});if(modo=='dia')guardar();ui();return''}
const vuelto=b=>Object.fromEntries(Object.entries(EDIF[b.t].cost).map(([k,v])=>[k,Math.floor(v*.6*b.l*b.hp/maxHP(b))]).filter(([,v])=>v));
function demuele(b){const v=vuelto(b);for(const k in v)S.res[k]+=v[k];S.ed.splice(S.ed.indexOf(b),1);baseW.grid[b.y*BW+b.x]=null;baseW.sucio=true;calcLuz();elegido=null;son('rompe');guardar();ui()}

/* ---------- ciclo ---------- */
function actualiza(dt){
 tiempo+=dt;sacudon=Math.max(0,sacudon-dt*22);
 for(const f of fx){f.t-=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.94;f.vy*=.94}}fx=fx.filter(f=>f.t>0);for(const t of txt){t.t-=dt;t.y-=18*dt}txt=txt.filter(t=>t.t>0);
 if(!S||modo=='menu'||modo=='perk'||modo=='evento')return;
 if(W.cfl>0)W.cfl-=dt;
 if(modo!='fin')pasoJ(dt);if(modo=='menu')return;
 if(W.base){W.luces=S.ed.filter(b=>b.t=='reflector'&&!b.of).map(b=>({x:b.x*T+8,y:b.y*T+8,r:EDIF.reflector.rng+14*(b.l-1)+(b.pw?22:0)}));if(W.sucio||!W.flujo){W.ft=(W.ft||0)-dt;if(W.ft<=0||!W.flujo){W.ft=.4;flujoBase()}}}
 if(modo=='noche'||modo=='exped'){pasoFuego(dt);pasoAgua(dt);pasoPasto(dt)}if(modo=='noche'){pasoJefes(dt);pasoNoche(dt);if(modo=='noche')pasoTorres(dt)}
 if(modo=='exped'){pasoExped(dt);if(modo!='exped')return;pasoCautivo(dt);pasoLugar(dt);if(modo!='exped')return;pasoCasona();for(const z of zs)if(z.fu>0)quema(z,dt)}
 if(modo!='fin')pasoGente(dt);
 if(modo=='dia')return pasoItems(dt);
 for(const z of zs)if(!z.fin&&(modo=='noche'||modo=='exped'||modo=='fin'))pasoZ(z,dt);
 pasoB(dt);zs=zs.filter(z=>!z.fin);if(modo=='noche'||modo=='exped')pasoItems(dt);
}

/* ---------- sonido ---------- */
let AC=null,mudo=false,ult={};
try{mudo=localStorage.getItem('cuadra-mudo')=='1'}catch(e){}
function son(k){if(mudo||!AC||AC.state!='running')return;const t=AC.currentTime;if(t-(ult[k]||0)<.045)return;ult[k]=t;
 const tono=(f,g,d,v,ty='square',w=0)=>{const o=AC.createOscillator(),a=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+w);o.frequency.exponentialRampToValueAtTime(Math.max(20,g),t+w+d);a.gain.setValueAtTime(v,t+w);a.gain.exponentialRampToValueAtTime(.001,t+w+d);o.connect(a).connect(AC.destination);o.start(t+w);o.stop(t+w+d)};
 const ruido=(d,v,f)=>{const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),a=AC.createGain(),l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=f;s.buffer=b;a.gain.value=v;s.connect(l).connect(a).connect(AC.destination);s.start(t)};
 ({tiro:()=>{ruido(.1,.16,2600);tono(320,70,.07,.05)},torreta:()=>ruido(.06,.06,3500),escopeta:()=>{ruido(.24,.3,1700);tono(150,40,.16,.12)},preciso:()=>{ruido(.3,.26,3200);tono(500,50,.2,.09)},lanza:()=>tono(180,60,.15,.15),fuego:()=>{ruido(.5,.2,900)},chispa:()=>tono(1400,300,.05,.03,'sawtooth'),cae:()=>tono(1100,240,.9,.035,'sine'),barre:()=>ruido(.12,.09,1500),trueno:()=>{ruido(1.6,.16,260);tono(60,28,1.2,.06,'sine')},boom:()=>{ruido(.55,.42,600);tono(90,25,.4,.25,'sine')},
  muere:()=>{ruido(.14,.1,700);tono(130,50,.16,.05,'sawtooth')},duele:()=>tono(220,80,.16,.13,'sawtooth'),golpe:()=>ruido(.08,.12,500),rompe:()=>ruido(.3,.24,900),escupe:()=>tono(400,120,.15,.05,'triangle'),recarga:()=>{tono(900,700,.03,.04);tono(600,900,.04,.04,'square',.14)},
  cofre:()=>{tono(420,420,.07,.06);tono(630,630,.12,.06,'square',.08)},item:()=>tono(700,1000,.06,.04),martillo:()=>{ruido(.05,.14,1400);tono(260,180,.05,.06)},cura:()=>{tono(400,600,.1,.06,'triangle');tono(600,900,.16,.06,'triangle',.1)},
  cuerno:()=>{tono(110,98,.8,.12,'sawtooth');tono(165,147,.8,.07,'sawtooth')},noche:()=>tono(220,55,1.2,.1,'triangle'),gana:()=>[330,415,494,660].forEach((f,i)=>tono(f,f,.22,.06,'square',i*.12)),pierde:()=>[330,262,220,130].forEach((f,i)=>tono(f,f*.9,.35,.08,'sawtooth',i*.25))})[k]?.()}
