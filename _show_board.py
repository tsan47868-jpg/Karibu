import re
import json
from pathlib import Path

t = Path(r"C:\Users\Admin\OneDrive\Desktop\Karibu\docs\UI\Karibu App Mockup.html").read_text(encoding="utf-8", errors="replace")
m = re.search(r'<script type="__bundler/template">(.*?)</script>', t, re.S)
print(json.loads(m.group(1)))
print("---- style ----")
print(re.search(r"<style>(.*?)</style>", t, re.S).group(1))
