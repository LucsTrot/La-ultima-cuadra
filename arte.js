// Pixel art generado por código: cada sprite es un canvas chico.
function lienzo(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn&&fn((col,x,y,a=1,b=1)=>{g.fillStyle=col;g.fillRect(x,y,a,b)},g);return c}
function sprite(rows,pal,borde='#1c1020'){
 const w=Math.max(...rows.map(r=>r.length))+2,h=rows.length+2,at=(x,y)=>{const k=rows[y-1]?.[x-1];return k&&k!='.'?k:null};
 return lienzo(w,h,r=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=at(x,y);if(k)r(pal[k]||'#f0f',x,y);else if(borde&&(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)))r(borde,x,y)}})}
const espejo=c=>lienzo(c.width,c.height,(r,g)=>{g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0)});
const blanco=c=>lienzo(c.width,c.height,(r,g)=>{g.drawImage(c,0,0);g.globalCompositeOperation='source-in';r('#fff',0,0,c.width,c.height)});
const agrandar=(c,k)=>lienzo(c.width*k,c.height*k,(r,g)=>{g.imageSmoothingEnabled=false;g.drawImage(c,0,0,c.width*k,c.height*k)});
let semilla=7;const rs=()=>(semilla=(semilla*16807)%2147483647)/2147483647;

const PIES=[["...PPPPP....","...PP.PP....","...PP..PP...","...FF..FF..."],["...PPPPP....","....PPP.....","....PPPP....","....FFFF...."]];
const ZT=["....HHHH....","...HHHSSS...","...HSSSES...","...SSSSSS...","....SSMM....","...BBBB.....","..BBBBBAAAA.","..BbBBBB....","..BBRBBAAAA.","..bBBBBB...."];
const JT=["....HHHH....","...HHHHHH...","...HHSSSS...","...HSSESE...","....SSSS....","...GBBBB....","..GGBBBBB...","..GGBBBBB...","..GGbBBBB...","...GBBBBB..."];
const GT=["......HHHH......",".....HSSSSS.....",".....SSSESS.....",".....SSSSMM.....","....BBBBBB......","..BBBBBBBBBB....",".BBBBBBBBBBBAAAA",".BBbBBBBRRBBAAA.",".BBBBBBRRRBB....",".BbBBBBBBSBBAAAA",".BBBBBBBSSBB....","..BBBBBSSSB.....","...PPPPPPPP.....","...PPP..PPP.....","...FFF..FFF....."];
const GT2=[...GT.slice(0,13),"....PPPPPP......","....FFFFFF......"];
function cuerpo(t,pal){return PIES.map(p=>{const a=sprite([...t,...p],pal);return{d:a,i:espejo(a)}})}
function flash(fr){fr.forEach(f=>{f.db=blanco(f.d);f.ib=blanco(f.i)});return fr}
const P=(H,S,B,b,Pn,x={})=>({H,S,B,b,P:Pn,E:'#ffe45c',M:'#5a1420',A:S,R:'#a3262b',F:'#2b2028',...x});
const SPR={
 jugador:flash(cuerpo(JT,{H:'#5b3420',S:'#e8b58c',E:'#241726',B:'#d9483c',b:'#a8322d',G:'#d2a24c',P:'#3d5577',F:'#33242b'})),
 caminante:flash(cuerpo(ZT,P('#4a4038','#8fae7a','#6d7f94','#53637a','#4b4238'))),
 corredor:flash(cuerpo(ZT,P('#a4573a','#a9b98a','#b0603c','#87452c','#3c4a55'))),
 escupidor:flash(cuerpo(ZT,P('#7fae3c','#b2d650','#7a5a86','#5c4168','#40353f',{M:'#e8ff7a'}))),
 blindado:flash(cuerpo(ZT,P('#59636d','#7f9a78','#39434f','#2a323c','#2f3a46',{R:'#59636d'}))),
 saltador:flash(cuerpo(ZT,P('#2d2430','#b9a7b8','#332a38','#241d28','#332a38',{E:'#ff5a4a'}))),
 gordo:flash([GT,GT2].map(t=>{const a=sprite(t,P('#5e4a35','#93a86f','#c9b98f','#a2946d','#54606b'));return{d:a,i:espejo(a)}})),
 coloso:flash([GT,GT2].map(t=>{const a=agrandar(sprite(t,P('#3b1f2a','#a37a86','#6a3442','#4e2431','#33262f',{E:'#ff4a3a'})),2);return{d:a,i:espejo(a)}}))
};

