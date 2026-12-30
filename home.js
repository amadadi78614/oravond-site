/* Oravond home: wipe Sam's shop to life, words that light up, the signature, the ring of screens */
{const {calm,cl,$,q}=Ora,D=document.documentElement;
const tone=()=>Ora.tone();
// ---- opening
const hero=$('hero'),cv=$('hc');
(()=>{if(!window.Art)return;const mk=()=>{const c=document.createElement('canvas');return{c,x:c.getContext('2d'),A:null}};const a=mk(),b=mk();a.A=Art(a.x);b.A=Art(b.x);
let W=0,H=0,r=1,tr=[1,0,0],mob=false;
const paint=(o,t,live)=>{o.x.setTransform(r*tr[0],0,0,r*tr[0],r*tr[1],r*tr[2]);o.A[live?'live':'dull'](t)};
let R=null;const size=()=>{const s=$('hs');W=s.clientWidth;H=s.clientHeight;mob=W<=820;r=Math.min(mob?1.5:1.25,devicePixelRatio||1);for(const o of[a,b]){o.c.width=Math.round(W*r);o.c.height=Math.round(H*r)}
 const k=mob?Math.min(W/1080*1.13,H*.43/790):Math.min(H*.68/790,W*.37/790),gy=mob?H-94:H*.9;tr=[k,(mob?W*.5:W*.755)-540*k,gy-1340*k];if(R)R.size();paint(a,1,false);paint(b,1,true)};
const make=()=>{if(!window.THREE)return null;const T=THREE;let g;try{g=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'low-power'})}catch(e){return null}g.outputEncoding=T.LinearEncoding;g.autoClear=false;
 const tx=c=>{const t=new T.CanvasTexture(c);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;return t};const ta=tx(a.c),tb=tx(b.c);
 const rt=()=>new T.WebGLRenderTarget(256,256,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false});let p=rt(),n=rt();
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),geo=new T.PlaneGeometry(2,2),vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const um={p:{value:null},a:{value:new T.Vector2(-9,-9)},b:{value:new T.Vector2(-9,-9)},s:{value:1},r:{value:.12},f:{value:.985}},
 fm=`precision highp float;varying vec2 v;uniform sampler2D p;uniform vec2 a,b;uniform float s,r,f;void main(){vec2 q=v;q+=(texture2D(p,v+vec2(.004,0.)).r-texture2D(p,v-vec2(.004,0.)).r)*vec2(-.004,0.);float o=(texture2D(p,q).r*2.+texture2D(p,q+vec2(.004,0.)).r+texture2D(p,q-vec2(.004,0.)).r+texture2D(p,q+vec2(0.,.004)).r+texture2D(p,q-vec2(0.,.004)).r)/6.;o=o*f-.0025;vec2 A=vec2(a.x*s,a.y),B=vec2(b.x*s,b.y),V=vec2(v.x*s,v.y),d=B-A;float h=clamp(dot(V-A,d)/max(dot(d,d),1e-6),0.,1.);float e=length(V-A-d*h);o=max(o,smoothstep(r,r*.35,e));gl_FragColor=vec4(vec3(clamp(o,0.,1.)),1.);}`,
 u={a:{value:ta},b:{value:tb},m:{value:null},t:{value:0},s:{value:1},c:{value:new T.Vector2(.5,.4)},k:{value:0}},
 ff=`precision highp float;varying vec2 v;uniform sampler2D a,b,m;uniform float t,s,k;uniform vec2 c;
 float w(vec2 p){return sin(p.x*9.+t*1.1)*.5+sin(p.y*11.-t*.9+p.x*4.)*.5;}
 void main(){vec2 q=vec2(v.x*s,v.y);float n=w(q)*.5+w(q*2.3+3.)*.25;float o=texture2D(m,v).r+n*.16;float d=length(q-vec2(c.x*s,c.y));float fl=k*2.6-d+n*.09;float g=max(o-.42,fl*3.);
 float i=smoothstep(0.,.02,g),e=smoothstep(-.12,-.1,g)*(1.-i);vec3 z=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,i);z=mix(z,vec3(.129,.212,.831),e);gl_FragColor=vec4(z,1.);}`;
 const s1=new T.Scene,s2=new T.Scene;s1.add(new T.Mesh(geo,new T.ShaderMaterial({uniforms:um,vertexShader:vs,fragmentShader:fm,depthTest:false})));s2.add(new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:ff,depthTest:false})));
 return{um,u,ta,tb,size(){g.setPixelRatio(r);g.setSize(W,H,false);um.s.value=u.s.value=W/H;u.c.value.set((tr[1]+540*tr[0])/W,1-(tr[2]+980*tr[0])/H);ta.image=a.c;tb.image=b.c;ta.dispose();tb.dispose();ta.needsUpdate=tb.needsUpdate=true},
 step(A,B,t,k){um.p.value=p.texture;um.a.value.copy(A);um.b.value.copy(B);g.setRenderTarget(n);g.render(s1,cam);g.setRenderTarget(null);[p,n]=[n,p];u.m.value=p.texture;u.t.value=t;u.k.value=k;g.render(s2,cam)},V:T.Vector2}};
