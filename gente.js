// Sobrevivientes: quiénes son, qué hacen y cómo se mueven.
const COMIDA_GENTE=1, BALAS_GUARDIA=5;
const OFICIO={
 obra:'Repara el doble de rápido.',guardia:'Haciendo guardia pega un 60% más.',huerta:'Saca el doble de la huerta.',
 saqueo:'Trae más cosas y nunca vuelve lastimado.',salud:'Todos se curan 20 más por día.',cocina:'La comida rinde: ahorra 2 por noche.'};
const PERSONAS=[
 ['Marta','carpintera','obra'],['Rubén','policía retirado','guardia'],['Nélida','quintera','huerta'],['Chino','cartonero','saqueo'],
 ['Carla','enfermera','salud'],['Osvaldo','cocinero','cocina'],['Mingo','albañil','obra'],['Romina','tiradora','guardia'],
 ['Don Hugo','jardinero','huerta'],['Yamila','repartidora','saqueo'],['Esteban','veterinario','salud'],['Graciela','panadera','cocina'],
 ['Nahuel','herrero','obra'],['Lorena','vigiladora','guardia']];
const TAREAS={
 descanso:{n:'Descansar',d:'Se cura 35 por día en vez de 10.'},
 huerta:{n:'Huerta',d:'Trae 3 de comida cada mañana. Sin huerta construida, solo 1.'},
 obra:{n:'Reparar',d:'De noche sale a arreglar defensas con tu madera. Puede morir.'},
 guardia:{n:'Guardia',d:`Dispara desde el techo. Gasta ${BALAS_GUARDIA} balas por noche.`},
 saqueo:{n:'Buscar',d:'Trae madera y chatarra a la mañana. A veces vuelve lastimado.'}};
const ROPA=[['#7a4a2c','#e8b58c','#c98a3c'],['#8d8a88','#d9a57c','#54698c'],['#d8d3cc','#e8b58c','#7f9a56'],['#241d28','#c98f68','#5f8f86'],['#a4573a','#f0c4a0','#e9e4da'],['#3a2a24','#d9a57c','#f1e6cf'],['#5b3420','#b87f5a','#8a6a35'],
 ['#c99a4a','#e8b58c','#6d4a7a'],['#c3bdb8','#d9a57c','#6a5a44'],['#1f1a22','#b87f5a','#d9763c'],['#6a4a35','#e8b58c','#79a0b0'],['#b56a4a','#f0c4a0','#c7849a'],['#241d28','#a87350','#59636d'],['#4a2c24','#d9a57c','#3f6a5c']];
const FIG=ROPA.map(([H,S,B],i)=>flash(cuerpo(JT.map(r=>r.replace(/G/g,'B')),{H,S,B,b:'#0003',E:'#241726',P:['#3d5577','#4b4238','#54606b'][i%3],F:'#33242b'})));
const CARA=FIG.map(f=>f[0].d.toDataURL());
const PERRO=[0,1].map(k=>sprite(["........aa.","a......aaba","a.aaaaaaaac",".aaaaaaaaa.",".aaddddaa..",k?".a.a..a.a..":"..aa...aa.."],{a:'#b07a48',b:'#241726',c:'#33242b',d:'#e0b98a'}));

let gs=[],perro={x:0,y:0,tx:0,ty:0,dir:1,t:0};
const P_=g=>PERSONAS[g.i],cupo=()=>1+S.lv+(enUso('refugio')?2:0),hayLugar=()=>S.gente.length<cupo();
const conOficio=o=>S.gente.some(g=>PERSONAS[g.i][2]==o&&g.hp>=30);
const activo=(g,t)=>g.t==t&&g.hp>=30;
const enTarea=t=>S.gente.filter(g=>activo(g,t));
const comidaNoche=()=>Math.max(1,COMIDA_NOCHE+S.gente.length*COMIDA_GENTE-(conOficio('cocina')?2:0));
function migra(){S.gente??=[];S.usados??=[];S.caidos??=[];S.pend??=[];S.vistos??=[];S.ruido??=1;S.parte??=[];migraMapa();migraExtras()}
function nuevaPersona(hp=70){let l=PERSONAS.map((_,i)=>i).filter(i=>!S.usados.includes(i));if(!l.length){S.usados=S.gente.map(g=>g.i);l=PERSONAS.map((_,i)=>i).filter(i=>!S.usados.includes(i))}
 const nv=l.filter(i=>!S.gente.some(g=>P_(g)[2]==PERSONAS[i][2])),q=nv.length?nv:l,i=q[ent(0,q.length-1)];return{i,hp,ham:0,t:'descanso'}}
