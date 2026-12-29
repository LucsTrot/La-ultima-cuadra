// Tutorial: una guía por pasos y pestañas que se abren en los primeros cuatro días.
// Vive en S.tut, así que las partidas viejas y el desafío diario no lo tienen.
let tutT=0,tutP='',tutSi=null,tutNace=false,tutVe='',tutMov=0,tutPos=null;
const tutListo=()=>{try{return localStorage.getItem('cuadra-tut')=='1'}catch(e){return false}};
const tut=()=>S&&S.tut&&!S.diario?S.tut:null,hizo=k=>!!tut()?.h[k];
const cuenta_=t=>S.ed.filter(b=>b.t==t).length;
// casillas sugeridas: alargan la fila del norte, y las púas quedan en las puntas
const CELDAS={muros:[[-5,-3],[-4,-3],[5,-3],[6,-3]],puas:[[-6,-3],[7,-3]]};

/* ---------- pestañas ---------- */
const ABRE={obra:()=>true,viaje:()=>S.n>1||hizo('talar')||S.viajes<viajesMax(),gente:()=>S.n>2||S.gente.length>0&&(S.n>1||hizo('volver')),arma:()=>S.n>1,nico:()=>S.niv>0,casa:()=>S.n>1,mis:()=>S.n>2,mapa:()=>S.n>3};
const abierta=k=>!tut()||!ABRE[k]||ABRE[k]();

