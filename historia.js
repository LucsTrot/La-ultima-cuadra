// La historia: Mora en la radio, una pista y una decisión por zona, y cuatro finales.
const PISTAS={
 barrio:{lug:'comisaria',n:'El parte policial',d:'"Se ordena cerrar la ciudad por enfermedad." La fecha es de dos días antes del primer caso. Alguien ya sabía.'},
 centro:{lug:'subte',n:'El grabador del andén',d:'"Soy la doctora Sosa. Dejé los trenes en automático para que limpien los túneles. Me llevo las muestras. Si el General me encuentra, no va a haber cura para nadie."'},
 puerto:{lug:'barco',n:'El manifiesto de carga',d:'Cuarenta contenedores marcados L-9. Origen: laboratorio de la base militar. Firma: General Ibarra. Destino tachado.'},
 campo:{lug:'estancia',n:'El cuaderno de Sosa',d:'"Ibarra fue el primero en contagiarse y lo oculta. Su sangre es la única que no cambió. Sin una muestra suya, todo esto no sirve."'},
 militar:{lug:'laboratorio',n:'La orden 14',d:'"Cuando despegue el último helicóptero, se bombardea la ciudad con todo lo que quede adentro." Hace falta un código para frenarla.'}};
const hayPista=k=>!S.diario&&!S.tut&&!S.pis?.[zonaAct()]&&PISTAS[zonaAct()].lug==k&&(zonaAct()!='barrio'||S.n>3);
const nPis=()=>Object.keys(S.pis||{}).length;
const migraH=migraExtras;migraExtras=function(){migraH();S.pis??={};S.his??={}};
const zonaH=armaZona;armaZona=function(){zonaH();const k=PISTAS[zonaAct()].lug;if(S.pis&&hayPista(k)&&!S.zona.l.some(z=>z.k==k))S.zona.l.unshift({k,c:'normal'})};
const avanzaH=avanza;avanza=function(t,x){avanzaH(t,x);if(t!='caja'||!exped||exped.lote!=null||!hayPista(exped.k)||W.cofres.filter(c=>c.ab).length<2)return;const z=zonaAct(),P=PISTAS[z];S.pis[z]=1;son('gana');for(const k in K)K[k]=false;pausa=true;modal(`<h2>${P.n}</h2><p>${P.d}</p><p>Pista ${nPis()} de 5. La podés volver a leer en Misiones.</p><div class="row">${btn('volver','','Guardarla',0,'go')}</div>`)};

