# End-to-end test of Capture in a real browser. Run from the repo root with a server on :4500.
import asyncio, sys, json, os, subprocess
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4500/capture.html"
FX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fixtures")
results = []
def check(name, ok, detail=""):
    results.append((name, ok)); print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail and not ok else ""))
async def status_of(pg, file):
    row = pg.locator("#rows tr", has_text=file)
    return (await row.locator("td.s .st").inner_text()).strip(), await row.locator("td.s").inner_text()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1366, "height": 900}, accept_downloads=True)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.click("#sample")
        await pg.wait_for_function("document.querySelectorAll('#rows tr').length===4", timeout=20000); await pg.wait_for_timeout(400)
        st, _ = await status_of(pg, "sample-acme.pdf"); check("Acme sample reads as Ready", st == "Ready", st)
        kR, kC = await pg.inner_text("#kR"), await pg.inner_text("#kC")
        # the audit defect
        row = pg.locator("#rows tr", has_text="sample-acme.pdf"); total = row.locator("td[data-l=Total]")
        await total.click(); await pg.keyboard.press("Control+A"); await pg.keyboard.type("1.00"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(200)
        st, txt = await status_of(pg, "sample-acme.pdf")
        check("Total edited to 1.00 -> Exception", st == "Exception", st)
        check("Exception explains the 947.73 difference", "947.73" in txt, txt)
        check("Need attention KPI goes up by 1", int(await pg.inner_text("#kC")) == int(kC) + 1)
        check("Total cell is marked as the error", "e" in (await total.get_attribute("class")).split())
        # correct it back -> ready again
        await total.click(); await pg.keyboard.press("Control+A"); await pg.keyboard.type("948.73"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(200)
        st, _ = await status_of(pg, "sample-acme.pdf"); check("Correcting the total restores Ready", st == "Ready", st)
        # edge-case files
        await pg.set_input_files("#file", [os.path.join(FX, f) for f in ["acme-copy.pdf", "credit-note.pdf", "bad-maths.pdf", "formula-supplier.pdf", "scanned.pdf", "corrupt.pdf", "password.pdf", "notes.txt"]])
        await pg.wait_for_function("document.querySelectorAll('#rows tr').length===12", timeout=30000); await pg.wait_for_timeout(400)
        exp = {"acme-copy.pdf": ("Exception", "Same file as row 1"), "bad-maths.pdf": ("Exception", "does not equal"), "scanned.pdf": ("Failed", "Scanned"), "corrupt.pdf": ("Failed", "Could not open"), "password.pdf": ("Failed", "Password"), "notes.txt": ("Failed", "Not a PDF")}
        for f, (s, frag) in exp.items():
            st, txt = await status_of(pg, f); check(f"{f} -> {s} ({frag})", st == s and frag in txt, f"{st} | {txt}")
        st, txt = await status_of(pg, "credit-note.pdf"); check("Credit note with negative amounts is not an exception", st in ("Ready", "Review"), f"{st} | {txt}")
        typ = await pg.locator("#rows tr", has_text="credit-note.pdf").locator("td[data-l=Type]").inner_text(); check("Credit note detected as type", typ.strip() == "Credit note", typ)
        # accept a review row, then edit it: acceptance must be cancelled
        cur = pg.locator("#rows tr", has_text="sample-northline.pdf").locator('td[data-l="Currency"]')
        await cur.click(); await pg.keyboard.press("Control+A"); await pg.keyboard.press("Delete"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(150)
        rv = pg.locator("#rows tr", has=pg.locator(".st.review")).first
        if await rv.count():
            f = (await rv.locator("td.f").inner_text()).strip()
            await rv.locator(".acc").click(); await pg.wait_for_timeout(150)
            st, _ = await status_of(pg, f); check("Accept after review -> Accepted", st == "Accepted after review", st)
            sup = pg.locator("#rows tr", has_text=f).locator("td[data-l=Supplier]")
            await sup.click(); await pg.keyboard.press("End"); await pg.keyboard.type(" X"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(150)
            st, _ = await status_of(pg, f); check("Editing an accepted row cancels the acceptance", st != "Accepted after review", st)
        else:
            check("A review row exists to test acceptance", False)
        # scanned file can be completed by hand
        sc = pg.locator("#rows tr", has_text="scanned.pdf")
        for col, val in [("Supplier", "Hand Entered Co"), ("Invoice no", "INV-12"), ("Invoice date", "2026-12-01"), ("Currency", "ZAR"), ("Subtotal", "434.78"), ("VAT", "65.22"), ("Total", "500.00")]:
            c = sc.locator(f'td[data-l="{col}"]'); await c.click(); await pg.keyboard.press("Control+A"); await pg.keyboard.type(val); await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(200)
        st, txt = await status_of(pg, "scanned.pdf"); check("Scanned file completed by hand is re-checked (no longer Failed)", st != "Failed", f"{st} | {txt}")
        # export
        async with pg.expect_download() as d: await pg.click("#xlsx")
        dl = await d.value; path = "/tmp/capture_export.xlsx"; await dl.save_as(path)
        out = subprocess.run(["node", "-e", f"""
const X=require('/home/claude/capture/node_modules/xlsx');const wb=X.readFile('{path}');
const r={{}};for(const n of wb.SheetNames){{r[n]=X.utils.sheet_to_json(wb.Sheets[n]);}}
const ws=wb.Sheets['Ready'];const tcell=Object.keys(ws).find(k=>ws[k]&&ws[k].v==='Total');
r._totalType=ws[tcell.replace(/\\d+/,'2')]?ws[tcell.replace(/\\d+/,'2')].t:null;console.log(JSON.stringify(r));"""], capture_output=True, text=True)
        data = json.loads(out.stdout)
        check("Excel has Ready, Needs attention, Summary and Edit log sheets", list(data.keys())[:4] == ["Ready", "Needs attention", "Summary", "Edit log"], list(data.keys()))
        ready_files = [r["File"] for r in data["Ready"]]; att_files = [r["File"] for r in data["Needs attention"]]
        check("No exception or failed row on the Ready sheet", all(r["Status"] in ("Ready", "Accepted after review") for r in data["Ready"]))
        check("Duplicate, bad maths and failed files are on Needs attention", all(f in att_files for f in ["acme-copy.pdf", "bad-maths.pdf", "corrupt.pdf", "password.pdf", "notes.txt"]), att_files)
        check("Row counts add up", len(data["Ready"]) + len(data["Needs attention"]) == 12)
        check("Totals exported as numbers, not text", data["_totalType"] == "n", data["_totalType"])
        allrows = data["Ready"] + data["Needs attention"]
        sup = [r.get("Supplier", "") for r in allrows if "formula" in r["File"]]
        check("Formula-like supplier is neutralised with a leading quote", sup and sup[0].startswith("'="), sup)
        check("Edit log records the original extracted total", any(e["Field"] == "total" and str(e["Extracted or previous value"]) == "948.73" and str(e["New value"]) == "1" for e in data["Edit log"]), data["Edit log"][:3])
        check("Summary states the rule set", any(r["Item"] == "Rule set" for r in data["Summary"]))
        # CSV
        async with pg.expect_download() as d: await pg.click("#csv")
        csvp = "/tmp/capture_export.csv"; await (await d.value).save_as(csvp); csv = open(csvp, encoding="utf-8-sig").read()
        check("CSV has a Status column and 12 rows", csv.splitlines()[0].count("Status") == 1 and len(csv.strip().splitlines()) == 13)
        check("CSV neutralises formula text", "'=HYPERLINK" in csv)
        check("No page errors", not errs, errs)
        # mobile
        m = await b.new_page(viewport={"width": 360, "height": 780}); await m.goto(URL); await m.click("#sample")
        await m.wait_for_function("document.querySelectorAll('#rows tr').length===4", timeout=20000)
        ow = await m.evaluate("document.documentElement.scrollWidth - innerWidth")
        check("No sideways scroll at 360px", ow <= 0, ow)
        await m.screenshot(path="/tmp/capture_mobile.png", full_page=True)
        await pg.screenshot(path="/tmp/capture_desktop.png", full_page=False)
        await b.close()
    p_ = sum(1 for _, ok in results if ok); print(f"\n{p_} passed, {len(results) - p_} failed"); sys.exit(0 if p_ == len(results) else 1)
asyncio.run(main())
