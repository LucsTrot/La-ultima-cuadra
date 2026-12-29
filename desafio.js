// Desafío diario: una noche, cinco oleadas, puntaje por cómo terminás y premio para la partida principal.
const OLAS_N=5,DES_NOCHE=8,OLA_PESO=[22,34,46,56,60],BALAS_TOPE=250,RACHA_PJ=3;
const nomNoche=()=>noche?.asalto?'Asalto':S.diario?'Desafío':`Noche ${S.n}`;
const GIROS={lluvia:{n:'Diluvio',d:'Llueve toda la noche: el fuego dura menos.'},horda:{n:'Horda doble',d:'Vienen 30% más de zombies, pero arrancás con 40% más de materiales.'},manos:{n:'A mano',d:'No se pueden construir torretas. Tus armas pegan 30% más.'},vecinos:{n:'Casa llena',d:'Arrancás con dos personas a cargo.'}};
// tema de las oleadas 2, 3 y 4; la 1 es común y en la 5 llega un jefe
const TEMAS={corren:{n:'estampida',l:['corredor']},pesan:{n:'pesados',l:['gordo','blindado']},escupen:{n:'escupidores',l:['escupidor']},saltan:{n:'saltadores',l:['saltador']},zona:{n:'los de la zona',l:null}};
function reglas(f){const r=mul(hashS('uno'+f)),de=l=>l[r()*l.length|0],per='nico',giro=de(Object.keys(GIROS)),zn=de(ORDEN),jefe=de(['coloso','llamador','apagador']),t=Object.keys(TEMAS).filter(k=>k!='zona'||zn!='barrio'),temas=[];while(temas.length<3)temas.push(t.splice(r()*t.length|0,1)[0]);const cs=Object.keys(CARTAS).filter(k=>!CARTAS[k].dia),cartas=[];while(cartas.length<3)cartas.push(cs.splice(r()*cs.length|0,1)[0]);return{per,giro,zn,jefe,temas,cartas}}
const olaPeso=o=>OLA_PESO[o-1]*(giro('horda')?1.3:giro('manos')?.68:1);
const temaDe=o=>TEMAS[reglas(S.diario).temas[o-2]];
const olaNombre=o=>o==1?'los primeros':o==OLAS_N?ZOMB[reglas(S.diario).jefe].n.toLowerCase():temaDe(o).n;
function olaTipo(o){const t=temaDe(o);if(!t||Math.random()>.65)return tipoAzar(S.n);const l=t.l||Object.keys(ZOMB).filter(k=>ZOMB[k].w&&ZOMB[k].zona==zonaAct());return l[ent(0,l.length-1)]}

function empezarDes(){const f=hoy(),R_=reglas(f);S=nueva('normal');Object.assign(S,{diario:f,desv:2,giro:R_.giro,per:R_.per,zn:R_.zn,n:DES_NOCHE,zd:DES_NOCHE,evdia:DES_NOCHE,diaMapa:DES_NOCHE,lv:3,chp:CASA[3].hp,enc:{ok:1,t:'casa',pr:{}},cartas:Object.fromEntries(R_.cartas.map(k=>[k,1]))});migra();
 const k=giro('horda')?1.4:1;Object.assign(S.res,{m:Math.round(380*k),c:Math.round(420*k),f:12,b:400,med:3,p:8});S.w={pistola:3,escopeta:2,subfusil:3};S.mag={pistola:12,escopeta:6,subfusil:32};S.cur='subfusil';S.mel=1;S.mol=2;S.viajes=0;S.clima=giro('lluvia')?'lluvia':'seco';
 S.fz=fzMax();
 conSemilla('ini',()=>{for(let i=0;i<(giro('vecinos')?2:0)+1;i++)suma(nuevaPersona(85))});S.g0=S.gente.length;for(const b of S.ed)b.hp=maxHP(b);guardar();entra(S)}