/* ---------- decisiones ---------- */
Object.assign(EVENTOS,{
 h_barrio:{pend:1,n:'Mora, en la radio',d:'La radio de la cocina se prende sola. "Acá Mora, desde la torre de la base. Te veo las luces. Hay helicópteros, pero no me dejan decir dónde. Buscá en la comisaría: ahí empezó la mentira."',ops:[
  {t:'Preguntarle qué necesita',f:()=>{S.his.mora=1;da({b:20});return'"Que alguien llegue con la verdad." Te dice dónde hay un bolso escondido: 20 balas.'}},
  {t:'Pedirle provisiones',f:()=>{da({f:3,med:1});return'Suspira. Te marca una heladera con 3 de comida y un botiquín, y corta.'}}]},
 h_centro:{pend:1,n:'La doctora Sosa',d:'Una mujer de guardapolvo golpea la puerta de atrás. "Soy Sosa. Trabajé en esto. Necesito esconderme, y que nadie avise por radio." Por la frecuencia militar ofrecen recompensa por ella.',ops:[
  {t:'Esconderla en tu casa',c:{f:4},f:()=>{S.his.sosa=1;return'Arma un laboratorio en el lavadero. "Si conseguimos sangre del primer infectado, hay cura." Viaja con vos desde ahora.'}},
  {t:'Darle algo y que siga',c:{med:1},f:()=>'Agradece y se pierde entre los edificios. Ojalá llegue.'},
  {t:'Entregarla por la recompensa',f:()=>{S.his.traicion=1;da({b:70,p:4});animaTodos(-15);return'Una patrulla se la lleva y te deja 70 balas y 4 piezas. En tu casa nadie te habla en todo el día.'}}]},
 h_puerto:{pend:1,n:'Las familias del muelle',d:'Hay veinte personas en un barco pesquero, sin combustible. Con unos repuestos podrían salir al río.',ops:[
  {t:'Arreglarles el motor',c:{c:50,p:3},f:()=>{S.his.familias=1;animaTodos(12);return'El motor arranca a la tercera. Los chicos saludan desde la popa hasta que se pierden de vista.'}},
  {t:'Decirles que no podés',f:()=>'No protestan. Se quedan mirando el agua.'},
  {t:'Llevarte lo que tienen',f:()=>{S.his.robo=1;da({f:6,m:30});animaTodos(-15);return'Nadie se resiste. Volvés con 6 de comida y 30 de madera, y nadie en tu casa quiere tocarlas.'}}]},
 h_campo:{pend:1,n:'Un desertor',d:'Un soldado herido se esconde en el granero. "Yo cargaba los códigos de la orden 14. Curame y te los doy. Si despega el último helicóptero, bombardean todo."',ops:[
  {t:'Curarlo',c:{med:2},f:()=>{S.his.codigo=1;return'Te escribe ocho números en la mano. "Desde la torre de Mora se puede cancelar."'}},
  {t:'Sacarle las balas y dejarlo',f:()=>{da({b:45});return'Tenía 45 balas. No te pide nada más.'}},
  {t:'Dejarlo descansar',f:()=>'A la mañana siguiente ya no está.'}]},
 h_militar:{pend:1,n:'El General Ibarra',d:'Una voz áspera, con pausas raras, entra en la frecuencia. "Sé que estás ahí. Te saco hoy mismo. A vos, sin nadie más. Los demás se quedan." Mora dice por lo bajo que no aceptes.',ops:[
  {t:'Aceptar el trato',f:()=>{S.his.trato=1;return'Hacés el bolso sin prender la luz. Afuera ya se escuchan las aspas.'}},
  {t:'Mandarlo a pasear',f:()=>{animaTodos(15);return'"Entonces voy a ir yo", dice, y corta. En tu casa te abrazan.'}}]}});
function eventoHist(){const z=zonaAct(),h='h_'+z;if(S.his[h]||S.final||S.tut&&S.n<4)return null;if(nochesAca()<(z=='barrio'||z=='militar'?3:1))return null;S.his[h]=1;return h}
const eligeH=eligeEvento;eligeEvento=function(){if(S.diario)return eligeH();const id=eventoHist()||eventoBanda();if(id)S.ev={id,x:{}};else eligeH()};

/* ---------- la radio, en Misiones ---------- */
const misH=panelMis;panelMis=function(){if(S.diario)return misH();const z=zonaAct(),P=PISTAS[z],l=ordenZ().filter(k=>S.pis[k]),H=S.his,c=[H.sosa&&'La doctora Sosa viaja con vos.',H.traicion&&'Entregaste a la doctora Sosa.',H.familias&&'Las familias del puerto salieron al río.',H.codigo&&'Tenés el código de la orden 14.'].filter(Boolean);
 return`<h3>La radio de Mora</h3><p>${S.pis[z]?'Ya encontraste la pista de esta zona.':hayPista(P.lug)?`Hay una pista en: ${LUGARES[P.lug].n.toLowerCase()}. Abrí dos cajas ahí.`:'Por ahora, solo estática.'} Pistas: ${l.length} de 5.</p>${c.length?`<p>${c.join(' ')}</p>`:''}${l.map(k=>`<details><summary>${PISTAS[k].n}</summary><p>${PISTAS[k].d}</p></details>`).join('')}${txtBanda()}<h3>Misiones</h3>`+misH()};