/* ---------- pasos ---------- */
// si: cuándo corresponde. ok: cuándo se cumple. x: explicación que queda hasta tocar Entendido. sel: qué resaltar.
const en1=()=>modo=='dia'&&S.n==1,pes=k=>`#tabs [data-v=${k}]`;
const PASOS=[
 {id:'mover',si:en1,t:'Caminá',d:'Movete con W, A, S y D. Esta es tu casa: si la rompen, perdés.',ok:()=>tutMov>70},
 {id:'muros',si:en1,t:'Alargá el muro',d:()=>`Esta noche vienen por el norte. Elegí Muro de madera y poné cuatro en las casillas marcadas, arriba de la casa. Llevás ${lim(cuenta_('muro')-S.tut.m,0,4)} de 4.`,ok:()=>cuenta_('muro')>=S.tut.m+4||!puede(costoEd('muro')),sel:'#cont [data-v=muro]',cel:'muros'},
 {id:'puas',si:en1,t:'Poné púas en las puntas',d:()=>`Los zombies rodean los muros si pueden. Elegí Púas y poné dos donde van a doblar. Llevás ${Math.min(2,cuenta_('puas'))} de 2.`,ok:()=>cuenta_('puas')>1||!puede(costoEd('puas')),sel:'#cont [data-v=puas]',cel:'puas'},
 {id:'talar',si:en1,t:'Juntá algo del barrio',d:'Seguí la flecha, acercate y mantené E. Cada vez gasta una fuerza, y se recuperan a la mañana.',ok:()=>S.fz<fzMax(),nodo:1},
 {id:'salir',si:en1,t:'Salí a saquear',d:'Se abrió la pestaña Saqueo. Elegí un lugar y tocá Salir. Tenés dos salidas por día.',ok:()=>S.viajes<viajesMax(),sel:()=>pest=='viaje'?'#cont [data-a=salir]':pes('viaje')},
 {id:'cajas',si:()=>modo=='exped',t:'Abrí una caja',d:'Acercate y mantené E. Los zombies de acá duermen: los tiros los despiertan, pero con F pegás sin hacer ruido.',ok:()=>W.cofres?.some(c=>c.ab)},
 {id:'rescate',si:()=>modo=='exped'&&W.cautivo&&!W.cautivo.ya,t:'Hay alguien pidiendo ayuda',d:'Cuando te acercás se lee «¡Acá!». Mantené E a su lado y volvé con esa persona a la camioneta.',ok:()=>W.cautivo?.ya},
 {id:'volver',si:()=>modo=='exped',t:'Volvé a tiempo',d:'Juntá lo que puedas. Cuando el reloj de arriba llega a cero, viene una horda. La flecha celeste marca la camioneta: subís con E.',ok:()=>false},
 {id:'gente',si:()=>modo=='dia'&&S.gente.length&&abierta('gente'),t:'Dale una tarea a tu gente',d:'Abrí la pestaña Gente y elegí qué hace cada uno.',ok:()=>pest=='gente',x:'Guardia dispara desde el techo, Reparar arregla de noche y Huerta trae comida. Cada persona come una ración por noche: si falta, se debilita y al final se va.',sel:pes('gente')},
 {id:'anochecer',si:en1,t:'Cuando quieras, que caiga la noche',d:()=>`Esta noche se comen ${comidaNoche()} de comida, y si falta arrancás más débil. Podés salir otra vez, construir más o empezar ya.`,ok:()=>false,sel:'#pie [data-a=noche]'},
 {id:'tiros',si:()=>modo=='noche'&&noche.ol==0,t:'Ya vienen',d:'Las flechas rojas marcan por dónde. Apuntá con el mouse, disparás con clic y recargás con R. La pistola tiene balas infinitas.',ok:()=>false},
 {id:'aguantar',si:()=>modo=='noche'&&noche.tregua<=0,t:'Que no lleguen a la casa',d:'Con E reparás lo roto que tengas cerca, con Q usás un botiquín y con Espacio esquivás.',ok:()=>false,dur:14},
 {id:'tregua',si:()=>modo=='noche'&&noche.ol>0&&noche.tregua>0,t:'Tregua',d:'Unos segundos para reparar y construir. Con Enter viene la próxima oleada.',ok:()=>false,dur:12},
 {id:'armas',si:()=>modo=='dia'&&S.n>1,t:'Mirá tus armas',d:'Hoy se abren pestañas nuevas. Empezá por Armas.',ok:()=>pest=='arma',x:'La escopeta es buena primera compra. Las molotov se tiran con G, y el arma de mano se usa con F. Los accesorios pueden esperar unos días.',sel:pes('arma')},
 {id:'casa',si:()=>modo=='dia'&&S.n>1,t:'Hacé crecer la casa',d:'Ahora abrí la pestaña Casa.',ok:()=>pest=='casa',x:'Ampliarla la hace más resistente y habilita construcciones y armas nuevas. Es la mejora más importante: guardá materiales para eso. Acá también reparás todo junto.',sel:pes('casa')},
 {id:'comida',si:()=>modo=='dia'&&S.n>1,t:'Cuidá la comida',d:'Una huerta da 2 de comida cada mañana, y el kiosco y el supermercado casi siempre tienen.',ok:()=>false,x:1},
 {id:'mis',si:()=>modo=='dia'&&S.n>2,t:'Hay misiones',d:'Se abrió la última pestaña: Misiones.',ok:()=>pest=='mis',x:'El encargo cambia cada día y paga con materiales. Las misiones grandes dan un beneficio para siempre, y podés llevar dos a la vez.',sel:pes('mis')},
 {id:'noches',si:()=>modo=='dia'&&S.n>2,t:'Las noches cambian',d:'Abajo del panel siempre dice qué tiene de especial la noche y por qué lado vienen. Miralo antes de construir.',ok:()=>false,x:1,sel:'#pie p'},
 {id:'cuadra',si:()=>modo=='dia'&&S.n>3,t:'La cuadra también es tuya',d:'Volvé a la pestaña Casa y bajá: aparecieron las casas abandonadas.',ok:()=>pest=='casa',x:'Limpiar una gasta una salida. Después elegís qué armar ahí, pero vas a tener que defenderla. Con esto ya sabés todo.',sel:pes('casa'),fin:1}
];
const txt_=v=>typeof v=='function'?v():v;
const pasoTut=()=>tut()&&!pausa&&$('modal').hidden?PASOS.find(p=>!S.tut.h[p.id]&&p.si()):null;
function hecho(p){S.tut.h[p.id]=1;delete S.tut.v;if(p.fin){finTut();aviso('Tutorial terminado','De acá en más, la cuadra depende de vos.')}if(modo=='dia')guardar();ui()}
function finTut(){delete S.tut;try{localStorage.setItem('cuadra-tut','1')}catch(e){}}
function tutTick(){
 const g=$('guia');
 if(tut()){if(tutPos&&modo=='dia')tutMov+=Math.min(5,Math.hypot(J.x-tutPos[0],J.y-tutPos[1]));tutPos=[J.x,J.y]}
 let p=pasoTut();
 if(p&&p.id!=tutP){tutP=p.id;tutT=tiempo}if(p?.dur&&tiempo-tutT>p.dur){hecho(p);p=pasoTut()} // de noche se corre solo para no tapar
 if(p&&S.tut.v!=p.id&&p.ok()){if(p.x){S.tut.v=p.id;ui()}else{hecho(p);son('item');p=pasoTut()}}
 const leer_=p&&(p.x===1||S.tut.v==p.id),h=p?`<h3>${p.t}</h3><p>${leer_&&p.x!==1?p.x:txt_(p.d)}</p><div class="row">${leer_?btn('tutok','','Entendido',0,'go'):''}${btn('tutfin','','Saltar tutorial')}</div>`:'';
 if(h!=tutVe){tutVe=h;g.innerHTML=h;g.hidden=!h;resalta(p)}}
