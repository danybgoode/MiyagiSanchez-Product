"""python3 -I build.py → index.html (src.html + data.js in one local file)"""
from pathlib import Path
d = Path(__file__).resolve().parent
(d / "index.html").write_text((d / "src.html").read_text().replace("/*DATA*/", (d / "data.js").read_text()))
