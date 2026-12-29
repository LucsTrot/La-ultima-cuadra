// Eventos de la mañana. Cada opción: t texto, c costo, si condición, f efecto (devuelve lo que pasó).
const da=(o)=>{for(const k in o)S.res[k]=Math.max(0,S.res[k]+o[k]);return ''};
const luego=(id,d)=>S.pend.push({id,d:S.n+d});
const alguien=()=>S.gente[ent(0,S.gente.length-1)];
const mella=(g,n)=>{g.hp=Math.max(5,g.hp-n);return P_(g)[0]};
const suerte=p=>Math.random()<p;
const entraAlguien=(hp)=>hayLugar()?suma(nuevaPersona(hp)):null;
const casaDaño=p=>{S.chp=Math.max(casaMax()*.2,S.chp-casaMax()*p)};
const EVENTOS={
 fiebre:{n:'Golpean el portón',d:'Una mujer con un nene en brazos. El chico vuela de fiebre y te pide un botiquín.',ops:[
  {t:'Darle un botiquín',c:{med:1},f:()=>{luego('gracias',3);return'Se va llorando y te agradece. Dice que no se va a olvidar.'}},
  {t:'Darle comida',c:{f:2},f:()=>{if(suerte(.5))luego('gracias',4);return'No es lo que necesitaba, pero la acepta y sigue camino.'}},
  {t:'No abrir',f:()=>'Esperás a que se vaya. Tarda bastante en irse.'}]},
 gracias:{pend:1,n:'Vuelve la mujer del portón',d:'El nene camina a su lado, sano. Trae una bolsa y una propuesta.',ops:[
  {t:'Aceptar la bolsa',f:()=>{da({f:6,p:2,b:20});return'Había 6 de comida, 20 balas y 2 piezas. Un tesoro.'}},
  {t:'Ofrecerle quedarse',si:()=>hayLugar()||'No queda lugar en la casa',f:()=>{const n=entraAlguien(90);return`Ella sigue viaje con el nene, pero te presenta a ${n}, que los venía cuidando y se suma a la casa.`}}]},
 camionero:{n:'Un camión frena en la esquina',d:'El camionero baja la ventanilla. Tiene cosas para cambiar y poco tiempo.',ops:[
  {t:'Comida por 45 de chatarra',c:{f:4},f:()=>{da({c:45});return'Trato hecho. Tira los fierros en la vereda y arranca.'}},
  {t:'Balas por 3 piezas',c:{b:35},f:()=>{da({p:3});return'Te pasa una caja de repuestos de armería.'}},
  {t:'Seguir de largo',f:()=>'Toca bocina a modo de saludo y se pierde en la avenida.'}]},
 caja:{n:'La caja cerrada',d:'Un tipo con anteojos de sol vende una caja con candado. Jura que adentro hay armas. No la quiere abrir antes de cobrar.',ops:[
  {t:'Comprarla',c:{m:25},f:()=>suerte(.6)?(da({p:3,b:30}),'Era verdad: 3 piezas y 30 balas.'):'Ladrillos envueltos en diario. Cuando levantás la vista ya no está.'},
  {t:'Regatear',c:{m:10},f:()=>suerte(.4)?(da({p:2,b:15}),'Refunfuña y acepta. Había 2 piezas y 15 balas.'):'Agarra la madera, la caja y sale corriendo.'},
  {t:'Echarlo',f:()=>'Se encoge de hombros y prueba en la otra cuadra.'}]},
 radio:{n:'Una voz en la radio',d:'Entre la estática se escucha a alguien: una caravana pasa cerca y pide señales. Contestar significa hacer ruido.',ops:[
  {t:'Contestar',f:()=>{luego(suerte(.7)?'caravana':'banda',2);S.ruido*=1.25;return'Te escucharon: llegan en dos días. Los zombies también te escucharon, y esta noche van a venir más.'}},
  {t:'Solo escuchar',f:()=>{da({b:10});return'Mencionan un auto abandonado acá a la vuelta. Adentro había 10 balas.'}},
  {t:'Apagarla',f:()=>'Silencio. Mejor así.'}]},
 caravana:{pend:1,n:'Llegó la caravana',d:'Tres autos y una casa rodante. Son buena gente y están cansados.',ops:[
  {t:'Pedir provisiones',f:()=>{da({f:5,med:1,b:25,c:20});return'Te dejan 5 de comida, un botiquín, 25 balas y 20 de chatarra.'}},
  {t:'Preguntar si alguien se queda',si:()=>hayLugar()||'No queda lugar en la casa',f:()=>`${entraAlguien(95)} baja del último auto con una mochila. Se queda.`}]},
 banda:{pend:1,n:'No era una caravana',d:'Llegan cuatro motos. Uno se saca el casco y sonríe: "Gracias por avisar dónde vivían". Quieren 30 de chatarra y 4 de comida.',ops:[
  {t:'Pagar',c:{c:30,f:4},f:()=>'Cuentan todo dos veces y se van.'},
  {t:'Plantarse con la guardia en el techo',si:()=>enTarea('guardia').length>0||'No tenés a nadie de guardia',f:()=>{da({b:20});return'Miran para arriba, se miran entre ellos y arrancan. En el apuro se les cae un bolso con 20 balas.'}},
  {t:'Negarse',f:()=>{S.ruido*=1.35;casaDaño(.12);return'Rompen lo que pueden y se van haciendo sonar los escapes por todo el barrio. Esta noche van a venir muchos más zombies.'}}]},
 perro:{si:()=>!S.perro,n:'Un perro en la puerta',d:'Flaco, marrón y con un collar sin nombre. Mueve la cola, pero no se anima a entrar.',ops:[
  {t:'Darle de comer',c:{f:2},f:()=>{S.perro=1;return'Come, da tres vueltas y se acuesta en tu puerta. De noche los huele antes que nadie: vas a tener 8 segundos más antes de la primera oleada.'}},
  {t:'Dejarlo ir',f:()=>'Espera un rato, por las dudas. Después cruza la calle.'}]},
 alarma:{n:'Suena la alarma de un auto',d:'A media cuadra, y no para. Si sigue sonando a la noche, va a traer a todo el barrio.',ops:[
  {t:'Mandar a alguien',si:()=>S.gente.length>0||'No hay nadie para mandar',f:()=>{const g=alguien();if(suerte(.65)){da({c:12});return`${P_(g)[0]} arranca los cables y de paso trae 12 de chatarra.`}return`${mella(g,35)} la apagó, pero hubo pelea en el camino. Volvió con heridas.`}},
  {t:'Ir vos',f:()=>{S.herido=suerte(.5)?1:S.herido;return S.herido?'La apagaste, pero había dos abajo del auto. Esta noche arrancás con heridas.':'Entraste y saliste en un minuto. Silencio.'}},
  {t:'Dejarla sonar',f:()=>{S.ruido*=1.3;return'Se queda sin batería recién a la tarde. Esta noche van a venir bastantes más.'}}]},
 pelea:{si:()=>S.gente.length>1,n:'Pelea en la cocina',d:'Dos de los tuyos discuten a los gritos por quién come de más.',ops:[
  {t:'Repartir una ración extra',c:{f:2},f:()=>{animaTodos(12);for(const g of S.gente)g.hp=Math.min(100,g.hp+15);return'Con la panza llena se acaban los gritos. Todos recuperan algo de salud.'}},
  {t:'Que se arreglen',f:()=>{const[a,b]=S.gente.slice().sort(()=>Math.random()-.5);mella(a,20);mella(b,20);return`${P_(a)[0]} y ${P_(b)[0]} terminan a las piñas. Quedan con moretones y sin hablarse.`}},
  {t:'Ponerlos a trabajar juntos',f:()=>{if(suerte(.55)){da({m:14,c:10});return'Desarman un galpón a pura bronca: 14 de madera y 10 de chatarra.'}return`${mella(alguien(),25)} se lastima por no prestar atención.`}}]},
 enfermo:{si:()=>S.gente.length>0,n:'Alguien amaneció mal',prep:()=>({i:S.gente.indexOf(alguien())}),d:x=>`${P_(S.gente[x.i]||S.gente[0])[0]} tiembla y no se puede levantar. Puede ser una gripe, o no.`,ops:[
  {t:'Usar un botiquín',c:{med:1},f:x=>{const g=S.gente[x.i]||S.gente[0];g.hp=100;return`Era una infección. A la tarde ${P_(g)[0]} ya anda por la casa como si nada.`}},
  {t:'Reposo y sopa',c:{f:1},f:x=>{const g=S.gente[x.i]||S.gente[0];g.t='descanso';if(suerte(.6))return`Le baja la fiebre. ${P_(g)[0]} necesita descansar, nada más.`;mella(g,30);return`${P_(g)[0]} pasa un día horrible y queda muy débil.`}},
  {t:'Que se la aguante',f:x=>{const g=S.gente[x.i]||S.gente[0];return`${mella(g,45)} empeora durante todo el día.`}}]},
 dato:{si:()=>S.gente.length>0,n:'Un dato',prep:()=>({i:S.gente.indexOf(alguien())}),d:x=>`${P_(S.gente[x.i]||S.gente[0])[0]} sabe de una armería con la persiana rota. Quiere ir hoy, sin compañía, para no llamar la atención.`,ops:[
  {t:'Que vaya',f:x=>{const g=S.gente[x.i]||S.gente[0];if(suerte(.6)){da({p:3,b:25});return`${P_(g)[0]} vuelve con 3 piezas, 25 balas y una sonrisa enorme.`}return`Había zombies adentro. ${mella(g,50)} vuelve a los tumbos y con las manos vacías.`}},
  {t:'Que vaya con 15 balas',c:{b:15},f:x=>{const g=S.gente[x.i]||S.gente[0];if(suerte(.85)){da({p:3,b:20});return`${P_(g)[0]} se abre paso y trae 3 piezas y 20 balas.`}return`Ni así alcanzó. ${mella(g,30)} vuelve con heridas.`}},
  {t:'Que se quede',f:()=>'No le gusta nada, pero se queda.'}]},
 tormenta:{n:'Tormenta',prep:()=>{S.clima='lluvia';return{}},d:'Se viene el cielo abajo y el techo empieza a gotear por todos lados.',ops:[
  {t:'Reforzar el techo',c:{m:15},f:()=>{S.ruido*=.85;return'Aguanta. Además el agua borra los olores: esta noche van a venir menos.'}},
  {t:'Juntar agua para la huerta',f:()=>{const h=S.ed.filter(b=>b.t=='huerta').length;casaDaño(.12);da({f:1+h*2});return`La casa se resiente, pero sacás ${1+h*2} de comida.`}}]},
 mordido:{si:()=>hayLugar(),n:'Un desconocido con el brazo vendado',d:'Pide refugio. Dice que se cortó con un alambre. La venda está muy apretada.',ops:[
  {t:'Dejarlo entrar',f:()=>{if(suerte(.62))return`Era un corte nomás. Dice que sabe trabajar: ${entraAlguien(50)} se suma a la casa.`;if(S.gente.length)return`A la tarde se transforma. Entre todos lo frenan, pero ${mella(alguien(),40)} sale con heridas.`;casaDaño(.15);return'A la tarde se transforma y destroza media casa antes de que lo frenes.'}},
  {t:'Revisarle la herida',si:()=>conOficio('salud')||'Hace falta alguien que sepa de salud',f:()=>`Es un corte limpio. Lo curan bien: ${entraAlguien(85)} se suma a la casa.`},
  {t:'Darle comida y que siga',c:{f:1},f:()=>{if(suerte(.4))da({p:1});return'Agradece y se va. En el umbral deja lo poco que tenía para dar.'}},
  {t:'Echarlo',f:()=>'Se va sin discutir, agarrándose el brazo.'}]},
 mapa:{n:'Un mapa marcado',d:'En un buzón aparece un plano del barrio lleno de cruces. Seguirlas gasta balas, pero promete.',ops:[
  {t:'Seguir las cruces',c:{b:12},f:()=>{S.mapa=S.n;return'Alguien ya había marcado dónde queda lo bueno: hoy las cajas de tus expediciones traen un 50% más.'}},
  {t:'Usarlo para prender el fuego',f:()=>'Arde bien.'}]},
 cumple:{si:()=>S.gente.length>0,n:'Un cumpleaños',prep:()=>({i:S.gente.indexOf(alguien())}),d:x=>`${P_(S.gente[x.i]||S.gente[0])[0]} cumple años y no quería decirlo. Alguien se enteró igual.`,ops:[
  {t:'Hacer una torta',c:{f:3},f:()=>{animaTodos(22);for(const g of S.gente)g.hp=Math.min(100,g.hp+40);return'Harina vieja, una vela y mucha risa. Todos recuperan mucha salud.'}},
  {t:'Regalarle una pieza',c:{p:1},f:x=>{const g=S.gente[x.i]||S.gente[0];g.hp=100;luego('regalo',2);return`${P_(g)[0]} la guarda y dice que ya se le ocurrió qué hacer con eso.`}},
  {t:'Felicitarlo y a trabajar',f:()=>'Un abrazo rápido y cada uno a lo suyo.'}]},
 regalo:{pend:1,n:'Una sorpresa en la mesa',d:'La pieza que regalaste volvió convertida en otra cosa: un paquete envuelto en papel de diario.',ops:[
  {t:'Abrirlo',f:()=>{da({p:3,b:20,med:1});return'Hay 3 piezas hechas a mano, 20 balas y un botiquín. Le salió bien.'}}]},
 pirotecnia:{n:'Un cajón de pirotecnia',d:'Sobró de alguna fiesta. Está seca y sirve.',ops:[
  {t:'Tirarla lejos para distraerlos',f:()=>{S.ruido*=.65;return'Explota todo del otro lado de las vías. Esta noche van a venir muchos menos.'}},
  {t:'Sacarle la pólvora',f:()=>{da({b:30});return'Con paciencia salen 30 balas.'}}]},
 pozo:{si:()=>!S.pozo,n:'Tierra húmeda en el fondo',d:'Atrás de la casa la tierra está siempre mojada. Con un pozo tendrías agua para cultivar.',ops:[
  {t:'Hacer el pozo',c:{m:30,c:10},f:()=>{S.pozo=1;return'Sale agua limpia. Desde ahora vas a tener 1 de comida más cada mañana.'}},
  {t:'Ahora no',f:()=>'Queda para otro momento.'}]}
};
function eligeEvento(){const p=S.pend.findIndex(e=>e.d<=S.n);let id;if(p>=0)id=S.pend.splice(p,1)[0].id;
 else{const l=Object.keys(EVENTOS).filter(k=>!EVENTOS[k].pend&&!S.vistos.includes(k)&&(!EVENTOS[k].si||EVENTOS[k].si()));id=l[ent(0,l.length-1)];S.vistos.push(id);if(S.vistos.length>9)S.vistos.shift()}
 S.ev={id,x:EVENTOS[id].prep?.()||{}}}
