"""Builds index.html (the local pitch) from data.json: python3 -I plan.py && python3 -I page.py"""
import html
import json
import os
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
doc = json.load(open(os.path.join(HERE, "data.json"), encoding="utf-8"))
E = html.escape


def art_src(p):
    a = p["_art"]
    return f"../se-vende/creatives/{a}-4x5.jpg" if a.startswith("f-") else f"art/{a}.jpg"


DOW = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]
MES = ["", "ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]


def day(s):
    d = date.fromisoformat(s[:10])
    return f"{DOW[d.weekday()]} {d.day} {MES[d.month]}"


rows = []
for p in doc["posts"]:
    fb, ig = p["channels"]["facebook"]["text"], p["channels"]["instagram"]["text"]
    rows.append(f"""<article class="post"><img src="{E(art_src(p))}" alt="{E(p['images'][0]['alt'])}" loading="lazy">
      <div><div class="pm"><b>{day(p['at'])}</b><span>{E(p['id'])} · FB 12:30 · IG 13:00{' · <i>dated</i>' if p['strict'] else ''}</span></div>
      <p class="cap">{E(ig.split(chr(10) + chr(10) + '#')[0])}</p>
      <details><summary>Facebook text</summary><p class="cap">{E(fb)}</p></details></div></article>""")

gallery = []
seen = set()
for p in doc["posts"]:
    if p["_art"] in seen:
        continue
    seen.add(p["_art"])
    uses = sum(1 for x in doc["posts"] if x["_art"] == p["_art"])
    gallery.append(f'<figure><img src="{E(art_src(p))}" alt="{E(p["images"][0]["alt"])}" loading="lazy"><figcaption><code>{E(p["_art"])}</code> · {uses}×</figcaption></figure>')

page = open(os.path.join(HERE, "index.src.html"), encoding="utf-8").read()
page = page.replace("<!--GALLERY-->", "\n".join(gallery)).replace("<!--CALENDAR-->", "\n".join(rows))
page = page.replace("<!--N_POSTS-->", str(len(doc["posts"]))).replace("<!--N_CH-->", str(2 * len(doc["posts"])))
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(page)
print("index.html written")