let vis=true,raf=0,t0=performance.now(),fr=0,user=0,A,B,pt=null,fl=0;
const flat=()=>{const x=cv.getContext('2d');cv.width=b.c.width;cv.height=b.c.height;x.drawImage(b.c,0,0)};
document.fonts.load('800 40px Archivo').then(()=>{size();if(calm){flat();return}R=make();if(!R){flat();return}A=new R.V(.7,.5);B=new R.V(.7,.5);R.size();loop()});
const mv=e=>{const b=$('hs').getBoundingClientRect(),c=e.touches?e.touches[0]:e;pt=[(c.clientX-b.left)/W,1-(c.clientY-b.top)/H];user=performance.now()};addEventListener('pointermove',mv,{passive:true});addEventListener('touchmove',mv,{passive:true});addEventListener('touchstart',mv,{passive:true});
const loop=()=>{raf=0;if(!vis||document.hidden)return;const n=performance.now(),t=(n-t0)/1000;const bb=hero.getBoundingClientRect(),run=bb.height-innerHeight,k=cl(-bb.top/run/.8);fl=k;
 A.copy(B);if(pt&&n-user<1600){B.set(B.x+(pt[0]-B.x)*.35,B.y+(pt[1]-B.y)*.35)}else{const c=R.u.c.value,s=t*1.15;B.set(B.x+(c.x+Math.cos(s)*(mob?.34:.17)-B.x)*.07,B.y+(c.y+Math.sin(s*1.7)*(mob?.13:.24)-B.y)*.07)}
 R.um.r.value=mob?.085:.15;fr++;if(fr%2==0){paint(b,t,true);R.tb.needsUpdate=true}if(fr%6==0&&k<.9){paint(a,t,false);R.ta.needsUpdate=true}
 R.step(A,B,t,k*k);hero.classList.toggle('aw',k>.42);raf=requestAnimationFrame(loop)};
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&R&&!raf)loop()}).observe(hero);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vis&&R&&!raf)loop()});
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw&&innerWidth<821)return;lw=innerWidth;size()})})();
// ---- words light up, then the signature writes itself
const say=$('say');{const p=say.querySelector('p');p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const ws=q('span',p),sg=$('sg');Ora.sc.push(()=>{const b=say.getBoundingClientRect(),v=innerHeight;if(b.top>v||b.bottom<0)return;const k=calm?1:cl(-b.top/(b.height-v));const n=Math.round(cl(k/.55)*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n));const s=calm?1:cl((k-.55)/.36);sg.style.strokeDashoffset=1500*(1-s);sg.style.fillOpacity=cl((s-.8)*5);say.classList.toggle('sig',!calm&&k>.55)})}
// ---- service panels stack; the one underneath sinks back
{const ps=q('.pn');Ora.sc.push(()=>{if(calm)return;ps.forEach((p,i)=>{const n=ps[i+1];if(!n)return;const k=cl(1-n.getBoundingClientRect().top/innerHeight);p.firstElementChild.style.transform=k?`scale(${1-k*.08}) translateY(${-k*4}vh)`:'';p.firstElementChild.style.opacity=1-k*.55})})}
// ---- live work: screens on a ring
const P=[['Lowveld Padel','A league platform with live standings, player ratings, drafts, registration and a shop. It ran 3 leagues in 2026.','lowveld','lowveld-padel','www.lowveldpadel.co.za','#0b1030','#fff','#d9f23b','#0b1030'],['S Packery Inc.','An animated site for an audit and tax firm, with a get-a-quote flow that captures leads.','packery','s-packery','www.packery.co.za','#dfeaf6','#15203c','#15203c','#fff'],['Valencia Islamic School','The school day as a 3D pop-up storybook, with admissions enquiries and worksheets for parents.','valencia','valencia-islamic-school','vischool.co.za','#0b5e43','#fff','#ffc22e','#12302a'],['Kitchen Scrolls','Our own product. Family recipes, credited to the cook who wrote them.','kitchen','kitchen-scrolls','kitchenscrolls.com','#0a2b1f','#fbf3df','#f0b13a','#0a2b1f']];

