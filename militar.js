// La base militar: artillería automática, soldados, mutantes, balizas, los dos últimos viajes y el rescate.
const enMilitar=()=>zonaAct()=='militar';
const HX=30,HY=22,HELI={x:(HX+2)*T,y:(HY+2)*T}; // helipuerto de 4x4 dentro del terreno
const enHeli=(x,y)=>enMilitar()&&x>=HX&&x<HX+4&&y>=HY&&y<HY+4;
const esFinal=n=>!!S&&!S.diario&&enMilitar()&&!S.final&&n==S.n&&nochesAca()==NOCHES_ZONA-1;

/* ---------- artillería ---------- */
const RAD=30;
function marca(x,y,t=2.3,j){(W.obus??=[]).push({x:lim(x,8,W.w*T-8),y:lim(y,8,W.h*T-8),t,T:t,j});son('cae')}
function blanco_(){const b=W.base?S.ed.filter(b=>b.t=='baliza'):[],v=zs.filter(z=>!z.fin);if(b.length&&Math.random()<.42+.13*b.length){const c=centro(b[ent(0,b.length-1)]);return[c.x+azar(-16,16),c.y+azar(-16,16)]}
 const q=Math.random();if(v.length&&q<.42){const z=v[ent(0,v.length-1)];return[z.x+(z.fx||0)*20,z.y+(z.fy||0)*20]}if(q<.75||!W.base)return[J.x+azar(-24,24),J.y+azar(-24,24)];return[casaC.x+azar(-90,90),casaC.y+azar(-75,75)]}
function estalla(o){boom(o.x,o.y,RAD,110+7*S.n);if(!J.muerto&&Math.hypot(J.x-o.x,J.y-o.y)<RAD-3)lastima(30);if(modo!='noche'&&modo!='exped')return;
 for(const g of pisables().slice())if(Math.hypot(g.x-o.x,g.y-o.y)<RAD-3)hiere(g,18);
 if(W.base){for(const b of S.ed.slice()){const c=centro(b);if(Math.hypot(c.x-o.x,c.y-o.y)<RAD)rompe(b,38)}const dx=Math.max(CX*T-o.x,0,o.x-(CX+4)*T),dy=Math.max(CY*T-o.y,0,o.y-(CY+3)*T);if(Math.hypot(dx,dy)<RAD*.7)pegaCasa(24)}}
function pasoArtilleria(dt){if(noche?.asalto)return;if(noche?!enMilitar():W.lug!='arsenal')return;
 for(const o of W.obus||[]){o.t-=dt;if(o.t<=0){o.fin=1;estalla(o);if(modo!='noche'&&modo!='exped')return}}if(W.obus)W.obus=W.obus.filter(o=>!o.fin);
 if(noche&&(noche.tregua>0||!noche.ol||noche.heli))return;W.art=(W.art??4)-dt;if(W.art>0)return;W.art=noche?azar(4.6,6.2):azar(3.2,4.6);for(let i=0;i<(noche?ent(1,2):2);i++)marca(...blanco_())}
EDIF.baliza={n:'Baliza',d:'La artillería la toma como blanco. Ponela lejos de la casa, por donde vienen ellos, y las bombas te hacen el trabajo. Máximo 3.',cost:{m:5,c:18},hp:620,solid:1,casa:1,max:3,zona:'militar'};
ED.baliza=l=>lienzo(16,24,r=>{r('#1c1020',2,16,12,8);r(MET[1],3,17,10,6);r('#d8a23c',3,17,10,2);r('#1c1020',6,6,4,11);r(MET[3],7,6,2,11);r('#1c1020',4,0,8,8);r('#e2483d',5,1,6,6);r('#ff8f80',6,2,2,2);for(let i=0;i<l;i++)r('#f0cf6a',4+i*3,21,2,1)});
EDS.baliza=[0,1,2,3].map(l=>l?ED.baliza(l):null);EDU.baliza=EDS.baliza[1].toDataURL();
for(const o of[EDIF.losa,EDIF.zanja,ZOMB.cavador,ZOMB.escudo])o.tb=['militar'];

/* ---------- zombies ---------- */
Object.assign(ZOMB,{
 soldado:{n:'Soldado',hp:70,sp:19,dmg:8,r:5,w:3.4,desde:6,zona:'militar',arm:2},
 mutante:{n:'Mutante',hp:230,sp:15,dmg:20,r:8,w:6,desde:6,zona:'militar'},
 general:{n:'El General',hp:1500,sp:12,dmg:50,r:13,w:0,desde:99,jefe:1}});
