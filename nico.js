// Nico: experiencia, cartas de nivel con ventajas y desventajas, estilos, herencia, y la gente especial que va y viene.

/* ---------- qué mueve cada carta ---------- */
// n: nombre, p: se muestra en %, inv: subir es malo
const EFECTO={vida:{n:'de vida'},vel:{n:'velocidad al caminar',p:1},dmg:{n:'daño de armas',p:1},cad:{n:'velocidad de disparo',p:1},punt:{n:'dispersión de tiro',p:1,inv:1},rel:{n:'velocidad de recarga',p:1},carg:{n:'tamaño del cargador',p:1},crit:{n:'chance de daño triple',p:1},
 mano:{n:'daño cuerpo a cuerpo',p:1},obra:{n:'costo de construir',p:1,inv:1},torr:{n:'daño de torretas',p:1},trng:{n:'alcance de torretas',p:1},muro:{n:'resistencia de muros',p:1},loot:{n:'botín',p:1},cura:{n:'lo que curan los botiquines',p:1},recib:{n:'daño recibido',p:1,inv:1},esq:{n:'espera para esquivar',p:1,inv:1},
 regen:{t:v=>`recuperás ${String(v/2).replace('.',',')} de vida por segundo`},furia:{t:v=>`+${Math.round(v*100)}% de daño con poca vida`},viaje:{t:v=>v==1?'una salida más por día':`${v} salidas más por día`},trapo:{t:()=>'desarmar y talar no hace ruido'},fz:{t:v=>`${v} fuerzas más por día`},pier:{t:v=>`las balas atraviesan ${v==1?'un zombie':v+' zombies'} más`},treg:{t:v=>`${v} segundos más de tregua`},robo:{t:v=>`cada muerte cuerpo a cuerpo te cura ${v}`},alc:{t:()=>'más alcance cuerpo a cuerpo'}};
const buena=(k,v)=>EFECTO[k].inv?v<0:v>0;
const linea=(k,v)=>{const E=EFECTO[k];return`<span class="${buena(k,v)?'si':'no'}">${E.t?E.t(v):`${v>0?'+':'−'}${E.p?Math.round(Math.abs(v)*100)+'%':Math.abs(v)} ${E.n}`}</span>`};
const lineas=m=>Object.entries(m).map(([k,v])=>linea(k,v)).join(', ');
// dia: solo sirve en una partida larga, así que no sale en el desafío
const CARTAS={
 gatillo:{n:'Gatillo fácil',m:{cad:.2,punt:.3}},
 cuero:{n:'Piel de cuero',m:{vida:30,vel:-.06}},
 albanil:{n:'Manos de albañil',m:{obra:-.15,dmg:-.08}},
 sangre:{n:'Sangre caliente',m:{furia:.35,cura:-.2}},
 liviano:{n:'Pies livianos',m:{vel:.1,vida:-12}},
 pulso:{n:'Pulso firme',m:{punt:-.35,crit:.05,cad:-.08}},
 pesada:{n:'Mano pesada',m:{dmg:.18,rel:-.12}},
 rapidas:{n:'Manos rápidas',m:{rel:.28,punt:.15}},
 cables:{n:'Electricista',m:{torr:.2,mano:-.15}},
 mochila:{n:'Mochila grande',m:{loot:.25,vel:-.05},dia:1},
 mate:{n:'Mate y bizcochos',m:{regen:1,esq:.2}},
 medico:{n:'Primeros auxilios',m:{cura:.4,cad:-.05}},
 reflejos:{n:'Reflejos',m:{esq:-.35,torr:-.08}},
 caradura:{n:'Cara dura',m:{recib:-.12,cura:-.12}},
 barra:{n:'De barrio',m:{mano:.45,punt:.15}},
 cabeza:{n:'A la cabeza',m:{crit:.1,carg:-.15}},
 balero:{n:'Cargador gordo',m:{carg:.3,rel:-.1}},
 tanque:{n:'Tanque lleno',m:{viaje:1,vida:-15},max:1,dia:1},
 gato:{n:'Paso de gato',m:{trapo:1,vel:.04,torr:-.1},max:1,dia:1},
 espalda:{n:'Espalda ancha',m:{fz:2,vida:10,cad:-.05},max:2,dia:1}};