function suma(g){S.usados.push(g.i);S.rescates=(S.rescates||0)+1;S.gente.push(g);return P_(g)[0]}
function pierde(g,como){const i=S.gente.indexOf(g);if(i<0)return;S.gente.splice(i,1);duelo(g);S.caidos.push(P_(g)[0]+como)}

/* noche y mañana */
function cenaGente(){ // devuelve cuántas porciones le faltan al jugador
 const nec=comidaNoche(),falta=Math.max(0,nec-S.res.f);S.res.f=Math.max(0,S.res.f-nec);
 const sin=S.gente.slice().sort((a,b)=>b.hp-a.hp).slice(0,falta);for(const g of S.gente)if(sin.includes(g)){g.ham++;g.hp=Math.max(5,g.hp-20)}else g.ham=0;
 for(const g of enTarea('guardia')){const q=Math.min(S.res.b,BALAS_GUARDIA);S.res.b-=q;g.mun=q>=BALAS_GUARDIA?1:.5}
 return Math.min(COMIDA_NOCHE,falta-sin.length)}
function mananaGente(){
 const r=[],sal=(conOficio('salud')?20:0)+(enUso('enfermeria')?25:0),hu=S.ed.some(b=>b.t=='huerta');
 for(const g of S.gente.slice()){const[n,,o]=P_(g);
  if(g.ham>=3){pierde(g,', se fue por hambre');r.push(`${n} se fue: llevaba tres noches sin comer.`);continue}
  if(activo(g,'huerta')){const f=Math.max(1,Math.round((hu?3:1)*(o=='huerta'?2:1)*rinde(g)));S.res.f+=f;r.push(`${n} trajo ${f} de comida.`)}
  if(activo(g,'saqueo')){const k=(o=='saqueo'?1.6:1)*(1+S.n*.06)*rinde(g),m=Math.round(ent(5,11)*k),c=Math.round(ent(4,10)*k);S.res.m+=m;S.res.c+=c;let x=`${n} encontró ${m} de madera y ${c} de chatarra`;if(o!='saqueo'&&Math.random()<.22){g.hp=Math.max(5,g.hp-30);x+=', pero volvió con heridas'}r.push(x+'.')}
  if(!g.ham)g.hp=Math.min(100,g.hp+(g.t=='descanso'||g.hp<30?35:10)+sal)}
 if(S.pozo)S.res.f+=1;if(enUso('invernadero'))S.res.f+=3;vinculosManana(r);
 return r}

/* en el mapa */
function ponGente(){gs=[];if(!W?.base)return;let k=0;
 for(const g of S.gente){const e={p:g,r:4,x:casaC.x+azar(-40,40),y:(CY+3)*T+azar(12,30),pf:0,fl:0,dir:1,cd:0,q:'p'};
  if(noche){if(activo(g,'guardia')){e.techo=1;e.x=(CX+[.6,3.4,1.4,2.7,.1,3.9][k%6])*T;e.y=CY*T-2+(k%2)*5;k++}else if(activo(g,'obra')){e.ad=1;e.x=casaC.x;e.y=(CY+3)*T+7}else continue}
  gs.push(e)}
 perro.x=perro.tx=casaC.x+30;perro.y=perro.ty=(CY+3)*T+20}
const pisables=()=>gs.filter(g=>!g.techo&&!g.ad);
function presa(z){let o=J,d=J.muerto?1e9:dist(z,J);for(const g of gs)if(!g.techo&&!g.ad){const q=dist(z,g);if(q<d){d=q;o=g}}return o}
function hiere(g,d){if(g.inv>0)return;g.inv=.5;g.fl=.12;g.p.hp-=d;mancha(g.x,g.y,4,'#a3262b');son('duele');if(g.p.hp<=0){gs.splice(gs.indexOf(g),1);const n=P_(g.p)[0];pierde(g.p,`, noche ${S.n}`);aviso(`Murió ${n}`,'');mancha(g.x,g.y,9,'#6e2430')}}
function hiereTecho(){const l=gs.filter(g=>g.techo);if(l.length&&Math.random()<.06)hiere(l[ent(0,l.length-1)],12)}
function camina(g,dx,dy,v,dt){const l=Math.hypot(dx,dy)||1;g.pf+=dt*8;if(Math.abs(dx)>1)g.dir=dx>0?1:-1;mover(g,dx/l*v*dt,dy/l*v*dt,4,'p')}
function rutaA(g,x,y,k,dt){g.rt=(g.rt||0)-dt;if(g.rt<=0||g.rk!=k){g.rt=1.2;g.rk=k;g.F=flujoDesde(k=='casa'?[[CX,CY+3],[CX+1,CY+3],[CX+2,CY+3],[CX+3,CY+3]]:[[x/T|0,y/T|0]],i=>{const b=W.grid[i];return b&&EDIF[b.t].solid&&b.t!='puerta'?80:1})}
 const d=sigue(g,g.F);camina(g,d[0],d[1],58,dt)}
