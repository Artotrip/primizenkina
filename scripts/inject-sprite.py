"""Inline the icons from assets/icons into the <!--SPRITE--> marker of the given HTML files.
Icons: Phosphor (duotone), MIT. Run again after adding an icon: python3 scripts/inject-sprite.py index.html pdf.html"""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
symbols = []
for f in sorted((root / "assets/icons").glob("*.svg")):
    inner = re.search(r"<svg[^>]*>(.*)</svg>", f.read_text(), re.S).group(1)
    symbols.append(f'<symbol id="i-{f.stem}" viewBox="0 0 256 256">{inner}</symbol>')
sprite = '<svg class="sprite" aria-hidden="true"><!--icons-->' + "".join(symbols) + "</svg>"
for name in sys.argv[1:]:
    p = root / name
    s = p.read_text(encoding="utf-8")
    if "<!--SPRITE-->" in s:
        s = s.replace("<!--SPRITE-->", sprite)
    else:
        s = re.sub(r'<svg class="sprite".*?</svg>(?=\s*\n)', lambda m: sprite, s, count=1, flags=re.S)
    p.write_text(s, encoding="utf-8")
    print(name, len(symbols), "icons")