SPR.soldado=flash(cuerpo(ZT,P('#4d5a3a','#8fae7a','#5e6a42','#46502f','#3c452b',{R:'#2f3a22'})).map(f=>{const d=lienzo(f.d.width+4,f.d.height,(r,g)=>{g.drawImage(f.d,0,0);r('#1c1020',7,8,10,3);r(MET[1],8,9,8,1);r('#1c1020',9,10,2,3)});return{d,i:espejo(d)}}));
SPR.mutante=flash([GT,GT2].map(t=>{const a=sprite(t,P('#5a2a3a','#c98aa0','#a35a78','#7a3c58','#3a2a44',{E:'#fff3c0',R:'#e2483d',A:'#d9a0b4'}));return{d:a,i:espejo(a)}}));
SPR.general=jefeSpr(P('#38452a','#9fb08a','#4d5a3a','#3a4629','#2b331f',{E:'#ff4a3a',M:'#e2483d',R:'#f0cf6a'}));
function pasoEspecial(z,dt,O,dj,vivo){ // devuelve true si ya hizo su turno
 if(z.t=='general'){z.or=(z.or??3)-dt;if(z.or<=0&&vivo){z.or=4.2;marca(O.x,O.y,1.7,1);marca(O.x+azar(-50,50),O.y+azar(-40,40),2,1);z.ar=.3}return false}
 if(z.t=='soldado'){
  if(z.apu>0){z.apu-=dt;if(z.apu>.35&&vivo)z.pa=Math.atan2(O.y-3-z.y+5,O.x-z.x);if(z.apu<=0){z.raf=3;z.rt=0}return true}
  if(z.raf>0){z.rt-=dt;if(z.rt<=0){z.rt=.1;z.raf--;const a=z.pa+azar(-.05,.05);bs.push({x:z.x+Math.cos(a)*7,y:z.y-5+Math.sin(a)*7,vx:Math.cos(a)*250,vy:Math.sin(a)*250,t:.62,acid:1,plomo:1,d:ZOMB.soldado.dmg});fx.push({x:z.x+Math.cos(a)*9,y:z.y-5,t:.05,luz:1});son('torreta');z.ar=.1}return true}
  if(vivo&&dj<128&&dj>14&&ve(z,O)){z.dir=O.x>z.x?1:-1;if(z.cd<=0){z.cd=3.1;z.apu=.95;z.pa=Math.atan2(O.y-z.y,O.x-z.x);return true}if(dj<96)return true}return false}
 if(z.t=='mutante'){
  if(z.tel>0){z.tel-=dt;if(z.tel<=0)z.emb=.8;return true}
  if(z.emb>0){z.emb-=dt;const m=mover(z,Math.cos(z.ea)*195*dt,Math.sin(z.ea)*195*dt,6,'z');z.ar=.1;if(Math.random()<.5)fx.push({x:z.x,y:z.y+6,vx:0,vy:-10,t:.3,c:'#c3b0b4',s:3});
   if(!J.muerto&&dist(z,J)<15&&!z.ya){z.ya=1;lastima(26)}for(const g of pisables())if(dist(z,g)<13)hiere(g,16);
   if(m!=3){const X=(z.x+Math.cos(z.ea)*13)/T|0,Y=(z.y+Math.sin(z.ea)*13)/T|0,B=W.base&&dentro(X,Y)&&W.grid[id(X,Y)];if(B&&EDIF[B.t].solid){rompe(B,170);sacudon=Math.max(sacudon,3);son('golpe')}else if(W.base&&dentro(X,Y)&&W.sol[id(X,Y)]==2){pegaCasa(45);son('golpe')}z.emb=0}
   if(z.emb<=0){z.mar=tiempo+1.7;z.ya=0;z.cd=2.5}return true}
  if(z.cd<=0){let o=null;if(vivo&&dj<118&&dj>20&&ve(z,O))o=O;else if(W.base){const d=dist(z,casaC);if(d<125&&d>30)o=casaC}if(o){z.tel=.85;z.ea=Math.atan2(o.y-z.y,o.x-z.x);z.dir=o.x>z.x?1:-1;return true}}return false}
 return false}

