// Jefes con segunda fase y las armas únicas que dejan.
Object.assign(ARMAS,{
 rompehuesos:{n:'Rompehuesos',d:'Escopeta del Coloso: nueve perdigones que los mandan a volar.',de:'coloso',uni:'#c98a3c',dmg:17,rate:1.2,mag:5,rel:1.8,spr:.32,pel:9,vida:.26,k:150,casa:1},
 arponazo:{n:'Arponazo',d:'Un arpón que atraviesa nueve zombies. Usa 2 balas.',de:'coloso',uni:'#8fc0cc',dmg:240,rate:.9,mag:3,rel:2.1,spr:0,pier:9,ammo:2,k:60,casa:1},
 megafono:{n:'Megáfono',d:'La voz del Llamador: una onda que atraviesa y empuja a todos.',de:'llamador',uni:'#b79ac0',dmg:13,rate:1.8,mag:8,rel:1.6,spr:.45,pel:7,vida:.3,pier:99,k:190,casa:1},
 brasero:{n:'Brasero',d:'Escupe fuego de cerca y los deja ardiendo.',de:'llamador',uni:'#ff9a3d',dmg:8,rate:14,mag:70,rel:2,spr:.2,vida:.32,pier:2,inc:1,casa:1},
 rayo:{n:'Rayo de la cuadra',d:'La electricidad del Apagador salta a otros tres.',de:'apagador',uni:'#8ff4ff',dmg:30,rate:4,mag:18,rel:1.7,spr:.03,casa:1},
 escarcha:{n:'Escarcha',d:'Cada bala los deja casi quietos por dos segundos.',de:'apagador',uni:'#d5eef2',dmg:19,rate:8,mag:36,rel:1.6,spr:.09,casa:1},
 generala:{n:'La Generala',d:'Explosión enorme que deja el piso prendido fuego. Usa 5 balas.',de:'general',uni:'#e2483d',dmg:210,rate:.8,mag:3,rel:2.3,spr:.02,boom:46,ammo:5,casa:1},
 guardian:{n:'Ángel guardián',d:'Cada zombie que baja te devuelve 2 de vida.',de:'general',uni:'#f0cf6a',dmg:34,rate:6.5,mag:30,rel:1.6,spr:.04,casa:1}});
function efectoUni(b,z){
 if(b.uni=='generala')llamas.push({x:b.x,y:b.y,r:26,t:3,k:.3});if(!z)return;
 if(b.uni=='escarcha'){z.hel=tiempo+2;fx.push({x:z.x,y:z.y-6,vx:0,vy:-12,t:.3,c:'#d5eef2',s:3})}
 if(b.uni=='rayo'){const l=zs.filter(q=>q!=z&&!q.fin&&!sumergido(q)&&dist(q,z)<62).sort((a,c)=>dist(a,z)-dist(c,z)).slice(0,3);for(const q of l){for(let i=1;i<6;i++)fx.push({x:z.x+(q.x-z.x)*i/6+azar(-3,3),y:z.y-5+(q.y-z.y)*i/6+azar(-3,3),vx:0,vy:0,t:.12,c:'#8ff4ff',s:2});daña(q,b.d*.55,{j:1})}if(l.length)son('chispa')}}
function sueltaUni(z){const L=leerLog(),us=Object.keys(ARMAS).filter(k=>ARMAS[k].uni&&!S.w[k]),mias=us.filter(k=>ARMAS[k].de==z.t),n=mias.filter(k=>!L.uni.includes(k)),o=n.length?n:mias.concat(us.filter(k=>L.uni.includes(k)));
 if(!o.length){suelta(z,'p',3);return}const k=o[ent(0,o.length-1)];S.w[k]=1;S.uni=k;S.mag[k]=stat(k).mag;const nu=anotaLog('uni',k);son('gana');txt.push({x:z.x,y:z.y-30,s:ARMAS[k].n,t:3,c:'#f0cf6a'});
 aviso(`${nu?'Arma única nueva':'Arma única'}: ${ARMAS[k].n}`,ARMAS[k].d+' Está en la tecla 7.')}