function pasoGente(dt){
 for(const g of gs.slice()){g.fl-=dt;g.inv=(g.inv||0)-dt;const o=P_(g.p)[2];
  if(g.comp&&modo=='exped')tiraComp(g,dt);if(g.sigue||g.comp){if(dist(g,J)>20){const d=ve(g,J)&&dist(g,J)<50?[J.x-g.x,J.y-g.y]:sigue(g,W.flujo);camina(g,d[0],d[1],68,dt)}continue}
  if(modo=='dia'){g.w=(g.w||0)-dt;if(g.w<=0){g.w=azar(2,6);const h=g.p.t=='huerta'&&S.ed.find(b=>b.t=='huerta');g.tx=h?h.x*T+azar(0,16):casaC.x+azar(-75,75);g.ty=h?h.y*T+azar(4,20):(CY+3)*T+azar(10,48)}
   if(Math.hypot(g.tx-g.x,g.ty-g.y)>4&&g.w>.5)camina(g,g.tx-g.x,g.ty-g.y,24,dt);else g.pf=0;continue}
  if(g.techo){const m=noche?.mod=='apagon'?2:1;tiraTorre(g,g.x,g.y,135,15*(1+.05*S.n)*(o=='guardia'?1.6:1)*rinde(g.p)/Math.max(.4,1+.15*perk('torr')+mo('torr')),1.5*(g.p.mun||1)*m,dt);if(g.a!=null)g.dir=Math.cos(g.a)>=0?1:-1;continue}
  // repara de noche; se mete en la casa si hay peligro
  const cerca=zs.some(z=>!z.fin&&dist(z,g)<(g.ad?80:44)),px=casaC.x,py=(CY+3)*T+7;
  let b=null,d=1e9;if(!cerca&&g.p.hp>=30&&S.res.m>0)for(const q of S.ed)if(q.hp<maxHP(q)*.9||q==g.b&&q.hp<maxHP(q)){const s=Math.hypot(q.x*T+8-g.x,q.y*T+8-g.y);if(s<d&&!zs.some(z=>Math.hypot(z.x-q.x*T-8,z.y-q.y*T-8)<50)){d=s;b=q}}
  g.b=b;if(g.ad){if(b||(!cerca&&S.chp<casaMax()&&S.res.m>0))g.ad=0;else continue}
  if(!b){if(Math.hypot(px-g.x,py-g.y)<14){if(!cerca&&S.chp<casaMax()&&S.res.m>0&&g.p.hp>=30){g.cd-=dt;if(g.cd<=0){g.cd=.5;S.res.m--;S.chp=Math.min(casaMax(),S.chp+Math.round((o=='obra'?32:16)*rinde(g.p)));son('martillo')}}else g.ad=1}else rutaA(g,px,py,'casa',dt);continue}
  if(d<22){g.cd-=dt;g.pf=0;if(g.cd<=0){g.cd=.5;S.res.m--;b.hp=Math.min(maxHP(b),b.hp+(o=='obra'?34:17)*rinde(g.p));W.sucio=true;son('martillo');fx.push({x:b.x*T+8,y:b.y*T+4,vx:azar(-30,30),vy:-30,t:.25,c:'#ffe45c',s:2})}}
  else rutaA(g,b.x*T+8,b.y*T+8,b.x+','+b.y,dt)}
 if(S.perro&&W.base){const p=perro;p.t-=dt;if(p.t<=0){p.t=azar(1,4);p.tx=J.x+azar(-34,34);p.ty=J.y+azar(-10,30)}const q=Math.hypot(p.tx-p.x,p.ty-p.y);p.an=q>4;if(p.an){p.dir=p.tx>p.x?1:-1;mover(p,(p.tx-p.x)/q*60*dt,(p.ty-p.y)/q*60*dt,3,'p');p.pf=(p.pf||0)+dt*9}}}
