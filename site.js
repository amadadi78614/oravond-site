/* Oravond: page wipe, menu, rising words, rolling buttons, moving lines, demos */
(()=>{const D=document.documentElement,q=(s,e=document)=>[...e.querySelectorAll(s)],$=s=>document.getElementById(s),cl=v=>Math.min(1,Math.max(0,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;D.classList.add('js');
const O=window.Ora={calm,cl,q,$,sc:[],tone:()=>{}};
// rolling words
q('.btn:not(.mb),.rl').forEach(b=>{if(b.children.length)return;const t=b.textContent;b.innerHTML='<span class="ro"><span></span><span aria-hidden="true"></span></span>';q('.ro span',b).forEach(s=>s.textContent=t)});
// headings split into words
q('[data-sp]').forEach(h=>{let n=0;const go=e=>[...e.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const a=document.createElement('span'),b=document.createElement('span');a.className='w';b.textContent=w;b.style.setProperty('--i',n++);a.append(b);f.append(a)});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='BR')go(c)});go(h)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});q('[data-sp],[data-up]').forEach(e=>io.observe(e));
// wipe between pages
const w=document.createElement('div');w.className='wipe';w.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" fill="none" stroke="#131415" stroke-width="5"/><circle cx="31.5" cy="8.5" r="4.5" fill="#2136d4"/></svg>';document.body.append(w);
let came=false;try{came=sessionStorage.getItem('ow')=='1';sessionStorage.removeItem('ow')}catch(e){}
if(came&&!calm){w.classList.add('cv');requestAnimationFrame(()=>requestAnimationFrame(()=>{w.classList.add('go');w.classList.remove('cv')}))}
addEventListener('pageshow',e=>{if(e.persisted)w.className='wipe'});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||calm||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||!/^https?:/.test(a.href))return;const u=new URL(a.href);if(u.origin!=location.origin||u.pathname==location.pathname)return;e.preventDefault();w.style.setProperty('--wx',(e.clientX||innerWidth/2)+'px');w.style.setProperty('--wy',(e.clientY||innerHeight/2)+'px');w.classList.add('go');w.offsetWidth;w.classList.add('cv');try{sessionStorage.setItem('ow','1')}catch(x){}setTimeout(()=>location.href=a.href,600);setTimeout(()=>w.className='wipe',4000)});
let lenis=null;
// the logo splash: a drop lands, bursts, and pulls itself together into the ring
const splash=O.splash=()=>{if(calm||document.querySelector('.sp')){D.classList.remove('spl');return}
 const e=document.createElement('div');e.className='sp';e.setAttribute('aria-hidden','true');e.innerHTML='<canvas></canvas><svg><circle r="0" fill="#ffd43a"/></svg><p>'+[...'oravond'].map(c=>`<span>${c}</span>`).join('')+'</p>';document.body.append(e);D.classList.remove('spl');
 const c=e.firstChild,x=c.getContext('2d'),dot=e.querySelector('circle'),ls=q('p span',e),W=innerWidth,H=innerHeight,R=Math.min(W*.19,118),X=W/2,Y=H/2-R*.55,N=16,TW=6.2832,dp=Math.min(1.5,devicePixelRatio||1);c.width=W*dp;c.height=H*dp;
 const sg=(t,a,b)=>cl((t-a)/(b-a)),eo=k=>1-(1-k)**3,io=k=>k*k*(3-2*k),bk=k=>k<=0?0:1+2.2*(k-1)**3+1.2*(k-1)**2;
 const B=Array.from({length:N},(_,i)=>{const r=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};return{a:i/N*TW-1.2+(r(1)-.5)*.25,d:R*(1.35+r(2)*1.35),s:R*(.10+r(3)*.15),w:r(4)*.10}});
 const ball=(px,py,r)=>{if(r<=0)return;x.beginPath();x.arc(px,py,r,0,7);x.fill()};let t0=0,quit=0;
 e.onclick=()=>{if(!quit)quit=performance.now()};
 const fr=n=>{t0=t0||n;const t=(n-t0)/1000;x.setTransform(dp,0,0,dp,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);x.fillStyle=x.strokeStyle='#fff';
  if(t<.42){const k=t/.42,y=-60+(Y+60)*k*k,st=1+k*.9;x.save();x.translate(X,y);x.scale(1/Math.sqrt(st),st);ball(0,0,R*.34);x.restore();ball(X,y-R*(.55+k*.75),R*.12*k)}
  else{const u=t-.42;const sq=sg(u,0,.10),core=1-io(sg(u,.10,.42));x.save();x.translate(X,Y);x.scale(1+.9*sq*core,1-.35*sq*core);ball(0,0,R*(.34+.5*eo(sq))*core);x.restore();
   B.forEach(b=>{const o=eo(sg(u,b.w*.3,.34+b.w)),i=io(sg(u,.30+b.w,.78+b.w)),d=b.d*o*(1-i)+R*i,a=b.a+(1-i)*.35*o;const tl=1-sg(u,.05,.34);if(tl>0&&o>0){x.lineWidth=b.s*1.5*tl;x.lineCap='round';x.beginPath();x.moveTo(X+Math.cos(a)*R*.3,Y+Math.sin(a)*R*.3);x.lineTo(X+Math.cos(a)*d,Y+Math.sin(a)*d);x.stroke()}if(i<1){ball(X+Math.cos(a)*d,Y+Math.sin(a)*d,b.s*(1-.15*i)+R*.12*i*(1-i));if(o<1)ball(X+Math.cos(a)*d*.62,Y+Math.sin(a)*d*.62,b.s*.7*(1-o))}
    const g=io(sg(u,.60+b.w,.98+b.w));if(g>0){x.lineWidth=R*.417*Math.min(1,.45+g*.6);x.lineCap='round';x.beginPath();x.arc(X,Y,R,b.a-g*TW/N*.75,b.a+g*TW/N*.75);x.stroke()}});
   const w=u>.95?Math.sin((u-.95)*24)*Math.exp(-(u-.95)*7)*.06:0;c.style.transform=w?`scale(${1+w},${1-w})`:'';c.style.transformOrigin=`${X}px ${Y}px`;
   const k=sg(u,.92,1.22),j=eo(k);dot.setAttribute('r',R*.375*Math.min(1,k*3));dot.setAttribute('cx',X+R*.958*(.2+.8*j));dot.setAttribute('cy',Y-R*.958*j-Math.sin(k*3.1416)*R*.9)}
  ls.forEach((l,i)=>{const k=bk(sg(t,1.42+i*.035,1.74+i*.035));l.style.transform=`translateY(${(1-k)*115}%)`});
  const T=quit?(n-quit)/1000:t-2.45;if(T>0){const k=sg(T,0,.62);e.style.setProperty('--h',io(k)*k*Math.hypot(W,H)*.52+'px');e.style.pointerEvents='none';if(k>=1){e.remove();O.tone();return}}
  requestAnimationFrame(fr)};document.fonts.load('680 60px Archivo').finally(()=>requestAnimationFrame(fr))};