ACC.tomauni=k=>{if(S.w[k]){S.uni=k;if(ARMAS[S.cur].uni)S.cur=k;guardar();ui()}};

/* ---------- segunda fase ---------- */
const FASE2={coloso:['El Coloso se enfurece','Corre más y pisa fuerte: salí del círculo.'],llamador:['El Llamador grita','Cada grito cura a los demás y los hace correr.'],apagador:['El Apagador se sobrecarga','Suelta descargas para todos lados.'],general:['El General pide refuerzos','Llegan soldados y más artillería.']};
const jefesV=pasoJefes;pasoJefes=function(dt){jefesV(dt);if(!noche||S.diario)return;
 for(const z of zs.slice()){const F=FASE2[z.t];if(!F||z.fin||z.dor)continue;
  if(!z.f2){if(z.hp>z.mx*.5)continue;z.f2=1;z.es=1.6;z.sp*=z.t=='coloso'?1.7:1.25;sacudon=8;son('cuerno');aviso(...F);fx.push({x:z.x,y:z.y-8,r:44,t:.5,T:.5,boom:1,c:'#e2483d'})}
  if(z.pis>0){z.pis-=dt;if(z.pis<=0){sacudon=9;son('boom');fx.push({x:z.x,y:z.y,r:52,t:.3,T:.3,boom:1,c:'#c3b0b4'});if(!J.muerto&&dist(z,J)<52)lastima(26);for(const g of pisables().slice())if(dist(z,g)<50)hiere(g,20);for(const b of S.ed.slice()){const c=centro(b);if(Math.hypot(c.x-z.x,c.y-z.y)<48)rompe(b,55)}if(modo!='noche')return}continue}
  z.es-=dt;if(z.es>0)continue;
  if(z.t=='coloso'){z.es=5.5;z.pis=1.1;z.mar=tiempo+1.2}
  if(z.t=='llamador'){z.es=6;son('cuerno');fx.push({x:z.x,y:z.y-10,r:120,t:.4,T:.4,boom:1,c:'#b79ac044'});for(const q of zs)if(q!=z&&!q.fin&&dist(q,z)<170){q.ace=tiempo+3;q.hp=Math.min(q.mx,q.hp+q.mx*.2)}}
  if(z.t=='apagador'){z.es=3.4;son('chispa');const f=azar(0,1);for(let i=0;i<10;i++){const a=f+i*Math.PI/5;bs.push({x:z.x,y:z.y-6,vx:Math.cos(a)*105,vy:Math.sin(a)*105,t:1.3,acid:1,elec:1,d:11})}}
  if(z.t=='general'){z.es=9;son('cuerno');if(zs.length<60&&(z.rf=(z.rf||0)+1)<4)for(let i=0;i<3;i++){const x=z.x+azar(-26,26),y=z.y+azar(-20,20);if(libre(x,y,4,'z'))creaZ('soldado',x,y)}for(let i=0;i<3;i++)marca(J.x+azar(-40,40),J.y+azar(-34,34),1.9+i*.35,1)}}};
const avisosV=dibAvisos;dibAvisos=function(){avisosV();
 for(const z of zs){if(z.fin)continue;if(z.pis>0){cx.fillStyle='rgba(226,72,61,.25)';cx.strokeStyle='#ff4a3a';cx.lineWidth=2;cx.beginPath();cx.ellipse(z.x,z.y,50,43,0,0,7);cx.fill();cx.stroke()}
  if(z.el&&!z.dor&&!sumergido(z)){cx.fillStyle='#ff9a3d';cx.fillRect(z.x-3|0,z.y-17|0,7,1);for(const i of[-3,0,3])cx.fillRect(z.x+i|0,z.y-19|0,1,2)}}
 for(const b of bs)if(b.elec){cx.fillStyle='#8ff4ff';cx.fillRect(b.x-2|0,b.y-2|0,5,5);cx.fillStyle='#fff';cx.fillRect(b.x-1|0,b.y-1|0,3,3)}};
