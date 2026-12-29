// Todo el balance del juego vive acá: tocá números y recargá.
const T=16;
const RES={m:'Madera',c:'Chatarra',f:'Comida',b:'Balas',med:'Botiquines',p:'Piezas'};
const DIF={facil:{n:'Tranquilo',z:.7,h:.8},normal:{n:'Normal',z:1,h:1},dificil:{n:'Pesadilla',z:1.35,h:1.25}};
const COMIDA_NOCHE=2;

const EDIF={
 muro:{n:'Muro de madera',d:'Frena a los zombies un rato.',cost:{m:6},hp:150,solid:1,casa:1},
 puerta:{n:'Puerta',d:'Vos pasás, ellos no.',cost:{m:10},hp:170,solid:1,casa:1},
 puas:{n:'Púas',d:'Lastiman a quien las pisa. Se gastan con el uso.',cost:{m:8,c:3},hp:150,casa:1,dmg:16},
 alambre:{n:'Alambre de púa',d:'Los frena a menos de la mitad. Con un generador cerca, da descargas.',cost:{m:2,c:6},hp:130,casa:1},
 torreta:{n:'Torreta',d:'Dispara sola al más cercano. No gasta balas.',cost:{m:8,c:26},hp:170,solid:1,casa:1,rng:92,dmg:9,rate:2.6},
 huerta:{n:'Huerta',d:'Da 2 de comida cada mañana. Máximo 3.',cost:{m:18},hp:60,casa:1,max:3},
 chapa:{n:'Muro de chapa',d:'Aguanta casi el triple que la madera.',cost:{c:10},hp:400,solid:1,casa:2},
 reflector:{n:'Reflector',d:'Ilumina. Los zombies alumbrados reciben 25% más de daño.',cost:{c:18,m:4},hp:120,solid:1,casa:2,rng:80},
 desarme:{n:'Desarmadero',d:'Da 9 de chatarra y 9 de madera cada mañana. Máximo 2.',cost:{m:28,c:14},hp:140,solid:1,casa:2,max:2},
 aceite:{n:'Charco de aceite',d:'Se prende con un disparo tuyo, un lanzallamas o una granada, y el fuego pasa de charco en charco. Se rellena en cada tregua. Ojo: quema la madera de al lado.',cost:{c:9},hp:100,casa:2,q:30},
 generador:{n:'Generador',d:'Torretas, lanzallamas y reflectores cercanos rinden 40% más y no sufren apagones. Si lo rompen, explota. Máximo 2.',cost:{m:10,c:34,p:1},hp:200,solid:1,casa:2,rng:74,max:2},
 fuego:{n:'Lanzallamas',d:'Quema a todo lo que se acerque.',cost:{c:45,p:3},hp:240,solid:1,casa:3,rng:46,dmg:34}
};
const MAXNIV=3; // nivel máximo de cada construcción

const ARMAS={
 pistola:{n:'Pistola',d:'Balas infinitas. Siempre a mano.',dmg:13,rate:4.5,mag:12,rel:1,spr:.04,inf:1,casa:1},
 escopeta:{n:'Escopeta',d:'Siete perdigones, letal de cerca.',dmg:10,rate:1.4,mag:6,rel:1.6,spr:.3,pel:7,vida:.24,casa:1,cost:{c:35,m:10}},
 subfusil:{n:'Subfusil',d:'Rapidísimo, traga balas.',dmg:10,rate:11,mag:32,rel:1.4,spr:.14,auto:1,casa:2,cost:{c:50,p:2}},
 fusil:{n:'Fusil',d:'Equilibrado y contundente.',dmg:23,rate:7,mag:30,rel:1.7,spr:.05,auto:1,casa:3,cost:{c:80,p:5}},
 precision:{n:'Fusil de precisión',d:'Atraviesa hasta cinco zombies.',dmg:120,rate:1.1,mag:5,rel:2,spr:0,pier:5,casa:3,cost:{c:80,p:6}},
 granadas:{n:'Lanzagranadas',d:'Explosión en área. Usa 4 balas por tiro.',dmg:130,rate:1,mag:4,rel:2.2,spr:.02,boom:36,ammo:4,casa:4,cost:{c:120,p:10}}
};
const MAXARMA=5;

const CASA=[null,
 {n:'Casita',hp:600},
 {n:'Casa tapiada',hp:950,cost:{m:60,c:30},d:'Suma muros de chapa, reflector, desarmadero y subfusil.'},
 {n:'Casa blindada',hp:1500,cost:{m:110,c:90,p:3},d:'Suma lanzallamas, fusil y fusil de precisión.'},
 {n:'Fortín',hp:2300,cost:{m:230,c:210,p:10},d:'Suma lanzagranadas y una torreta en el techo.'},
 {n:'Búnker',hp:3500,cost:{m:420,c:420,p:20},d:'Lo máximo: la torreta del techo pega el triple.'}];