function resalta(p){document.querySelectorAll('.guiar').forEach(e=>e.classList.remove('guiar'));if(!p||S.tut.v==p.id)return;const s=txt_(p.sel);if(s)document.querySelector(s)?.classList.add('guiar')}

/* ---------- en el mapa ---------- */
const vista0=obraVista;obraVista=function(){vista0();if(modo!='dia')return;const p=pasoTut();if(!p)return;
 const bri=calmo?1:.55+.45*Math.sin(tiempo*5);
 if(p.cel)for(const[a,b]of CELDAS[p.cel]){const x=CX+a,y=CY+b;if(baseW.grid[y*BW+x]||baseW.sol[y*BW+x])continue;cx.globalAlpha=bri;cx.fillStyle='#f0cf6a55';cx.fillRect(x*T,y*T,T,T);cx.strokeStyle='#f0cf6a';cx.lineWidth=1;cx.strokeRect(x*T+.5,y*T+.5,15,15);cx.globalAlpha=1}
 if(p.nodo){let m=null,d=1e9;for(const n of W.nodos){if(n.lote||n.k=='ruina'||n.u>=NODO[n.k].u)continue;const q=Math.hypot((n.x+n.tw/2)*T-J.x,(n.y+.5)*T-J.y);if(q<d){d=q;m=n}}if(!m)return;
  const x=(m.x+m.tw/2)*T,y=m.y*T-22,a=Math.atan2(y+22-J.y,x-J.x); // una sobre el árbol y otra al lado tuyo, que nunca queda tapada
  flecha(x,y+(calmo?0:Math.sin(tiempo*5)*3),Math.PI/2,'#f0cf6a');if(d>40)flecha(J.x+Math.cos(a)*26,J.y-3+Math.sin(a)*26,a,'#f0cf6a')}};

/* ---------- enganches ---------- */
const nueva0=nueva;nueva=function(d){const s=nueva0(d);if(tutNace)s.tut={h:{},m:s.ed.filter(b=>b.t=='muro').length};return s};
const empezar0=empezar;empezar=function(...a){tutNace=!!tutSi;tutMov=0;tutPos=null;try{empezar0(...a)}finally{tutNace=false}};
const ui0=ui;ui=function(){if(S&&modo!='menu'&&!abierta(pest))pest='obra';ui0();if(!tut()||$('panel').hidden)return;
 for(const b of document.querySelectorAll('#tabs [data-v]'))if(!abierta(b.dataset.v))b.remove();
 if(pest=='obra'&&S.n<3)for(const b of document.querySelectorAll('#cont .it[data-a=obra]:disabled'))b.remove();
 if(pest=='obra'&&S.n==1)document.querySelector('#cont>p')?.remove();
 resalta(pasoTut())};
const lotes0=panelLotes;panelLotes=()=>tut()&&S.n<4?'':lotes0();
const parte0=parte;parte=function(...a){parte0(...a);if(tut()&&!hizo('volver')&&exped)exped.t+=40}; // más aire para leer en la primera salida
const vuelve0=vuelve;vuelve=function(m){if(tut())S.tut.h.volver=S.tut.h.cajas=S.tut.h.rescate=S.tut.h.salir=1;return vuelve0(m)};
const noche0=empiezaNoche;empiezaNoche=function(){noche0();if(tut()&&S.n==1&&modo=='noche')noche.tregua=Math.max(noche.tregua,14)};ACC.noche=()=>empiezaNoche();
const evento0=dlgEvento;dlgEvento=function(){evento0();if(tut()&&!hizo('evento')){S.tut.h.evento=1;document.querySelector('#modal .ops')?.insertAdjacentHTML('beforebegin','<p style="color:var(--teal)">Desde hoy, algunas mañanas traen una decisión. Lo que elijas puede volver días después.</p>')}};
const pj0=dlgPersonaje,txtTut=()=>tutSi?'Tutorial: sí':'Tutorial: no';
dlgPersonaje=function(d){pj0(d);tutSi??=!tutListo()&&leerRec().mejor<3;document.querySelector('#modal .row')?.insertAdjacentHTML('afterbegin',btn('tutsi','',txtTut()))};
Object.assign(ACC,{tutsi:()=>{tutSi=!tutSi;const b=document.querySelector('[data-a=tutsi]');if(b)b.textContent=txtTut()},
 tutok:()=>{const p=pasoTut();if(p)hecho(p)},tutfin:()=>{if(tut()){finTut();if(modo=='dia')guardar();ui();aviso('Tutorial salteado','Ya tenés todas las pestañas abiertas.')}}});
const vivo0=vivo;vivo=function(f){vivo0(f);if(!f)tutTick()};

if(window.claude?.hot?.ready)window.claude.hot.ready(arranca);else arranca(window.claude?.hot?.data);
