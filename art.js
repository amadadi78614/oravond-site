// Sam's shop, drawn in code: the same drawings as the Oravond adverts. Art(ctx) gives one canvas its own set.
window.Art=x=>{const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),lp=(a,b,k)=>a+(b-a)*k,eo=k=>1-Math.pow(1-k,3),io=k=>k*k*(3-2*k),bk=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2),S=Math.sin,PI=Math.PI,blink=t=>(t%3.1)<.12;
function font(sz,w=800,f='Arc',st='expanded'){x.font=`${w} ${sz}px ${f=='Arc'?'Archivo':f=='Glo'?'Gloock':f=='Comic Relief'?'"Comic Sans MS","Comic Relief",cursive':f}`;try{x.fontStretch=f=='Arc'?st:'normal'}catch(e){}}
function rr(X,Y,w,h,r,f,s,lw=8){x.beginPath();x.roundRect(X,Y,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function ci(X,Y,r,f,s,lw=8){x.beginPath();x.arc(X,Y,Math.max(0,r),0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function el(X,Y,a,b,f){x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fillStyle=f;x.fill()}
function ln(p,c,w){x.beginPath();x.moveTo(p[0],p[1]);if(p.length==6)x.quadraticCurveTo(p[2],p[3],p[4],p[5]);else x.lineTo(p[2],p[3]);x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}
function tx(s,X,Y,sz,c,o={}){font(sz,o.w||800,o.f||'Arc',o.st);x.textAlign=o.a||'center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y)}
function at(X,Y,s,r,fn){x.save();x.translate(X,Y);x.rotate(r||0);x.scale(s,s);fn();x.restore()}
function steam(X,Y,t,a=.6,s=1){for(let i=0;i<3;i++){const k=(t*.55+i/3)%1;x.globalAlpha=a*S(k*PI);const yy=Y-k*150*s,xx=X+(i-1)*26*s;ln([xx,yy,xx+S(t*3+i*2)*34*s,yy-34*s,xx+S(t*2+i)*8,yy-70*s],'#fff',13*s)}x.globalAlpha=1}
function cup(X,Y,s,c='#fff',r=0){at(X,Y,s,r,()=>{ci(44,0,20,null,c,10);x.beginPath();x.moveTo(-44,-34);x.lineTo(44,-34);x.quadraticCurveTo(42,42,14,42);x.lineTo(-14,42);x.quadraticCurveTo(-42,42,-44,-34);x.fillStyle=c;x.fill();el(0,-34,44,9,P.dark)})}
function togo(X,Y,s,c,r=0){at(X,Y,s,r,()=>{x.beginPath();x.moveTo(-30,-44);x.lineTo(30,-44);x.lineTo(22,48);x.lineTo(-22,48);x.fillStyle='#fff';x.fill();x.beginPath();x.moveTo(-28,-16);x.lineTo(28,-16);x.lineTo(24,24);x.lineTo(-24,24);x.fillStyle=c;x.fill();rr(-35,-56,70,16,6,P.ink)})}
const P={paper:'#eceeeb',ink:'#131415',blue:'#2136d4',yel:'#ffd43a',pink:'#ff6fa3',brown:'#7a4326',dark:'#4a2716',cream:'#fff6e4',grn:'#1f7a58',grey:'#c9cdc8'};
function font(sz,w=800,f='Arc',st='expanded'){x.font=`${w} ${sz}px ${f=='Arc'?'Archivo':f=='Glo'?'Gloock':f=='Comic Relief'?'"Comic Sans MS","Comic Relief",cursive':f}`;try{x.fontStretch=f=='Arc'?st:'normal'}catch(e){}}
function rr(X,Y,w,h,r,f,s,lw=8){x.beginPath();x.roundRect(X,Y,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function ci(X,Y,r,f,s,lw=8){x.beginPath();x.arc(X,Y,Math.max(0,r),0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function el(X,Y,a,b,f){x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fillStyle=f;x.fill()}
function ln(p,c,w){x.beginPath();x.moveTo(p[0],p[1]);if(p.length==6)x.quadraticCurveTo(p[2],p[3],p[4],p[5]);else x.lineTo(p[2],p[3]);x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}
function tx(s,X,Y,sz,c,o={}){font(sz,o.w||800,o.f||'Arc',o.st);x.textAlign=o.a||'center';x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y)}
function at(X,Y,s,r,fn){x.save();x.translate(X,Y);x.rotate(r||0);x.scale(s,s);fn();x.restore()}
function steam(X,Y,t,a=.6,s=1){for(let i=0;i<3;i++){const k=(t*.55+i/3)%1;x.globalAlpha=a*S(k*PI);const yy=Y-k*150*s,xx=X+(i-1)*26*s;ln([xx,yy,xx+S(t*3+i*2)*34*s,yy-34*s,xx+S(t*2+i)*8,yy-70*s],'#fff',13*s)}x.globalAlpha=1}
function cup(X,Y,s,c='#fff',r=0){at(X,Y,s,r,()=>{ci(44,0,20,null,c,10);x.beginPath();x.moveTo(-44,-34);x.lineTo(44,-34);x.quadraticCurveTo(42,42,14,42);x.lineTo(-14,42);x.quadraticCurveTo(-42,42,-44,-34);x.fillStyle=c;x.fill();el(0,-34,44,9,P.dark)})}
function togo(X,Y,s,c,r=0){at(X,Y,s,r,()=>{x.beginPath();x.moveTo(-30,-44);x.lineTo(30,-44);x.lineTo(22,48);x.lineTo(-22,48);x.fillStyle='#fff';x.fill();x.beginPath();x.moveTo(-28,-16);x.lineTo(28,-16);x.lineTo(24,24);x.lineTo(-24,24);x.fillStyle=c;x.fill();rr(-35,-56,70,16,6,P.ink)})}
// person: origin at feet centre, about 620 tall
function man(X,Y,s,o){o=Object.assign({skin:'#c98a5e',hair:'#2a1a14',top:P.blue,bot:'#2b2d38',mood:0,dir:1,ph:null,look:0,hs:'short'},o);
 const b=o.ph!=null?Math.abs(S(o.ph))*14:0;x.save();x.translate(X,Y-b);x.scale(s*(o.flip?-1:1),s);
 if(!o.nolegs)el(0,b+4,120,15,'rgba(0,0,0,.14)');
 if(!o.nolegs){for(const d of[-1,1]){const k=o.ph!=null?S(o.ph)*d:0,fx=d*34+k*58,fy=-Math.max(0,-S(o.ph==null?0:o.ph+PI/2)*d)*24;
  if(o.sit){ln([d*34,-190,d*40+60,-196,d*34+70,-20],o.bot,48);rr(d*34+44,-26,74,28,14,P.ink)}else{ln([d*34,-210,d*34+k*20,-110,fx,-20+fy],o.bot,48);rr(fx-26,-26+fy,72,28,14,P.ink)}}}
 x.beginPath();x.moveTo(-78,-400);x.quadraticCurveTo(-78,-448,-30,-448);x.lineTo(30,-448);x.quadraticCurveTo(78,-448,78,-400);x.lineTo(84,-190);x.lineTo(-84,-190);x.closePath();x.fillStyle=o.top;x.fill();
 if(o.dress){x.beginPath();x.moveTo(-82,-300);x.lineTo(82,-300);x.lineTo(122,-120);x.lineTo(-122,-120);x.fill()}
 if(o.apron){rr(-52,-370,104,220,[10,10,26,26],o.apron);ln([-44,-366,-34,-440],o.apron,10);ln([44,-366,34,-440],o.apron,10);cup(-3,-262,.55,'#fff')}
 rr(-24,-478,48,50,18,o.skin);
 const hx=o.look*8;at(hx,-540,1,(o.tilt||0),()=>{
  if(o.hs=='long'){rr(-90,-86,180,190,80,o.hair)}if(o.hs=='bun'){ci(0,-104,42,o.hair)}if(o.hs=='afro'){ci(0,-34,108,o.hair)}
  if(o.hs=='long'){x.fillStyle=o.skin;x.fillRect(-25,60,50,60);x.beginPath();x.moveTo(-25,72);x.lineTo(-58,60);x.lineTo(58,60);x.lineTo(25,72);x.fill()}if(o.hs!='scarf'){ci(-76,6,17,o.skin);ci(76,6,17,o.skin);}rr(-76,-82,152,164,74,o.skin);
  x.save();x.beginPath();x.roundRect(-80,-88,160,170,76);x.clip();
  if(o.hs=='short')rr(-90,-100,180,62,[0,0,40,8],o.hair);if(o.hs=='long')rr(-90,-100,180,70,[0,0,70,20],o.hair);if(o.hs=='bun')rr(-90,-100,180,58,[0,0,60,60],o.hair);if(o.hs=='afro')rr(-90,-110,180,64,[0,0,30,30],o.hair);x.restore();
  if(o.hs=='cap'){x.beginPath();x.arc(0,-26,80,PI,0);x.fillStyle=o.hair;x.fill();rr(-6,-38,124,18,9,o.hair)}
  if(o.hs=='beanie'){x.beginPath();x.arc(0,-28,84,PI,0);x.fillStyle=o.hair;x.fill();rr(-90,-46,180,34,16,o.band||P.yel)}
  const e=o.look*16,bl=o.blink?.12:1;
  if(o.wide){ci(-30+e,-4,17,'#fff');ci(34+e,-4,17,'#fff');ci(-30+e*1.4,-4,8,P.ink);ci(34+e*1.4,-4,8,P.ink)}else{el(-30+e,-2,8,10*bl,P.ink);el(34+e,-2,8,10*bl,P.ink)}
  if(o.glasses){ci(-30+e,-2,25,null,P.ink,6);ci(34+e,-2,25,null,P.ink,6);ln([-5+e,-2,9+e,-2],P.ink,6)}
  const m=o.mood,br=-32-(o.wide?14:0);ln([-44+e,br+(m<0?6:0),-18+e,br-(m<0?8:0)],o.hair=='#fff'?P.ink:o.brow||'#2a1a14',7);ln([22+e,br-(m<0?8:0),48+e,br+(m<0?6:0)],o.brow||'#2a1a14',7);
  ln([2+e,8,14+e,22,0+e,24],'rgba(0,0,0,.22)',6);
  if(o.talk){el(2+e,47,18,6+10*Math.abs(S(o.talk*11)),'#5a1f1a')}else if(m>1){x.beginPath();x.arc(2+e,36,24,0,PI);x.fillStyle='#5a1f1a';x.fill()}else ln([-18+e,44-m*3,2+e,44+m*13,22+e,44-m*3],'#5a1f1a',7);
  if(o.stache){x.beginPath();x.moveTo(2+e,26);x.quadraticCurveTo(-34+e,20,-46+e,42);x.quadraticCurveTo(-20+e,46,2+e,36);x.quadraticCurveTo(24+e,46,50+e,42);x.quadraticCurveTo(38+e,20,2+e,26);x.fillStyle='#2a1a14';x.fill()}
  el(-46+e,24,13,8,'rgba(255,90,90,.22)');el(52+e,24,13,8,'rgba(255,90,90,.22)')});
 const w=o.ph!=null?S(o.ph)*46:0,A=[o.aL||[-104-w*.4,-226],o.aR||[104+w,-226]];
 A.forEach((h,i)=>{const d=i?1:-1,sx=d*66,sy=-404,mx=(sx+h[0])/2+d*46,my=(sy+h[1])/2+34;ln([sx,sy,mx,my,h[0],h[1]],o.slv||o.top,40);ci(h[0],h[1],23,o.skin);if(i&&o.hold)o.hold(h[0],h[1]);if(!i&&o.holdL)o.holdL(h[0],h[1])});x.restore()}
const SAM={skin:'#b9774c',hair:'#e2573b',band:'#c33f28',top:'#f7efe0',slv:'#f7efe0',bot:'#35405e',apron:P.grn,hs:'beanie',stache:1};
const MUM={skin:'#c78559',hair:'#b9bcc4',brow:'#777',top:'#a54a8c',bot:'#7c3568',dress:1,hs:'bun',glasses:1};
const FOLK=[{skin:'#8d5636',hair:'#1c1412',top:P.yel,hs:'afro'},{skin:'#efc09a',hair:'#a8552a',top:P.pink,hs:'long',dress:1,bot:'#efc09a'},{skin:'#c98a5e',hair:'#22252d',top:P.blue,hs:'cap'},{skin:'#6f4128',hair:'#17100e',top:'#ff8a3c',hs:'short'},{skin:'#e3aa80',hair:'#33211a',top:'#1f9a8a',hs:'long'},{skin:'#d79a6c',hair:'#e9d9b0',top:'#e2573b',hs:'short',glasses:1},{skin:'#a4663f',hair:'#241713',top:'#8a5cf0',hs:'bun',bot:'#8a5cf0',dress:1}];
function bubble(X,Y,w,h,s,tail,k,sz=54){if(k<=0)return;at(X,Y,bk(k),0,()=>{x.beginPath();x.moveTo(tail*30-26,h/2-10);x.lineTo(tail*80,h/2+56);x.lineTo(tail*30+30,h/2-10);x.fillStyle='#fff';x.fill();rr(-w/2,-h/2,w,h,46,'#fff');s.split('|').forEach((q,i,a)=>tx(q,0,(i-(a.length-1)/2)*sz*1.12+3,sz,P.ink))})}
const GY=1340;
function ground(c){x.fillStyle=c;x.fillRect(-3000,GY,7000,1600)}
function shop(t,o){const on=o.on; // facade
 const sky=on?P.yel:'#cfd6d8';x.fillStyle=sky;x.fillRect(-3000,-1600,7000,3600);
 if(on){at(540,820,1,t*.12,()=>{for(let i=0;i<14;i++){x.rotate(PI/7);x.beginPath();x.moveTo(0,0);x.lineTo(-330,-3000);x.lineTo(330,-3000);x.fillStyle='rgba(255,255,255,.22)';x.fill()}})}
 else{for(let i=0;i<7;i++){const X=((i*460+t*22)%3300)-1500;ci(X,330+i%3*70,60,'#e3e8e8');ci(X+70,310+i%3*70,80,'#e3e8e8');ci(X+150,335+i%3*70,58,'#e3e8e8')}}
 const bc=on?'#ffbf1f':'#b9c2c5';[[-1500,640,240],[-1230,760,200],[-1000,590,190],[-780,720,230],[-520,630,190],[-300,780,220],[1160,720,220],[1400,600,190],[1620,760,240],[-40,700,210],[900,640,230],[130,560,150],[790,520,140]].forEach(b=>rr(b[0],b[1],b[2],GY-b[1],14,bc));
 ground(P.ink);x.fillStyle=on?'#fff3c4':'#e2e5e2';x.fillRect(-3000,GY-26,7000,44);
 rr(150,560,780,GY-582,[26,26,0,0],on?'#fff6e4':'#d9cdbd');rr(150,560,780,130,[26,26,0,0],on?P.blue:'#6a5a50');
 tx("SAM'S COFFEE",540,630,72,on?'#fff':'#d9cdbd',{w:850});
 // window
 rr(200,820,440,380,16,on?'#ffe7a8':'#5b5650');x.save();x.beginPath();x.roundRect(200,820,440,380,16);x.clip();
 if(o.inside)o.inside();rr(200,1130,440,90,0,on?P.brown:'#463f3a');x.restore();rr(200,820,440,380,16,null,on?P.ink:'#3d3733',12);ln([420,826,420,1194],on?P.ink:'#3d3733',8);
 // door
 rr(700,820,180,GY-842,[12,12,0,0],on?P.blue:'#6a5a50');rr(724,850,132,250,10,on?'#ffe7a8':'#7d776f');ci(850,1160,11,P.yel);
 at(790,960+S(t*2)*2,1,S(t*2)*.05,()=>{rr(-52,-30,104,60,10,'#fff');tx('OPEN',0,2,26,on?P.grn:'#777')});
 // awning
 for(let i=0;i<9;i++){const X=132+i*90.7;x.beginPath();x.moveTo(X,690);x.lineTo(X+90.7,690);x.lineTo(X+90.7,780);x.arc(X+45.3,780,45.3,0,PI);x.closePath();x.fillStyle=i%2?(on?'#fff':'#e4ddd2'):(on?'#e2573b':'#94615a');x.fill()}
}
function aboard(X,on){at(X,GY+6,1,0,()=>{x.beginPath();x.moveTo(-74,0);x.lineTo(-58,-210);x.lineTo(58,-210);x.lineTo(74,0);x.fillStyle=P.brown;x.fill();rr(-54,-194,108,160,8,P.ink);tx('BEST',0,-160,28,'#fff');tx('COFFEE',0,-126,19,P.yel);tx('IN TOWN',0,-96,17,'#fff');cup(-2,-56,.3)})}
function room(t,full){ // interior
 x.fillStyle=full?'#ffcf5c':'#aeb9b6';x.fillRect(0,-200,1080,2200);x.fillStyle=full?'#ffc02e':'#a2aeab';for(let i=0;i<9;i++)x.fillRect(i*140,-200,62,1300);
 x.fillStyle=full?'#b7683c':'#7d7168';x.fillRect(0,1090,1080,300);
 rr(70,430,400,330,18,P.ink,full?P.brown:'#6b5b50',16);tx('MENU',270,490,48,'#fff');['Coffee','More coffee','Even more'].forEach((m,i)=>tx(m,270,560+i*62,38,i?'#c9cdc8':P.yel,{f:'Glo',w:400}));
 [620,900].forEach((X,i)=>{const a=S(t*1.3+i)*.03;at(X,230,1,a,()=>{ln([0,-480,0,150],P.ink,6);x.beginPath();x.arc(0,210,74,PI,0);x.fillStyle=full?'#e2573b':'#5d4f4a';x.fill();ci(0,214,22,full?'#fff':'#d9d4b8');if(full){x.globalAlpha=.25;x.beginPath();x.moveTo(-74,210);x.lineTo(74,210);x.lineTo(210,760);x.lineTo(-210,760);x.fillStyle='#fff';x.fill();x.globalAlpha=1}})});
 // counter
 rr(560,900,560,300,[18,0,0,0],full?P.blue:'#59646b');rr(536,880,600,40,14,full?'#fff':'#c4c0b6');
 rr(850,730,200,154,16,full?'#e2573b':'#7f8587');rr(872,756,156,44,8,P.ink);ci(890,778,8,P.yel);ci(916,778,8,'#fff');ln([950,820,950,850],P.ink,14)}
function table(X,Y,full){el(X,Y+8,110,14,'rgba(0,0,0,.18)');ln([X,Y,X,Y-150],P.ink,16);ln([X-56,Y,X+56,Y],P.ink,14);rr(X-130,Y-172,260,28,14,full?'#fff':'#d8d2c4')}
function chair(X,Y,f,c){ln([X-40,Y,X-40,Y-120],c,14);ln([X+40,Y,X+40,Y-120],c,14);rr(X-56,Y-138,112,24,10,c);rr(X+(f?34:-54),Y-290,22,160,10,c)}
function weed(X,Y,r){at(X,Y,1,r,()=>{for(let i=0;i<9;i++){x.beginPath();x.ellipse(S(i*2)*10,S(i*3)*10,58-i*3,34+i*3,i*.7,0,7);x.strokeStyle=i%2?'#8d6a3c':'#a98450';x.lineWidth=6;x.stroke()}})}
function phone(X,Y,w,h,r,fn,bz=16){at(X,Y,1,r,()=>{x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.roundRect(-w/2-bz+18,-h/2-bz+26,w+2*bz,h+2*bz,58);x.fill();rr(-w/2-bz,-h/2-bz,w+2*bz,h+2*bz,w*.13,P.ink);x.save();x.beginPath();x.roundRect(-w/2,-h/2,w,h,w*.1);x.clip();x.translate(-w/2,-h/2);fn(w,h);x.restore()})}
const CS={f:'Comic Relief',w:700};
function badsite(t,w,h){x.fillStyle='#c6ff3d';x.fillRect(0,0,w,h);for(let i=0;i<9;i++)for(let j=0;j<16;j++){x.globalAlpha=.35;tx('☕',i*80+(j%2)*40,j*80,34,'#ff3df2',{f:'serif',w:400})}x.globalAlpha=1;
 x.fillStyle='#00f';x.fillRect(0,0,w,70);x.save();tx('*** NOW ON THE INTERNET ***   *** NOW ON THE INTERNET ***',w+260-(t*230)%1500,37,36,'#ff0',CS);x.restore();
 const hue=(t*260)%360;tx('WELCOME TO',w/2,130,54,'#f00',CS);tx("SAM'S",w/2,212,104,`hsl(${hue},95%,45%)`,CS);tx('COFFEE WEB PAGE!!!',w/2,296,50,'#00f',CS);
 rr(90,346,w-180,240,0,'#fff','#888',5);rr(110,366,46,46,0,'#fff','#c00',5);ln([118,374,148,404],'#c00',6);ln([148,374,118,404],'#c00',6);tx('coffee_FINAL_2.bmp',w/2+10,480,36,'#333',{f:'serif',w:400});
 const a=(t*60)%80;x.save();x.beginPath();x.rect(0,618,w,96);x.clip();x.fillStyle='#ffd400';x.fillRect(0,618,w,96);for(let i=-3;i<14;i++){x.beginPath();x.moveTo(i*80+a,714);x.lineTo(i*80+40+a,714);x.lineTo(i*80+100+a,618);x.lineTo(i*80+60+a,618);x.fillStyle='#111';x.fill()}x.restore();rr(70,634,w-140,64,0,'#ffd400');tx('UNDER CONSTRUCTION',w/2,668,35,'#111',CS);
 if((t*3|0)%2)tx('Click HERE!! No, HERE!!',w/2,764,42,'#f0f',CS);
 rr(60,812,w-120,116,0,'#000');tx('You are visitor number',w/2,842,31,'#0f0',CS);tx('0000007',w/2,892,52,'#0f0',{f:'monospace',w:700});
 tx('(6 of them were Sam)',w/2,962,34,'#00f',CS);tx('Last updated: 1999',w/2,1020,34,'#c00',CS)}
function goodsite(k,t,w,h){x.fillStyle='#fbf3e6';x.fillRect(0,0,w,h);const a=(d,l=.5)=>eo(sg(k,d,d+l));
 const g=a(0);x.save();x.beginPath();x.rect(0,0,w,640*g);x.clip();x.fillStyle='#3b1f12';x.fillRect(0,0,w,640);ci(w/2,360,250,'#e2573b');ci(w/2,360,180,P.yel);x.restore();
 const u=a(.35);if(u>0){at(w/2+4,390+(1-u)*300,3.3*bk(sg(k,.35,.85)),S(t*2)*.03,()=>cup(0,0,1,'#fff'))}
 const h1=a(.2);x.globalAlpha=h1;tx("Sam's Coffee",40,64,38,'#fff',{a:'left',f:'Glo',w:400});rr(w-92,50,52,7,3,'#fff');rr(w-92,68,52,7,3,'#fff');
 const q=a(.7);x.globalAlpha=q;tx('The best cup',44,722+40*(1-q),84,P.dark,{a:'left',f:'Glo',w:400});const q2=a(.85);x.globalAlpha=q2;tx('in town.',44,812+40*(1-q2),84,P.dark,{a:'left',f:'Glo',w:400});
 x.globalAlpha=1;const b=bk(sg(k,1.1,1.5));at(w/2,924,b,0,()=>{rr(-w/2+44,-50,w-88,100,50,'#e2573b');tx('Order ahead',0,3,42,'#fff')});
 const m=a(1.35);x.globalAlpha=m;tx('Open now  ·  2 minutes away',w/2,1022,31,P.brown,{w:600,st:'normal'});x.globalAlpha=1}
function logo(X,Y,s,c,d){at(X,Y,s,0,()=>{ci(0,0,12,null,c,5);ci(11.5,-11.5,4.5,d)})}


function dull(t){shop(t,{inside(){man(420,1350,.72,{...SAM,mood:-1,blink:blink(t),look:S(t*.7),aR:[70,-300],aL:[-60,-280],hold(X,Y){cup(X-10,Y-30,1)}})}});aboard(100);const w=(t*150)%3200-1300;weed(w,GY-44-Math.abs(S(t*3.2))*46,t*3.4)}
const Q=[[-1080,0,.9],[-900,3,.95],[-700,5,.9],[-500,1,.95],[-330,6,.92],[-150,2,.95],[10,4,.94],[160,0,.86],[980,3,.92],[1130,5,.95],[1300,1,.9],[1480,6,.95],[1660,2,.92],[1840,4,.9]];
function live(t){shop(t,{on:1,inside(){[0,1,4].forEach((f,i)=>man(270+i*140,1400-Math.abs(S(t*5+i))*16,.72,{...FOLK[f],mood:2,blink:blink(t+i)}))}});
 at(540,470,1,-.06+S(t*2)*.03,()=>{rr(-285,-56,570,112,22,P.ink);tx('SOLD OUT. AGAIN.',0,4,44,P.yel,{w:850})});
 Q.forEach(([X,f,s],i)=>{const j=Math.abs(S(t*4.4+i*1.3)),u=i%3;man(X,GY+34-j*(u?18:44),s,{...FOLK[f],mood:2,blink:blink(t+i*.7),look:X<540?.8:-.8,aL:u==1?[-96,-300]:[-120,-560+S(t*7+i)*36],aR:u==2?[100,-300]:[120,-560-S(t*7+i)*36],hold:u==2?(a,b)=>togo(a,b-34,.95,P.grn):null,holdL:u==1?(a,b)=>togo(a,b-34,.95,P.blue):null})});
 man(690,GY+44,.9,{...SAM,mood:2,blink:blink(t),look:S(t*.9)*.8,aR:[120,-520+S(t*6)*30],aL:[-104,-330],holdL:(a,b)=>{cup(a-6,b-30,1);steam(a-6,b-70,t,.9,.55)}});
 for(let i=0;i<70;i++){const q=(t*.16+((i*37)%100)/100)%1;at(-1300+(i*211)%3700+S(t*2+i)*40,-500+q*1900,1,t*3+i,()=>rr(-14,-8,28,16,3,[P.blue,'#fff',P.pink,'#e2573b',P.grn][i%5]))}}
return{P,FOLK,SAM,MUM,man,shop,room,badsite,goodsite,dull,live,cup,steam,rr,ci,tx,at,phone,GY,S}};
