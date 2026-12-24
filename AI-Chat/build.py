#!/usr/bin/env python3
"""Build the AI Chat component page from src/.

    python3 build.py           writes dist/index.html (uses ../fonts)
    python3 build.py --check   also says whether the result is byte-identical to the latest version folder

src/page.html is the page with two markers: /*CSS*/ takes every file in src/css/ and /*JS*/ every file in
src/js/, each in file-name order. Files are joined as they are, with nothing added, so the number prefixes
decide the order. To add a file, give it a number between its neighbours.
"""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / "src"
page = (src / "page.html").read_text(encoding="utf-8")
css = "".join(p.read_text(encoding="utf-8") for p in sorted((src / "css").glob("*.css")))
js = "".join(p.read_text(encoding="utf-8") for p in sorted((src / "js").glob("*.js")))
for mark in ("/*CSS*/", "/*JS*/"):
    if page.count(mark) != 1:
        raise SystemExit(f"src/page.html needs exactly one {mark}")
out = page.replace("/*CSS*/", css, 1).replace("/*JS*/", js, 1)

dist = root / "dist"
dist.mkdir(exist_ok=True)
(dist / "index.html").write_text(out, encoding="utf-8")
fonts = dist / "fonts"
if not fonts.exists():
    fonts.symlink_to(Path("..") / "fonts")
print(f"Built dist/index.html ({len(out.encode()):,} bytes)")

if "--check" in sys.argv:
    versions = sorted((p for p in root.glob("v*") if re.fullmatch(r"v\d+", p.name)), key=lambda p: int(p.name[1:]))
    latest = versions[-1]
    ref = next(latest.glob("*.html")).read_text(encoding="utf-8")
    print(f"Same as {latest.name}: {'yes' if ref == out else 'no'}")
