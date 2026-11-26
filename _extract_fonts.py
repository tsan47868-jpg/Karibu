import re
import json
import base64
import gzip
from pathlib import Path

ROOT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\Karibu App Mockup.html")
OUT = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\screens\fonts")
OUT.mkdir(parents=True, exist_ok=True)

# latin / latin-ext subsets used by the two reference screens
FONTS = {
    "9e7a2de1-630a-41ae-89ce-bfe4bb82df3c": "inter-latin.woff2",
    "25f56e24-6a80-40d0-8213-49ac0ca561ad": "inter-latin-ext.woff2",
    "5939820c-03b1-40b0-8a53-722e31ac9c46": "space-grotesk-latin.woff2",
    "2380c8bd-2662-41c2-a948-2380559bbcff": "space-grotesk-latin-ext.woff2",
}

seen = set()


def walk(text):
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
        if str(meta.get("mime", "")).startswith("text/html"):
            s = raw.decode("utf-8", errors="replace")
            if "__bundler/manifest" in s:
                walk(s)
        elif uid in FONTS:
            (OUT / FONTS[uid]).write_bytes(raw)
            print("wrote", FONTS[uid], len(raw))


walk(ROOT.read_text(encoding="utf-8", errors="replace"))
