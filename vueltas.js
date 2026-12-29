// Vueltas: niveles de peligro que se acumulan, orden de zonas y reglas distintas en cada partida, y la colección entre partidas.
const leerLog=()=>{let r;try{r=JSON.parse(localStorage.getItem('cuadra-logros'))}catch(e){}return{pel:0,uni:[],fin:[],...r}};
function anotaLog(k,v){const L=leerLog();if(k=='pel')L.pel=Math.max(L.pel,v);else if(!L[k].includes(v))L[k].push(v);else return false;try{localStorage.setItem('cuadra-logros',JSON.stringify(L))}catch(e){}return true}

/* ---------- peligro ---------- */
const PELIGRO=['Vienen 15% más zombies.','Uno de cada diez sabe abrir puertas.','Las cajas traen 20% menos.','Las treguas duran la mitad.','En las noches de jefe viene uno más.','Aparecen zombies de élite, con el doble de vida.','Los botiquines curan 30% menos.','Tu casa aguanta 20% menos.','Algunos se vuelven a levantar.','La última noche vienen todos los jefes juntos.'];
const pel=n=>S&&!S.diario&&(S.pel||0)>=n?1:0;
let pelEl=null;
const pelHtml=()=>`<h3>Peligro</h3><div class="pel">${btn('pel',-1,'−',pelEl<1)}<b>${pelEl?'Nivel '+pelEl:'Sin peligro'}</b>${btn('pel',1,'+',pelEl>=Math.min(10,leerLog().pel))}</div><p>${pelEl?PELIGRO.slice(0,pelEl).join(' ')+` Ganás ${pelEl*8}% más de experiencia.`:'Cada rescate abre un nivel más. Las reglas se acumulan.'}</p>`;
const pjV=dlgPersonaje;dlgPersonaje=function(d){pjV(d);const m=Math.min(10,leerLog().pel);if(!m){pelEl=0;return}pelEl=Math.min(pelEl??m,m);const f=[...document.querySelectorAll('#modal .row')].pop();f?.insertAdjacentHTML('beforebegin',`<div id="pel">${pelHtml()}</div>`)};
const txtPel=()=>S.pel?`<h3>Peligro ${S.pel}</h3><p>${PELIGRO.slice(0,S.pel).join(' ')}</p>`:'';

/* ---------- una regla por zona ---------- */
const REGLAS={
 horda:{n:'Hormiguero',d:'25% más zombies y 35% más de botín.'},
 duros:{n:'Pocos pero duros',d:'Vienen un tercio menos, con 50% más de vida.'},
 temporal:{n:'Temporal',d:'Llueve todos los días.'},
 cerrada:{n:'Niebla cerrada',d:'Las noches comunes son todas de niebla.'},
 corredores:{n:'Zona de corredores',d:'Las noches comunes son todas de estampida.'},
 luna:{n:'Luna roja fija',d:'Las noches comunes son todas de luna roja.'},
 depositos:{n:'Depósitos llenos',d:'50% más de botín, y la horda llega antes.'},
 jefes:{n:'Territorio de jefes',d:'La tercera noche también viene un jefe.'}};
const reglaZ=()=>S&&!S.diario?S.gz?.[zonaAct()]:null;
const masZ=()=>(pel(1)?1.15:1)*({horda:1.25,duros:.67}[reglaZ()]||1),masBotin=()=>(pel(3)?.8:1)*({horda:1.35,depositos:1.5}[reglaZ()]||1);
const modZona=()=>({cerrada:'niebla',corredores:'corrida',luna:'luna'})[reglaZ()];
const esJefe=n=>n%5==0||reglaZ()=='jefes'&&n-(S.zd||1)==2;
const txtRegla=z=>{const R_=REGLAS[S.gz?.[z]];return R_?`<p><b>Regla de esta partida en ${conEl(ZONAS[z].n)}: ${R_.n.toLowerCase()}.</b> ${R_.d}</p>`:''};
const mezcla=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=ent(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};
function sorteaReglas(zonas){const r=mezcla(Object.keys(REGLAS)),g={};for(const z of zonas)g[z]=r.pop();return g}
let naceV=false;const nuevaV=nueva;nueva=function(d){const s=nuevaV(d);if(naceV){s.pel=pelEl||0;const vet=s.pel>0||leerRec().mejor>5;s.orden=vet?['barrio',...mezcla(['centro','puerto','campo']),'militar']:ORDEN.slice();s.gz=vet?sorteaReglas(s.orden.slice(1)):{}}return s};
const empezarV=empezar;empezar=function(...a){naceV=true;try{empezarV(...a)}finally{naceV=false}if(S&&!S.diario){const q=leerLog().uni.length;if(q){S.res.p+=q;guardar();ui()}}};
const migraV=migraExtras;migraExtras=function(){migraV();S.pel??=0;if(!S.gz){const o=ordenZ();S.gz=S.diario?{}:sorteaReglas(o.slice(o.indexOf(zonaAct())+1))}if(S.final&&!S.diario)anotaLog('pel',Math.min(10,S.pel+1));S.chp=Math.min(S.chp,casaMax())};
const diaV=diaNuevo;diaNuevo=function(){const a=S.diaMapa;diaV();if(a!=S.n&&reglaZ()=='temporal')S.clima='lluvia'};