const MAD=['#a8713f','#8a5830','#6a4125','#c78f55'],MET=['#8d9aa3','#6d7a85','#4e5964','#b4c0c6'];
const ED={
 muro:l=>lienzo(16,22,r=>{r('#1c1020',0,2,16,20);for(let i=0;i<3;i++){r(MAD[0],1+i*5,1+(i%2),4,20-(i%2));r(MAD[3],1+i*5,1+(i%2),1,18);r(MAD[2],1+i*5,18,4,3)}r(MAD[1],0,8,16,3);r(MAD[3],0,8,16,1);if(l>1){r(MAD[1],0,14,16,3);r(MAD[3],0,14,16,1)}if(l>2){r(MET[0],0,8,16,3);r(MET[3],0,8,16,1);r(MET[2],2,9);r(MET[2],13,9)}}),
 chapa:l=>lienzo(16,22,r=>{r('#1c1020',0,1,16,21);r(MET[0],1,2,14,19);for(let x=2;x<15;x+=3){r(MET[3],x,2,1,18);r(MET[2],x+1,2,1,19)}r('#9a5a3c',4,13,3,4);r('#9a5a3c',11,5,2,3);r(MET[2],1,19,14,2);if(l>1){r(MET[2],0,6,16,3);r(MET[3],0,6,16,1)}if(l>2)for(let x=1;x<16;x+=4){r(MET[3],x,0,2,2)}}),
 puerta:l=>lienzo(16,22,r=>{r('#1c1020',0,1,16,21);r(MAD[2],1,2,14,19);r(l>1?MET[1]:'#5f8f86',3,4,10,17);r(l>1?MET[3]:'#79b3a7',3,4,10,1);r('#1c1020',7,4,1,17);r('#f0cf6a',10,13,2,2);if(l>2)r(MET[2],3,9,10,2)}),
 puas:l=>lienzo(16,16,r=>{r('#0004',1,11,14,4);const c=l>1?MET:MAD;for(let y=0;y<2;y++)for(let x=0;x<4;x++){const X=1+x*4,Y=2+y*7;r('#1c1020',X,Y+1,3,6);r(c[0],X,Y+3,3,3);r(c[3],X+1,Y,1,4)}if(l>2)r('#a3262b',5,2,1,2)}),
 torreta:l=>lienzo(16,20,r=>{r('#1c1020',1,8,14,12);r(MAD[1],2,12,12,7);r(MAD[3],2,12,12,1);r(MAD[2],2,16,12,1);r('#1c1020',3,3,10,9);r(['','#5f8f86','#c98a3c','#c0443c'][l],4,4,8,7);r('#fff5',4,4,8,1)}),
 reflector:l=>lienzo(16,24,r=>{r('#1c1020',6,8,4,15);r(MET[0],7,8,2,14);r('#1c1020',3,20,10,4);r(MET[2],4,21,8,2);r('#1c1020',2,1,12,9);r(MET[1],3,2,10,7);r('#fff3c0',4,3,8,5)}),
 huerta:l=>lienzo(16,16,r=>{r('#5a3a28',0,0,16,16);for(let y=2;y<16;y+=5){r('#432a1e',0,y+2,16,1);for(let x=1;x<15;x+=4){r('#5f9a3e',x,y-1,3,2);r('#8ec658',x+1,y-2);if((x+y)%3==0)r('#e2483d',x+2,y)}}}),
 desarme:l=>lienzo(16,22,r=>{r('#1c1020',0,4,16,18);r('#c98a3c',1,5,14,8);r('#e2aa58',1,5,14,1);r(MET[2],1,13,14,8);r(MET[0],3,15,4,4);r(MET[3],9,14,3,3);r('#1c1020',3,8,10,3);r('#9a5a3c',11,17,3,3);r(MET[1],11,0,3,5)}),
 alambre:l=>lienzo(16,16,r=>{r('#0003',0,12,16,3);for(const x of[1,13]){r('#1c1020',x-1,2,4,13);r(MAD[1],x,3,2,11);r(MAD[3],x,3,1,11)}for(let y=0;y<1+l;y++)for(let x=0;x<16;x++){const Y=5+y*3+(x%4<2?0:1);r(MET[y%2?1:0],x,Y);if(x%4==1){r(MET[3],x,Y-1);r(MET[2],x,Y+1)}}}),
 aceite:l=>lienzo(16,16,r=>{r('#1c1424',2,3,12,11);r('#1c1424',0,5,16,7);r('#1c1424',4,1,7,14);r('#3a2a48',3,4,7,2);r('#5a4a6c',4,4,3,1);r('#4a6a6c',9,9,4,1);if(l>1)r('#8a5a3c',6,11,4,1);if(l>2)r('#c98a3c',10,5,3,1)}),
 generador:l=>lienzo(16,20,r=>{r('#1c1020',0,5,16,15);r('#c98a3c',1,6,14,8);r('#e2aa58',1,6,14,1);r(MET[2],1,14,14,4);for(let x=3;x<9;x+=2)r('#1c1020',x,9,1,4);r('#1c1020',10,8,4,4);r('#79c2b5',11,9,2,2);r('#1c1020',11,1,3,5);r(MET[1],12,2,1,4);r('#1c1020',2,18,3,2);r('#1c1020',11,18,3,2);for(let i=0;i<l;i++)r('#e2483d',3+i*3,16,2,1)}),
 fuego:l=>lienzo(16,20,r=>{r('#1c1020',1,6,14,14);r('#b23a30',2,10,12,9);r('#e2483d',2,10,12,2);r('#1c1020',4,2,8,8);r(MET[1],5,3,6,6);r('#ffb347',7,5,2,2);r('#f1e6cf',4,14,8,1)})
};
const EDS={};for(const k in ED)EDS[k]=[0,1,2,3].map(l=>l?ED[k](l):null);

