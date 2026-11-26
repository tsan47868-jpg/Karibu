import re
import json
import base64
import gzip
from pathlib import Path

ROOT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\Karibu App Mockup.html")
OUT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens\js")
OUT.mkdir(parents=True, exist_ok=True)
seen = set()


def unpack(text, name, depth):
    m = re.search(r'<script type="__bundler/manifest">(.*?)</script>', text, re.S)
    if not m:
        return
    data = json.loads(m.group(1))
    for uid, meta in data.items():
        if uid in seen:
            continue
        seen.add(uid)
        raw = base64.b64decode(meta["data"])
        if meta.get("compressed"):
            raw = gzip.decompress(raw)
        mime = str(meta.get("mime", ""))
        if mime.startswith("text/html"):
            s = raw.decode("utf-8", errors="replace")
            if "__bundler/manifest" in s:
                unpack(s, uid, depth + 1)
        elif mime == "text/javascript":
            (OUT / f"{name[:8]}_{uid[:8]}.js").write_bytes(raw)


unpack(ROOT.read_text(encoding="utf-8", errors="replace"), "root", 0)
for f in sorted(OUT.glob("*.js")):
    print(f.name, f.stat().st_size)
