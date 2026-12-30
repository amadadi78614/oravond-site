# Builds every Oravond page from one shell. Run: python3 _build/build.py
import re,os
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(B);V='4'
rd=lambda p:open(os.path.join(B,'src',p)).read()
LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="31.5" cy="8.5" r="4.5"/></svg>'
ICON='''<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23131415'/%3E%3Ccircle cx='20' cy='20' r='11' fill='none' stroke='%23fff' stroke-width='5'/%3E%3Ccircle cx='31' cy='9' r='4' fill='%23ffd43a'/%3E%3C/svg%3E">'''
WA='https://wa.me/27835078601?text='
SV=[('websites','Websites','b-blue','#2136d4'),('web-apps','Bespoke apps','b-yel','#b98c00'),('mobile-apps','Mobile apps','b-pink','#c2527e'),('video-adverts','Video adverts','b-red','#c8431a'),('invoice-automation','Automation','b-grn','#0f6b4c')]
def seo(s):
    k=[re.search(r'<title>.*?</title>',s).group(0)]+re.findall(r'<meta (?:name="description"|name="google[^"]*"|property="og:[^"]*"|name="twitter:card")[^>]*>',s)+re.findall(r'<link rel="canonical"[^>]*>',s)+re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>',s)
    return re.sub(r'og\.jpg(\?v=\d+)?','og.jpg?v=5','\n'.join(k))