const ZOMB={
 caminante:{n:'Caminante',hp:34,sp:17,dmg:9,r:5,w:1,desde:1},
 corredor:{n:'Corredor',hp:24,sp:44,dmg:7,r:5,w:1.4,desde:2},
 gordo:{n:'Gordo',hp:150,sp:12,dmg:22,r:8,w:4,desde:3},
 escupidor:{n:'Escupidor',hp:42,sp:16,dmg:10,r:5,w:2.2,desde:4},
 blindado:{n:'Blindado',hp:120,sp:18,dmg:14,r:5,w:3.4,desde:6,arm:5},
 saltador:{n:'Saltador',hp:48,sp:32,dmg:10,r:5,w:3,desde:8},
 coloso:{n:'Coloso',hp:1300,sp:11,dmg:60,r:14,w:0,desde:99}
};

const MODS={
 nada:{n:'Noche común',d:'Sin sorpresas.'},
 niebla:{n:'Niebla',d:'Vas a ver muy poco.'},
 luna:{n:'Luna roja',d:'Caminan un 30% más rápido.'},
 corrida:{n:'Estampida',d:'Casi todos corren.'},
 apagon:{n:'Apagón',d:'Tus torretas disparan a la mitad de velocidad.'},
 jefe:{n:'Coloso',d:'Llega un gigante en la última oleada.'},
 desafio:{n:'Desafío',d:'Cinco oleadas, cada una peor que la anterior.'},
 final:{n:'La última noche',d:'El helicóptero sale a buscarte. En la última oleada viene el General; cuando caiga, corré al helipuerto.'}
};
const modDe=n=>S?.diario?'desafio':esFinal(n)?'final':esJefe(n)?'jefe':n<3?'nada':modZona()||['luna','corrida','apagon','niebla'][n%4];
const DIRS=['norte','sur','este','oeste'];
function dirsDe(n){if(n==1)return[0];const k=n<3?1:n<6?2:n<9?3:4,a=[];for(let i=0;a.length<k;i++){const d=(n*3+i*(n%2?1:3))%4;if(!a.includes(d))a.push(d)}return a}

const LUGARES={
 kiosco:{n:'Kiosco',d:'Comida y algunas balas.',desde:1,z:7,w:24,h:18,cof:6,loot:{f:[1,2,5],b:[8,16,4],m:[4,8,2]}},
 ferreteria:{n:'Ferretería',d:'Madera y chatarra para construir.',desde:1,z:9,w:28,h:20,cof:8,loot:{m:[8,15,5],c:[7,13,5],p:[1,1,1]}},
 farmacia:{n:'Farmacia',d:'Botiquines y comida.',desde:3,z:13,w:28,h:22,cof:8,loot:{med:[1,1,5],f:[1,3,3],c:[5,10,2]}},
 comisaria:{n:'Comisaría',d:'Muchas balas y piezas de armas.',desde:4,z:18,w:32,h:24,cof:9,loot:{b:[20,40,5],p:[1,2,4],c:[8,14,2]}},
 cuartel:{n:'Cuartel',d:'El mejor botín y la peor compañía.',desde:7,z:28,w:38,h:28,cof:12,loot:{p:[2,4,5],b:[30,60,4],c:[14,26,3],med:[1,2,2]}}
};
const TIEMPO_EXP=80;

const PERKS={
 vida:{n:'Cuero duro',d:'+20 de vida máxima.'},
 vel:{n:'Piernas ligeras',d:'Te movés 8% más rápido.'},
 dmg:{n:'Buena puntería',d:'+12% de daño con todas las armas.'},
 rel:{n:'Manos rápidas',d:'Recargás 15% más rápido.'},
 loot:{n:'Mochila grande',d:'+20% de botín en las expediciones.'},
 obra:{n:'Maestro mayor de obras',d:'Construir y mejorar cuesta 10% menos.'},
 torr:{n:'Electricista',d:'+15% de daño de torretas y lanzallamas.'},
 regen:{n:'Mate y bizcochos',d:'Recuperás 1 de vida cada 2 segundos.'},
 crit:{n:'A la cabeza',d:'+8% de probabilidad de daño triple.'},
 trapo:{n:'Manos de trapo',d:'Desarmar y talar en las expediciones ya no hace ruido.',max:1},
 viaje:{n:'Tanque lleno',d:'Una expedición más por día.',max:1}
};
