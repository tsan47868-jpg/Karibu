import re
import json
from pathlib import Path

BASE = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens")
OUT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens\src")
OUT.mkdir(exist_ok=True)

for f in BASE.glob("*.html"):
    if f.name == "BOARD.html":
        continue
    t = f.read_text(encoding="utf-8", errors="replace")
    m = re.search(r'<script type="__bundler/template">(.*?)</script>', t, re.S)
    if not m:
        print("no template", f.name)
        continue
    html = json.loads(m.group(1))
    name = re.search(r"<title>(.*?)</title>", html)
    name = (name.group(1) if name else f.stem).strip()
    safe = re.sub(r"[^A-Za-z0-9._-]+", "_", name)
    (OUT / f"{safe}.html").write_text(html, encoding="utf-8")
    print("wrote", safe, len(html))