/* ---------- avisos por encima de la oscuridad ---------- */
const HSPR=lienzo(74,40,r=>{const n='#1c1020';r(n,2,14,32,8);r('#5e6a42',3,15,31,6);r(n,0,6,7,14);r('#46502f',1,7,5,12);r(n,28,8,40,24);r('#5e6a42',29,9,38,22);r('#7a8758',29,9,38,3);r('#8fc0cc',52,12,13,9);r('#d5eef2',52,12,4,9);r(n,36,14,12,16);r('#33242f',37,15,10,14);r('#e9e4da',20,16,5,4);r(n,26,34,42,3);r(n,32,31,2,4);r(n,58,31,2,4);r(n,46,3,4,6)});
function dibAvisos(){const t=calmo?0:tiempo;
 for(const o of W.obus||[]){const p=1-o.t/o.T;cx.strokeStyle=o.j?'#ffb347':'#ff4a3a';cx.lineWidth=2;cx.beginPath();cx.ellipse(o.x,o.y,RAD,RAD*.86,0,0,7);cx.stroke();cx.fillStyle='rgba(226,72,61,.22)';cx.beginPath();cx.ellipse(o.x,o.y,RAD*p,RAD*.86*p,0,0,7);cx.fill();if(o.t<.3){cx.fillStyle='#1c1020';cx.fillRect(o.x-2|0,o.y-o.t*420-9|0,5,10);cx.fillStyle='#ffd23c';cx.fillRect(o.x-1|0,o.y-o.t*420-8|0,3,7)}}
 for(const z of zs){if(z.fin)continue;if(z.apu>0){cx.strokeStyle=z.apu>.35?'rgba(255,74,58,.55)':'#ff4a3a';cx.lineWidth=1;cx.beginPath();cx.moveTo(z.x,z.y-5);cx.lineTo(z.x+Math.cos(z.pa)*150,z.y-5+Math.sin(z.pa)*150);cx.stroke()}
  if(z.tel>0){cx.strokeStyle='rgba(255,179,71,.6)';cx.lineWidth=9;cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(z.x+Math.cos(z.ea)*145,z.y+Math.sin(z.ea)*145);cx.stroke()}}
 for(const m of W.minas||[]){cx.fillStyle='#1c1020';cx.fillRect(m.x-5|0,m.y-3|0,11,7);cx.fillStyle=MET[1];cx.fillRect(m.x-4|0,m.y-2|0,9,5);cx.fillStyle=(t*5+m.x|0)%2?'#ff4a3a':'#8a2a26';cx.fillRect(m.x-1|0,m.y-1|0,3,3)}
 if(noche?.heli){const h=noche.heli,a=Math.max(0,h.t),X=HELI.x+(a>5?0:0),Y=HELI.y-a*26;cx.strokeStyle='#79c2b5';cx.lineWidth=2;cx.beginPath();cx.arc(HELI.x,HELI.y,30+(calmo?0:Math.sin(tiempo*5)*3),0,7);cx.stroke();
  if(a<7){cx.fillStyle='#1c102066';cx.beginPath();cx.ellipse(HELI.x,HELI.y+10,28,8,0,0,7);cx.fill();cx.drawImage(HSPR,X-44|0,Y-24|0);const w=calmo?44:Math.abs(Math.cos(tiempo*28))*46;cx.fillStyle='#1c1020';cx.fillRect(X+4-w|0,Y-23|0,w*2,3);cx.fillStyle='#c3cdd2';cx.fillRect(X+4-w|0,Y-22|0,w*2,1)}}}

/* ---------- la última noche ---------- */
function llamaHeli(){if(noche.heli)return;noche.heli={t:16,sp:0};its.forEach(i=>i.t=0);son('gana');aviso('¡Se escucha el helicóptero!','Corré al helipuerto, al sureste de la casa, y aguantá hasta que baje.');ui()}
function pasoHeli(dt){const h=noche.heli,a=h.t;h.t-=dt;if(a>0&&h.t<=0){son('gana');aviso('¡Bajó el helicóptero!','Subite.')}
 h.sp-=dt;if(h.sp<=0&&zs.length<34){h.sp=.75;nace(Math.random()<.5?'corredor':tipoAzar(S.n))}
 if(h.t<6&&Math.random()<.5){const g=azar(0,6.3);fx.push({x:HELI.x+Math.cos(g)*24,y:HELI.y+Math.sin(g)*18,vx:Math.cos(g)*90,vy:Math.sin(g)*60,t:.4,c:'#c3b0b4',s:2})}
 if(h.t<=0&&!J.muerto&&dist(J,HELI)<30){S.final=1;S.chp=Math.max(S.chp,1);zs=[];bajo=[];W.obus=[];amanece()}}
