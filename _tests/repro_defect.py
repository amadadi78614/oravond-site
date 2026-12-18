# Reproduces the audit defect: edit the Acme total to 1.00 and check status/KPI.
import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4500/capture.html"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1366, "height": 900})
        await pg.goto(URL); await pg.click("#sample")
        await pg.wait_for_function("document.querySelectorAll('#rows tr').length===4", timeout=20000)
        await pg.wait_for_timeout(500)
        row = pg.locator("#rows tr", has_text="sample-acme.pdf")
        cells = await row.locator("td").all_inner_texts()
        print("Acme before:", cells)
        total = row.locator("td[data-l=Total]")
        await total.click(); await pg.keyboard.press("Control+A"); await pg.keyboard.type("1.00")
        await pg.click("h1")  # blur
        await pg.wait_for_timeout(300)
        cells = await row.locator("td").all_inner_texts()
        print("Acme after: ", cells)
        print("KPIs:", [await pg.inner_text(s) for s in ["#kN", "#kC"]], "|", await pg.inner_text(".side"))
        await b.close()
asyncio.run(main())