/* ---------- puntaje y premio ---------- */
function cuenta(gano){const ol=gano?OLAS_N:Math.max(0,(noche?.ol||1)-1),l=[['Oleadas superadas',`${ol} de ${OLAS_N}`,ol*600],['Zombies',S.kills,S.kills*8]];let e=0;
 if(gano){const casa=lim(S.chp/casaMax(),0,1),vos=J.muerto?0:lim(J.hp/vidaMax(),0,1),b=Math.min(BALAS_TOPE,S.res.b),med=Math.min(4,S.res.med);
  l.push(['Casa',Math.round(casa*100)+'%',Math.round(casa*2000)],['Tu vida',Math.round(vos*100)+'%',Math.round(vos*1500)],['Balas que sobraron',S.res.b,b*4],['Botiquines que sobraron',S.res.med,med*300]);if(S.g0)l.push(['Gente con vida',`${S.gente.length} de ${S.g0}`,S.gente.length*300]);
  e=casa*.4+vos*.3+b/BALAS_TOPE*.15+med/4*.15}
 if(S.pen)l.push(['Volviste a empezar la noche',S.pen,-500*S.pen]);return{ol,l,e,p:Math.max(0,l.reduce((a,x)=>a+x[2],0))}}
const MEDALLA=(gano,e)=>!gano?'':e>.75?'Oro':e>.45?'Plata':'Bronce';
function premioDe(c,gano){const k=gano?1+c.e:.6,r={m:Math.round(9*c.ol*k),c:Math.round(9*c.ol*k),b:Math.round(12*c.ol*k)};if(!c.ol)r.m=r.c=r.b=5;if(gano){r.p=1+Math.round(4*c.e);r.med=c.e>.75?2:1}return r}
const leePremio=()=>{try{return JSON.parse(localStorage.getItem('cuadra-premio'))}catch(e){return null}};
function sumaPremio(r){const a=leePremio()||{};for(const k in r)a[k]=(a[k]||0)+r[k];try{localStorage.setItem('cuadra-premio',JSON.stringify(a))}catch(e){}}
const listaRes=r=>Object.entries(r).filter(([k,v])=>RES[k]&&v>0).map(([k,v])=>ic(k,' '+v)).join('  ');
function rachaDe(t,f){let n=0;const[a,m,d]=f.split('-').map(Number);for(let i=0;;i++){const x=new Date(a,m-1,d-i),k=`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;if(!t[k])return n;n++}}
function rachaHoy(){const t=leeDes(),f=hoy();if(t[f])return rachaDe(t,f);const[a,m,d]=f.split('-').map(Number),x=new Date(a,m-1,d-1);return rachaDe(t,`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`)}
const diasTxt=n=>`${n} ${n==1?'día seguido':'días seguidos'}`;
const textoRes=(f,d)=>`La última cuadra, desafío del ${lindo(f)}: ${d.p} puntos, ${d.no} de ${OLAS_N} oleadas y ${d.z} zombies${d.md?`. Medalla de ${d.md.toLowerCase()}`:''}.`;

async function finDesafio(gano){if(S.cerrado)return;const f=S.diario;if(gano)for(const i of its)if(!i.fin)S.res[i.k]+=i.n;its=[];bs=[];S.res.med=Math.min(TOPE_MED,S.res.med);
 const c=cuenta(gano),md=MEDALLA(gano,c.e),pr=premioDe(c,gano),d={a:apodo()||'Anónimo',p:c.p,no:c.ol,z:S.kills,md};S.cerrado=1;
 const t=leeDes(),ya=!!t[f];if(!ya){t[f]=d;try{for(const k of Object.keys(t).sort().slice(0,-30))delete t[k];localStorage.setItem('cuadra-des2',JSON.stringify(t))}catch(e){}sumaPremio(pr)}try{localStorage.removeItem('cuadra-dia')}catch(e){}
 const ra=rachaDe(t,f),r=leerRec(),nuevo=!(r.racha>=RACHA_PJ)&&ra>=RACHA_PJ;r.racha=Math.max(r.racha||0,ra);try{localStorage.setItem('cuadra-rec',JSON.stringify(r))}catch(e){}
 modo='fin';if(gano)son('gana');ui();
 modal(`<h2>${gano?`¡Aguantaste! Medalla de ${md.toLowerCase()}`:`La casa cayó en la oleada ${c.ol+1}`}</h2><p style="font-size:34px">${c.p} puntos</p>
 <table class="cta">${c.l.map(([n,v,p])=>`<tr><td>${n}</td><td>${v}</td><td>${p>0?'+':''}${p}</td></tr>`).join('')}</table>
 ${ya?'<p>Ya habías cobrado el premio de hoy.</p>':`<h3>Tu premio</h3><p>${listaRes(pr)}</p><p>Te espera en tu partida principal: lo cobrás al empezar el próximo día.</p>`}
 <p>${nuevo?'<b>Tito, el sereno, ya puede aparecer en tus partidas.</b>':`Racha: ${diasTxt(ra)}.${r.racha>=RACHA_PJ?'':` Con ${RACHA_PJ}, Tito, el sereno, empieza a aparecer en tus partidas.`}`}</p>
 <p id="subio">Guardando…</p><div class="row">${btn('copiar',f,'Copiar mi resultado',0,'go')}${btn('menu','','Ir al menú')}</div><h3>Tabla del día</h3><div id="tabla"></div>`);
 let ok=false;try{ok=await subePuntaje(f,d)}catch(e){}if($('subio'))$('subio').textContent=ok?'Quedó guardado en la tabla.':enClaude()?'No se pudo guardar en la tabla compartida. Tu resultado quedó en este navegador y lo podés copiar.':'Tu resultado quedó guardado en este navegador.';pintaTabla(f)}

function dlgDesafio(){const f=hoy(),r=reglas(f),d=leeDes()[f],g=guardaDia(),ra=rachaHoy();modal(`<h2>Desafío del ${lindo(f)}</h2><p>Una sola noche de ${OLAS_N} oleadas, cada una peor que la anterior. A todos les toca lo mismo y se juega una vez por día. Primero construís con lo que te dan, sin límite de tiempo.</p>
 <p><img src="${PJ[r.per].u}" width="42" alt=""> <b>Nico viene con tres cartas:</b> ${r.cartas.map(k=>`${CARTAS[k].n} (${lineas(CARTAS[k].m)})`).join('; ')}.</p><p><b>${ZONAS[r.zn].n}.</b> ${ZONAS[r.zn].d}</p><p><b>${GIROS[r.giro].n}.</b> ${GIROS[r.giro].d}</p><p><b>Oleadas:</b> los primeros, ${r.temas.map(k=>TEMAS[k].n).join(', ')} y ${ZOMB[r.jefe].n.toLowerCase()}.</p>
 <p><b>Puntaje y premio:</b> cuentan las oleadas y los zombies. Si aguantás las cinco, también cómo queda la casa, tu vida, las balas y los botiquines que te sobren. El premio va a tu partida principal.</p><p>Racha: ${diasTxt(ra)}.${leerRec().racha>=RACHA_PJ?'':` Con ${RACHA_PJ}, Tito, el sereno, empieza a aparecer en tus partidas.`}</p>
 ${d?`<p><b>Ya lo jugaste: ${d.p} puntos.</b> Mañana hay otro.</p>`:`<label for="apodo">${enClaude()?'Tu apodo en la tabla':'Tu apodo'}</label><input id="apodo" maxlength="16" autocomplete="off" value="${esc_(apodo())}" placeholder="Anónimo">`}
 <div class="row">${d?btn('copiar',f,'Copiar mi resultado',0,'go'):btn('jugardes','',g?'Seguir':'Jugar',0,'go')}${btn('menu','','Volver')}</div><h3>Tabla de hoy</h3><div id="tabla"><p>Cargando…</p></div>`);
 $('apodo')?.addEventListener('input',e=>{try{localStorage.setItem('cuadra-apodo',e.target.value.trim())}catch(x){}});pintaTabla(f)}

/* ---------- cobro en la partida principal ---------- */
const abre2=abreDia;abreDia=function(){abre2();if(S.diario){aviso('Preparate','Construí y mejorá con lo que tenés. Después, que caiga la noche.');return}
 const r=leePremio();if(!r||S.tut&&S.n<5)return;for(const k in r)if(RES[k])S.res[k]+=r[k];try{localStorage.removeItem('cuadra-premio')}catch(e){}guardar();ui();pausa=true;modal(`<h2>Llegó el cajón del desafío</h2><p>Lo que ganaste ya está en tu casa: ${listaRes(r)}.</p><div class="row">${btn('volver','','Guardarlo',0,'go')}</div>`)};
const crea3=creaZ;creaZ=function(t,x,y,dor){crea3(t,x,y,dor);if(S.diario&&ZOMB[t].jefe){const z=zs[zs.length-1];z.hp=z.mx*=.55}}; // el jefe llega más liviano que en la partida larga
