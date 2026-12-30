/* Oravond home: the metal, words that light up, the signature, the ring of screens */
{const {calm,cl,$,q}=Ora;const tone=()=>Ora.tone();
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),io=k=>k*k*(3-2*k);
{const st=$('stage'),ps=q('.pn',st),cs=ps.map(p=>hex(p.dataset.bg)),sp=ps.map(p=>+p.dataset.s);let wake=0,poke=false,t9=0;
const at=y=>{let i=0;while(i<ps.length-1&&y>=ps[i+1].offsetTop)i++;const p=ps[i];return[i,cl((y-p.offsetTop)/p.offsetHeight)]};
const m=Metal($('mc'),{tick(s,t,a){const y=scrollY-st.offsetTop,[i,f]=at(y),j=Math.min(ps.length-1,i+1),k=i==j?0:cl((f-.46)/.54);
 const mob=innerWidth<=820,as=a.as();const cov=document.querySelector('.sp')||document.documentElement.classList.contains('spl');if(cov)t9=t;if(!poke&&!cov&&(a.near()||t-t9>3.6||y>30)){poke=true;st.classList.add('aw')}wake+=((poke?1:0)-wake)*.045;if(calm)wake=1;
 if(i==0&&k<=0){s.a=0;s.b=1;s.k=io(cl((wake-.12)/.8))}else if(i==0){s.a=1;s.b=sp[1];s.k=io(k)}else{s.a=sp[i];s.b=sp[j];s.k=io(k)}
 s.w=io(cl(wake*1.5));s.d=io(cl((wake-.45)*2));for(let c=0;c<3;c++)s.c[c]=cs[i][c]+(cs[j][c]-cs[i][c])*io(k);
 const zz=n=>n==4||n==5?1.12:n==2||n==3?.86:1,za=i==0?1:zz(sp[i]),zb=zz(sp[j]),z=za+(zb-za)*io(k);
 if(mob){const F=n=>{const p=ps[n],W=innerWidth,H=$('mc').clientHeight;if(!p._f||p._f[4]!=W*1e4+H){const t=p.querySelector('.pt'),u=t.firstElementChild,b=t.querySelector('.bt'),A=u.offsetTop+u.offsetHeight+10,B=b.offsetTop-14,sh=n==0?1:sp[n],rh=[.95,1.34,1.06,1.06,1.24,1.26,1.36][sh],rw=[1.3,1.42,1.62,1.62,1.1,1.2,1.42][sh],hh=Math.max(60,(B-A)/2),u1=1.935/(H/2);p._f=[Math.min(1.05,hh*u1/rh,W/2*.95*u1/rw),(1-(A+B)/H)*1.935,0,0,W*1e4+H]}return p._f},a1=F(i),b1=F(j),e=io(k);s.z=a1[0]+(b1[0]-a1[0])*e;s.x=0;s.y=a1[1]+(b1[1]-a1[1])*e}else{s.z=z*Math.min(1.14,as*.62);s.x=as*1.935*.45;s.y=-.02}
 ps.forEach((p,n)=>{const e=n==i?1-cl((f-(i?.27:.17))/.17):n==i+1?cl((k-.86)/.14):0;const x=p._e||(p._e=p.querySelector('.pt'));if(x._o!==e){x._o=e;x.style.opacity=e;x.style.transform=`translateY(${n==i?0:(1-e)*40}px)`;x.style.visibility=e<.02?'hidden':'visible'}})}});
if(!m)st.classList.add('nogl')}
const say=$('say');{const p=say.querySelector('p');p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const ws=q('span',p),sg=$('sg');Ora.sc.push(()=>{const b=say.getBoundingClientRect(),v=innerHeight;if(b.top>v||b.bottom<0)return;const k=calm?1:cl(-b.top/(b.height-v));const n=Math.round(cl(k/.55)*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n));const s=calm?1:cl((k-.55)/.36);sg.style.strokeDashoffset=1500*(1-s);sg.style.fillOpacity=cl((s-.8)*5);say.classList.toggle('sig',!calm&&k>.55)})}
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