const listaY=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l[l.length-1]:l[0]||'';
function dlgRescate(){ui();const g=S.gente.map(x=>P_(x)[0]);modal(`<h2>¡Llegó el rescate!</h2><p>Cruzaste la ciudad entera: del barrio al centro, al puerto, al campo y a la base militar. Fueron ${S.n-1} noches y ${S.kills} zombies.${g.length?` ${listaY(g)} ${g.length>1?'suben':'sube'} con vos.`:''}</p>${S.rec?`<p><b>${S.rec}</b></p>`:''}<p>Podés irte ahora o quedarte cuidando la base, en modo sin fin.</p><div class="row">${btn('irse','','Subir al helicóptero',0,'go')}${btn('quedarse','','Me quedo')}</div>`)}
function dlgAdios(){modal(`<img src="${HSPR.toDataURL()}" width="222" alt="" style="image-rendering:pixelated"><h2>Desde arriba se ve toda la cuadra</h2><p>El helicóptero pasa por encima del campo, del puerto, del centro y del barrio donde empezó todo.${S.gente.length?' Nadie habla por un rato largo.':' Vas en silencio, con el asiento de al lado vacío.'}</p>${S.caidos.length?`<p><b>Los que no llegaron:</b> ${S.caidos.join('; ')}.</p>`:'<p><b>No perdiste a nadie en el camino.</b></p>'}<h3>Ganaste</h3><p>${S.n-1} noches, ${S.kills} zombies, dificultad ${DIF[S.dif].n.toLowerCase()}. La partida queda guardada, por si querés volver y seguir sin fin.</p><div class="row">${btn('menu','','Ir al menú',0,'go')}</div>`)}

/* ---------- mapa de la base ---------- */
const HANGAR=lienzo(8*T,4*T+18,r=>{const w=8*T,h=4*T+18;r('#1c1020',0,0,w,h);for(let y=1;y<46;y++)r(y<8?'#8d9a72':y<30?'#6f7c56':'#5a6646',1,y,w-2,1);for(let x=8;x<w;x+=10)r('#4d5a3a',x,1,1,45);r('#a9aca2',1,47,w-2,h-48);r('#85887f',1,47,w-2,2);r('#1c1020',22,52,84,h-52);for(let y=54;y<h;y+=5)r('#4e5964',24,y,80,4);r('#f0cf6a',22,51,84,1)});
const BARRACA=lienzo(6*T,3*T+12,r=>{const w=6*T,h=3*T+12;r('#1c1020',0,0,w,h);r('#686c47',1,1,w-2,28);for(let y=5;y<28;y+=5)r('#54583a',1,y,w-2,1);r('#868b60',1,1,w-2,2);r('#b0ad98',1,30,w-2,h-31);r('#8e8b78',1,30,w-2,2);for(const x of[8,28,72]){r('#1c1020',x,36,13,11);r('#4e6472',x+1,37,11,9);r('#7d95a0',x+1,37,3,9)}r('#1c1020',51,35,14,h-35);r('#4d5a3a',52,36,12,h-37)});
const TORRE_V=lienzo(36,78,r=>{const n='#1c1020';for(const x of[5,27]){r(n,x-1,30,6,48);r(MAD[1],x,30,4,47)}for(let i=0;i<22;i++){r(MAD[2],8+i,38+i,2,2);r(MAD[2],28-i,38+i,2,2)}r(n,0,8,36,24);r(MAD[0],1,22,34,9);r(MAD[3],1,22,34,1);r('#33242f',3,11,30,11);r(n,0,2,36,8);r('#686c47',1,3,34,6);r('#fff3c0',15,13,7,5)});
Object.assign(MSPR,{
 municion:caja3(16,17,r=>{r('#1c1020',0,2,16,14);r('#5e6a42',1,3,14,12);r('#7a8758',1,3,14,2);r('#1c1020',1,9,14,1);r('#f0cf6a',4,5,8,2);r('#e2483d',6,11,4,2)}),
 tanque:lienzo(48,36,r=>{const n='#1c1020';r('#0003',0,32,48,4);r(n,0,14,48,21);r('#46502f',1,15,46,8);r('#2b2430',1,24,46,10);for(let x=3;x<46;x+=7){r(MET[2],x,26,5,6);r(MET[0],x+1,27,3,3)}r(n,10,3,26,13);r('#5e6a42',11,4,24,11);r('#7a8758',11,4,24,2);r(n,34,7,14,5);r('#46502f',34,8,13,3);r('#1c1020',18,1,8,4)}),
 bidon:caja3(16,20,r=>{r('#1c1020',2,1,12,18);r('#a8413a',3,2,10,16);r('#d06a50',3,2,3,16);r('#6e2826',3,7,10,1);r('#6e2826',3,12,10,1);r('#f0cf6a',7,8,3,3)})});
