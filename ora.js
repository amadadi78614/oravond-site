/* Ora, the gold dot. Fixed replies only: nothing typed here is sent or stored. */
(()=>{const O=window.Ora||{},calm=O.calm,r=(document.querySelector('script[data-root]')||{dataset:{}}).dataset.root||'',mk=(t,c)=>{const e=document.createElement(t);e.className=c;return e};
const WA='https://wa.me/27835078601?text='+encodeURIComponent('Hi Oravond, Ora sent me.'),L=(u,t,x)=>`<a href="${u}"${x?' target="_blank" rel="noopener"':''}>${t}</a>`;
const A=[
['price|cost|how much|quote|budget|expensive|cheap|rate|fee',`It depends what you need, so I won’t guess. The first call is free, then you get one fixed price in writing before any work starts. ${L('#contact','Tell us what you need')}.`],
['how long|when|time|fast|quick|deadline|urgent',`You get a date with your quote, and a working link to look at every week. No disappearing for three months.`],
['advert|video|tiktok|reel|commercial|marketing|social',`We write, voice and animate them. No filming, nobody has to act. ${L(r+'services/video-adverts.html','Watch a few')}.`],
['mobile|android|iphone|play store',`Android apps, designed, built and published. If you don’t need one, we’ll say so. ${L(r+'services/mobile-apps.html','More about mobile apps')}.`],
['bespoke|custom|system|portal|platform|dashboard|booking|spreadsheet|excel|app',`Ah, a spreadsheet situation. We build systems around how you work: bookings, stock, payments, reports. ${L(r+'services/web-apps.html','More about bespoke apps')}.`],
['invoice|automat|robot|bot|ai|admin|typing|email',`We hand the boring, repeated jobs to software. There’s also a free tool that turns PDF invoices into Excel. ${L(r+'services/invoice-automation.html','More about automation')}.`],
['site|website|web|page|redesign|google|seo',`Designed from scratch, built for phones first. No “Welcome to our website”. ${L(r+'services/websites.html','More about websites')}.`],
['work|portfolio|example|client|made|show',`Four live sites, a few adverts, all real. ${L(r+'work.html','Have a poke around')}.`],
['call|phone|whatsapp|human|person|speak|talk|contact|email|nomz|mohamed|who',`Nomz makes everything and answers his own phone: ${L('tel:+27835078601','+27 83 507 8601')}. Or ${L(WA,'WhatsApp him',1)}.`],
['joke|funny|bored',`My last website joke took too long to load.`],
['are you real|are you ai|are you a|robot',`I’m a dot with eyes and a list of answers. Keep your expectations round.`],
['thank|cool|great|nice|love|lekker|shukran|dankie',`Stop it, I’m going gold.`],
['^hi|hello|hey|salaam|howzit|morning|evening',`Hello. What needs fixing?`]];
const Q=['What do you do?','What does it cost?','Show me your work','I want a human'];
const b=mk('button','ora hid');b.type='button';b.setAttribute('aria-label','Chat with Ora');b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i>';
const s=mk('div','osay no');s.setAttribute('aria-hidden','true');const c=mk('section','och no');c.setAttribute('aria-label','Chat with Ora');c.inert=true;c.innerHTML='<div class="oh"><div><b>Ora</b><small>A dot. Surprisingly helpful.</small></div><button type="button">Close</button></div><div class="ol" role="log" aria-live="polite"></div><div class="oq"></div><form><input aria-label="Ask Ora" placeholder="Ask me something" maxlength="200" autocomplete="off"><button>Ask</button></form>';
document.body.append(b,s,c);const log=c.querySelector('.ol'),inp=c.querySelector('input'),qs=c.querySelector('.oq');
const say=(h,me)=>{const p=document.createElement('p');if(me){p.className='me';p.textContent=h}else p.innerHTML=h;log.append(p);log.scrollTop=log.scrollHeight};
const hap=()=>{b.classList.add('hap');setTimeout(()=>b.classList.remove('hap'),1500)};
const ans=t=>{const x=t.toLowerCase();if(/what do you do|what can you|services|help/.test(x))return`Websites, bespoke apps, mobile apps, video adverts and automation. One person does the lot. Which one’s keeping you up?`;for(const k of[10,9,11])if(new RegExp(A[k][0]).test(x))return A[k][1];const h=A.find(a=>new RegExp('('+a[0]+')').test(x));return h?h[1]:`That one’s above my diameter. ${L(WA,'Ask Nomz on WhatsApp',1)}, he’s better with words.`};
const ask=t=>{t=t.trim();if(!t)return;say(t,true);setTimeout(()=>{say(ans(t));hap()},calm?0:480)};
Q.forEach(t=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.onclick=()=>ask(t);qs.append(e)});c.querySelector('form').onsubmit=e=>{e.preventDefault();ask(inp.value);inp.value=''};
let open=false,first=true;const set=o=>{open=o;c.classList.toggle('no',!o);c.inert=!o;b.setAttribute('aria-expanded',o);s.classList.add('no');if(o){if(first){first=false;say('Hi, I’m Ora. I used to be the dot in the logo. Then I got eyes.');setTimeout(()=>say('What does your business need?'),calm?0:600)}hap();if(matchMedia('(pointer:fine)').matches)inp.focus()}else b.focus({preventScroll:true})};
b.onclick=()=>set(!open);c.querySelector('.oh button').onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&open)set(false)});c.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')=='#contact')set(false)});
// eyes follow the finger, blink now and then, look where you are going when you scroll
const look=(x,y)=>{const q=b.getBoundingClientRect(),dx=x-q.left-q.width/2,dy=y-q.top-q.height/2,d=Math.hypot(dx,dy)||1,m=Math.min(1,d/160);b.style.setProperty('--ex',dx/d*7*m+'px');b.style.setProperty('--ey',dy/d*6*m+'px')};
for(const n of['pointermove','pointerdown','touchmove'])addEventListener(n,e=>{const t=e.touches?e.touches[0]:e;look(t.clientX,t.clientY)},{passive:true});
if(!calm)(function bl(){setTimeout(()=>{b.style.setProperty('--bl',.08);setTimeout(()=>b.style.setProperty('--bl',1),130);bl()},2200+Math.random()*3600)})();
const show=()=>{b.classList.remove('hid')};let told=false,tip=(t,ms)=>{if(open)return;s.textContent=t;s.classList.remove('no');clearTimeout(tip.h);tip.h=setTimeout(()=>s.classList.add('no'),ms)};
setTimeout(show,document.querySelector('.sp')?3400:900);let seen=false;try{seen=sessionStorage.getItem('oh')=='1'}catch(e){}
addEventListener('scroll',()=>{if(!told&&!seen&&scrollY>innerHeight*1.2){told=true;try{sessionStorage.setItem('oh','1')}catch(e){}tip('Psst. I’m the dot from the logo. Ask me anything.',5200)}},{passive:true})})();