$('pans').innerHTML=P.map((p,i)=>`<article class="pan in" ${i!=1?'data-w':'data-l'} style="--b:${p[5]};--c:${p[6]};--a:${p[7]};--k:${p[8]}"><img class="shot" src="img/${p[2]}-desk.webp" width="1600" height="1000" alt="${p[0]} website on a computer" loading="lazy"><img class="ph" src="img/${p[2]}-phone.webp" width="520" height="1125" alt="${p[0]} on a phone" loading="lazy"><div><h3>${p[0]}</h3><p>${p[1]}</p><div class="acts"><a class="btn f" href="https://${p[4]}">Open the site</a><a class="btn" href="/work/${p[3]}.html">Case study</a></div></div></article>`).join('');
const ringWork=async()=>{if(!window.THREE||calm)return;const T=THREE,cv=$('rc');let g;try{g=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'})}catch(e){return}
 g.outputEncoding=T.LinearEncoding;const im=s=>new Promise(r=>{const i=new Image;i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
 const pics=await Promise.all(P.flatMap(p=>[im(`img/${p[2]}-desk.webp`),im(`img/${p[2]}-phone.webp`)]));if(pics.some(x=>!x)){g.dispose();return}await document.fonts.load('80px Gloock');
 let used=0;for(const e of['wheel','touchstart','keydown'])addEventListener(e,()=>used=1,{once:true,passive:true});$('pans').hidden=true;$('rg').hidden=false;if(/^#(services|how|plan|contact)$/.test(location.hash)&&!used)document.querySelector(location.hash).scrollIntoView();
 const N=P.length,sc=new T.Scene,cam=new T.PerspectiveCamera(30,1,.1,100),wait=()=>new Promise(r=>setTimeout(r,0));
 const tx=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t};
 const rr2=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
 const bend=(w,h)=>{const q=new T.PlaneGeometry(w,h,28,1),a=q.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i);a.setZ(i,-x*x*.018)}return q};
 const mt=(t,s)=>new T.MeshBasicMaterial({map:t,transparent:true,side:s||T.FrontSide}),SW=6.2,SH=SW*.625,front=bend(SW,SH);
 const its=[];for(let i=0;i<N;i++){await wait();const p=P[i],o=new T.Group,
  a=mt(tx(1280,800,(x,w,h)=>{x.fillStyle='#0c0d0e';rr2(x,0,0,w,h,30);x.fill();rr2(x,12,12,w-24,h-24,20);x.clip();x.drawImage(pics[i*2],12,12,w-24,h-24)})),
  c=mt(tx(416,900,(x,w,h)=>{x.fillStyle='#0c0d0e';rr2(x,0,0,w,h,58);x.fill();rr2(x,13,13,w-26,h-26,46);x.clip();x.drawImage(pics[i*2+1],13,13,w-26,h-26)}));
  const f=new T.Mesh(front,a),ph=new T.Mesh(new T.PlaneGeometry(1.42,3.07),c);ph.position.set(SW*.36,-SH*.2,.75);o.add(f,ph);for(const m of[a,c])g.initTexture(m.map);sc.add(o);its.push({o,a,c,ph})}
 // the Oravond ring on the floor, with its dot riding round
 const RR=4.6,fl=new T.Mesh(new T.RingGeometry(RR-.2,RR+.2,120),new T.MeshBasicMaterial({color:'#fff',side:T.DoubleSide,transparent:true})),dt=new T.Mesh(new T.CircleGeometry(.44,40),new T.MeshBasicMaterial({color:'#fff',transparent:true}));fl.rotation.x=dt.rotation.x=-Math.PI/2;fl.position.y=-2.55;sc.add(fl,dt);
 const sm=x=>{x=cl(x);return x*x*(3-2*x)},C1=new T.Color,C2=new T.Color,px=new Uint8Array(4);let was=0,nx=0,t01=1,want=0,w=0,h=0,raf=0,last=0,vis=false,tall=false,at=-1,cap=1.5,slow=0;
 const pose=()=>{const e=t01<.5?4*t01**3:1-(-2*t01+2)**3/2,dir=nx>=was?1:-1,A=-dir*Math.PI*e,half=e>=.5;
  its.forEach((t,i)=>{const on=i==(half?nx:was);t.o.visible=on;if(!on)return;t.o.position.set(0,0,RR);t.o.rotation.y=(tall?-.1:-.2)+(half?A+dir*Math.PI:A);const sh=.7+.3*Math.abs(Math.cos(A));for(const q of[t.a,t.c])q.color.setScalar(sh);const u=sm((Math.abs(e-.5)-.3)/.2);t.c.opacity=u;t.ph.visible=u>.01;t.ph.position.x=SW*(tall?.31:.36);t.ph.position.y=-SH*.2-(1-u)*.35});
  C1.set(P[was][7]);C2.set(P[nx][7]);fl.material.color.copy(C1).lerp(C2,e);dt.material.color.copy(fl.material.color);const da=Math.PI*(.16+.2*(was+(nx-was)*e));dt.position.set(Math.cos(da)*(RR+1.15),-2.54,Math.sin(da)*(RR+1.15));
  cam.position.set(0,1.5,tall?19:16.2);cam.lookAt(0,-.35,RR*.55)};
 const sz=()=>{const s=$('rs');w=s.clientWidth;h=s.clientHeight;if(!w)return;tall=w<=820;const r=Math.min(cap,devicePixelRatio||1);if(cv.width!=Math.floor(w*r)||cv.height!=Math.floor(h*r)){g.setPixelRatio(r);g.setSize(w,h,false)}cam.aspect=w/h;
  if(tall){cam.fov=Math.min(70,2*Math.atan(.262/cam.aspect)*180/Math.PI);cam.setViewOffset(w,h,0,-h*.185,w,h)}else{cam.fov=Math.max(27,2*Math.atan(.44/cam.aspect)*180/Math.PI);cam.setViewOffset(w,h,-w*.19,0,w,h)}cam.updateProjectionMatrix();wake()};
 const tk=n=>{raf=0;const gp=last?n-last:16,dl=Math.min(.05,gp/1000);last=n;if(t01>=1&&want!=nx){was=nx;nx=want;t01=0}if(t01<1)t01=Math.min(1,t01+dl/.95);
  if(gp>30&&gp<400){if(++slow>16&&Math.min(cap,devicePixelRatio||1)>.8){cap=Math.max(.75,Math.min(cap,devicePixelRatio||1)-.25);slow=0;sz()}}else if(slow>0)slow-=.25;pose();g.render(sc,cam);if((t01<1||want!=nx)&&vis)wake();else last=0};
 const wake=()=>{if(!raf&&vis)raf=requestAnimationFrame(tk)};
 $('rt').innerHTML=P.map((p,i)=>`<article><h3>${p[0]}</h3><p>${p[1]}</p><div class="acts"><a class="btn f" href="https://${p[4]}">Open the site</a><a class="btn" href="/work/${p[3]}.html">Case study</a></div></article>`).join('');
 $('rn').innerHTML=P.map(p=>`<button type="button">${p[0]}</button>`).join('');
 const rd=()=>{const e=$('rg'),b=e.getBoundingClientRect(),run=e.offsetHeight-innerHeight,v=cl(-b.top/run)*(N-1);
  const n=want=Math.round(v);
  if(n!=at){at=n;const p=P[n],s=$('rs').style;s.setProperty('--b',p[5]);s.setProperty('--c',p[6]);s.setProperty('--a',p[7]);s.setProperty('--k',p[8]);n==1?($('rs').removeAttribute('data-w'),$('rs').setAttribute('data-l','')):($('rs').removeAttribute('data-l'),$('rs').setAttribute('data-w',''));[...$('rt').children].forEach((x,i)=>x.classList.toggle('on',i==n));[...$('rn').children].forEach((x,i)=>i==n?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'));tone()}wake()};
 [...$('rn').children].forEach((b,i)=>b.onclick=()=>{const e=$('rg');scrollTo(0,scrollY+e.getBoundingClientRect().top+(e.offsetHeight-innerHeight)*i/(N-1))});
 addEventListener('scroll',rd,{passive:true});addEventListener('resize',()=>{sz();rd()});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){sz();rd()}},{rootMargin:'10% 0px'}).observe($('rs'));
 // rehearse the turns while hidden so the first scroll does not stall
 sz();const gl=g.getContext();for(let k=0;k<N;k++){was=nx=k;t01=1;pose();g.render(sc,cam);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);await wait()}was=nx=0;rd();was=nx=want;pose();g.render(sc,cam);cv.style.opacity=1};

ringWork();Ora.run()}