def page(path,head,body,r='',js='',w=False,extra='',theme='#eceeeb',mj=''):
    svc=''.join(f'<li style="--i:{i}"><a href="{r}{u}" data-k="{c}">{t}</a></li>' for i,(t,u,c) in enumerate([('Work','work.html','#131415')]+[(n,f'services/{k}.html',c) for k,n,_,c in SV]+[('Say hello','index.html#contact','#2136d4')]))
    h=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
{head}
<meta name="theme-color" content="{theme}">
{ICON}
<link rel="preload" href="{r}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="{r}fonts/gloock.woff2" as="font" type="font/woff2" crossorigin>
<script>try{{if(!sessionStorage.getItem('os')&&!location.hash&&!matchMedia('(prefers-reduced-motion:reduce)').matches){{document.documentElement.classList.add('spl')}}sessionStorage.setItem('os','1')}}catch(e){{}}</script>
<link rel="stylesheet" href="{r}site.css?v={V}">{extra}
</head><body>
<header class="hd in{' w' if w else ''}" id="hd"><a class="brand" href="{r}index.html" aria-label="Oravond home">{LOGO}oravond</a><nav aria-label="Main"><a class="btn go" href="{r}index.html#contact">Say hello</a><button class="btn mb" id="mb" aria-expanded="false" aria-controls="menu" aria-label="Menu"><svg viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 2h12"/><path d="M2 12h12"/></svg></button></nav></header>
<div class="menu in" id="menu"><div class="t"><span class="brand">{LOGO}oravond</span><button class="btn" id="mx">Close</button></div><ul>{svc}</ul><div class="ft"><span>hello@oravond.com</span><span>+27 83 507 8601</span></div></div>
<main>
{body}
</main>
<dialog id="dg"><div class="dgi"><video id="dv" controls playsinline></video><div class="acts"><a class="btn f" id="dq" href="{r}index.html#contact">I want one</a><button class="btn" id="dx" type="button">Close</button></div></div></dialog>
<script src="{r}lenis.min.js"></script>{mj}<script src="{r}site.js?v={V}" data-root="{r}"></script><script src="{r}ora.js?v={V}" defer></script>{js}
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
PN=[(2,'#2136d4','w','websites','Websites <i>people don’t close</i>','If your site still says “Welcome to our website”, we need to talk.'),
(3,'#e4e6e1','','web-apps','Bespoke <i>apps</i>','Your whole business runs on one spreadsheet. Only Linda knows the password. Linda is on leave.'),
(4,'#ffd43a','','mobile-apps','Mobile <i>apps</i>','They check their phone before they say good morning. You could be there. Looking good, too.'),
(5,'#a8321c','w','video-adverts','Video <i>adverts</i>','Nobody has ever sent a brochure to the family group.'),
(6,'#0b3a2d','w','invoice-automation','Boring jobs, <i>automated</i>','Somebody on your team types invoices all day. They’ve seen things. Let the software do it.')]
names={k:n for k,n,_,_ in SV}
# Suhayl's words to Mohamed, 2026. Show them only once he has agreed: QUOTE=1 python3 _build/build.py
PT='<p style="font-size:clamp(19px,1.7vw,27px);max-width:36ch;margin:24px 0 clamp(34px,6vh,70px);line-height:1.35">'
QT=('<figure style="margin:clamp(28px,5vh,60px) 0 0"><blockquote class="xl" data-sp style="font-family:Gloock,Georgia,serif;letter-spacing:-.035em;line-height:.98">“A breath of fresh air.”</blockquote><figcaption style="margin-top:20px;font-weight:600;font-size:clamp(18px,1.5vw,23px)">Suhayl Packery, S Packery Inc., on his new site</figcaption></figure>'+PT+'That one’s real. We could have made up a few more. We thought about it. Go and poke the sites instead.</p>') if os.environ.get('QUOTE') else PT+'We could have made up some lovely reviews. We thought about it. Go and poke the real thing instead.</p>'
home=f'''<div class="stage" id="stage"><div class="cvw"><canvas id="mc" aria-hidden="true"></canvas></div>
<section class="pn p0" data-s="0" data-bg="#101114" data-w><div class="pt in"><div><h1 class="xl">We bring your <i>business to life</i></h1></div><div class="bt"><p class="hc" aria-hidden="true"><span>This is your business. Asleep. Poke it.</span><span>There we go.</span></p><p>Websites, bespoke apps, mobile apps, video adverts and automation. Made by a person, not a committee.</p><div class="acts"><a class="btn f" href="#work" style="--on:#ffd43a;--ot:#131415">See our work</a><a class="btn" href="#contact">Say hello</a></div></div></div></section>
{"".join(f"""<section class="pn" data-s="{s}" data-bg="{c}" {"data-w" if w else "data-l"} style="color:{"#fff" if w else "#131415"};--on:{"#fff" if w else "#131415"};--ot:{"#131415" if w else "#fff"}"><div class="pt in"><div><h2 class="lg">{h}</h2><p>{p}</p></div><div class="bt"><a class="btn f" href="services/{k}.html">More about {names[k].lower()}</a></div></div></section>""" for s,c,w,k,h,p in PN)}</div>
<section class="say b-ink" id="say" data-w><div class="sy in"><p>Most business websites are like a gym membership. Paid for every month. Never looked at. A bit embarrassing at parties. We make the other kind.</p><svg viewBox="0 0 560 250" role="img" aria-label="Nomz, signature"><text id="sg" x="280" y="175" text-anchor="middle">Nomz</text></svg><small>Founder. He answers his own phone.</small></div></section>
<section class="wk" id="work" data-w><div class="wi in"><h2 class="lg" data-sp>Real work. <i>Go on, click it.</i></h2><p>Four sites and platforms, all live. No mock-ups, no “coming soon”.</p></div><div id="pans"></div>
<div class="rg" id="rg" hidden><div class="rs" id="rs"><canvas id="rc" aria-hidden="true"></canvas><div class="rt" id="rt"></div><div class="rn in" id="rn" role="group" aria-label="Client work"></div></div></div></section>
<section class="sec in b-paper" id="proof"><h2 class="md" data-sp>Don’t take <i>our word for it</i></h2>{QT}<ul class="rows"><li data-up style="--d:0"><h3><a href="https://www.lowveldpadel.co.za" target="_blank" rel="noopener">lowveldpadel.co.za</a></h3><p>Ran 3 leagues in 2026. Standings, ratings, a live draft and a shop.</p></li><li data-up style="--d:1"><h3><a href="https://www.packery.co.za" target="_blank" rel="noopener">packery.co.za</a></h3><p>An audit and tax firm. Animated, on purpose. Real clients only on the quote form, please.</p></li><li data-up style="--d:2"><h3><a href="https://vischool.co.za" target="_blank" rel="noopener">vischool.co.za</a></h3><p>A school. Worksheets, admissions and a weekly reading challenge.</p></li><li data-up style="--d:3"><h3><a href="https://kitchenscrolls.com" target="_blank" rel="noopener">kitchenscrolls.com</a></h3><p>Our own. Family recipes, with the cook’s name on every one.</p></li></ul></section>
<section class="sec in b-yel" id="how"><svg class="rgs" aria-hidden="true"></svg><h2 class="lg" data-sp>How it works. <i>Painlessly.</i></h2>{steps()}</section>
{contact('',True)}'''
HC='''<style>
.stage{position:relative;background:#101114}.cvw{position:sticky;top:0;height:100svh;margin-bottom:-100svh;overflow:hidden;z-index:0}.cvw canvas{display:block;width:100%;height:100%}
.pn{position:relative;z-index:1;height:190svh;color:#fff}.pn:last-child{height:130svh}.p0{height:165svh}.pt{position:sticky;top:0;height:100svh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.86fr);align-content:center;pointer-events:none;will-change:opacity,transform}.pt>*{grid-column:1}.pt a{pointer-events:auto}
.pt h1{font-size:clamp(52px,min(7.7vw,17vh),156px)}.pt h2{font-size:clamp(48px,min(7.2vw,16vh),144px)}.pt p{font-size:clamp(18px,1.6vw,25px);line-height:1.35;max-width:31ch;margin:24px 0 28px;font-weight:500}
.pt .hc{height:1.35em;overflow:hidden;margin-bottom:-8px;color:var(--yel);font-weight:600;max-width:none}.hc span{display:block;transition:transform .8s var(--ease)}.aw .hc span{transform:translateY(-100%)}
.nogl .pt{align-content:center}
.say{height:330svh;position:relative}.sy{position:sticky;top:0;height:100svh;display:grid;align-content:center;overflow:hidden}.sy p{font-weight:600;font-stretch:104%;letter-spacing:-.045em;line-height:1.02;font-size:clamp(34px,min(6vw,9.6vh),104px);max-width:19ch;transition:opacity .5s,transform .8s var(--ease)}.sy p span{opacity:.17;transition:opacity .35s}.sy p span.on{opacity:1}
.sy svg{position:absolute;left:50%;top:50%;width:min(128vw,150vh);transform:translate(-50%,-52%);overflow:visible;pointer-events:none}.sy text{font:400 200px Sig;fill:var(--yel);fill-opacity:0;stroke:var(--yel);stroke-width:2.4;stroke-dasharray:1500;stroke-dashoffset:1500}.sy small{position:absolute;left:0;right:0;bottom:8vh;text-align:center;font-size:18px;font-weight:600;opacity:0;transition:opacity .5s}.say.sig p{opacity:.0;transform:translateY(-6vh)}.say.sig small{opacity:1}
'''+rd('ring.css')+'''
.wi h2{max-width:11ch}.wk h3{font-weight:400!important}
@media(max-width:820px){.pt{grid-template-columns:minmax(0,1fr);align-content:space-between;padding-top:calc(env(safe-area-inset-top,0px) + 84px);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 24px)}.pt h1{font-size:clamp(44px,min(14.4vw,8svh),84px)}.pt h2{font-size:clamp(44px,min(14vw,8svh),82px)}.pt p{font-size:17px;margin:12px 0 0;max-width:33ch}.pt .bt p{margin:0 0 14px;font-size:16px}.pt .bt .hc{margin-bottom:8px}.pt .btn{min-height:50px;padding:0 20px}
.say{height:290svh}.sy p{font-size:clamp(34px,min(11vw,6.2svh),60px)}.sy svg{width:150vw}
.pan{grid-template-columns:minmax(0,1fr);align-items:start;align-content:start;padding-top:88px}.shot{left:var(--g);top:auto;bottom:9svh;width:155vw;max-width:none}.ph{height:50svh}}
@media(max-width:820px) and (max-height:700px){.p0 .bt p:not(.hc){display:none}.pt p{font-size:15px}}
@media(prefers-reduced-motion:reduce){.say{height:auto}}
</style>'''
page('index.html',seo(rd('index.head')),home,'','<script src="metal.js?v='+V+'"></script><script src="three.min.js"></script><script src="home.js?v='+V+'"></script>',extra=HC,theme='#101114')
# ---- service pages
HD={'websites':('Websites <i>people don’t close</i>','Designed from scratch, built for phones first and written like a person talks. No “Welcome to our website”. Ever.',ba,'Three sites, <i>zero stock handshakes</i>'),
'web-apps':('Bye bye, <i>spreadsheet</i>','When a spreadsheet and a WhatsApp group can’t keep up, you need a system. We build portals, booking systems, dashboards and platforms around how you work.',sheet,'Platforms <i>people log in to</i>'),
'mobile-apps':('Get in <i>their pocket</i>','We design, build and publish Android apps. We’ll also tell you when you don’t need one, which is annoying of us, but cheaper for you.',appd,'Related <i>work</i>'),
'video-adverts':('Adverts with <i>a pulse</i>','Short animated stories for TikTok, Instagram, Facebook and WhatsApp. Written, voiced and drawn by us. No filming, and nobody has to act.',vids,'Four to <i>watch</i>'),
'invoice-automation':('Let the robot <i>do the typing</i>','Reading invoices, matching payments, sorting email, building that report. Every month. By hand. Why?',auto,'')}
W={'s-packery':('S Packery Inc.','An animated site for an audit and tax firm. Yes, animated. Yes, accountants.','packery','#dfeaf6','#15203c'),'valencia-islamic-school':('Valencia Islamic School','The school day as a pop-up storybook. With worksheets you can find before Monday.','valencia','#0b5e43','#fff'),'kitchen-scrolls':('Kitchen Scrolls','Family recipes, with the cook’s name on them. Granny gets the credit.','kitchen','#0a2b1f','#fbf3df'),'lowveld-padel':('Lowveld Padel','Standings, ratings, drafts and a shop. It ran 3 leagues in 2026 and settled most arguments.','lowveld','#0b1030','#fff')}
def wcard(k,r):
    n,p,i,b,c=W[k];return f'<a class="wkp" {"data-l" if k=="s-packery" else "data-w"} href="{r}work/{k}.html" style="--b:{b};--c:{c}"><div class="in"><div><h2 data-sp>{n}</h2><p>{p}</p><span class="btn">See how we made it</span></div><div class="im" data-up><img src="{r}img/{i}-desk.webp" width="1600" height="1000" loading="lazy" alt="{n} on a computer"><div class="scr"><img src="{r}img/{i}-phone.webp" width="520" height="1125" loading="lazy" alt="{n} on a phone"></div></div></div></a>'