/* ---------- finales ---------- */
const FINALES={
 heli:{n:'El último helicóptero',pista:'Subite cuando te vengan a buscar.',b:'Subir al helicóptero',d:()=>'El helicóptero pasa por encima de las cinco zonas. Atrás se ve un resplandor: la orden 14 se cumplió. Nadie habla por un rato largo.'},
 cura:{n:'La cura',pista:'Alguien con guardapolvo necesita llegar hasta el General.',b:'Llevar la muestra de Sosa',si:()=>S.his.sosa&&nPis()>=3,d:()=>'Sosa saca la sangre del General antes de que se enfríe. Seis meses después llega la primera caja de vacunas, con el nombre de tu cuadra escrito a mano.'},
 ciudad:{n:'La ciudad se queda',pista:'La orden 14 se puede frenar si tenés el código y la encontrás.',b:'Frenar la orden 14 y quedarse',si:()=>S.his.codigo&&S.pis.militar,d:()=>`Mora abre la torre y marcás los ocho números. Los aviones pegan la vuelta. El helicóptero se va vacío y a la mañana alguien barre la vereda.${S.his.familias?' Un barco pesquero vuelve a entrar al puerto.':''}`},
 trato:{n:'El trato',pista:'El General hace una oferta. Es mala.',d:()=>'Vas en el helicóptero con el General sentado enfrente. No parpadea. Tose, y la mano le queda manchada. Recién ahí te das cuenta de quién fue el primero.'}};
dlgRescate=function(){ui();const nu=anotaLog('pel',Math.min(10,S.pel+1)),L=leerLog(),g=S.gente.map(x=>P_(x)[0]);modal(`<h2>¡Llegó el rescate!</h2><p>Cruzaste la ciudad entera en ${S.n-1} noches y bajaste ${S.kills} zombies.${g.length?` ${listaY(g)} ${g.length>1?'están':'está'} con vos.`:''}</p>${S.rec?`<p><b>${S.rec}</b></p>`:''}${S.pel<10?`<p><b>Se abrió el peligro nivel ${S.pel+1}.</b> Lo elegís al empezar otra partida, con las zonas en otro orden.</p>`:'<p><b>Pasaste el peligro más alto.</b></p>'}<p>¿Qué hacés?</p><div class="row">${['cura','ciudad','heli'].filter(k=>!FINALES[k].si||FINALES[k].si()).map(k=>btn('irse',k,FINALES[k].b,0,'go')).join('')}${btn('quedarse','','Seguir jugando sin fin')}</div>`)};
dlgAdios=function(k='heli'){k=FINALES[k]?k:'heli';const F=FINALES[k],nu=anotaLog('fin',k),q=leerLog().fin.length,B=S.ban?.e;pausa=true;
 modal(`<img src="${HSPR.toDataURL()}" width="222" alt="" style="image-rendering:pixelated"><h2>${F.n}</h2><p>${F.d()}</p>${k=='trato'?'':`<p>${B=='aliada'?'Los Caranchos se quedan cuidando la calle. Alguien tenía que hacerlo.':B=='vencida'?'De los Caranchos no queda más que una camioneta quemada.':''} ${S.his.traicion?'A veces te acordás de la doctora Sosa.':''}</p>`}${S.caidos.length?`<p><b>Los que no llegaron:</b> ${S.caidos.join('; ')}.</p>`:'<p><b>No perdiste a nadie en el camino.</b></p>'}<h3>${nu?'Final nuevo':'Final'}: ${q} de ${Object.keys(FINALES).length}</h3><p>${S.n-1} noches, ${S.kills} zombies, dificultad ${DIF[S.dif].n.toLowerCase()}${S.pel?`, peligro ${S.pel}`:''}. ${k=='trato'?'Tu partida sigue guardada, por si te arrepentís.':'La partida queda guardada, por si querés seguir sin fin.'}</p><div class="row">${btn('menu','','Ir al menú',0,'go')}${btn('colec','','Ver la colección')}</div>`)};
ACC.irse=k=>dlgAdios(k);ACC.abredia=()=>{if(S.his?.trato){S.his.trato=0;guardar();return dlgAdios('trato')}abreDia()};