const ESTILOS={
 tirador:{n:'Tirador',l:[{n:'Ojo de halcón',m:{crit:.12,dmg:.1,mano:-.2}},{n:'Doble cargador',m:{carg:.5,cad:.12,vel:-.04}},{n:'Balas perforantes',m:{pier:1,dmg:.1,rel:-.1}},{n:'Tiro de gracia',m:{dmg:.35,crit:.1,vida:-15}}]},
 constructor_:{n:'Constructor',l:[{n:'Capataz',m:{torr:.25,obra:-.1,dmg:-.08}},{n:'Hormigón',m:{muro:.4,obra:-.05,vel:-.04}},{n:'Relojero',m:{treg:8,torr:.15,cad:-.08}},{n:'Ingeniero',m:{torr:.4,trng:.2,vida:-15}}]},
 bruto:{n:'Cuerpo a cuerpo',l:[{n:'Carnicero',m:{mano:.7,vida:20,punt:.25}},{n:'Sed de sangre',m:{robo:5,mano:.2,cura:-.2}},{n:'Topadora',m:{recib:-.18,alc:7,rel:-.12}},{n:'Imparable',m:{mano:.9,vel:.08,dmg:-.12}}]}};
let MO={};const mo=k=>S&&MO[k]||0;
function recalcula(){MO={};if(!S)return;const pon=(m,f=1)=>{for(const k in m)MO[k]=(MO[k]||0)+m[k]*f};for(const k in S.cartas||{})if(CARTAS[k])pon(CARTAS[k].m,S.cartas[k]);for(const k in S.est||{})for(let i=0;i<S.est[k];i++)pon(ESTILOS[k].l[i].m);if(CARTAS[S.her])pon(herencia(S.her))}

/* ---------- experiencia ---------- */
const xpNec=l=>Math.round(20+14*l+2.2*l*l),NOMPJ=()=>S?PJ[S.per]?.n.split(',')[0]:'Nico';
const xpDe=z=>ZOMB[z.t].xp||(ZOMB[z.t].jefe?70:z.t=='nido'?40:Math.max(1,Math.round((ZOMB[z.t].w>4&&z.t=='perro'?1:ZOMB[z.t].w||1)*2))*(z.el?2:1));
function ganaXp(z,o){if(S.diario)return;if(o.mel&&mo('robo')&&!J.muerto)J.hp=Math.min(vidaMax(),J.hp+mo('robo'));S.xp+=xpDe(z)*(o.j?1:.5)*(1+.08*(S.pel||0));while(S.xp>=xpNec(S.niv)){S.xp-=xpNec(S.niv);S.niv++;S.pnv=(S.pnv||0)+1;son('gana');txt.push({x:J.x,y:J.y-24,s:`¡Nivel ${S.niv}!`,t:1.8,c:'#f0cf6a'})}}
const xpHtml=()=>S.diario?'':`<span>Nivel ${S.niv}</span><div class="hp x"><i style="width:${Math.min(100,S.xp/xpNec(S.niv)*100)}%"></i></div><span>${S.pnv?'+'+S.pnv:Math.floor(S.xp/xpNec(S.niv)*100)+'%'}</span>`;
function reparte(){ // se guarda qué salió para que recargar la página no cambie las cartas
 const lv=S.niv-S.pnv+1;if(S.ofe?.lv==lv)return S.ofe;let l;
 if(lv%5==0)l=Object.keys(ESTILOS).filter(k=>(S.est?.[k]||0)<ESTILOS[k].l.length);
 if(!l?.length)l=Object.keys(CARTAS).filter(k=>(S.cartas[k]||0)<(CARTAS[k].max||3)).sort(()=>Math.random()-.5).slice(0,3+ben('antena'));
 return S.ofe={lv,l,g:lv%5==0&&!!ESTILOS[l[0]]}}
