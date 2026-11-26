import re
from pathlib import Path
from html.parser import HTMLParser

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
        self.attrs = []
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        if tag in ("button", "a", "h1", "h2", "h3", "input", "label", "nav"):
            self.attrs.append((tag, dict(attrs)))
    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.skip:
            self.skip -= 1
    def handle_data(self, data):
        if self.skip:
            return
        t = " ".join(data.split())
        if t:
            self.parts.append(t)

folder = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\_ui_screens")
for f in sorted(folder.glob("*.html")):
    if f.name == "BOARD.html":
        continue
    raw = f.read_text(encoding="utf-8", errors="replace")
    print("=" * 80)
    print(f.name, "chars", len(raw))
    # strip huge data uris for scanning
    slim = re.sub(r"data:[^\"')\s]+", "data:...", raw)
    print("slim", len(slim))
    parser = TextExtractor()
    try:
        parser.feed(slim)
    except Exception as e:
        print("parse error", e)
    text = "\n".join(parser.parts)
    out = folder / (f.stem + ".txt")
    out.write_text(text, encoding="utf-8")
    print(text[:6000])
    print("--- END PREVIEW ---")
