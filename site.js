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
// menu
const m=$('menu'),mb=$('mb'),mn=o=>{m.classList.toggle('o',o);m.inert=!o;mb.setAttribute('aria-expanded',o);lenis&&(o?lenis.stop():lenis.start());(o?$('mx'):mb).focus({preventScroll:true})};let lenis=null;
if(m){m.inert=true;mb.onclick=()=>mn(true);$('mx').onclick=()=>mn(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&m.classList.contains('o'))mn(false)});q('a',m).forEach(a=>{a.addEventListener('click',()=>{if(a.hash&&a.pathname==location.pathname)mn(false)});if(a.dataset.k)a.onpointerenter=()=>m.style.background=a.dataset.k})}
if(window.Lenis&&fine&&!calm){lenis=new Lenis({lerp:.11,anchors:true});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}O.lenis=()=>lenis;
O.to=y=>lenis?lenis.scrollTo(y):scrollTo({top:y,behavior:calm?'auto':'smooth'});
// header colour follows what is under it
const hd=$('hd');O.tone=()=>{if(!hd)return;let v=null;for(const e of document.elementsFromPoint(Math.min(80,innerWidth/4),36)){if(e.closest('.hd,.menu,.wipe'))continue;const c=e.closest('[data-w],[data-l],.b-blue,.b-grn,.b-ink');v=!!c&&!c.hasAttribute('data-l');break}if(v!==null)hd.classList.toggle('w',v)};
// lines of words, faster when you scroll faster
const mq=q('.mq').map((e,i)=>{const d=e.firstElementChild;d.innerHTML+=d.innerHTML+d.innerHTML+d.innerHTML;d.setAttribute('aria-hidden','true');return{e,d,x:0,s:i%2?-1:1,on:false}});const mo=new IntersectionObserver(es=>es.forEach(e=>{mq.find(m=>m.e==e.target).on=e.isIntersecting;kick()}));mq.forEach(m=>mo.observe(m.e));
let v=0,py=scrollY,raf=0,lt=0;const kick=()=>{if(!raf&&!calm)raf=requestAnimationFrame(run)};const run=t=>{raf=0;const dt=Math.min(50,t-lt||16);lt=t;v*=.93;let any=false;mq.forEach(m=>{if(!m.on)return;any=true;const W=m.d.scrollWidth/4;m.x=(m.x+m.s*(dt*.055+Math.abs(v)*.34))%W;if(m.x<0)m.x+=W;m.d.style.transform=`translateX(${-m.x}px) skewX(${Math.max(-9,Math.min(9,-v*.25))}deg)`});any?kick():lt=0};
let tk=0;const on=()=>{tk=0;const y=scrollY,d=y-py;v+=(d-v)*.3;if(Math.abs(d)>5&&hd){hd.classList.toggle('up',d>0&&y>innerHeight*.8);py=y}hd&&hd.classList.toggle('sc',y>innerHeight*.6);O.sc.forEach(f=>f(y));O.tone();kick()};addEventListener('scroll',()=>tk||(tk=requestAnimationFrame(on)),{passive:true});addEventListener('resize',()=>requestAnimationFrame(on));O.run=on;
// rings behind headings, turned gently by the scroll
q('.rgs').forEach(s=>{s.setAttribute('viewBox','-100 -100 200 200');s.setAttribute('preserveAspectRatio','xMidYMid slice');s.innerHTML=Array.from({length:9},(_,i)=>`<circle cx="${70-i*2}" cy="${-50+i*3}" r="${16+i*17}" fill="none" stroke="currentColor" stroke-width="${i%3?.7:5}"/>`).join('');if(!calm)O.sc.push(()=>{const b=s.getBoundingClientRect();if(b.bottom>-100&&b.top<innerHeight+100)s.style.transform=`translateY(${b.top*-.12}px) scale(${1+cl(-b.top/900)*.5})`})});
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
// contact form
const f=$('eq');if(f){const say=()=>{const a=$('q1').value.trim(),n=$('q3').value.trim(),e=$('er'),bad=!a?$('q1'):!n?$('q3'):null;e.hidden=!bad;if(bad){e.textContent=!a?'Give us something to work with. One line is fine.':'And you are?';bad.focus();return null}return`Hi Oravond,\n\nAbout my business: ${a}\nWhat I need: ${$('q2').value}\nFrom: ${n}`};const go=u=>{const a=document.createElement('a');a.href=u;a.rel='noopener';if(u.startsWith('http'))a.target='_blank';a.click()};f.onsubmit=e=>{e.preventDefault();const t=say();if(t)go('https://wa.me/27835078601?text='+encodeURIComponent(t))};$('em').onclick=()=>{const t=say();if(t)go('mailto:hello@oravond.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent(t))}}
on()})();
