# Work showcase: no forced scroll, tabs switch projects, minimise collapses, keyboard works.
import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4500/"
res = []
def check(n, ok, d=""): res.append(ok); print(("PASS " if ok else "FAIL ") + n + (f" [{d}]" if d and not ok else ""))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        for w, h in [(1366, 800), (390, 844)]:
            pg = await b.new_page(viewport={"width": w, "height": h}); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(2500)
            sec_h = await pg.evaluate("document.querySelector('.work').getBoundingClientRect().height + (document.querySelector('.pin-spacer .jb-pin') ? 9999 : 0)")
            check(f"{w}: work section not pinned, about one screen tall", sec_h < h * 1.6, sec_h)
            tabs = pg.locator(".jb-tab"); check(f"{w}: 5 project tabs", await tabs.count() == 5)
            await pg.evaluate("document.querySelector('#work').scrollIntoView()"); await pg.wait_for_timeout(500)
            await tabs.nth(2).click(); await pg.wait_for_timeout(700)
            check(f"{w}: clicking Valencia selects it", await tabs.nth(2).get_attribute("aria-selected") == "true")
            if w > 800:
                check(f"{w}: Valencia slide is the visible one", await pg.evaluate("document.querySelectorAll('.jb-slide.on').length===1 && document.querySelector('.jb-slide.on h3').textContent.includes('Valencia')"))
                await tabs.nth(2).focus(); await pg.keyboard.press("ArrowRight"); await pg.wait_for_timeout(300)
                check(f"{w}: arrow key moves to next project", await tabs.nth(3).get_attribute("aria-selected") == "true")
                await pg.click(".jb-btn[aria-label='Next project']"); await pg.wait_for_timeout(300)
                check(f"{w}: Next button works", await tabs.nth(4).get_attribute("aria-selected") == "true")
            before = await pg.evaluate("document.documentElement.scrollHeight")
            await pg.click(".jb-min"); await pg.wait_for_timeout(400)
            after = await pg.evaluate("document.documentElement.scrollHeight")
            check(f"{w}: Minimise hides the showcase and shortens the page", await pg.evaluate("document.querySelector('.jb-track').hidden") and after < before, f"{before}->{after}")
            check(f"{w}: Minimise button says Show projects with aria-expanded=false", (await pg.inner_text(".jb-min")).strip() == "Show projects" and await pg.get_attribute(".jb-min", "aria-expanded") == "false")
            await pg.screenshot(path=f"/tmp/work_min_{w}.png")
            await tabs.nth(0).click(); await pg.wait_for_timeout(500)
            check(f"{w}: clicking a project name while minimised opens it", not await pg.evaluate("document.querySelector('.jb-track').hidden"))
            await pg.evaluate("document.querySelector('#work').scrollIntoView()"); await pg.wait_for_timeout(600)
            await pg.screenshot(path=f"/tmp/work_open_{w}.png")
            ow = await pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            check(f"{w}: no sideways scroll, no errors", ow <= 0 and not errs, f"{ow} {errs[:1]}")
            await pg.close()
        await b.close()
    print(f"\n{sum(res)} passed, {len(res)-sum(res)} failed"); sys.exit(0 if all(res) else 1)
asyncio.run(main())
