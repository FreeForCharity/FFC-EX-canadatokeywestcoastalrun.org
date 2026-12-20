#!/usr/bin/env python3
"""Give the lazy-loaded Google Maps route iframe a real src.

The WordPress lazy loader that swapped data-src into src is not part of the
static copy, so the iframe kept its 1x1 SVG placeholder and showed nothing.
"""
import pathlib, re, sys

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "public")
pat = re.compile(r'<iframe data-src="(https://www\.google\.com/maps/embed\?[^"]+)"([^>]*?)\s*src="data:[^"]*"([^>]*)>')

def repl(m):
    rest = (m.group(2) + m.group(3))
    rest = re.sub(r'\s*class="lazyload"', "", rest)
    rest = re.sub(r'\s*data-load-mode="\d+"', "", rest)
    return ('<iframe src="%s"%s title="Map of the planned route from Canada to Key West"'
            ' loading="lazy" referrerpolicy="no-referrer-when-downgrade">' % (m.group(1), rest))

n = 0
for f in root.rglob("*.html"):
    t = f.read_text(encoding="utf-8")
    new, k = pat.subn(repl, t)
    if k:
        f.write_text(new, encoding="utf-8")
        n += k
        print(f"{f}: {k}")
print(f"fixed {n} iframe(s)")