/* ---------- élites, puertas y los que se levantan ---------- */
const creaV=creaZ;creaZ=function(t,x,y,dor){creaV(t,x,y,dor);const z=zs[zs.length-1],D=ZOMB[t];if(z&&pel(10)&&noche?.mod=='final'&&D.jefe&&t!='general')z.hp=z.mx*=.55;if(!z||S.diario||D.jefe||D.hum||t=='nido')return;
 if(reglaZ()=='duros')z.hp=z.mx*=1.5;if(pel(2)&&z.q=='z'&&Math.random()<.1)z.q='a';if(pel(6)&&Math.random()<.07){z.el=1;z.hp=z.mx*=2;z.sp*=1.2}};
const danaV=daña;daña=function(z,d,o={}){const f=z.fin;danaV(z,d,o);if(z.fin&&!f&&!S.diario)alMorir(z,o)};
function alMorir(z,o){const D=ZOMB[z.t];
 if(pel(9)&&noche&&!noche.heli&&!z.rv&&!D.jefe&&!D.hum&&!['nido','brasa','gordo'].includes(z.t)&&Math.random()<.16&&zs.length<100){creaZ(z.t,z.x,z.y);const q=zs[zs.length-1];q.rv=1;q.hp=q.mx*.45;q.mar=tiempo+2.4;for(let i=0;i<8;i++)fx.push({x:z.x+azar(-6,6),y:z.y+4,vx:0,vy:azar(-40,-10),t:.6,c:'#8fae3c',s:2})}
 if(D.jefe&&noche)sueltaUni(z);if(S.cur=='guardian'&&o.j&&!o.mel&&!J.muerto)J.hp=Math.min(vidaMax(),J.hp+2);
 if(D.hum)murioHum(z)}

/* ---------- colección ---------- */
function dlgColec(){const L=leerLog(),us=Object.keys(ARMAS).filter(k=>ARMAS[k].uni);
 modal(`<h2>Colección</h2><p>Queda entre partidas. Cada arma única que hayas encontrado te da una pieza más al empezar.</p><h3>Armas únicas: ${L.uni.length} de ${us.length}</h3><div class="cards">${us.map(k=>{const t=L.uni.includes(k);return`<div class="it" style="grid-template-columns:1fr"><h3>${t?ARMAS[k].n:'Sin encontrar'}</h3><p>${t?ARMAS[k].d:'La deja '+({coloso:'el Coloso',llamador:'el Llamador',apagador:'el Apagador',general:'el General'})[ARMAS[k].de]+'.'}</p></div>`}).join('')}</div>
 <h3>Finales: ${L.fin.length} de ${Object.keys(FINALES).length}</h3>${Object.entries(FINALES).map(([k,F])=>`<p>${L.fin.includes(k)?`<b>${F.n}</b>`:`Sin ver. ${F.pista}`}</p>`).join('')}<h3>Peligro</h3><p>${L.pel?`Abriste hasta el nivel ${Math.min(10,L.pel)} de 10.`:'Se abre con tu primer rescate.'}</p><div class="row">${btn('menu','','Volver',0,'go')}</div>`)}
Object.assign(ACC,{pel:v=>{pelEl=lim(pelEl+ +v,0,Math.min(10,leerLog().pel));$('pel').innerHTML=pelHtml()},colec:dlgColec});