if(D.classList.contains('spl'))splash();
q('.hd .brand').forEach(b=>b.addEventListener('click',e=>{if($('stage')){e.preventDefault();lenis?lenis.scrollTo(0,{immediate:true}):scrollTo(0,0);splash()}}));
// menu
const m=$('menu'),mb=$('mb'),mn=o=>{m.classList.toggle('o',o);m.inert=!o;mb.setAttribute('aria-expanded',o);lenis&&(o?lenis.stop():lenis.start());(o?$('mx'):mb).focus({preventScroll:true})};if(m){m.inert=true;mb.onclick=()=>mn(true);$('mx').onclick=()=>mn(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&m.classList.contains('o'))mn(false)});q('a',m).forEach(a=>{a.addEventListener('click',()=>{if(a.hash&&a.pathname==location.pathname)mn(false)});if(a.dataset.k)a.onpointerenter=()=>m.style.background=a.dataset.k})}
if(window.Lenis&&fine&&!calm){lenis=new Lenis({lerp:.11,anchors:true});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}O.lenis=()=>lenis;
O.to=y=>lenis?lenis.scrollTo(y):scrollTo({top:y,behavior:calm?'auto':'smooth'});
// header colour follows what is under it
const hd=$('hd');O.tone=()=>{if(!hd)return;let v=null;for(const e of document.elementsFromPoint(Math.min(80,innerWidth/4),36)){if(e==document.body||e==D)continue;if(e.closest('.hd,.menu,.wipe,.sp,.ora,.osay,.och'))continue;const c=e.closest('[data-w],[data-l],.b-blue,.b-grn,.b-ink,.b-red');v=!!c&&!c.hasAttribute('data-l');break}if(v!==null)hd.classList.toggle('w',v)};
// lines of words, faster when you scroll faster
const mq=q('.mq').map((e,i)=>{const d=e.firstElementChild;d.innerHTML+=d.innerHTML+d.innerHTML+d.innerHTML;d.setAttribute('aria-hidden','true');return{e,d,x:0,s:i%2?-1:1,on:false}});const mo=new IntersectionObserver(es=>es.forEach(e=>{mq.find(m=>m.e==e.target).on=e.isIntersecting;kick()}));mq.forEach(m=>mo.observe(m.e));
let v=0,py=scrollY,raf=0,lt=0;const kick=()=>{if(!raf&&!calm)raf=requestAnimationFrame(run)};const run=t=>{raf=0;const dt=Math.min(50,t-lt||16);lt=t;v*=.93;let any=false;mq.forEach(m=>{if(!m.on)return;any=true;const W=m.d.scrollWidth/4;m.x=(m.x+m.s*(dt*.055+Math.abs(v)*.34))%W;if(m.x<0)m.x+=W;m.d.style.transform=`translateX(${-m.x}px) skewX(${Math.max(-9,Math.min(9,-v*.25))}deg)`});any?kick():lt=0};
let tk=0;const on=()=>{tk=0;const y=scrollY,d=y-py;v+=(d-v)*.3;if(Math.abs(d)>5&&hd){hd.classList.toggle('up',d>0&&y>innerHeight*.8);py=y}hd&&hd.classList.toggle('sc',y>innerHeight*.6);O.sc.forEach(f=>f(y));O.tone();kick()};addEventListener('scroll',()=>tk||(tk=requestAnimationFrame(on)),{passive:true});addEventListener('resize',()=>requestAnimationFrame(on));O.run=on;
// rings behind headings, turned gently by the scroll
q('.rgs').forEach(s=>{s.setAttribute('viewBox','-100 -100 200 200');s.setAttribute('preserveAspectRatio','xMidYMid slice');s.innerHTML=Array.from({length:9},(_,i)=>`<circle cx="${70-i*2}" cy="${-50+i*3}" r="${16+i*17}" fill="none" stroke="currentColor" stroke-width=".35"/>`).join('');if(!calm)O.sc.push(()=>{const b=s.getBoundingClientRect();if(b.bottom>-100&&b.top<innerHeight+100)s.style.transform=`translateY(${b.top*-.12}px) scale(${1+cl(-b.top/900)*.5})`})});
// before and after: drag the line
q('.ba').forEach(b=>{const c=b.querySelector('canvas'),x=c.getContext('2d'),h=b.querySelector('.hn'),r=b.querySelector('input');if(!window.Art)return;const A=Art(x);let k=.5,vis=false,used=false,t0=performance.now(),tm=0,last=0;c.width=540;c.height=1000;const W=600,H=1111;
 const dr=t=>{tm=0;if(!vis)return;if(t-last<32){tm=requestAnimationFrame(dr);return}last=t;const s=(t-t0)/1000;if(!used&&!calm)k=.5+Math.sin(s*1.1)*.32;x.setTransform(.9,0,0,.9,0,0);x.save();A.badsite(s,W,H);x.restore();x.save();x.beginPath();x.rect(W*k,0,W,H);x.clip();A.goodsite(3,s,W,H);x.restore();h.style.left=k*100+'%';if(!calm)tm=requestAnimationFrame(dr)};
 r.addEventListener('input',()=>{used=true;k=r.value/100;if(calm)dr(1e9)});new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!tm)document.fonts.ready.then(()=>tm=requestAnimationFrame(dr))}).observe(b)});