Object.assign(NODO,{municion:{v:'revisar la caja',mix:{b:[10,18,5],p:[1,1,1],c:[6,10,2]},u:2,t:.9,vu:3},tanque:{v:'desarmar el tanque',k:'c',g:[9,14],u:4,t:1.1,vu:5},bidon:{v:'desarmar el bidón',k:'c',g:[5,8],u:1,t:.9,vu:3}});
function armarMilitar(){const w=mapaBase(r=>{r('#7f8068',0,0,BW*T,BH*T);for(let i=0;i<8000;i++)r(['#878870','#75765f','#8f8a6a'][i%3],rs()*BW*T|0,rs()*BH*T|0,rs()<.3?4:1,1);
   r('#5c5a60',0,28*T,BW*T,5*T);for(let i=0;i<1500;i++)r(i%2?'#67656b':'#525056',rs()*BW*T|0,(28+rs()*5)*T|0,3,1);for(let x=6;x<BW*T;x+=44)r('#e9e4da',x,30.4*T,24,3);r('#f0cf6a',0,28*T+3,BW*T,1);r('#f0cf6a',0,33*T-4,BW*T,1);
   patio(r);r('#5c5a60',22*T,22*T,2*T,6*T);
   r('#5c5a60',HX*T,HY*T,64,64);for(let i=0;i<120;i++)r(i%2?'#67656b':'#525056',HX*T+rs()*61|0,HY*T+rs()*63|0,3,1);for(let a=0;a<6.3;a+=.03)r('#f0cf6a',HELI.x+Math.cos(a)*28|0,HELI.y+Math.sin(a)*28|0,2,2);r('#e9e4da',HELI.x-11,HELI.y-13,5,26);r('#e9e4da',HELI.x+6,HELI.y-13,5,26);r('#e9e4da',HELI.x-7,HELI.y-2,14,5);
   for(let i=0;i<16;i++){const x=rs()*BW*T|0,y=rs()*BH*T|0;for(let k=0;k<26;k++){const a=rs()*6.3,d=rs()*15;r(k%2?'#4c4650':'#5e5a50',x+Math.cos(a)*d|0,y+Math.sin(a)*d*.7|0,4,2)}}},477);
 w.edi(HANGAR,8,0,8,4);w.edi(HANGAR,28,0,8,4);w.edi(BARRACA,0,9,6,3);w.edi(BARRACA,40,9,6,3);w.edi(BARRACA,0,15,6,3);w.edi(BARRACA,40,14,6,3);w.edi(TORRE_V,8,24,2,1);w.edi(TORRE_V,37,25,2,1);
 w.pon('tanque',20,2,3,2);w.pon('tanque',9,29,3,2);w.pon('tanque',36,30,3,2);for(const[x,y]of[[2,29],[25,33]])w.pon('auto',x,y,2);
 for(const[x,y]of[[12,8],[33,8],[12,20],[35,19],[17,25]])w.pon('municion',x,y);for(const[x,y]of[[10,12],[35,12],[10,18],[17,6],[28,6],[27,26]])w.pon('bidon',x,y);for(const[x,y]of[[8,6],[37,6],[7,20],[37,21]])w.pon('arbol',x,y);cierraMapa(w)}

/* ---------- lugares ---------- */
Object.assign(LUGARES,{
 arsenal:{n:'Arsenal',d:'El mejor botín de toda la ciudad, bajo fuego de artillería. Salí de los círculos rojos.',desde:1,zona:'militar',z:24,w:42,h:28,cof:13,gen:'pilas',loot:{b:[36,60,5],p:[2,4,5],c:[18,28,4]}},
 hangar:{n:'Hangar',d:'Aviones a medio armar. Montañas de chatarra y madera.',desde:1,zona:'militar',z:22,w:40,h:26,cof:12,gen:'salon',loot:{c:[20,32,5],m:[18,28,5],p:[1,3,2]}},
 laboratorio:{n:'Laboratorio',d:'Acá empezó todo. Botiquines y piezas, y lo que quedó de los experimentos.',desde:1,zona:'militar',z:22,w:38,h:27,cof:11,loot:{med:[1,2,4],p:[2,4,4],c:[14,22,3]}},
 bunker:{n:'Búnker',d:'La despensa de los oficiales, sin luz.',desde:1,zona:'militar',z:21,w:38,h:26,cof:11,loot:{f:[3,6,5],b:[28,46,3],med:[1,2,2],m:[14,22,3]}}});
