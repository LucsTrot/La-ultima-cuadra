// Defensas que se combinan: aceite + fuego, alambre + electricidad, generador + torretas.
const hayApagon=()=>noche?.mod=='apagon';
const alcanceGen=b=>EDIF.generador.rng+14*(b.l-1);
const centro=b=>({x:b.x*T+8,y:b.y*T+8});
const USA_LUZ=['torreta','fuego','reflector','alambre'];
function calcLuz(){const G=S.ed.filter(b=>b.t=='generador');for(const b of S.ed){const c=centro(b);b.of=modo=='noche'&&(b.t=='generador'||USA_LUZ.includes(b.t))&&(apagado(c.x,c.y)||b.t!='alambre'&&mojado(c.x,c.y))?1:0}for(const b of S.ed)b.pw=!b.of&&USA_LUZ.includes(b.t)&&G.some(g=>!g.of&&dist(centro(g),centro(b))<=alcanceGen(g))?1:0}
const ritmo=b=>(b.pw?1.4:1)*(hayApagon()&&b.pw?2:1); // con generador el apagón no afecta
function recargaAceite(){for(const b of S.ed)if(b.t=='aceite'){b.en=0;b.vac=0}}
function enciende(b){if(!b||b.t!='aceite'||b.vac||b.en>0)return;b.en=llueve()?3.5:6;b.tk=0;b.pr=.16;son('fuego')}
function enciendeEn(x,y,r){if(W.base)for(const b of S.ed)if(b.t=='aceite'){const c=centro(b);if(Math.hypot(c.x-x,c.y-y)<r+8)enciende(b)}}
function prendeZ(z,s){z.fu=Math.max(z.fu||0,s)}
function pisaZ(z,b,dt){ // devuelve cuánto lo frena lo que pisa
 z.pu=(z.pu||0)-dt;
 if(b.t=='alambre'){if(z.pu<=0){z.pu=.4;daña(z,(4+(b.pw&&noche?14:0))*(1+.5*(b.l-1)));rompe(b,b.pw?1.2:2);if(b.pw){fx.push({x:z.x,y:z.y,t:.08,luz:1});son('chispa')}}return ZOMB[z.t].jefe?.75:b.pw?.32:.45}
 if(b.t=='aceite'){if(z.fu>0)enciende(b);if(b.en>0)prendeZ(z,2.5);return b.vac?1:.75}
 if(b.t=='zanja')return z.t=='perro'?.22:ZOMB[z.t].jefe?.9:Math.max(.4,.7-.1*(b.l-1));
 return 1}
function pasoDefensas(dt){
 for(const b of S.ed)if(b.t=='aceite'&&b.en>0){b.en-=dt;b.tk-=dt;
  if(b.pr>0){b.pr-=dt;if(b.pr<=0)for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=b.x+a,Y=b.y+c;if(dentro(X,Y))enciende(W.grid[id(X,Y)])}}
  if(Math.random()<.5)fx.push({x:b.x*T+azar(1,15),y:b.y*T+azar(4,15),vx:azar(-6,6),vy:azar(-45,-20),t:azar(.2,.5),c:['#ffe45c','#ff9a3d','#e2483d'][ent(0,2)],s:ent(2,4)});
  if(b.tk<=0){b.tk=.4;const c=centro(b),d=EDIF.aceite.q*.4*(1+.5*(b.l-1))*Math.max(.4,1+.15*perk('torr')+mo('torr'));for(const z of zs)if(!z.fin&&Math.abs(z.x-c.x)<11&&Math.abs(z.y-c.y)<11){daña(z,d);prendeZ(z,2.5)}
   if(!J.muerto&&Math.abs(J.x-c.x)<8&&Math.abs(J.y-c.y)<8)lastima(7);for(const g of pisables())if(Math.abs(g.x-c.x)<8&&Math.abs(g.y-c.y)<8)hiere(g,7);
   for(const[a,e]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=dentro(b.x+a,b.y+e)&&W.grid[id(b.x+a,b.y+e)];if(q&&(q.t=='muro'||q.t=='puerta'))rompe(q,3)}}
  if(b.en<=0){b.en=0;b.vac=1}}
 for(const z of zs)if(z.fu>0)quema(z,dt)}
function quema(z,dt){if(!z.fin){z.fu-=dt;z.ft=(z.ft||0)-dt;if(Math.random()<.25)fx.push({x:z.x+azar(-4,4),y:z.y-azar(0,8),vx:0,vy:-30,t:.25,c:Math.random()<.5?'#ff9a3d':'#ffe45c',s:2});if(z.ft<=0){z.ft=.5;daña(z,(6+S.n*.6)*(llueve()?.6:1))}}}
function tiroPrende(){ // disparar apuntando a un charco lo enciende
 if(!W.base)return;const x=Math.floor(R.wx/T),y=Math.floor(R.wy/T);if(!dentro(x,y))return;const b=W.grid[id(x,y)];if(b?.t=='aceite'&&dist(centro(b),J)<190&&dist(centro(b),J)>16)enciende(b)}
function dibDefensas(){ // cables y chispas, sobre el piso
 const g=obra=='generador'||USA_LUZ.includes(obra)||elegido?.t=='generador'||elegido?.pw;
 for(const b of S.ed){if(b.t=='alambre'&&b.pw&&Math.random()<.06){cx.fillStyle='#c8f4ff';cx.fillRect(b.x*T+azar(1,14)|0,b.y*T+azar(3,13)|0,2,1)}
  if(b.t!='generador')continue;const c=centro(b),r=alcanceGen(b);if(g){cx.strokeStyle='#79c2b588';cx.lineWidth=1;cx.beginPath();cx.arc(c.x,c.y,r,0,7);cx.stroke()}
  for(const q of S.ed)if(q.pw&&dist(centro(q),c)<=r&&(g||q.t!='alambre')){const e=centro(q);cx.strokeStyle='#241726';cx.lineWidth=1;cx.beginPath();cx.moveTo(c.x,c.y+4);cx.quadraticCurveTo((c.x+e.x)/2,(c.y+e.y)/2+8,e.x,e.y+4);cx.stroke()}}}