function dlgNivel(){const o=reparte();if(!o.l.length){S.pnv=0;return modo=='perk'?dlgPerk():ACC.volver()}pausa=true;ui();const prim=o.lv==1;
 modal(`<h2>${NOMPJ()} sube a nivel ${o.lv}</h2><p>${o.g?'Llegaste a una mejora grande. El estilo que más elijas también cambia tu aspecto.':prim?'Cada zombie da experiencia: el doble si lo bajás vos y no una torreta. En cada nivel elegís una carta, y todas traen algo bueno y algo malo.':'Elegí una carta.'}</p><div class="cards">${o.l.map(k=>{const E=o.g&&ESTILOS[k],C=E?E.l[S.est?.[k]||0]:CARTAS[k],q=E?0:S.cartas[k];return btn('carta',k,`${E?`<p>${E.n} ${(S.est?.[k]||0)+1} de ${E.l.length}</p>`:''}<h3>${C.n}</h3>${Object.entries(C.m).sort((a,b)=>buena(...b)-buena(...a)).map(([x,v])=>`<div>${linea(x,v)}</div>`).join('')}${q?`<p>Ya tenés ${q}</p>`:''}`)}).join('')}</div>`)}
function eligeCarta(k){const o=S.ofe;if(!o||!S.pnv||!o.l.includes(k))return;const v=vidaMax(),vj=viajesMax(),fz=fzMax();if(o.g){S.est??={};S.est[k]=(S.est[k]||0)+1}else S.cartas[k]=(S.cartas[k]||0)+1;S.pnv--;delete S.ofe;recalcula();viste();
 if(!J.muerto)J.hp=lim(J.hp+vidaMax()-v,1,vidaMax());S.viajes+=viajesMax()-vj;S.fz+=fzMax()-fz;for(const a in S.mag)S.mag[a]=Math.min(S.mag[a],stat(a).mag);son('item');legado();
 if(modo!='noche')guardar();if(S.pnv)return dlgNivel();if(modo=='perk'){pausa=false;return dlgPerk()}pausa=false;modal('');ui()}
// aparece al terminar la oleada o ya en casa, nunca en medio de los tiros
const cuadroNivel=()=>{if(S&&S.pnv>0&&!S.diario&&!pausa&&$('modal').hidden&&(modo=='dia'||modo=='noche'&&noche.tregua>0&&noche.ol>0))dlgNivel()};
const vivo1=vivo;vivo=function(f){vivo1(f);if(!f)cuadroNivel()};
ACC.carta=eligeCarta;

/* ---------- aspecto según el estilo ---------- */
const PELO=PJ.nico.f,TRAJE={
 tirador:[{H:'#4d5a3a',B:'#5e6a42',G:'#2f3a22',P:'#4b4238'},{H:'#26303c',B:'#2f3a46',G:'#e2483d',P:'#1f2835'}],
 constructor_:[{H:'#f0cf6a',B:'#d9763c',G:'#6a4125',P:'#3d5577'},{H:'#f1e6cf',B:'#d8a23c',G:'#59636d',P:'#33424e'}],
 bruto:[{H:'#c0443c',B:'#6a4a35',G:'#33242b',P:'#3a2a44'},{H:'#1c1020',B:'#a3262b',G:'#1c1020',P:'#2b2430'}]};
for(const k in TRAJE)TRAJE[k]=TRAJE[k].map(t=>flash(cuerpo(JT,{S:PELO[1],E:'#241726',b:'#0003',F:'#33242b',...t})));
const estiloDe=()=>Object.keys(S.est||{}).sort((a,b)=>S.est[b]-S.est[a])[0];
function viste(){const k=estiloDe();SPR.jugador=k&&S.per=='nico'?TRAJE[k][S.est[k]>2?1:0]:PJ[S.per].s}
const migraEx0=migraExtras;migraExtras=function(){migraEx0();S.cartas??={};S.est??={};S.xp??=0;S.pnv??=0;
 if(S.niv==null){S.niv=Object.values(S.perks).reduce((a,b)=>a+b,0);if(Array.isArray(S.ops)){S.niv++;S.pnv=1;S.ops=1}} // partidas de antes: conservan sus habilidades y siguen desde ese nivel
 recalcula();viste();if(S.fz>fzMax())S.fz=fzMax()};
