import re
import json
import base64
import gzip
from pathlib import Path

ROOT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\Karibu App Mockup.html")
OUT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens\final")
OUT.mkdir(parents=True, exist_ok=True)
seen = set()


def unpack(text, name, depth):
    if depth > 8:
        return
    m = re.search(r'<script type="__bundler/manifest">(.*?)</script>', text, re.S)
    if not m:
        print("  " * depth, "no manifest at", name, depth)
        return
    data = json.loads(m.group(1))
    po = re.search(r'<script type="__bundler/page_order">(.*?)</script>', text, re.S)
    order = json.loads(po.group(1)) if po else list(data)
    print("  " * depth, "manifest", name, "items", len(data), "order", order)
    for uid, meta in data.items():
        if uid in seen:
            continue
        seen.add(uid)
        raw = base64.b64decode(meta["data"])
        if meta.get("compressed"):
            raw = gzip.decompress(raw)
        s = raw.decode("utf-8", errors="replace")
        nested = "__bundler/manifest" in s
        print("  " * depth, " ", uid, meta.get("mime"), len(s), "nested" if nested else "LEAF")
        if nested:
            unpack(s, uid, depth + 1)
        elif str(meta.get("mime", "")).startswith("text/html"):
            (OUT / f"{uid}.html").write_text(s, encoding="utf-8")


unpack(ROOT.read_text(encoding="utf-8", errors="replace"), "root", 0)
print("done")
