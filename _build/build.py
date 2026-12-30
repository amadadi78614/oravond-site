# Builds every Oravond page from one shell. Run: python3 _build/build.py
import re,os
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(B);V='1'
rd=lambda p:open(os.path.join(B,'src',p)).read()
LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="31.5" cy="8.5" r="4.5"/></svg>'
ICON='''<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23131415'/%3E%3Ccircle cx='20' cy='20' r='11' fill='none' stroke='%23fff' stroke-width='5'/%3E%3Ccircle cx='31' cy='9' r='4' fill='%23ffd43a'/%3E%3C/svg%3E">'''
WA='https://wa.me/27835078601?text='
SV=[('websites','Websites','b-blue','#2136d4'),('web-apps','Bespoke apps','b-yel','#b98c00'),('mobile-apps','Mobile apps','b-pink','#c2527e'),('video-adverts','Video adverts','b-red','#c8431a'),('invoice-automation','Automation','b-grn','#0f6b4c')]
def seo(s):
    k=[re.search(r'<title>.*?</title>',s).group(0)]+re.findall(r'<meta (?:name="description"|name="google[^"]*"|property="og:[^"]*"|name="twitter:card")[^>]*>',s)+re.findall(r'<link rel="canonical"[^>]*>',s)+re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>',s)
    return re.sub(r'og\.jpg(\?v=\d+)?','og.jpg?v=4','\n'.join(k))
def page(path,head,body,r='',js='',w=False,extra='',theme='#eceeeb'):
    svc=''.join(f'<li style="--i:{i}"><a href="{r}{u}" data-k="{c}">{t}</a></li>' for i,(t,u,c) in enumerate([('Work','work.html','#131415')]+[(n,f'services/{k}.html',c) for k,n,_,c in SV]+[('Say hello','index.html#contact','#2136d4')]))
    h=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
{head}
<meta name="theme-color" content="{theme}">
{ICON}
<link rel="preload" href="{r}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="{r}fonts/gloock.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}site.css?v={V}">{extra}
</head><body>
<header class="hd in{' w' if w else ''}" id="hd"><a class="brand" href="{r}index.html" aria-label="Oravond home">{LOGO}oravond</a><nav aria-label="Main"><a class="btn go" href="{r}index.html#contact">Say hello</a><button class="btn mb" id="mb" aria-expanded="false" aria-controls="menu" aria-label="Menu"><svg viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 2h12"/><path d="M2 12h12"/></svg></button></nav></header>
<div class="menu in" id="menu"><div class="t"><span class="brand">{LOGO}oravond</span><button class="btn" id="mx">Close</button></div><ul>{svc}</ul><div class="ft"><span>hello@oravond.com</span><span>+27 83 507 8601</span></div></div>
<main>
{body}
</main>
<dialog id="dg"><div class="dgi"><video id="dv" controls playsinline></video><div class="acts"><a class="btn f" id="dq" href="{r}index.html#contact">I want one</a><button class="btn" id="dx" type="button">Close</button></div></div></dialog>
<script src="{r}lenis.min.js"></script><script src="{r}art.js?v={V}"></script><script src="{r}site.js?v={V}" data-root="{r}"></script>{js}
<script src="{r}hit.js" defer></script>
</body></html>
'''
    os.makedirs(os.path.dirname(os.path.join(R,path)) or R,exist_ok=True);open(os.path.join(R,path),'w').write(h)
def foot(r):
    return f'''<nav class="svl" aria-label="Services">{''.join(f'<a href="{r}services/{k}.html">{n}</a>' for k,n,_,_ in SV)}<a href="{r}work.html">Work</a></nav>
<div class="big-f" aria-hidden="true">oravond</div>
<footer class="foot"><span>© 2026 Oravond</span><span>A brand of Buy-N-Gain SA (Pty) Ltd</span><a href="{r}privacy.html">Privacy</a><span>Created by Nomz</span></footer>'''
def contact(r,home=False):
    o=''.join(f'<option>{x}</option>' for x in ['A website','A bespoke app','A mobile app','A video advert','Automation','No idea, help'])
    return f'''<section class="sec in b-blue" id="contact" style="padding-bottom:0"><svg class="rgs" aria-hidden="true"></svg><h2 class="xl" data-sp>Go on, <i>say something</i></h2>
