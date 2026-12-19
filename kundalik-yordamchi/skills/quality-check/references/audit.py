"""Screenshot a web page at several widths and scroll positions, then build contact sheets.

Usage:
  python3 audit.py PAGE WIDTHS [SECTION:POS,POS ...] [--motion]

  PAGE      path or URL of the page (use a local test copy whose libraries load offline)
  WIDTHS    comma list from 390, 720, 1280, 1440 (e.g. 390,720,1280)
  SECTION   element id; POS = fraction of its scrollable height (0 = top, 1 = bottom)
            With no sections given, the page is sampled at 12 even scroll positions.

  --motion  for animated sites: at every position take a second frame 0.8 s later and report
            "static-screen" when almost nothing on screen moves (every screen of an animated site should live).
            Serve the page over http (python3 -m http.server) so WebGL textures load.

Output: /tmp/audit/<width>_<nn>.png, /tmp/audit/sheet<width>.png and /tmp/audit/report.json.
At every position checks.js runs inside the page and reports: overlap, cut-off, small-text,
low-contrast, small-target, horizontal-scroll, broken-image; slop.js runs once per width and reports
"AI look" patterns (default fonts, purple gradients, card-in-card, equal feature cards, emoji icons, ...) as slop:*. The summary prints each issue once
with the shots (width_nn) where it appeared. Page errors are printed too.
Needs: playwright (python), Pillow, /usr/bin/google-chrome.
"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
from PIL import Image

SIZES = {390: (390, 844), 720: (720, 900), 1280: (1280, 800), 1440: (1440, 900)}
OUT = "/tmp/audit"
HERE = os.path.dirname(os.path.abspath(__file__))
CHECKS = open(os.path.join(HERE, "checks.js")).read()
SLOP = open(os.path.join(HERE, "slop.js")).read()


def parse_targets(args):
    t = []
    for a in args:
        sid, _, pos = a.partition(":")
        for f in (pos or "0").split(","):
            t.append((sid, float(f)))
    return t


async def main():
    motion = "--motion" in sys.argv
    args = [a for a in sys.argv[1:] if a != "--motion"]
    page_arg, widths = args[0], [int(w) for w in args[1].split(",")]
    targets = parse_targets(args[2:])
    url = page_arg if "://" in page_arg else "file://" + os.path.abspath(page_arg)
    os.makedirs(OUT, exist_ok=True)
    report = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome",
                                    args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        for w in widths:
            vw, vh = SIZES.get(w, (w, 900))
            pg = await b.new_page(viewport={"width": vw, "height": vh})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto(url)
            await pg.wait_for_timeout(1500)
            await pg.add_style_tag(content="html,body{scroll-behavior:auto!important}")
            for it in await pg.evaluate(SLOP):   # page-wide "AI look" checks, once per width
                report.setdefault(f"{w}|slop:{it['type']}|{it['text']}", {"width": w, "type": "slop:" + it["type"], "text": it["text"], "detail": it["detail"], "rect": [0, 0, 0, 0], "shots": ["page"]})
            tg = targets or [("__page__", i / 11) for i in range(12)]
            files = []
            for i, (sid, f) in enumerate(tg):
                await pg.evaluate("""([id,f])=>{
                  if(id==='__page__'){scrollTo(0,f*(document.documentElement.scrollHeight-innerHeight));return}
                  const e=document.getElementById(id); if(!e) return;
                  const H=Math.max(0,e.offsetHeight-innerHeight);
                  scrollTo(0,e.getBoundingClientRect().top+scrollY+f*H)}""", [sid, f])
                await pg.wait_for_timeout(1800)
                fn = f"{OUT}/{w}_{i:02d}.png"
                await pg.screenshot(path=fn)
                files.append(fn)
                if motion:
                    await pg.wait_for_timeout(800)
                    fn2 = f"{OUT}/{w}_{i:02d}b.png"
                    await pg.screenshot(path=fn2)
                    a, b2 = Image.open(fn).convert("L").resize((160, 100)), Image.open(fn2).convert("L").resize((160, 100))
                    moved = sum(1 for x, y in zip(a.tobytes(), b2.tobytes()) if abs(x - y) > 4) / 16000
                    if moved < 0.004:
                        k = f"{w}|static-screen|{sid}|"
                        e = report.setdefault(k, {"width": w, "type": "static-screen", "text": sid, "detail": f"only {moved*100:.2f}% of the screen moved in 0.8 s", "rect": [0, 0, vw, vh], "shots": []})
                        e["shots"].append(f"{w}_{i:02d}")
                for it in await pg.evaluate(CHECKS):
                    k = (it["type"], it["text"], it["detail"].split(" (")[0] if it["type"] != "overlap" else it["detail"])
                    e = report.setdefault(f"{w}|{k[0]}|{k[1]}|{k[2]}", {"width": w, **it, "shots": []})
                    e["shots"].append(f"{w}_{i:02d}")
            ims = [Image.open(f) for f in files]
            cols = 5 if vw < 500 else 4
            tw = vw * 2 // 3 if vw < 500 else vw // 2
            th = int(vh * tw / vw)
            rows = (len(ims) + cols - 1) // cols
            sheet = Image.new("RGB", (cols * tw, rows * th), "white")
            for i, im in enumerate(ims):
                sheet.paste(im.resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
            sheet.save(f"{OUT}/sheet{w}.png")
            missing = [s for s, _ in tg if s != "__page__" and not await pg.evaluate("id=>!!document.getElementById(id)", s)]
            print(w, "errors:", errs[:8] or "none", "| missing ids:", sorted(set(missing)) or "none")
        await b.close()
    items = sorted(report.values(), key=lambda e: (e["width"], e["type"]))
    json.dump(items, open(f"{OUT}/report.json", "w"), indent=1, ensure_ascii=False)
    print(f"\n{len(items)} issue(s)" + (":" if items else " found by the automatic checks."))
    for e in items:
        print(f"  [{e['width']}] {e['type']:<17} {e['text'][:45]!r:<48} {e['detail'][:60]}  shots: {','.join(e['shots'][:6])}")


asyncio.run(main())
