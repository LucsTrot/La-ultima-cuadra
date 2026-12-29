// Dibujo en pantalla, paneles, menús y controles.
const $=i=>document.getElementById(i);
let esc=3,VW=0,VH=0,cam={x:0,y:0},pest='obra',msgT=0,luzC=lienzo(1,1),luzG=luzC.getContext('2d');
function mide(){const w=innerWidth,h=innerHeight;esc=Math.max(1,Math.round(Math.min(w/400,h/240)))||1;if(w<620)esc=2;VW=Math.ceil(w/esc);VH=Math.ceil(h/esc);cv.width=luzC.width=VW;cv.height=luzC.height=VH}
addEventListener('resize',mide);mide();
const halo=(g,x,y,r,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.55,`rgba(0,0,0,${a*.75})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};

function dibArma(x,y){const a=S.cur,L={pistola:7,escopeta:12,subfusil:9,fusil:13,precision:16,granadas:12}[a]||13;cx.save();cx.translate(x,y);cx.rotate(J.ang);if(J.dir<0)cx.scale(1,-1);const ret=J.cd>0?-1:0;
 cx.fillStyle='#1c1020';cx.fillRect(2+ret,-2,L+2,4);cx.fillStyle=ARMAS[a].uni||MET[a=='pistola'?0:1];cx.fillRect(3+ret,-1,L,2);cx.fillStyle=MAD[1];cx.fillRect(1+ret,-1,4,3);if(a=='granadas'){cx.fillStyle='#5f8f86';cx.fillRect(8+ret,-2,5,4)}if(a=='precision'){cx.fillStyle='#1c1020';cx.fillRect(6+ret,-4,5,2)}if(a=='fusil'||a=='subfusil'){cx.fillStyle='#1c1020';cx.fillRect(6+ret,1,2,4)}
 cx.fillStyle='#e8b58c';cx.fillRect(4+ret,0,2,2);cx.restore()}
function vida(x,y,w,p,c){cx.fillStyle='#1c1020';cx.fillRect(x-1,y-1,w+2,4);cx.fillStyle=c;cx.fillRect(x,y,Math.max(1,w*p)|0,2)}

function dibuja(){
 cx.imageSmoothingEnabled=false;if(modo=='menu')return dibMenu();if(!W)return;
 const pan=$('panel').hidden||innerWidth<620?0:350/esc,ex=J.muerto?casaC:J;
 let tx=ex.x-(VW-pan)/2,ty=ex.y-VH/2+(innerWidth<620&&!$('panel').hidden?VH*.25:0);if(modo!='dia'){tx+=(R.x-VW/2)*.18;ty+=(R.y-VH/2)*.18}
 const mw=W.w*T,mh=W.h*T;tx=mw<VW?(mw-VW)/2:lim(tx,0,mw-VW+pan);ty=mh<VH?(mh-VH)/2:lim(ty,-20,mh-VH+20);
 if(Math.hypot(tx-cam.x,ty-cam.y)>300)cam={x:tx,y:ty};cam.x+=(tx-cam.x)*.14;cam.y+=(ty-cam.y)*.14;
 const sh=calmo?0:sacudon,ox=Math.round(cam.x+azar(-sh,sh)*.5),oy=Math.round(cam.y+azar(-sh,sh)*.5);R.ox=ox;R.oy=oy;R.wx=R.x+ox;R.wy=R.y+oy;
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#1c1020';cx.fillRect(0,0,VW,VH);cx.translate(-ox,-oy);cx.drawImage(W.suelo,0,0);
 const L=[],sombra=(x,y,r)=>{cx.fillStyle='#1c102055';cx.fillRect(x-r|0,y-1|0,r*2,3);cx.fillRect(x-r+1|0,y-2|0,r*2-2,5)};
 if(W.base){for(const b of S.ed){const E=EDIF[b.t],s=EDS[b.t][b.l];if(!E.solid){cx.globalAlpha=b.vac?.35:1;cx.drawImage(s,b.x*T,b.y*T);cx.globalAlpha=1;if(b.en>0){cx.fillStyle='#ff9a3d88';cx.fillRect(b.x*T+1,b.y*T+2,14,13)}}else L.push([b.y*T+T,()=>{const x=b.x*T,y=b.y*T+T-s.height;cx.drawImage(s,x,y);
    if(b.t=='torreta'||b.t=='fuego'){cx.save();cx.translate(x+8,y+7);cx.rotate(b.a??-1.57);cx.fillStyle='#1c1020';cx.fillRect(0,-2,b.t=='fuego'?9:11,4);cx.fillStyle=b.t=='fuego'?'#ff9a3d':MET[3];cx.fillRect(1,-1,b.t=='fuego'?7:9,2);cx.restore()}
    if(b.fl>0){cx.fillStyle='#fff8';cx.fillRect(x,y,16,s.height)}}])}
  dibDefensas();
  L.push([(CY+3)*T-2,()=>{const s=CASAS[S.lv];cx.fillStyle='#1c102055';cx.fillRect(CX*T-3,(CY+3)*T-4,70,6);cx.drawImage(s,CX*T-2,(CY+3)*T-66);if(W.cfl>0){cx.fillStyle='#e2483d55';cx.fillRect(CX*T-1,(CY+3)*T-61,66,60)}
   if(S.lv>3){cx.save();cx.translate(casaC.x-1,CY*T);cx.rotate(W.a??-1.57);cx.fillStyle='#1c1020';cx.fillRect(0,-3,14,6);cx.fillStyle=MET[3];cx.fillRect(0,-2,12,1);cx.fillRect(0,1,12,1);cx.restore()}}])}
 dibGente(L);
 dibObj(L);if(W.base)for(const n of W.nodos)if(n.p.oculto&&n.k=='arbol'&&!W.grid[n.y*BW+n.x])cx.drawImage(MSPR.tocon,n.x*T,n.y*T+4);
 for(const p of W.props)if(!p.oculto&&p.x<ox+VW&&p.x+70>ox)L.push([p.b,()=>{const t=p.s.height==38&&p.x-3<J.x&&p.x+33>J.x&&p.y<J.y&&p.b>J.y+4;if(t)cx.globalAlpha=.55;cx.drawImage(p.s,p.x|0,p.y|0);cx.globalAlpha=1}]);
 for(const c of W.cofres||[])L.push([c.y+7,()=>{cx.drawImage(COFRE[c.ab],c.x-8,c.y-8);if(!c.ab&&(tiempo*2+c.x)%2<.25){cx.fillStyle='#fff3c0';cx.fillRect(c.x+3,c.y-7,1,5);cx.fillRect(c.x+1,c.y-5,5,1)}}]);
 for(const z of zs)if(!sumergido(z))L.push([z.y+6,()=>{const F=SPR[z.t][(z.pf|0)%2],s=z.fl>0?(z.dir>0?F.db:F.ib):z.dir>0?F.d:F.i,g=ZOMB[z.t].jefe,sb=z.q=='s'&&W.base&&!libre(z.x,z.y,2,'z')?8:0;sombra(z.x,z.y+6,z.r);cx.drawImage(s,z.x-s.width/2+(z.ar>0?z.dir*2:0)|0,z.y+7-s.height+(g?4:0)-sb|0);
  if(z.hp<z.mx&&(g||z.t=='nido'||z.t=='gordo'||z.t=='blindado'||z.el||z.t=='capo'))vida(z.x-(g?16:7)|0,z.y-(g?32:14)|0,g?32:14,z.hp/z.mx,'#e2483d')}]);
 if(!J.muerto)L.push([J.y+5,()=>{const F=SPR.jugador[J.paso?(J.paso|0)%2:0],s=J.inv>0&&(tiempo*20|0)%2&&modo!='dia'?(J.dir>0?F.db:F.ib):J.dir>0?F.d:F.i;sombra(J.x,J.y+6,5);const at=Math.sin(J.ang)<-.3;if(modo!='dia'&&at)dibArma(J.x,J.y-3);cx.drawImage(s,J.x-s.width/2|0,J.y+7-s.height|0);if(modo!='dia'&&!at)dibArma(J.x,J.y-2)}]);
 for(const i of its)L.push([i.y,()=>{const s=ICO[i.k];cx.globalAlpha=1;sombra(i.x,i.y+4,4);cx.drawImage(s,i.x-s.width/2|0,i.y-s.height/2+Math.sin(i.t*5)|0)}]);
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 for(const b of bs){if(b.gan){cx.fillStyle='#1c1020';cx.fillRect(b.x-3|0,b.y-3|0,6,6);cx.fillStyle=MET[3];cx.fillRect(b.x-2|0,b.y-2|0,4,4)}else if(b.acid&&!b.plomo){cx.fillStyle='#1c1020';cx.fillRect(b.x-3|0,b.y-3|0,6,6);cx.fillStyle='#c5e84f';cx.fillRect(b.x-2|0,b.y-2|0,4,4)}else if(b.boom){cx.fillStyle='#1c1020';cx.fillRect(b.x-2|0,b.y-2|0,5,5);cx.fillStyle='#79c2b5';cx.fillRect(b.x-1|0,b.y-1|0,3,3)}else{cx.strokeStyle='#ffe9a0';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(b.x-b.vx*.016,b.y-b.vy*.016);cx.stroke()}}
 for(const f of fx)if(f.boom){const p=1-f.t/f.T;cx.fillStyle=f.c;cx.globalAlpha=1-p;cx.beginPath();cx.arc(f.x,f.y,f.r*(.4+.6*p),0,7);cx.fill();cx.fillStyle='#fff3c0';cx.beginPath();cx.arc(f.x,f.y,f.r*.5*(1-p),0,7);cx.fill();cx.globalAlpha=1}else if(f.s){cx.fillStyle=f.c;cx.fillRect(f.x|0,f.y|0,f.s,f.s)}else if(f.luz&&f.t>.02){cx.fillStyle='#fff3c0';cx.fillRect(f.x-2|0,f.y-2|0,5,5)}
 dibExtras();oscuro(ox,oy);
 // por encima de la oscuridad
 dibAvisos();
 if(modo!='dia')for(const z of zs){if(z.dor||z.t=='nido'||ZOMB[z.t].hum||sumergido(z))continue;const g=ZOMB[z.t].jefe;cx.fillStyle=z.t=='apagador'?'#8ff4ff':z.t=='saltador'||g?'#ff4a3a':z.t=='escupidor'?'#d9ff5c':'#ffd23c';const y=z.y+(g?-16:z.t=='gordo'?-6:-5);cx.fillRect(z.x+(z.dir>0?0:-3)|0,y|0,g?3:1,g?3:1);cx.fillRect(z.x+(z.dir>0?3:0)|0,y|0,g?3:1,g?3:1)}
 if(W.base){for(const b of S.ed)if(b.hp<maxHP(b)-1)vida(b.x*T+2,b.y*T-7,12,b.hp/maxHP(b),'#79c2b5');obraVista();dibLotes()}
 cx.font='10px "Jersey 15",monospace';cx.textAlign='center';for(const t of txt){cx.fillStyle='#1c1020';cx.fillText(t.s,t.x+1|0,t.y+1|0);cx.fillStyle=t.c;cx.fillText(t.s,t.x|0,t.y|0)}
 if(J.usa>0&&J.usa<1)vida(J.x-8|0,J.y-20|0,16,J.usa,'#f0cf6a');if(J.rel>0&&modo!='dia')vida(J.x-8|0,J.y+11|0,16,1-J.rel/stat(S.cur).rel,'#f1e6cf');
 cx.setTransform(1,0,0,1,0,0);
 dibLluvia(1/60);
 if(modo=='noche'&&noche.tregua>0)for(const d of noche.dirs){const p=(tiempo*2%1)*4,w=VW-pan;flecha(d==2?w-14-p:d==3?14+p:w/2,d==0?64+p:d==1?VH-54-p:VH/2,[Math.PI/2,-Math.PI/2,Math.PI,0][d]+Math.PI*0,'#e2483d')}
 if(noche?.heli){const x=HELI.x-ox,y=HELI.y-oy;if(x<0||y<0||x>VW||y>VH)flecha(lim(x,14,VW-14),lim(y,34,VH-14),Math.atan2(y-VH/2,x-VW/2),'#79c2b5')}
 const pocos=modo=='noche'&&!noche.heli&&!bajo.length&&!noche.cola.length&&zs.length<=6;if(pocos)for(const z of zs){const x=z.x-ox,y=z.y-oy;if(x<0||y<0||x>VW||y>VH){const a=Math.atan2(y-VH/2,x-VW/2);flecha(lim(x,12,VW-12),lim(y,30,VH-12),a,'#ffd23c')}}
 if(modo=='exped'&&W.obj&&!W.obj.ya&&!W.obj.z?.fin){const o=W.obj.z||W.obj,x=o.x-ox,y=o.y-oy;if(x<0||y<0||x>VW||y>VH)flecha(lim(x,14,VW-14),lim(y,34,VH-14),Math.atan2(y-VH/2,x-VW/2),'#f0cf6a')}
 if(modo=='exped'&&exped.lote!=null&&!exped.limpia&&faltanLimpiar()<=4)for(const z of zs)if(z.lim&&!z.fin){const x=z.x-ox,y=z.y-oy;if(x<0||y<0||x>VW||y>VH)flecha(lim(x,14,VW-14),lim(y,34,VH-14),Math.atan2(y-VH/2,x-VW/2),'#f0cf6a')}
 if(modo=='exped'&&!arriba()){const x=W.salida.x-ox,y=W.salida.y-oy;if(x<0||y<0||x>VW||y>VH)flecha(lim(x,14,VW-14),lim(y,34,VH-14),Math.atan2(y-VH/2,x-VW/2),'#79c2b5')}
 if((modo=='noche'||modo=='exped')&&!obra&&!pausa){const x=R.x|0,y=R.y|0,q=J.cd>0?5:3;cx.fillStyle='#1c1020';for(const[a,b,w,h]of[[-q-4,-1,5,3],[q,-1,5,3],[-1,-q-4,3,5],[-1,q,3,5]])cx.fillRect(x+a,y+b,w,h);cx.fillStyle='#fff';for(const[a,b,w,h]of[[-q-3,0,3,1],[q+1,0,3,1],[0,-q-3,1,3],[0,q+1,1,3]])cx.fillRect(x+a,y+b,w,h)}
}
function flecha(x,y,a,c){cx.save();cx.translate(x|0,y|0);cx.rotate(a);for(const[k,s]of[['#1c1020',9],[c,6]]){cx.fillStyle=k;cx.beginPath();cx.moveTo(s,0);cx.lineTo(-s*.7,-s*.9);cx.lineTo(-s*.7,s*.9);cx.fill()}cx.restore()}
function oscuro(ox,oy){
 if(modo=='dia'||modo=='evento'||noche?.asalto){cx.setTransform(1,0,0,1,0,0);cx.fillStyle='rgba(226,120,60,.07)';cx.fillRect(0,0,VW,VH);cx.translate(-ox,-oy);return}
 const N=noche,nb=N?.mod=='niebla',g=luzG;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,VW,VH);
 g.fillStyle=exped?W.cond=='oscuro'?'rgba(16,8,26,.95)':(exped.t>0?'rgba(30,14,34,.62)':'rgba(60,8,20,.72)'):nb?'rgba(92,84,104,.93)':N?.mod=='luna'?'rgba(70,10,30,.72)':'rgba(24,14,48,.8)';g.fillRect(0,0,VW,VH);
 g.globalCompositeOperation='destination-out';g.translate(-ox,-oy);const k=nb?.72:1;
 if(!J.muerto){halo(g,J.x,J.y,44*k,.85);const r=(exped?150:165)*k,q=g.createRadialGradient(J.x,J.y,8,J.x,J.y,r);q.addColorStop(0,'rgba(0,0,0,.95)');q.addColorStop(.6,'rgba(0,0,0,.7)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;for(const w of[.48,.36]){g.beginPath();g.moveTo(J.x,J.y);g.arc(J.x,J.y,r,J.ang-w,J.ang+w);g.fill()}}
 if(W.base){halo(g,casaC.x,casaC.y+26,92*k,.8);for(const b of S.ed){if(b.t=='reflector'&&!b.of)halo(g,b.x*T+8,b.y*T+8,(EDIF.reflector.rng+14*(b.l-1))*k,.9);if(b.t=='torreta')halo(g,b.x*T+8,b.y*T+8,26,.6);if(b.en>0)halo(g,b.x*T+8,b.y*T+8,40,.6)}}
 else{halo(g,W.salida.x,W.salida.y,60,.8);if(W.obj&&!W.obj.ya)halo(g,W.obj.z?W.obj.z.x:W.obj.x,W.obj.z?W.obj.z.y:W.obj.y,36,.7);if(W.fuego)for(let i=0;i<W.fuego.length;i+=3)halo(g,W.fuego[i][0]*T+8,W.fuego[i][1]*T+8,34,.45);if(W.cautivo&&!W.cautivo.ya)halo(g,W.cautivo.x,W.cautivo.y,30,.7)}
 for(const q of gs)if(!q.ad)halo(g,q.x,q.y,24,.6);
 for(const f of fx)if(f.luz)halo(g,f.x,f.y,46,.6);else if(f.boom)halo(g,f.x,f.y,f.r*2.4,.8);
 for(const l of llamas)halo(g,l.x,l.y,l.r*2.2,.7);if(W.fq)for(let i=0;i<W.fq.length;i+=Math.max(1,W.fq.length/40|0))halo(g,W.fq[i].x*T+8,W.fq[i].y*T+8,38,.5);if(noche?.heli)halo(g,HELI.x,HELI.y,90,.9);
 cx.setTransform(1,0,0,1,0,0);cx.drawImage(luzC,0,0);cx.translate(-ox,-oy)}
function obraVista(){
 const x=Math.floor(R.wx/T),y=Math.floor(R.wy/T);
 if(obra&&puedeObra()){cx.strokeStyle='#f1e6cf55';cx.lineWidth=1;cx.strokeRect((CX-11)*T+.5,(CY-10)*T+.5,26*T,28*T-(CY-10)*T);
  if(R.dentro){const m=motivo(obra,x,y),s=EDS[obra][1];cx.globalAlpha=.75;cx.drawImage(s,x*T,y*T+T-s.height);cx.globalAlpha=1;cx.strokeStyle=m?'#e2483d':'#79c2b5';cx.strokeRect(x*T+.5,y*T+.5,15,15);const r=EDIF[obra].rng;if(r){cx.beginPath();cx.arc(x*T+8,y*T+8,r,0,7);cx.stroke()}R.mot=m}}
 if(elegido){cx.strokeStyle='#f0cf6a';cx.lineWidth=1;cx.strokeRect(elegido.x*T-.5,elegido.y*T-.5,17,17);const r=EDIF[elegido.t].rng;if(r){cx.beginPath();cx.arc(elegido.x*T+8,elegido.y*T+8,r,0,7);cx.stroke()}}
}

/* ---------- tapa ---------- */
let tapa=null;
function dibMenu(){
 if(!tapa||tapa.width!=VW||tapa.height!=VH){semilla=21;const h=VH,w=VW,piso=h*.8|0;tapa=lienzo(w,h,(r,g)=>{
  ['#3b2140','#5a2c4c','#833a50','#b34f4c','#dc7549','#f0a058'].forEach((c,i,a)=>{const y=i*piso/a.length|0,H=Math.ceil(piso/a.length);r(c,0,y,w,H+1);if(i)for(let x=0;x<w;x+=2)r(a[i-1],x+(i%2),y,1,1),r(a[i-1],x*2,y+2,1,1)});
  const sx=w*.7,sy=piso*.62,q=Math.min(w,h)*.27;for(let y=-q;y<q;y++){const d=Math.sqrt(q*q-y*y);if(y<q*.1||(y|0)%6>2)r('#ffd98a',sx-d|0,sy+y|0,d*2|0,1)}
  const ciudad=(c,b,hm,v)=>{for(let x=-5;x<w;){const a=14+rs()*24|0,H=hm*(.35+rs()*.65)|0;r(c,x,b-H,a,H+40);if(rs()<.4)r(c,x+a/2|0,b-H-9,1,9);if(rs()<.4)r(c,x+3,b-H-5,7,5);if(v)for(let i=0;i<5;i++)if(rs()<.35)r('#ffd98a',x+3+(rs()*(a-6)|0),b-H+5+(rs()*H*.7|0),2,3);x+=a-(rs()<.5?1:-3)}};
  ciudad('#8c3f52',piso,h*.4);ciudad('#5c2b47',piso,h*.27,1);
  r('#2f1a30',0,piso-3,w,h);r('#3d2438',0,piso-3,w,2);for(let i=0;i<w;i++)r(rs()<.5?'#3d2438':'#26142a',rs()*w|0,piso+rs()*(h-piso)|0,4,1);
  // cables
  for(const x of[w*.45|0,w*.97|0]){r('#26142a',x,piso-104,3,104);r('#26142a',x-9,piso-98,21,2)}for(let x=0;x<w;x++){const u=((x-w*.45)/(w*.52)),y=piso-98+Math.sin(((u%1)+1)%1*Math.PI)*11|0;r('#26142a',x,y,1,1);r('#26142a',x,y+6,1,1)}
  const k=Math.max(2,Math.round(h/150)),hx=w*.7-34*k|0;g.imageSmoothingEnabled=false;g.drawImage(CASAS[2],hx,piso-64*k+3,68*k,66*k);tapa_x=hx+34*k;
  for(let i=-3;i<6;i++){const m=EDS[i%3==0?'chapa':'muro'][1+(i&1)];g.drawImage(m,hx+i*16*k-16*k+k*20|0,piso+4,16*k,22*k)}
 })}
 cx.setTransform(1,0,0,1,0,0);cx.drawImage(tapa,0,0);const piso=VH*.8,k=Math.max(2,Math.round(VH/150)),t=calmo?0:tiempo;
 const f=['caminante','gordo','caminante','corredor','blindado','caminante','escupidor'];
 f.forEach((n,i)=>{const F=SPR[n][((t*(1.6+i*.13)+i*.4)|0)%2],a=(VW*.42/f.length)*i+((t*(3+i%3))%(VW*.05)),s=F.d;cx.drawImage(s,a|0,piso+VH*.17-s.height*k+(i%3)*5|0,s.width*k,s.height*k)});
 const s=SPR.jugador[0].i;cx.drawImage(s,tapa_x-s.width*k/2|0,piso-s.height*k+3|0,s.width*k,s.height*k)}
var tapa_x=0;

/* ---------- textos y paneles ---------- */
let avT=0;function aviso(a,b=''){$('toast').innerHTML=`<b>${a}</b>${b}`;avT=3.6}
const ic=(k,n='')=>`<img src="${ICOU[k]}" width="24" height="${Math.round(24*ICO[k].height/ICO[k].width)}" alt="${RES[k]}" title="${RES[k]}">${n}`;
const cst=c=>Object.entries(c).map(([k,v])=>`<span class="${S.res[k]<v?'no':''}">${ic(k,' '+v)}</span>`).join('');
const btn=(a,v,t,off,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}" ${off?'disabled':''}>${t}</button>`;
function ui(){
 const en=S&&modo!='menu';$('hud').hidden=$('bar').hidden=!en;const pn=en&&(modo=='dia'||modo=='noche'&&noche.tregua>0);$('panel').hidden=!pn;if(!en){$('hint').hidden=true;$('toast').innerHTML='';prev='';return}
 vivo(1);if(!pn)return;const dia=modo=='dia';if(!dia)pest='obra';
 $('tabs').innerHTML=(dia&&S.diario?[['obra','Obra'],['arma','Armas'],['nico',NOMPJ()],['gente','Gente'],['casa','Casa']]:dia?[['obra','Obra'],['arma','Armas'],['nico',NOMPJ()],['viaje','Saqueo'],['mis','Misiones'],['gente',S.ped?'Gente (1)':'Gente'],['casa','Casa'],['mapa',puedeIrse()?'Mapa (!)':'Mapa']]:[['obra','Construir']]).map(([k,n])=>`<button data-a="pest" data-v="${k}" class="${pest==k?'on':''}">${n}</button>`).join('');
 let h='';
 if(pest=='obra'){
  if(elegido){const b=elegido,E=EDIF[b.t],c=b.l<MAXNIV&&costoSubir(b),v=vuelto(b);h+=`<div class="it"><img src="${EDU[b.t]}" width="32" alt=""><div><h3>${E.n}, nivel ${b.l}</h3><p>Resistencia ${Math.ceil(b.hp)} de ${maxHP(b)}${b.pw?'. Con electricidad':USA_LUZ.includes(b.t)?'. Sin generador cerca':''}</p></div>${c?`<div class="cost">${cst(c)}${btn('subir','','Mejorar',!puede(c),'go')}</div>`:'<p style="grid-column:1/-1">Está al máximo.</p>'}<div class="cost">${Object.keys(v).length?'Devuelve '+Object.entries(v).map(([k,n])=>ic(k,' '+n)).join(' '):''}${btn('demoler','','Demoler')}</div></div>`}
  else if(S.n==1&&dia)h+='<p>Elegí una construcción y hacé clic en el terreno. Para una fila de muros, mantené apretado y arrastrá. Clic en algo ya construido para mejorarlo.</p>';
  h+=Object.entries(EDIF).filter(([,E])=>enZona(E)).map(([k,E])=>{const lock=S.lv<E.casa;return`<button class="it ${obra==k?'sel':''}" data-a="obra" data-v="${k}" ${lock?'disabled':''}><img src="${EDU[k]}" width="32" alt=""><div><h3>${E.n}</h3><p>${lock?`Se habilita con la casa nivel ${E.casa}.`:E.d}</p></div>${lock?'':`<span class="cost">${cst(costoEd(k))}</span>`}</button>`}).join('')}
 if(pest=='arma')h+=panelArmas();
 if(pest=='viaje')h+=panelViaje();if(pest=='mis')h+=panelMis();
 if(pest=='gente')h+=panelGente();if(pest=='nico')h+=panelNico();if(pest=='mapa')h+=panelMapa();
 if(pest=='casa'){const C=CASA[S.lv],N=CASA[S.lv+1],r=costoReparar();h+=`<div class="it" style="grid-template-columns:1fr"><h3>${C.n}, nivel ${S.lv}</h3><p>Resistencia ${Math.ceil(S.chp)} de ${C.hp}. Si cae, se termina la partida.</p></div>`;
  if(N){const c=conDesc(N.cost);h+=`<div class="it" style="grid-template-columns:1fr"><h3>Siguiente: ${N.n}</h3><p>${N.d} Resistencia ${N.hp}.</p><div class="cost">${cst(c)}${btn('casa','','Ampliar',!puede(c),'go')}</div></div>`}
  h+=`<div class="it" style="grid-template-columns:1fr"><h3>Reparar todo</h3><p>${r?'Deja la casa y las defensas como nuevas. Si no te alcanza, repara lo que se pueda.':'No hay nada roto.'}</p><div class="cost">${r?cst({m:r}):''}${btn('reparar','','Reparar',!r||S.res.m<1)}</div></div>`;
  h+=panelLotes()}
 const sc=$('cont').scrollTop;$('cont').innerHTML=h;$('cont').scrollTop=sc;
 $('pie').innerHTML=dia?`<p><b style="color:var(--ink)">${S.diario?'Desafío':`Noche ${S.n}: ${modInfo(S.n).n}`}.</b> ${modInfo(S.n).d}${S.clima=='lluvia'?' Llueve: el fuego dura menos y la huerta rinde más.':''} Vienen por el ${dirsDe(S.n).map(d=>DIRS[d]).join(', ')}.${zonaAct()=='centro'?` Se abren ${alcActivas(S.n).length} alcantarillas y ${alcActivas(S.n).filter(k=>S.alc?.[k]>0).length} están tapadas.`:''}${enPuerto()?' La marea sube en las oleadas pares, hasta la línea celeste.':''}${notaZona()}${S.ruido>1.05?' <span class="no">Hubo ruido: vienen más de lo normal.</span>':S.ruido<.95?' Vienen menos de lo normal.':''}${S.res.f<comidaNoche()?` <span class="no">Falta comida: esta noche se comen ${comidaNoche()}.</span>`:''}</p>${S.asalto==S.n?'<p><b class="no">Hoy atacan los Caranchos.</b> Vienen antes de que caiga la noche.</p>':''}${btn('noche','',S.asalto==S.n?'Que vengan los Caranchos':'Que caiga la noche',0,'go')}`:btn('ya','','Que vengan ya (Enter)',0,'go')}
let prev='';
function vivo(f){ // lo que cambia todo el tiempo
 if(!S||modo=='menu')return;const a=stat(S.cur),rs_=Object.keys(RES).map(k=>`<span>${ic(k,' '+S.res[k])}</span>`).join('');
 const fase=noche?.heli?`<b>La última noche</b> · ${noche.heli.t>0?`el helicóptero llega en ${Math.ceil(noche.heli.t)} s`:'<span class="no">¡subite al helicóptero!</span>'}`:modo=='noche'?(noche.tregua>0?`<b>${nomNoche()}</b> · ${noche.ol?'tregua':'empieza en'} ${Math.ceil(noche.tregua)} s`:`<b>${nomNoche()}</b> · oleada ${noche.ol} de ${noche.tot} · quedan ${zs.length+bajo.length+noche.cola.length}${enPuerto()?' · marea '+(W.mar<24*T?'alta':'baja'):''}${enCampo()?' · viento hacia el '+DIRS[viento()]:''}`):exped?.viaje?faseViaje():modo=='exped'?`<b>${LUGARES[exped.k].n}</b> · ${exped.t>0?`horda en ${Math.ceil(exped.t)} s`:'<span class="no">¡Horda!</span>'} · ${exped.lote!=null?(exped.limpia?'casa limpia':`quedan ${faltanLimpiar()} adentro`):`cajas ${W.cofres.filter(c=>c.ab).length} de ${W.cofres.length}`}`:`<b>${S.diario?'Preparate':'Día '+S.n}</b> · ${ZONAS[zonaAct()].n.toLowerCase()+' · '}fuerzas ${S.fz} de ${fzMax()}`;
 const v=`<span>Vos</span><div class="hp"><i style="width:${J.hp/vidaMax()*100}%"></i></div><span>${J.muerto?`volvés en ${Math.ceil(J.muerto)}`:Math.ceil(J.hp)}</span><span>Casa</span><div class="hp c"><i style="width:${S.chp/casaMax()*100}%"></i></div><span>${Math.ceil(S.chp)}</span>${xpHtml()}`;
 const w=modo=='dia'?'':Object.keys(ARMAS).map((k,i)=>S.w[k]&&(!ARMAS[k].uni||k==S.uni)?`<div data-a="equipar" data-v="${k}" class="${k==S.cur?'on':''}">${ARMAS[k].uni?7:i+1} ${ARMAS[k].n}${k==S.cur?` ${J.rel>0?'recargando':(S.mag[k]||0)+' / '+(a.inf?'∞':S.res.b)}`:''}</div>`:'').join('')+(S.res.med?`<div data-a="curar">Q botiquín</div>`:'')+`<div data-a="golpe">F ${MANO[S.mel||0].n.toLowerCase()}</div>`+(S.mol?`<div>G molotov: ${S.mol}</div>`:'');
 const q=modo=='dia'&&(obra||elegido)?null:cercano(),hint=q?(q.al>=0?(puede(COSTO_TAPA)?`Mantené E para tapar la alcantarilla: ${COSTO_TAPA.m} de madera y ${COSTO_TAPA.c} de chatarra`:'Te faltan materiales para tapar la alcantarilla'):q.o?W.obj.o=='item'?'Mantené E para agarrarlo':'Mantené E para encender la antena':q.n?modo=='dia'&&S.fz<1?'No te quedan fuerzas hasta mañana':`Mantené E para ${NODO[q.n.k].v}`:q.l?'Mantené E para ayudar':q.c?'Mantené E para abrir la caja':q.sale?'E para volver a casa con el botín':'Mantené E para reparar con madera'):obra&&puedeObra()?(R.dentro&&R.mot?R.mot:'Clic para construir. Clic derecho para soltar.'):'';
 const s=rs_+fase+v+w+hint;if(s==prev&&!f)return;prev=s;$('res').innerHTML=rs_;$('fase').innerHTML=fase;$('vidas').innerHTML=v;$('armas').innerHTML=w;$('hint').hidden=!hint;$('hint').textContent=hint}

/* ---------- ventanas ---------- */
function modal(h,c=''){$('modal').className=c;$('modal').innerHTML=`<div>${h}</div>`;$('modal').hidden=!h}
const CTRL=`<dl><dt>WASD</dt><dd>moverte</dd><dt>Mouse</dt><dd>apuntar, disparar y construir</dd><dt>1 a 7 o rueda</dt><dd>cambiar de arma</dd><dt>R</dt><dd>recargar</dd><dt>E</dt><dd>abrir cajas, talar, desarmar, reparar, subir a la camioneta</dd><dt>F</dt><dd>golpear con el arma de mano</dd><dt>G</dt><dd>tirar una molotov</dd><dt>Q</dt><dd>usar un botiquín</dd><dt>Espacio</dt><dd>esquivar</dd><dt>Esc o P</dt><dd>pausa</dd></dl>`;
function menu(){modo='menu';pausa=false;exped=noche=null;const g=leer();ui();modal(`<h1>La última cuadra</h1><p>De día construís, mejorás armas y salís a saquear. De noche los aguantás a los tiros. Hay que cruzar cinco zonas hasta la base militar, donde te espera el rescate.</p>${g?`<div class="row">${btn('seguir','',`Seguir: día ${g.n}`,0,'go')}</div><p>O empezá de nuevo:</p>`:'<p>Elegí la dificultad:</p>'}<div class="row">${Object.entries(DIF).map(([k,d])=>btn('nueva',k,d.n,0,!g&&k=='normal'?'go':'')).join('')}</div><div class="row">${btn('desafio','','Desafío de hoy')}${btn('colec','','Colección')}${btn('ayuda','','Controles')}</div>${textoRec()?`<p>${textoRec()}</p>`:''}`,'menu')}
function dlgPausa(){pausa=true;modal(`<h2>Pausa</h2>${CTRL}<div class="row">${btn('volver','','Seguir jugando',0,'go')}${btn('menu','','Ir al menú')}</div><p>La partida se guarda sola en este navegador durante el día. Si salís de noche, volvés a la tarde anterior.</p>`)}
function dlgPerk(){if(S.pnv)return dlgNivel();ui();modal(`<h2>Sobreviviste la noche ${S.n-1}</h2><p>A la mañana juntás ${Object.entries(S.gan).filter(([,v])=>v).map(([k,v])=>ic(k,' '+v)).join('  ')}.${S.parte?.length?' '+S.parte.join(' '):''}</p>${S.rec?`<p><b>${S.rec}</b></p>`:''}<div class="row">${btn('perk','','Empezar el día',0,'go')}</div>`)}
function dlgFin(){ui();const r=respaldo;modal(`<h2>La casa cayó en la noche ${S.n}</h2><p>Bajaste ${S.kills} zombies en total. ${S.rec||''}Podés volver a la tarde anterior y prepararte distinto.</p><div class="row">${r?btn('reintentar','','Volver a esa tarde',0,'go'):''}${btn('menu','','Ir al menú')}</div>`)}
function dlgBotin(L,b,mal,dg){const e=Object.entries(b).filter(([,v])=>v);pausa=true;modal(`<h2>${mal?'Te sacaron a la rastra':'De vuelta en casa'}</h2><p>${mal?'Perdiste la mitad del botín y esta noche arrancás herido. ':''}${e.length?'Trajiste '+e.map(([k,v])=>ic(k,` ${v}`)).join('  '):'Volviste con las manos vacías.'}</p>${dg?`<p>${dg}</p>`:''}<div class="row">${btn('volver','','Listo',0,'go')}</div>`)}
function entra(s){S=s;migra();gs=[];armarBase();J={...J,x:casaC.x,y:(CY+3)*T+12,hp:vidaMax(),muerto:0,rel:0,cd:0,inv:0,dash:0,gan:null};zs=[];bajo=[];bs=[];its=[];fx=[];txt=[];noche=exped=obra=elegido=null;pausa=false;pest='obra';cam={x:J.x-VW/2,y:J.y-VH/2};
 if(S.ops){modo='perk';dlgPerk()}else iniciaDia()}

const ACC={
 nueva:v=>dlgPersonaje(v),golpe:()=>golpea(),seguir:()=>entra(leer()),menu,volver:()=>{pausa=false;modal('');ui()},
 ayuda:()=>modal(`<h2>Controles</h2>${CTRL}<div class="row">${btn('menu','','Volver',0,'go')}</div>`,''),
 pest:v=>{pest=v;obra=null;$('cont').scrollTop=0;ui()},obra:v=>{obra=obra==v?null:v;elegido=null;ui()},
 subir:()=>{const b=elegido;if(b&&b.l<MAXNIV&&pagar(costoSubir(b))){const f=b.hp/maxHP(b);b.l++;b.hp=maxHP(b)*f;calcLuz();baseW.sucio=true;son('martillo');if(modo=='dia')guardar();ui()}},demoler:()=>{if(elegido){demuele(elegido)}},
 arma:k=>{if((S.w[k]||0)<MAXARMA&&pagar(costoArma(k))){if(!S.w[k]){S.w[k]=1;S.mag[k]=stat(k).mag;S.cur=k}else S.w[k]++;son('gana');guardar();ui()}},
 casa:()=>{const N=CASA[S.lv+1];if(N&&pagar(conDesc(N.cost))){const f=S.chp/casaMax();S.lv++;S.chp=casaMax()*f;son('gana');aviso(N.n,'Hay construcciones y armas nuevas.');guardar();ui()}},
 reparar:()=>{const r=costoReparar();if(!r)return;const p=Math.min(r,Math.floor(S.res.m)),f=p/r;S.res.m-=p;S.chp+=(casaMax()-S.chp)*f;for(const L of lotesUso())L.l.hp+=(LHP-L.l.hp)*f;for(const b of S.ed)b.hp+=(maxHP(b)-b.hp)*f;baseW.sucio=true;son('martillo');guardar();ui()},
 salir:sale,aceptar:k=>{if(misActivas().length<2){S.mis[k]={v:0};const l=MIS[k].lug,z=S.zona.l;if(l&&!zonaDe(l))z.unshift({k:l,c:'normal'});guardar();ui()}},entregar:k=>{if(pagar(MIS[k].da)){cumple(k);guardar();ui()}},noche:empiezaNoche,ya:()=>{if(modo=='noche'&&noche.tregua>0)lanzaOleada()},
 perk:k=>{if(modo!='perk')return;delete S.ops;delete S.rec;delete S.gan;J.hp=vidaMax();iniciaDia()},
 opcion:v=>opcion(+v),abredia:abreDia,
 tarea:v=>{const[i,t]=v.split(':');S.gente[i].t=t;guardar();ui()},sanar:i=>{const g=S.gente[i];if(g&&S.res.med>0){S.res.med--;g.hp=Math.min(100,g.hp+50);son('cura');guardar();ui()}},
 quedarse:()=>dlgPerk(),irse:()=>dlgAdios(),reintentar:()=>{S=JSON.parse(respaldo);guardar();entra(S)},
 equipar:cambia,curar:cura
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;b.blur?.();ACC[b.dataset.a]?.(b.dataset.v)});
function audio(){try{AC=AC||new(window.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume().catch(()=>{})}catch(e){}}
addEventListener('pointerdown',audio,true);addEventListener('keydown',audio,true);
const tSon=()=>$('bson').textContent=mudo?'Sin sonido':musica?'Sonido y música':'Solo efectos';
$('bson').onclick=e=>{if(mudo){mudo=false;musica=true}else if(musica)musica=false;else mudo=true;try{localStorage.setItem('cuadra-musica',musica?1:0);localStorage.setItem('cuadra-mudo',mudo?1:0)}catch(x){}tSon();e.target.blur()};
$('bpau').onclick=e=>{e.target.blur();if(!pausa&&modo!='perk'&&modo!='fin'&&modo!='evento')dlgPausa()};

const pos=e=>{const f=cv.width/innerWidth;R.x=e.clientX*f;R.y=e.clientY*cv.height/innerHeight;R.wx=R.x+(R.ox||0);R.wy=R.y+(R.oy||0);R.dentro=e.target==cv};
addEventListener('pointermove',e=>{pos(e);if(R.b&&obra&&R.dentro&&puedeObra())pone(obra,Math.floor(R.wx/T),Math.floor(R.wy/T))});
cv.addEventListener('pointerdown',e=>{pos(e);if(e.button==2){obra=elegido=null;ui();return}if(e.button||pausa||!S||modo=='menu'||modo=='perk'||modo=='evento')return;
 const x=Math.floor(R.wx/T),y=Math.floor(R.wy/T);
 if(puedeObra()){if(obra){R.b=true;pone(obra,x,y);return}const b=baseW.grid[y*BW+x];if(b){elegido=b;pest='obra';ui();return}if(elegido){elegido=null;ui()}}
 R.b=true});
addEventListener('pointerup',()=>R.b=false);addEventListener('contextmenu',e=>{if(S&&modo!='menu')e.preventDefault()});
addEventListener('wheel',e=>{if(e.target!=cv||!S||modo=='menu'||modo=='dia')return;const k=Object.keys(ARMAS).filter(k=>S.w[k]&&(!ARMAS[k].uni||k==S.uni)),i=k.indexOf(S.cur);cambia(k[(i+(e.deltaY>0?1:-1)+k.length)%k.length])},{passive:true});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const c=e.code;if(modo!='menu'&&S&&/^(Space|Arrow)/.test(c)&&$('modal').hidden)e.preventDefault();
 if(c=='Escape'||c=='KeyP'){if(e.repeat)return;if(obra||elegido){obra=elegido=null;ui();return}if(pausa)ACC.volver();else if(S&&['dia','noche','exped'].includes(modo))dlgPausa();return}
 K[c]=true;if(e.repeat||pausa||!['dia','noche','exped'].includes(modo))return;
 if(c=='KeyR')recarga();if(c=='KeyQ')cura();if(c=='Space')esquiva();if(c=='Enter'&&e.target==document.body)ACC.ya();if(/^Digit[1-6]$/.test(c))cambia(Object.keys(ARMAS)[c[5]-1]);if(c=='Digit7'&&S.uni)cambia(S.uni)});
addEventListener('keyup',e=>K[e.code]=false);
addEventListener('blur',()=>{for(const k in K)K[k]=false;R.b=false;if(!pausa&&(modo=='noche'||modo=='exped'))dlgPausa()});

/* ---------- arranque ---------- */
let ant=0,visTreg=false;
function cuadro(t){requestAnimationFrame(cuadro);const dt=Math.min(.05,(t-ant)/1000||0);ant=t;
 if(!pausa){for(let r=dt;r>1e-4;r-=.02)actualiza(Math.min(r,.02))}
 const tr=modo=='noche'&&noche?.tregua>0;if(tr!=visTreg){visTreg=tr;ui()}
 cv.style.cursor=(modo=='noche'||modo=='exped')&&!pausa&&!obra?'none':'default';
 if(avT>0&&!pausa){avT-=dt;if(avT<=0)$('toast').innerHTML=''}
 dibuja();vivo();pasoMusica()}
window.claude?.hot?.snapshot?.(()=>({S:S&&modo!='menu'?(modo=='noche'||modo=='fin'?JSON.parse(respaldo):S):null}));
function arranca(d){menu();if(d?.S)entra(d.S);requestAnimationFrame(cuadro)}
