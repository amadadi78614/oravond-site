# Homepage checks: errors, hero, service disclosure semantics, planner labels, overflow at many widths.
import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4500/"
res = []
def check(n, ok, d=""): res.append(ok); print(("PASS " if ok else "FAIL ") + n + (f" [{d}]" if d and not ok else ""))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = await b.new_page(viewport={"width": 1366, "height": 800}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(3500)
        h1 = (await pg.inner_text("h1")).replace("\n", " ")
        check("H1 states what Oravond does", "does the admin" in h1.lower(), h1)
        btns = pg.locator(".svc-t")
        check("5 service disclosure buttons", await btns.count() == 5, await btns.count())
        check("No li acting as role=button", await pg.locator('.svc > li[role="button"]').count() == 0)
        first = await btns.nth(0).get_attribute("aria-expanded"); second = await btns.nth(1).get_attribute("aria-expanded")
        check("aria-expanded reflects open row", first == "true" and second == "false", f"{first},{second}")
        check("aria-controls points to an existing demo", await pg.evaluate("[...document.querySelectorAll('.svc-t')].every(b=>document.getElementById(b.getAttribute('aria-controls')))"))
        await btns.nth(1).focus(); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(500)
        check("Keyboard Enter opens a service", await btns.nth(1).get_attribute("aria-expanded") == "true")
        check("Capture claims: no WhatsApp/AI/ERP in product steps", await pg.evaluate("!/whatsapp|AI reads|ERP/i.test(document.querySelector('.flow').innerText)"))
        check("Capability matrix present", await pg.locator(".capmx").count() == 1)
        check("Aadam's Delights marked in development", await pg.evaluate("[...document.querySelectorAll('.jb-bar')].some(b=>/IN DEVELOPMENT/.test(b.textContent))"))
        await pg.evaluate("document.querySelector('#plan').scrollIntoView()"); await pg.wait_for_timeout(800)
        check("No page errors on desktop", not errs, errs[:2])
        await pg.screenshot(path="/tmp/home_d_hero.png")
        await pg.evaluate("scrollTo(0,0)")
        for w in [320, 360, 390, 412, 768, 1024, 1280, 1440, 1920]:
            m = await b.new_page(viewport={"width": w, "height": 820}); me = []; m.on("pageerror", lambda e: me.append(str(e)))
            await m.goto(URL); await m.wait_for_timeout(1500)
            ow = await m.evaluate("document.documentElement.scrollWidth - innerWidth")
            check(f"{w}px: no sideways scroll, no errors", ow <= 0 and not me, f"overflow {ow} {me[:1]}")
            if w == 390: await m.wait_for_timeout(1500); await m.screenshot(path="/tmp/home_m_hero.png")
            await m.close()
        await b.close()
    print(f"\n{sum(res)} passed, {len(res)-sum(res)} failed"); sys.exit(0 if all(res) else 1)
asyncio.run(main())