<div class="cg"><form id="eq" novalidate><label for="q1">What does your business do?</label><textarea id="q1" rows="3" placeholder="We bake. Nobody knows we bake." required></textarea><label for="q2">What do you need?</label><select id="q2">{o}</select><label for="q3">And you are?</label><input id="q3" autocomplete="name" placeholder="Name and business" required><p id="er" role="alert" hidden></p><div class="acts"><button class="btn f" type="submit">Send on WhatsApp</button><button class="btn" type="button" id="em">Send by email</button></div><small>It opens your own WhatsApp or email, ready to go. Nothing is sent until you press send.</small></form>
<div class="big"><p style="margin-bottom:26px;max-width:32ch">The first call is free and takes 20 minutes. We’ve timed it.</p><a href="mailto:hello@oravond.com"><span>Email</span>hello@oravond.com</a><a href="tel:+27835078601"><span>Phone</span>+27 83 507 8601</a></div></div>
{foot(r)}</section>'''
STEPS=[('Free 20-minute call','You talk, we listen. There is no 47-slide presentation.'),('Fixed quote','One price, in writing. It doesn’t grow when you’re not looking.'),('Weekly previews','A working link every week, so you never have to ask “any news?”'),('Launch and support','It goes live and we stay. Same number, same person.')]
steps=lambda:'<ol class="st">'+''.join(f'<li data-up style="--d:{i}"><b aria-hidden="true">{i+1}</b><h3>{a}</h3><p>{b}</p></li>' for i,(a,b) in enumerate(STEPS))+'</ol>'
# ---- demos
PLAY='<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="30"/><path d="M24 18l18 12-18 12z"/></svg>'
def ba(r): return '<div class="demo"><div class="scr ba"><canvas aria-hidden="true"></canvas><span class="hn"></span><input type="range" min="0" max="100" value="50" aria-label="Drag to compare Sam’s old website with his new one"></div></div>'
def wall(r):
    d=[('lowveld-desk','Lowveld Padel'),('packery-desk','S Packery Inc.'),('valencia-desk','Valencia Islamic School'),('kitchen-desk','Kitchen Scrolls')]
    p=['packery-phone','kitchen-phone','lowveld-phone','valencia-phone','packery-phone','kitchen-phone']
    a=''.join(f'<img src="{r}img/{k}.webp" width="1600" height="1000" alt="{n} website">' for k,n in d);a2=a.replace('alt="','aria-hidden="true" alt="" data-n="')
    b=''.join(f'<img src="{r}img/{k}.webp" width="520" height="1125" alt="">' for k in p)
    c=''.join(f'<img src="{r}img/{k}.webp" width="1600" height="1000" alt="">' for k in ['kitchen-desk','valencia-desk','lowveld-desk-2','packery-desk'])
    return f'<div class="wall demo"><div class="r1">{a}{a2}</div><div class="r2">{b}{b}</div><div class="r3">{c}{c}</div></div>'
def sheet(r):
    c=['Name','Date','Paid?','Ask Linda','Thabo','31/02','yes???','#REF!','Priya','last wk','no','R 4 210','Old Thabo','###','maybe','#VALUE!','Copy of Priya','soon','ask her','#REF!','DO NOT','DELETE','THIS','ROW']
    return '<div class="demo xl-d"><div class="sheetx" aria-hidden="true"><b>final_v7_REAL_use_this_one.xlsx</b><div>'+''.join(f'<span{" class=er" if x[0]=="#" else ""}>{x}</span>' for x in c)+f'</div></div><div class="scr"><img src="{r}img/lowveld-phone.webp" width="520" height="1125" alt="The Lowveld Padel league platform on a phone"></div></div>'
def appd(r): return '<div class="demo"><div class="scr apx"><div class="p"><small>Concept: a salon booking app</small><b>Book a cut and style</b><span>Friday</span><div class="g"><button type="button">09:00</button><button type="button" class="y">10:30</button><button type="button">12:00</button><button type="button">14:30</button></div><span>With: Naledi, senior stylist<br>Takes: 45 minutes</span><span class="ct2">Pay deposit and book</span></div><div class="nt" aria-hidden="true"><b>Your hair called.</b>It misses us. Friday 10:30?</div></div></div>'
def vids(r):
    v=[('bunny','Bunny chow, an advert for Kitchen Scrolls',0),('coffee','The coffee shop, an advert for Oravond',1),('peach','Double peach, an advert for Kitchen Scrolls',1)]
    return '<div class="demo vid">'+''.join(f'<button type="button" data-v="{k}" data-n="{n}" class="scr" aria-label="Play with sound: {n}">'+(f'<video data-loop muted loop playsinline preload="none" poster="{r}img/ad-{k}.webp" src="{r}img/ad-{k}-clip.mp4" tabindex="-1" aria-hidden="true"></video>' if c else f'<img src="{r}img/ad-{k}.webp" alt="">')+PLAY+'</button>' for k,n,c in v)+'</div>'
def auto(r): return '<div class="demo"><div class="auto" aria-hidden="true">'+''.join(f'<div class="pp" style="--i:{i}">{n}</div>' for i,n in enumerate(['Invoice','Order','Email','Statement']))+''.join(f'<div class="tk" style="--i:{i}">{n}</div>' for i,n in enumerate(['Checked','Captured','Sorted','Matched']))+'<div class="bx"></div></div></div>'
# ---- home
PN=[('websites','b-blue','Websites <i>people don’t close</i>','If your site still says “Welcome to our website”, we need to talk.',wall),
('web-apps','b-yel','Bespoke <i>apps</i>','Your whole business runs on one spreadsheet. Only Linda knows the password. Linda is on leave.',sheet),
('mobile-apps','b-pink','Mobile <i>apps</i>','They check their phone before they say good morning. You could be there. Looking good, too.',appd),
('video-adverts','b-red','Video <i>adverts</i>','Nobody has ever sent a brochure to the family group. Tap one.',vids),
('invoice-automation','b-grn','Boring jobs, <i>automated</i>','Somebody on your team types invoices all day. They’ve seen things. Let the software do it.',auto)]
names={k:n for k,n,_,_ in SV}
home=f'''<section class="hero" id="hero"><div class="hs" id="hs"><canvas id="hc" aria-hidden="true"></canvas>
<div class="ht in"><h1 class="xl">We bring your <i>business to life</i></h1><p>Websites, bespoke apps, mobile apps, video adverts and automation. Made by a person, not a committee.</p><div class="acts"><a class="btn f" href="#work">See our work</a><a class="btn hb" href="#contact">Say hello</a></div></div>
<p class="hc" aria-hidden="true"><span>This is Sam’s shop. It’s dead. Give it a wipe.</span><span>Better. Yours next?</span></p></div></section>
<div class="mq b-ink"><div><span>Websites</span><span>Bespoke apps</span><span>Mobile apps</span><span>Video adverts</span><span>Automation</span></div></div>
<section class="say b-ink" id="say" data-w><div class="sy in"><p>Most business websites are like a gym membership. Paid for every month. Never looked at. A bit embarrassing at parties. We make the other kind.</p><svg viewBox="0 0 560 250" role="img" aria-label="Nomz, signature"><text id="sg" x="280" y="175" text-anchor="middle">Nomz</text></svg><small>Founder. He answers his own phone.</small></div></section>
<div id="services">{''.join(f"""<section class="pn {c}"><div class="pi in"><div class="pt"><h2 class="lg" data-sp>{h}</h2><p>{p}</p><a class="btn f" href="services/{k}.html">More about {names[k].lower()}</a></div>{d('')}</div></section>""" for k,c,h,p,d in PN)}</div>
<section class="wk" id="work" data-w><div class="wi in"><h2 class="lg" data-sp>Real work. <i>Go on, click it.</i></h2><p>Four sites and platforms, all live. No mock-ups, no “coming soon”.</p></div><div id="pans"></div>
<div class="rg" id="rg" hidden><div class="rs" id="rs"><canvas id="rc" aria-hidden="true"></canvas><div class="rt" id="rt"></div><div class="rn in" id="rn" role="group" aria-label="Client work"></div></div></div></section>
<section class="sec in b-yel" id="how"><svg class="rgs" aria-hidden="true"></svg><h2 class="lg" data-sp>How it works. <i>Painlessly.</i></h2>{steps()}</section>
{contact('',True)}'''
HC='''<style>
.hero{height:230svh;position:relative}.hs{position:sticky;top:0;height:100svh;overflow:hidden;background:#cfd6d8;touch-action:pan-y}.hs canvas{position:absolute;inset:0;width:100%;height:100%}
.ht{position:relative;z-index:2;padding-top:calc(env(safe-area-inset-top,0px) + 13vh);max-width:min(62vw,1100px);pointer-events:none;box-sizing:content-box}.ht a{pointer-events:auto}.ht h1{font-size:clamp(48px,min(7vw,15vh),140px)}.ht p,.ht .acts{transition:opacity .4s}@media(min-width:821px){.hero.aw .ht p,.hero.aw .ht .acts{opacity:0;pointer-events:none}.hero.aw .ht a{pointer-events:none}}.ht h1 i{display:block}.ht p{max-width:36ch;margin:22px 0 24px;font-size:clamp(17px,1.45vw,22px);font-weight:550}
.hc{position:absolute;z-index:2;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);color:#fff;font-weight:750;font-size:clamp(17px,1.5vw,23px);text-align:center;height:1.4em;overflow:hidden;pointer-events:none}.hc span{display:block;line-height:1.4;transition:transform .7s var(--ease)}.hero.aw .hc span{transform:translateY(-100%)}
.say{height:330svh;position:relative}.sy{position:sticky;top:0;height:100svh;display:grid;align-content:center;overflow:hidden}.sy p{font-weight:850;font-stretch:112%;letter-spacing:-.045em;line-height:1.02;font-size:clamp(34px,min(6vw,9.6vh),104px);max-width:19ch;transition:opacity .5s,transform .8s var(--ease)}.sy p span{opacity:.17;transition:opacity .35s}.sy p span.on{opacity:1}
.sy svg{position:absolute;left:50%;top:50%;width:min(128vw,150vh);transform:translate(-50%,-52%);overflow:visible;pointer-events:none}.sy text{font:400 200px Sig;fill:var(--yel);fill-opacity:0;stroke:var(--yel);stroke-width:2.4;stroke-dasharray:1500;stroke-dashoffset:1500}.sy small{position:absolute;left:0;right:0;bottom:8vh;text-align:center;font-size:18px;font-weight:600;opacity:0;transition:opacity .5s}.say.sig p{opacity:.0;transform:translateY(-6vh)}.say.sig small{opacity:1}
.pn{position:sticky;top:0;height:100svh;min-height:560px;overflow:hidden}.pi{height:100%;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:3vw;align-items:center;transform-origin:50% 0}.pt{position:relative;z-index:2}.pt h2{font-size:clamp(44px,6.5vw,120px)}.pt p{font-size:clamp(18px,1.65vw,26px);line-height:1.35;max-width:30ch;margin:24px 0 28px;font-weight:550}
.pn:not(:last-child)::after{content:"";position:absolute}
.wall{position:relative;height:100%!important;place-items:center start;margin-right:calc(var(--g)*-1);overflow:hidden;display:grid;align-content:center;gap:18px;transform:rotate(-5deg) scale(1.12)}.wall>div{display:flex;gap:18px;width:max-content;animation:wl 38s linear infinite}.wall .r2{animation-direction:reverse;animation-duration:46s}.wall img{border-radius:12px;box-shadow:0 30px 50px -30px rgba(0,0,0,.6);flex:none}.wall .r1 img,.wall .r3 img{height:30vh;width:auto}.wall .r3{animation-duration:52s}.wall .r2 img{height:36vh;width:auto;border:5px solid #0c0d0e;border-radius:22px}@keyframes wl{to{transform:translateX(calc(-50% - 9px))}}
'''+rd('ring.css')+'''
.wi h2{max-width:11ch}.wk h3{font-weight:400!important}
@media(max-width:820px){.hero{height:200svh}.ht{max-width:none;padding-top:calc(env(safe-area-inset-top,0px) + 84px)}.ht h1{font-size:clamp(40px,min(13.2vw,7.4svh),74px)}.ht p{margin:12px 0 14px;font-size:16px;line-height:1.35;max-width:34ch}.ht .btn{min-height:48px;padding:0 20px;font-size:16px}.hc{bottom:calc(env(safe-area-inset-bottom,0px) + 22px)}
.say{height:290svh}.sy p{font-size:clamp(34px,min(11vw,6.2svh),60px)}.sy svg{width:150vw}
.pi{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:start;gap:14px;padding-top:calc(env(safe-area-inset-top,0px) + 78px);padding-bottom:22px}.pt h2{font-size:clamp(38px,min(12.6vw,7svh),72px)}.pt p{margin:12px 0 14px;font-size:16.5px;max-width:36ch}.pt .btn{min-height:46px;padding:0 18px;font-size:15px}.pn .demo{align-self:center}
.wall{margin-inline:calc(var(--g)*-1);height:100%;gap:12px}.wall>div{gap:12px}.wall .r1 img,.wall .r3 img{height:14svh;border-radius:8px}.wall .r2 img{height:18svh;border-radius:15px;border-width:3px}
.pan{grid-template-columns:minmax(0,1fr);align-items:start;align-content:start;padding-top:88px}.shot{left:var(--g);top:auto;bottom:9svh;width:155vw;max-width:none}.ph{height:50svh}}
@media(max-width:820px) and (max-height:700px){.ht p{display:none}.ht h1{margin-bottom:14px}.pt p{font-size:15px;margin:8px 0 10px}}
@media(prefers-reduced-motion:reduce){.hero,.say{height:auto}.pn{position:relative}}
</style>'''
page('index.html',seo(rd('index.head')),home,'','<script src="three.min.js"></script><script src="home.js?v='+V+'"></script>',extra=HC,theme='#cfd6d8')
# ---- service pages
HD={'websites':('Websites <i>people don’t close</i>','Sam’s old site still says “Welcome to our website”. Drag the line. That’s the difference.',ba,'Three sites, <i>zero stock handshakes</i>'),
'web-apps':('Bye bye, <i>spreadsheet</i>','When a spreadsheet and a WhatsApp group can’t keep up, you need a system. We build portals, booking systems, dashboards and platforms around how you work.',sheet,'Platforms <i>people log in to</i>'),
'mobile-apps':('Get in <i>their pocket</i>','We design, build and publish Android apps. We’ll also tell you when you don’t need one, which is annoying of us, but cheaper for you.',appd,'Related <i>work</i>'),
'video-adverts':('Adverts with <i>a pulse</i>','Short animated stories for TikTok, Instagram, Facebook and WhatsApp. Written, voiced and drawn by us. No filming, and nobody has to act. Tap one.',vids,'Four to <i>watch</i>'),
'invoice-automation':('Let the robot <i>do the typing</i>','Reading invoices, matching payments, sorting email, building that report. Every month. By hand. Why?',auto,'')}
W={'s-packery':('S Packery Inc.','An animated site for an audit and tax firm. Yes, animated. Yes, accountants.','packery','#dfeaf6','#15203c'),'valencia-islamic-school':('Valencia Islamic School','The school day as a pop-up storybook. With worksheets you can find before Monday.','valencia','#0b5e43','#fff'),'kitchen-scrolls':('Kitchen Scrolls','Family recipes, with the cook’s name on them. Granny gets the credit.','kitchen','#0a2b1f','#fbf3df'),'lowveld-padel':('Lowveld Padel','Standings, ratings, drafts and a shop. It ran 3 leagues in 2026 and settled most arguments.','lowveld','#0b1030','#fff')}
def wcard(k,r):
    n,p,i,b,c=W[k];return f'<a class="wkp" {"data-l" if k=="s-packery" else "data-w"} href="{r}work/{k}.html" style="--b:{b};--c:{c}"><div class="in"><div><h2 data-sp>{n}</h2><p>{p}</p><span class="btn">See how we made it</span></div><div class="im" data-up><img src="{r}img/{i}-desk.webp" width="1600" height="1000" loading="lazy" alt="{n} on a computer"><div class="scr"><img src="{r}img/{i}-phone.webp" width="520" height="1125" loading="lazy" alt="{n} on a phone"></div></div></div></a>'
def adverts(r):
    a=[('ad-coffee','The coffee shop','For Oravond'),('ad-bunny','Bunny chow','For Kitchen Scrolls'),('ad-peach','Double peach','For Kitchen Scrolls'),('advert-invoices','Just a few invoices','For Oravond')]
    return '<div class="adr in" style="margin-inline:calc(var(--g)*-1)">'+''.join(f'<figure><video controls playsinline preload="none" poster="{r}img/{k}.webp" aria-label="{t}, video advert"><source src="{r}img/{k}.mp4" type="video/mp4"></video><figcaption><b>{t}</b>{d}</figcaption></figure>' for k,t,d in a)+'</div>'
EX={'websites':['s-packery','valencia-islamic-school','kitchen-scrolls'],'web-apps':['lowveld-padel','kitchen-scrolls'],'mobile-apps':['lowveld-padel']}
for n,(k,nm,c,_) in enumerate(SV):
    s=rd(f'services/{k}.html');h,p,d,ex=HD[k];r='../'
    lst=re.findall(r'<li><h3>(.*?)</h3><p>(.*?)</p>',s[s.index('class="lst"'):s.index('class="steps"')]);fq=re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>',s)
    nx=SV[(n+1)%5];dark='data-w' if c in('b-blue','b-grn') else ''
    mid=f'<section class="sec in b-ink"><h2 class="lg" data-sp>{ex}</h2>{adverts(r)}</section>' if k=='video-adverts' else (f'<section class="sec in b-ink"><h2 class="lg" data-sp>Try it on <i>your own mess</i></h2><p style="max-width:48ch;margin:26px 0 28px;font-size:21px">Oravond Capture turns a batch of PDF invoices into one table for Excel. It’s free while in beta, needs no login, and your files never leave your browser. We can’t see them. We checked.</p><a class="btn f" href="{r}capture.html">Open Oravond Capture</a></section>' if k=='invoice-automation' else ''.join(wcard(x,r) for x in EX[k]))
    body=f'''<section class="ph1 in {c}" {dark}><svg class="rgs" aria-hidden="true"></svg><div><h1 data-sp>{h}</h1><p>{p}</p><div class="acts"><a class="btn f" href="#contact">Get a fixed price</a><a class="btn" href="{r}work.html">See our work</a></div></div>{d(r)}</section>
<section class="sec in b-paper"><h2 class="lg" data-sp style="margin-bottom:clamp(30px,6vh,70px)">What you <i>get</i></h2><ul class="rows">{''.join(f'<li data-up><h3>{a}</h3><p>{b}</p></li>' for a,b in lst)}</ul></section>
{mid}
<section class="sec in {'b-yel' if c!='b-yel' else 'b-pink'}"><h2 class="lg" data-sp>How it works. <i>Painlessly.</i></h2>{steps()}</section>
<section class="sec in b-paper"><h2 class="lg" data-sp style="margin-bottom:clamp(30px,6vh,70px)">You were <i>going to ask</i></h2><div class="fq">{''.join(f'<details{" open" if i==0 else ""}><summary>{a}</summary><p>{b}</p></details>' for i,(a,b) in enumerate(fq))}</div></section>
<a class="nx sec in {"b-pink" if n==4 else nx[2]}" href="{nx[0]}.html"><svg class="rgs" aria-hidden="true"></svg><small>Next</small><h2 class="xl">{nx[1]}</h2></a>
{contact(r)}'''
    page(f'services/{k}.html',seo(s),body,r,w=c in('b-blue','b-grn'),theme={'b-blue':'#2136d4','b-yel':'#ffd43a','b-pink':'#ff8fb8','b-red':'#ff6a3d','b-grn':'#0f6b4c'}[c])
# ---- work
s=rd('work.html')
body=f'''<section class="ph1 in b-ink" data-w style="grid-template-columns:minmax(0,1fr);align-content:end;padding-bottom:9vh"><svg class="rgs" aria-hidden="true"></svg><div><h1 class="xl" data-sp style="font-size:clamp(56px,14vw,240px)">We made <i>these</i></h1><p>All live. All in use. Open them on your phone and poke around, we don’t mind.</p></div></section>
{wcard('lowveld-padel','')}{wcard('s-packery','')}{wcard('valencia-islamic-school','')}{wcard('kitchen-scrolls','')}
<section class="sec in b-red"><h2 class="lg" data-sp>Adverts you can <i>actually watch</i></h2>{adverts('')}</section>
<section class="sec in b-paper"><h2 class="lg" data-sp>Things we <i>made for ourselves</i></h2><div class="pr2"><a class="b-grn" href="capture.html" data-up><h3>Oravond Capture</h3><p>Drop in a pile of PDF invoices, get one Excel table back. Every row checked. In beta.</p><span class="btn f">Try it free</span></a><a class="b-pink" data-up style="--d:1" href="{WA}Hi%20Oravond%2C%20I%27d%20like%20a%20demo%20of%20Sawt%20Reader." target="_blank" rel="noopener"><h3>Sawt Reader</h3><p>Reads books aloud in English and Arabic, with bookmarks, notes and Quran recitation. On Google Play.</p><span class="btn f">Ask for a demo</span></a></div></section>
{contact('')}'''
page('work.html',seo(s),body,'',w=True,theme='#131415')
o=['lowveld-padel','s-packery','valencia-islamic-school','kitchen-scrolls']
for n,k in enumerate(o):
    s=rd(f'work/{k}.html');nm,p,i,b,c=W[k];r='../';nx=o[(n+1)%4]
    lead=re.search(r'wk-lead">(.*?)</p>',s).group(1);dl=re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>',s);bl=re.findall(r'cs-block"><h2>(.*?)</h2>(.*?)</div>',s,re.S);wide=re.search(r'cs-wide[\s\S]*?<img src="([^"]*)"',s)
    url=re.search(r'href="(https://[^"]*)"',dl[3][1]).group(1)
    dk='data-l' if k=='s-packery' else 'data-w'
    body=f'''<section class="ph1 in" {dk} style="background:{b};color:{c};--on:{c};--ot:{b}"><svg class="rgs" aria-hidden="true"></svg><div><h1 data-sp>{nm}</h1><p>{lead}</p><div class="acts"><a class="btn f" href="{url}" target="_blank" rel="noopener">Open the site</a><a class="btn" href="{r}work.html">All work</a></div><div class="fact"><span><small>Type</small>{dl[0][1]}</span><span><small>Built with</small>{dl[1][1]}</span></div></div>
<div class="wkp" style="background:none;overflow:visible"><div class="im" style="padding-bottom:9%"><img src="{r}work/img/{i}-desk.webp" width="1600" height="1000" alt="{nm} on a computer"><div class="scr" style="bottom:-6%"><img src="{r}work/img/{i}-phone.webp" width="520" height="1125" alt="{nm} on a phone"></div></div></div></section>
<section class="sec in b-paper"><div class="cap2"><h2 class="md" data-sp>The <i>brief</i></h2><div class="md" style="font-size:clamp(22px,2.5vw,40px);font-weight:600;letter-spacing:-.025em;line-height:1.2">{bl[0][1]}</div></div></section>
<section class="sec in b-yel"><div class="cap2"><h2 class="md" data-sp>What we <i>built</i></h2>{re.sub(r'<ul[^>]*>','<ul>',bl[1][1])}</div></section>
<section class="sec in b-ink"><div class="cap2"><h2 class="md" data-sp>On the <i>phone</i></h2><div style="font-size:clamp(19px,1.8vw,27px)">{bl[2][1]}</div></div>{f'<img data-up style="margin-top:60px;border-radius:14px;width:100%" src="{r}work/{wide.group(1)}" width="1600" height="1000" loading="lazy" alt="Another view of {nm}">' if wide else ''}</section>
<a class="nx sec in" {"data-l" if nx=="s-packery" else "data-w"} style="background:{W[nx][3]};color:{W[nx][4]}" href="{nx}.html"><svg class="rgs" aria-hidden="true"></svg><small>Next</small><h2 class="xl">{W[nx][0]}</h2></a>
{contact(r)}'''
    page(f'work/{k}.html',seo(s),body,r,w=k!='s-packery',theme=b)
s=rd('privacy.html');b=s[s.index('<div class="w">')+15:];b=b[:b.rindex('</div>')] if '</div>' in b else b
b=re.sub(r'<a class="back"[\s\S]*?</a>','',b);b=re.sub(r'<footer[\s\S]*?</footer>','',b);b=re.sub(r'<script[\s\S]*?</script>','',b)
page('privacy.html',seo(s),f'<article class="doc in">{b}</article><section class="in b-blue" style="padding-top:20px">{foot("")}</section>')
print('built')