function ponCautivo(){W.cautivo=null;if(!hayLugar())return;if(S.rescates&&Math.random()>.4)return;const l=W.lib.filter(([x,y])=>!W.cofres.some(c=>Math.hypot(c.x-x*T-8,c.y-y*T-8)<20)),[x,y]=l[ent(0,l.length-1)];W.cautivo={x:x*T+8,y:y*T+8,p:nuevaPersona(ent(45,80)),t:0,g:0}}
function pasoCautivo(dt){const c=W.cautivo;if(!c||c.ya)return;c.g-=dt;if(c.g<=0&&dist(c,J)<190){c.g=3.5;txt.push({x:c.x,y:c.y-14,s:'¡Acá!',t:1.3,c:'#79c2b5'})}}
function suelta_(){const c=W.cautivo;c.ya=1;gs.push({p:c.p,r:4,x:c.x,y:c.y,pf:0,fl:0,dir:1,sigue:1,q:'p'});son('gana');aviso(P_(c.p)[0],`Oficio: ${P_(c.p)[1]}. Te sigue: lleguen juntos a la camioneta.`)}
function dibGente(L){
 for(const g of gs){if(g.ad)continue;L.push([g.techo?(CY+3)*T-1+g.y*.001:g.y+5,()=>{const F=FIG[g.p.i][g.pf?(g.pf|0)%2:0],s=g.fl>0?(g.dir>0?F.db:F.ib):g.dir>0?F.d:F.i;if(!g.techo){cx.fillStyle='#1c102055';cx.fillRect(g.x-5|0,g.y+5|0,10,3)}cx.drawImage(s,g.x-s.width/2|0,g.y+7-s.height|0);
  if(g.techo&&g.a!=null){cx.save();cx.translate(g.x,g.y-2);cx.rotate(g.a);cx.fillStyle='#1c1020';cx.fillRect(2,-1,10,3);cx.fillStyle=MET[0];cx.fillRect(3,0,8,1);cx.restore()}
  if(modo!='dia'&&!g.techo)vida(g.x-6|0,g.y-14|0,12,g.p.hp/100,'#79c2b5')}])}
 const c=W.cautivo;if(c&&!c.ya)L.push([c.y+5,()=>{const s=FIG[c.p.i][0].d;cx.drawImage(s,c.x-s.width/2|0,c.y+7-s.height|0);if((tiempo*2|0)%2){cx.fillStyle='#79c2b5';cx.fillRect(c.x-1|0,c.y-18|0,2,4);cx.fillRect(c.x-1|0,c.y-13|0,2,2)}}]);
 if(S.perro&&W.base&&modo!='noche'){const p=perro;L.push([p.y+3,()=>{const s=PERRO[p.an?(p.pf|0)%2:0];cx.save();cx.translate(p.x|0,p.y|0);if(p.dir<0)cx.scale(-1,1);cx.drawImage(s,-6,-5);cx.restore()}])}}

/* panel */
function panelGente(){const c=comidaNoche();let h=`<p>Hay lugar para <b>${cupo()}</b> con esta casa y son <b>${S.gente.length}</b>. Esta noche se comen <span class="${S.res.f<c?'no':''}">${ic('f',' '+c)}</span></p>`;
 if(!S.gente.length)h+='<p>Todavía estás solo. En las expediciones buscá a quien pida ayuda, soltalo con E y llegá con esa persona a la camioneta. A veces también aparece gente en la puerta.</p>';
 h+=S.gente.map((g,i)=>{const[n,o,k]=P_(g);return`<div class="it"><img src="${CARA[g.i]}" width="32" alt=""><div><h3>${n}, ${o}</h3><div class="hp c"><i style="width:${g.hp}%"></i></div></div><p style="grid-column:1/-1">${OFICIO[k]}${g.ham?` <span class="no">Lleva ${g.ham} ${g.ham>1?'noches':'noche'} sin comer.</span>`:''}${g.hp<30?' <span class="no">Tiene heridas graves: hasta curarse no trabaja.</span>':''}</p>${fichaVinculo(g)}<div class="tar">${Object.entries(TAREAS).map(([t,x])=>btn('tarea',i+':'+t,x.n,0,g.t==t?'on':'')).join('')}${g.hp<100&&S.res.med?btn('sanar',i,ic('med',' +50')):''}</div><p style="grid-column:1/-1">${TAREAS[g.t].d}</p></div>`}).join('');
 if(S.caidos.length)h+=`<h3>Los que ya no están</h3><p>${S.caidos.join('; ')}.</p>`;return h}