function panelNico(){const c=Object.keys(S.cartas).filter(k=>CARTAS[k]),e=Object.keys(S.est).filter(k=>S.est[k]),ps=Object.keys(S.perks);
 let h=`<div class="it"><img src="${SPR.jugador[0].d.toDataURL()}" width="32" alt=""><div><h3>${NOMPJ()}${S.diario?'':`, nivel ${S.niv}`}</h3>${S.diario?'':`<div class="hp x"><i style="width:${S.xp/xpNec(S.niv)*100}%"></i></div><p>${Math.floor(S.xp)} de ${xpNec(S.niv)} de experiencia</p>`}</div></div>`;
 const tot=Object.entries(MO).filter(([,v])=>Math.abs(v)>.001);if(tot.length)h+=`<h3>En total</h3><p>${tot.sort((a,b)=>buena(...b)-buena(...a)).map(([k,v])=>`${linea(k,Math.round(v*100)/100)}<br>`).join('')}</p>`;
 if(e.length)h+=`<h3>Estilo</h3>`+e.map(k=>`<p>${ESTILOS[k].n}: ${ESTILOS[k].l.slice(0,S.est[k]).map(x=>x.n).join(', ')}.</p>`).join('');
 if(c.length)h+=`<h3>Cartas</h3><p>${c.map(k=>CARTAS[k].n+(S.cartas[k]>1?` ×${S.cartas[k]}`:'')).join(', ')}.</p>`;else h+='<p>Todavía no tenés cartas. Bajá zombies para subir de nivel.</p>';
 if(CARTAS[S.her])h+=`<h3>Herencia</h3><p>${CARTAS[S.her].n}: ${lineas(herencia(S.her))}.</p>`;
 if(ps.length)h+=`<h3>Habilidades de antes</h3><p>${ps.map(k=>PERKS[k].n+(S.perks[k]>1?` ×${S.perks[k]}`:'')).join(', ')}.</p>`;return h}

/* ---------- herencia: la mitad de lo bueno de una carta, sin lo malo ---------- */
const herencia=k=>Object.fromEntries(Object.entries(CARTAS[k].m).filter(([x,v])=>buena(x,v)).map(([x,v])=>[x,['viaje','trapo','fz','regen'].includes(x)?Math.ceil(v/2):x=='vida'?Math.round(v/2):v/2]));
function legado(){if(S.diario)return;const l=Object.keys(S.cartas).sort((a,b)=>S.cartas[b]-S.cartas[a]);if(l.length>2)try{localStorage.setItem('cuadra-legado',JSON.stringify({l:l.slice(0,4),niv:S.niv-S.pnv}))}catch(e){}}
const leeLegado=()=>{try{const r=JSON.parse(localStorage.getItem('cuadra-legado'));return r?.l?.length?{...r,l:r.l.filter(k=>CARTAS[k])}:null}catch(e){return null}};
function dlgPersonaje(dif){const L=leeLegado();modal(`<h2>Nico, el vecino</h2><div style="display:grid;grid-template-columns:52px 1fr;gap:14px;align-items:center"><img src="${PJ.nico.u}" width="52" alt=""><p>Arrancás en nivel 0 con alguien que te acompaña. Cada nivel te da algo y te saca algo: vos elegís qué clase de sobreviviente termina siendo.</p></div>
 ${L?`<h3>Elegí una herencia</h3><p>Tu Nico anterior llegó a nivel ${L.niv}. Llevate la mitad de lo bueno de una de sus cartas, sin lo malo.</p><div class="cards">${L.l.map(k=>btn('empezar',`${dif}:nico:${k}`,`<h3>${CARTAS[k].n}</h3>${Object.entries(herencia(k)).map(([x,v])=>`<div>${linea(x,v)}</div>`).join('')}`)).join('')}</div>`:''}
 <div class="row">${btn('empezar',dif+':nico',L?'Empezar sin herencia':'Empezar',0,L?'':'go')}${btn('menu','','Volver')}</div>`)}