function casaSpr(l,ruina){return lienzo(68,66,r=>{
 const te=ruina?['#6a5660','#57464f','#7d6872']:l<3?['#b8503c','#96402f','#d06a50']:l<4?['#6d7a85','#54606b','#8d9aa3']:['#4d5a5c','#3a4547','#66777a'];
 const pa=ruina?['#8d8078','#6f645e']:l<4?['#e3d3ae','#c2ae86']:['#a9aca2','#85887f'];
 r('#1c1020',0,4,68,62);
 r(te[0],1,5,66,33);for(let y=9;y<38;y+=5){r(te[1],1,y,66,1);for(let x=(y%2)*4;x<66;x+=8)r(te[1],1+x,y,1,5)}r(te[2],1,5,66,2);r(te[1],1,35,66,3);
 r(pa[0],3,38,62,27);r(pa[1],3,38,62,3);r(pa[1],3,62,62,3);
 r('#1c1020',28,43,12,22);r(ruina?'#3a2c33':l<3?'#5f8f86':MET[1],29,44,10,21);r('#f0cf6a',36,54,2,2);
 for(const x of[9,47]){r('#1c1020',x,44,13,12);r(ruina?'#2a1f29':'#ffd977',x+1,45,11,10);r('#1c1020',x+6,45,1,10);if(l>1&&!ruina){r(MAD[0],x-1,46,15,3);r(MAD[1],x-1,51,15,3)}if(l>2&&!ruina){r(MET[0],x-1,44,15,4);r(MET[3],x-1,44,15,1)}}
 if(ruina){r('#241726',12,14,16,11);r('#1c1020',14,12,9,15);r('#57464f',42,20,9,6)}
 if(!ruina){r('#1c1020',50,0,9,14);r(l>2?MET[0]:'#a5583f',51,1,7,12);
 if(l>1){r(MAD[3],8,14,16,2);r(MAD[1],8,16,16,1)}
 if(l>2)for(let x=0;x<68;x+=6){r(MET[3],x,37,4,2)}
 if(l>3){for(const x of[2,46])for(let i=0;i<3;i++){r('#1c1020',x+i*7,58,8,7);r('#b59f6b',x+i*7+1,59,6,5);r('#cdb981',x+i*7+1,59,6,1)}r('#1c1020',26,12,16,14);r(MET[1],27,13,14,12);r(MET[3],27,13,14,1)}
 if(l>4){r('#1c1020',8,0,2,14);r('#1c1020',4,2,10,1);r('#e2483d',8,0,2,2)}}
})}
const CASAS=[null,1,2,3,4,5].map(l=>l&&casaSpr(l)),RUINA=casaSpr(1,1);
const ARBOLES=[0,1,2].map(i=>lienzo(30,38,r=>{r('#1c1020',12,24,7,13);r('#6a4a35',13,24,5,12);r('#87604a',13,24,2,12);const c=[['#4d6b3a','#6a8a48','#38522d'],['#8a6a35','#ab8a48','#684e28'],['#55704a','#77925c','#3d5438']][i];
 for(const[x,y,q]of[[15,13,12],[9,17,8],[21,17,8]])for(let a=-q-1;a<=q+1;a++)for(let b=-q-1;b<=q+1;b++){const d=Math.hypot(a,b);if(d<=q+1)r(d>q-.2?'#1c1020':a+b<-q*.5?c[1]:a+b>q*.7?c[2]:c[0],x+a,y+b)}
 for(const[x,y,q]of[[15,13,11],[9,17,7],[21,17,7]])for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)if(Math.hypot(a,b)<q-.6){const v=rs();r(a+b<-q*.45?(v<.3?c[0]:c[1]):a+b>q*.65?c[2]:v<.12?c[2]:c[0],x+a,y+b)}}));