def adverts(r):
    a=[('ad-bunny','Bunny chow','For Kitchen Scrolls'),('advert-invoices','Just a few invoices','For Oravond'),('ad-peach','Double peach','For Kitchen Scrolls'),('ad-coffee','The coffee shop','For Oravond')]
    return '<div class="adr in" style="margin-inline:calc(var(--g)*-1)">'+''.join(f'<figure><video controls playsinline preload="none" poster="{r}img/{k}.webp" aria-label="{t}, video advert"><source src="{r}img/{k}.mp4" type="video/mp4"></video><figcaption><b>{t}</b>{d}</figcaption></figure>' for k,t,d in a)+'</div>'
EX={'websites':['s-packery','valencia-islamic-school','kitchen-scrolls'],'web-apps':['lowveld-padel','kitchen-scrolls'],'mobile-apps':['lowveld-padel']}
for n,(k,nm,c,_) in enumerate(SV):
    s=rd(f'services/{k}.html');h,p,d,ex=HD[k];r='../'
    lst=re.findall(r'<li><h3>(.*?)</h3><p>(.*?)</p>',s[s.index('class="lst"'):s.index('class="steps"')]);fq=re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>',s)
    nx=SV[(n+1)%5];dark='data-w' if c in('b-blue','b-grn','b-red') else ''
    mid=f'<section class="sec in b-ink"><h2 class="lg" data-sp>{ex}</h2>{adverts(r)}</section>' if k=='video-adverts' else (f'<section class="sec in b-ink"><h2 class="lg" data-sp>Try it on <i>your own mess</i></h2><p style="max-width:48ch;margin:26px 0 28px;font-size:21px">Oravond Capture turns a batch of PDF invoices into one table for Excel. It’s free while in beta, needs no login, and your files never leave your browser. We can’t see them. We checked.</p><a class="btn f" href="{r}capture.html">Open Oravond Capture</a></section>' if k=='invoice-automation' else ''.join(wcard(x,r) for x in EX[k]))
    SH={'websites':2,'web-apps':3,'mobile-apps':4,'video-adverts':5,'invoice-automation':6}
    bgc={'b-blue':'#2136d4','b-yel':'#ffd43a','b-pink':'#d9d3c6','b-red':'#a8321c','b-grn':'#0b3a2d'}[c]
    body=f'''<section class="ph1 hm in {c}" {dark}><canvas class="mt" data-s="{SH[k]}" data-bg="{bgc}" aria-hidden="true"></canvas><div><h1 data-sp>{h}</h1><p>{p}</p><div class="acts"><a class="btn f" href="#contact">Get a fixed price</a><a class="btn" href="{r}work.html">See our work</a></div></div></section>
<section class="sec in b-paper"><h2 class="lg" data-sp style="margin-bottom:clamp(30px,6vh,70px)">What you <i>get</i></h2><ul class="rows">{''.join(f'<li data-up><h3>{a}</h3><p>{b}</p></li>' for a,b in lst)}</ul></section>
{mid}
<section class="sec in {'b-yel' if c!='b-yel' else 'b-pink'}"><h2 class="lg" data-sp>How it works. <i>Painlessly.</i></h2>{steps()}</section>
<section class="sec in b-paper"><h2 class="lg" data-sp style="margin-bottom:clamp(30px,6vh,70px)">You were <i>going to ask</i></h2><div class="fq">{''.join(f'<details{" open" if i==0 else ""}><summary>{a}</summary><p>{b}</p></details>' for i,(a,b) in enumerate(fq))}</div></section>
<a class="nx sec in {"b-pink" if n==4 else nx[2]}" href="{nx[0]}.html"><svg class="rgs" aria-hidden="true"></svg><small>Next</small><h2 class="xl">{nx[1]}</h2></a>
{contact(r)}'''
    page(f'services/{k}.html',seo(s),body,r,w=c in('b-blue','b-grn','b-red'),theme=bgc,mj=f'<script src="{r}metal.js?v={V}"></script>')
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