function iniciaDia(){pausa=false;pest='obra';J.x=casaC.x;J.y=(CY+3)*T+12;ponGente();
 diaNuevo();
 if(S.n>1&&S.evdia!=S.n){S.evdia=S.n;eligeEvento()}
 guardar();if(S.ev){modo='evento';dlgEvento()}else abreDia()}
function abreDia(){modo='dia';modal('');ponGente();ui();const z=Object.values(ZOMB).filter(z=>z.desde==S.n&&S.n>1&&enZona(z)).map(z=>`Esta noche aparece uno nuevo: ${z.n.toLowerCase()}.`).join('');aviso(`Día ${S.n}`,S.n==1?'Vienen por el norte. Reforzá ese lado y salí a buscar materiales.':z)}
function dlgEvento(){ui();const E=EVENTOS[S.ev.id],d=typeof E.d=='function'?E.d(S.ev.x):E.d;
 modal(`<h2>${E.n}</h2><p>${d}</p><div class="ops">${E.ops.map((o,i)=>{const s=o.si?o.si():true,no=s!==true&&(s||'No se puede'),f=o.c&&!puede(o.c);return`<button data-a="opcion" data-v="${i}" ${no||f?'disabled':''}><span>${o.t}</span>${o.c?`<span class="cost">${cst(o.c)}</span>`:''}${no?`<small>${no}</small>`:''}</button>`}).join('')}</div>`)}
function opcion(i){if(modo!='evento'||!S.ev)return;const E=EVENTOS[S.ev.id],o=E.ops[i];if(o.si&&o.si()!==true||o.c&&!pagar(o.c))return;const r=o.f(S.ev.x);S.ev=null;guardar();ui();son('item');
 modal(`<h2>${E.n}</h2><p>${r}</p><div class="row">${btn('abredia','','Empezar el día',0,'go')}</div>`)}