const autoSpr=col=>lienzo(34,22,r=>{r('#1c1020',1,4,32,15);r('#1c1020',8,0,17,8);r(col[0],2,8,30,9);r(col[1],2,14,30,3);r(col[2],2,8,30,1);r(col[0],9,1,15,2);r('#33424e',9,3,6,5);r('#33424e',17,3,7,5);r('#7d95a0',10,3,2,3);for(const x of[5,23]){r('#1c1020',x,15,7,7);r('#6d7a85',x+2,17,3,3)}r('#9a5a3c',14,11,5,3);r('#f0cf6a',30,10,2,2)});
const AUTOS=[autoSpr(['#5f8f86','#47716a','#83b0a5']),autoSpr(['#b9a05c','#93803f','#d8c079'])],CAMIONETA=autoSpr(['#d9483c','#a8322d','#f0705f']);
const COFRE=[0,1].map(a=>lienzo(16,16,r=>{r('#1c1020',1,3,14,12);r(MAD[a?2:0],2,4,12,10);r(MAD[a?1:3],2,4,12,2);if(a)r('#1c1020',3,6,10,5);else{r(MAD[2],2,9,12,1);r('#f0cf6a',7,8,2,3)}}));

const ICO={
 m:sprite(["......aa..","....aabba.","..aabbaa..","aabbaaccb.","baaccbbc..","bccbbcc...","cbbcc.....",".cc......."],{a:'#c78f55',b:'#a8713f',c:'#6a4125'}),
 c:sprite(["...aaa....","a.abbba.a.",".abbbbba..",".abc.cbaa.","aab...ba..",".abc.cba..",".abbbbbaa.","a.abbba...","...aaa...."],{a:'#b4c0c6',b:'#8d9aa3',c:'#4e5964'}),
 f:sprite([".aaaaaaa..",".abbbbba..",".cccccccc.",".cddddddc.",".cdeeeedc.",".cddddddc.",".cccccccc.",".abbbbba..",".aaaaaaa.."],{a:'#b4c0c6',b:'#6d7a85',c:'#e2483d',d:'#f1e6cf',e:'#5f9a3e'}),
 b:sprite(["..a...a...",".aaa.aaa..",".aba.aba..",".ccc.ccc..",".cdc.cdc..",".cdc.cdc..",".cdc.cdc..",".ccc.ccc.."],{a:'#c96f43',b:'#e39a6d',c:'#d2a24c',d:'#f3d684'}),
 med:sprite(["...aaa....","..a...a...","bbbbbbbbb.","bbbbcbbbb.","bbbbcbbbb.","bbcccccbb.","bbbbcbbbb.","bbbbcbbbb.","bbbbbbbbb."],{a:'#c3b0b4',b:'#f1e6cf',c:'#e2483d'}),
 p:sprite(["aaaaaaaaa.","abbbbbbba.","aaaaaaaca.","..aaaaaba.","..a..aaba.","..aaaaaba.",".....abba.","......aaa."],{a:'#79c2b5',b:'#a9e0d4',c:'#e2483d'})
};
const ICOU={};for(const k in ICO)ICOU[k]=ICO[k].toDataURL();
const EDU={};for(const k in EDS)EDU[k]=EDS[k][1].toDataURL();
