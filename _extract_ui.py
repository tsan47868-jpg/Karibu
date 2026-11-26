import re
import json
import gzip
import base64
from pathlib import Path

p = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\Karibu App Mockup.html")
text = p.read_text(encoding="utf-8", errors="replace")
print("file chars", len(text), "lines", text.count("\n") + 1)

titles = re.findall(r"<h2>([^<]+)</h2>", text)
print("h2 count", len(titles))
for t in titles:
    print("SCREEN:", t)

# Also find uuid -> title mapping from iframe tags
pairs = re.findall(r'<h2>([^<]+)</h2><iframe src=\\"about:blank#([0-9a-f-]+)\\"', text)
print("pairs", len(pairs))
for title, uid in pairs:
    print(f"{uid} | {title}")

lines = text.splitlines()
print("--- line lengths ---")
for i, line in enumerate(lines, 1):
    if len(line) > 200:
        print(i, len(line), line[:80].replace("\n", " "))

# Line that is a JSON string of the board
for i, line in enumerate(lines, 1):
    if line.startswith('"<!DOCTYPE'):
        board = json.loads(line)
        Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens\BOARD.html").write_text(board, encoding="utf-8")
        titles = re.findall(r"<h2>([^<]+)</h2>", board)
        print("BOARD titles", len(titles))
        for t in titles:
            print("SCREEN:", t)
        pairs = re.findall(r'<h2>([^<]+)</h2><iframe src="about:blank#([0-9a-f-]+)"', board)
        print("pairs", len(pairs))
        for title, uid in pairs:
            print(f"{uid} | {title}")

# The JSON blob of bundled assets
for i, line in enumerate(lines, 1):
    if line.startswith("{") and '"mime"' in line[:400]:
        print("json line", i, "len", len(line))
        data = json.loads(line)
        out = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens")
        out.mkdir(exist_ok=True)
        index = {uid: title for title, uid in pairs}
        for uid, meta in data.items():
            raw = base64.b64decode(meta["data"])
            if meta.get("compressed"):
                raw = gzip.decompress(raw)
            title = index.get(uid, uid)
            safe = re.sub(r"[^A-Za-z0-9._-]+", "_", title)[:80]
            dest = out / f"{safe}.html"
            dest.write_bytes(raw)
            print("wrote", dest.name, "bytes", len(raw), "mime", meta.get("mime"))