/* ---------- gente especial: llega, ayuda unos días y sigue viaje ---------- */
const HEROES={vero:['Vero','mecánica','obra','Mientras esté, torretas, generadores y lanzallamas cuestan 20% menos.'],beto:['Beto','cazador','guardia','Mientras esté, tenés 6% más de chance de daño triple.'],ines:['Inés','médica','salud','Mientras esté, los botiquines curan 80 en vez de 50.'],ramon:['Ramón','maestro mayor de obras','obra','Mientras esté, muros y puertas aguantan 35% más.'],lu:['Lu','corredora','saqueo','Mientras esté, tenés dos fuerzas más por día.'],tito:['Tito','sereno','guardia','Mientras esté, te deja una molotov cada mañana.']};
const HER0=PERSONAS.length;for(const k in HEROES){const[n,o,f]=HEROES[k];PERSONAS.push([n,o,f,k]);FIG.push(PJ[k].s);CARA.push(PJ[k].u)}
const esHeroe=g=>g.i>=HER0;
const persona0=nuevaPersona;nuevaPersona=function(hp){const lib=PERSONAS.map((_,i)=>i).filter(i=>i>=HER0&&!S.usados.includes(i)&&PERSONAS[i][3]!=S.per&&(PERSONAS[i][3]!='tito'||leerRec().racha>=RACHA_PJ));
 if(!S.diario&&S.n>1&&lib.length&&!S.gente.some(esHeroe)&&Math.random()<.4)return{i:lib[ent(0,lib.length-1)],hp:hp??70,ham:0,t:'descanso'};
 const u=S.usados,her=PERSONAS.map((_,i)=>i).filter(i=>i>=HER0);S.usados=[...new Set([...u,...her])];if(S.usados.length>=PERSONAS.length)S.usados=[...S.gente.map(g=>g.i),...her];const g=persona0(hp);S.usados=S.usados.length<u.length?S.usados.filter(i=>i<HER0||u.includes(i)):u;return g};
const suma0=suma;suma=function(g){const n=suma0(g);if(esHeroe(g))g.has=S.n+ent(5,8);return n};
const topaHp=()=>{for(const b of S.ed)b.hp=Math.min(b.hp,maxHP(b));S.fz=Math.min(S.fz??0,fzMax())};
const manana0=mananaGente;mananaGente=function(){const r=manana0();if(tiene('tito')&&(S.mol||0)<6){S.mol=(S.mol||0)+1;if(!soy('tito'))r.push('Tito te dejó una molotov armada.')}
 for(const g of S.gente.filter(esHeroe)){if(!(S.n>=g.has))continue;const n=P_(g)[0];if(anim(g)>75){g.has=S.n+4;r.push(`${n} pensaba irse, pero está a gusto y se queda unos días más.`);continue}
  S.gente.splice(S.gente.indexOf(g),1);if(S.comp==g.i)S.comp=null;if(S.ped?.i==g.i)S.ped=null;S.usados=S.usados.filter(i=>i!=g.i);const k=['b','c','m'][ent(0,2)],q=15+S.n*2;S.res[k]+=q;S.res.p+=1;r.push(`${n} siguió viaje. Te dejó ${q} de ${RES[k].toLowerCase()} y una pieza, y capaz que vuelve.`)}
 topaHp();return r};
const duelo0=duelo;duelo=function(g){duelo0(g);if(esHeroe(g))topaHp()};
const ficha0=fichaVinculo;fichaVinculo=function(g){return(esHeroe(g)?`<p style="grid-column:1/-1;color:var(--teal)">${HEROES[P_(g)[3]][3]} Piensa irse después de la noche ${g.has}, salvo que tenga el ánimo muy arriba.</p>`:'')+ficha0(g)};
