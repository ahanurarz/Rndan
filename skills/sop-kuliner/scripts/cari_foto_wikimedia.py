#!/usr/bin/env python3
"""Cari foto ASLI (bukan AI) berlisensi bebas di Wikimedia Commons untuk SOP.
Membuat lembar kontak (grid bernomor) per slot supaya bisa dipilih dengan melihat,
dan res.json berisi URL, lisensi, dan pembuat untuk dicantumkan di footer.

Pakai:
  python3 cari_foto_wikimedia.py slots.json FOLDER_HASIL
slots.json: {"goreng": ["deep frying chicken", "fried chicken fryer"], "chiller": ["walk-in refrigerator food"]}
Lalu unduh pilihan:  python3 cari_foto_wikimedia.py --ambil FOLDER_HASIL/res.json goreng:3 chiller:0
"""
import json, sys, time, urllib.request, urllib.parse, os, io
from PIL import Image, ImageDraw, ImageFont
UA = {"User-Agent": "SOP-builder/1.0 (internal training document)"}

def get(url, tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception: time.sleep(2 * (i + 1))

def search(q, n=12):
    prm = {"action": "query", "generator": "search", "gsrsearch": q + " filetype:bitmap", "gsrnamespace": "6", "gsrlimit": str(n),
           "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": "330", "format": "json"}
    b = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(prm))
    try: d = json.loads(b)
    except Exception: return []
    out = []
    for pg in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda x: x.get("index", 0)):
        ii = pg["imageinfo"][0]; m = ii.get("extmetadata", {})
        if ii.get("width", 0) < 1000: continue  # terlalu kecil untuk dicetak
        out.append(dict(title=pg["title"], lic=m.get("LicenseShortName", {}).get("value", ""),
                        artist=m.get("Artist", {}).get("value", ""), thumb=ii["thumburl"], url=ii["url"],
                        w=ii["width"], h=ii["height"], page=ii.get("descriptionurl")))
    return out

def font():
    for f in ["/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]:
        if os.path.exists(f): return ImageFont.truetype(f, 22)
    return ImageFont.load_default()

if sys.argv[1] == "--ambil":
    res = json.load(open(sys.argv[2])); outdir = os.path.dirname(sys.argv[2])
    for arg in sys.argv[3:]:
        slot, i = arg.split(":"); it = res[slot][int(i)]
        b = get(it["url"]); fn = os.path.join(outdir, f"{slot}.jpg")
        Image.open(io.BytesIO(b)).convert("RGB").save(fn, quality=92)
        print(fn, "|", it["title"], "|", it["lic"], "|", it["page"])
    sys.exit()

slots = json.load(open(sys.argv[1])); outdir = sys.argv[2]; os.makedirs(outdir, exist_ok=True); res = {}; f = font()
for slot, qs in slots.items():
    items, seen = [], set()
    for q in qs:
        for it in search(q):
            if it["title"] not in seen: seen.add(it["title"]); items.append(it)
    items = items[:12]; res[slot] = items
    sheet = Image.new("RGB", (4 * 300, 3 * 230), "white"); d = ImageDraw.Draw(sheet)
    for i, it in enumerate(items):
        b = get(it["thumb"])
        try: im = Image.open(io.BytesIO(b)).convert("RGB")
        except Exception: continue
        im.thumbnail((296, 196)); x, y = (i % 4) * 300, (i // 4) * 230
        sheet.paste(im, (x + 2, y + 2)); d.text((x + 6, y + 200), str(i), font=f, fill=(200, 0, 0))
    sheet.save(os.path.join(outdir, f"{slot}.jpg")); print(slot, len(items), "kandidat", flush=True)
json.dump(res, open(os.path.join(outdir, "res.json"), "w"), indent=1)