Object.assign(LOOK,{arsenal:['#77785c','#6f7055','#4d5a3a'],hangar:['#8b8b86','#82827d','#5a6646'],laboratorio:['#c3ccc8','#b6c0bc','#6fa5ad'],bunker:['#6d6a66','#65625e','#46433f']});
Object.assign(MUEBLES,{arsenal:['municion','municion'],hangar:['tablas','armario','bidon'],laboratorio:['armario','cama','mesa'],bunker:['estante','heladera','cama']});
LUG_ZONA.militar=['arsenal','hangar','laboratorio','bunker','cuartel','comisaria','hospital'];
const exped2=armarExped;armarExped=function(k,c){exped2(k,c);if(k=='laboratorio')for(let i=0;i<3;i++){const[x,y]=W.lib[ent(0,W.lib.length-1)];creaZ('mutante',x*T+8,y*T+8,1)}};
const lugar0=pasoLugar;pasoLugar=function(dt){lugar0(dt);if(modo=='exped')pasoArtilleria(dt)};

/* ---------- los dos últimos viajes ---------- */
function tipoRuta(k){let t=tipoAzar(S.n);if(t=='ahogado'&&k!='costa')t='caminante';const v=Math.random(),d=RUTAS[k].a;if(d=='campo'&&v<.14)t='brasa';if(d=='militar'&&v<.16)t='soldado';return t=='brasa'&&k=='ripio'?'corredor':t}
function preparaRuta(k,paradas){const w=W;
 if(k=='trigal'){w.pasto=new Uint8Array(w.w*w.h);w.fq=[];for(let x=0;x<w.w;x++)for(let y=0;y<22;y++)if((y<7||y>14)&&!w.sol[y*w.w+x])w.pasto[y*w.w+x]=1}
 if(k=='minas'){w.minas=[];for(let x=16;x<w.w-10;x+=ent(9,13)){if(paradas.some(p=>Math.abs(p.x-x)<5))continue;w.minas.push({x:x*T+8,y:11*T+azar(-6,8)});if(Math.random()<.7)w.minas.push({x:(x+ent(3,6))*T,y:(Math.random()<.5?8:13.5)*T})}}}
function pasoRuta(v,s,dt){
 if(v.k=='ripio'||v.k=='bosque'){v.ja=(v.ja??4)-dt;if(v.ja<=0&&zs.length<42){v.ja=v.k=='ripio'?4.4:9;const x=s.x+(Math.random()<.5?-1:1)*(VW*.5+30),y=ent(8,13)*T;if(x>20&&x<W.w*T-20&&libre(x,y,3,'z')){creaZ('perro',x,y);jauria(zs[zs.length-1],2)}}}
 if(!W.minas)return;for(const m of W.minas){let p=0;for(const b of bs)if(b.j&&b.t>0&&Math.abs(b.x-m.x)<9&&Math.abs(b.y-m.y)<8){p=1;b.t=0}
  if(!v.para&&Math.abs(m.y-s.y)<14&&m.x<s.x+22&&m.x>s.x-20){p=1;v.hp-=48;txt.push({x:s.x,y:s.y-20,s:'¡Mina!',t:1,c:'#ff8f80'})}else if(v.para&&!J.muerto&&dist(J,m)<9){p=1;lastima(28);if(!exped)return}
  if(p){m.fin=1;boom(m.x,m.y,40,160+S.n*6)}}
 W.minas=W.minas.filter(m=>!m.fin);if(v.hp<=0){v.hp=0;finViaje(true)}}

LLEGADA.militar=()=>({t:'Llegaste a la base militar',d:'Es la última parada. El helicóptero viene al final de la quinta noche:',f:[
 [EDU.baliza,'Artillería','Durante las oleadas caen bombas donde ves un círculo rojo. Lastiman a todos: a vos, a tus defensas y a ellos. Una baliza las atrae: ponela lejos de la casa, donde se juntan los zombies.'],
 [SPR.soldado[0].d.toDataURL(),'Soldado','Apunta con una línea roja y tira una ráfaga. Salí de la línea o esquivá.'],
 [SPR.mutante[0].d.toDataURL(),'Mutante','Marca el camino y embiste: rompe muros de un golpe. Si lo hacés errar, queda mareado un rato.']],p:'Vuelven los cavadores, los antidisturbios y los perros. Dejá libre el paso al helipuerto, al sureste.'});