q('.auto').forEach(a=>{const f=()=>a.style.setProperty('--aw',a.clientWidth+'px');f();addEventListener('resize',f)});
q('.apx .g').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b)q('button',g).forEach(x=>x.classList.toggle('y',x==b))});
// adverts
const dg=$('dg'),dv=$('dv');if(dg){q('.vid button').forEach(b=>b.onclick=()=>{const r=O.root||'';dv.poster=`${r}img/ad-${b.dataset.v}.webp`;dv.src=`${r}img/ad-${b.dataset.v}.mp4`;dg.setAttribute('aria-label',b.dataset.n);dg.showModal();lenis&&lenis.stop();dv.play().catch(()=>{})});dg.addEventListener('close',()=>{dv.pause();dv.removeAttribute('src');dv.load();lenis&&lenis.start()});dg.onclick=e=>{if(e.target==dg)dg.close()};$('dx').onclick=()=>dg.close();$('dq').onclick=()=>dg.close()}
O.root=(document.querySelector('script[data-root]')||{dataset:{}}).dataset.root||'';
const vo=new IntersectionObserver(es=>es.forEach(e=>{const x=e.target;e.isIntersecting&&!calm?x.play().catch(()=>{}):x.pause()}),{threshold:.2});q('video[data-loop]').forEach(x=>vo.observe(x));
// one shape on a service page: it arrives as the ring and melts into place
const mt=document.querySelector('.mt');if(mt&&window.Metal){const hx=[1,3,5].map(i=>parseInt(mt.dataset.bg.substr(i,2),16)/255);Metal(mt,{root:O.root,tick(s,t,a){const mob=innerWidth<=820,as=a.as(),k=calm?1:cl((t-.7)/1.5),n=+mt.dataset.s;s.a=1;s.b=n;s.k=k*k*(3-2*k);s.w=s.d=1;s.c=hx;const z=n==4||n==5?1.12:n==6?1:.86;if(mob){s.z=z*Math.min(.80,as*1.93/1.72);s.x=0;s.y=-.72}else{s.z=z*Math.min(1.14,as*.62);s.x=as*1.935*.46;s.y=-.05}}})}
// contact form
const f=$('eq');if(f){const say=()=>{const a=$('q1').value.trim(),n=$('q3').value.trim(),e=$('er'),bad=!a?$('q1'):!n?$('q3'):null;e.hidden=!bad;if(bad){e.textContent=!a?'Give us something to work with. One line is fine.':'And you are?';bad.focus();return null}return`Hi Oravond,\n\nAbout my business: ${a}\nWhat I need: ${$('q2').value}\nFrom: ${n}`};const go=u=>{const a=document.createElement('a');a.href=u;a.rel='noopener';if(u.startsWith('http'))a.target='_blank';a.click()};f.onsubmit=e=>{e.preventDefault();const t=say();if(t)go('https://wa.me/27835078601?text='+encodeURIComponent(t))};$('em').onclick=()=>{const t=say();if(t)go('mailto:hello@oravond.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent(t))}}
on()})();
