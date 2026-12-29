"""Makes the home page icons and step animations in the brand colors.

Usage: python3 scripts/build-home-assets.py <uicons css folder> <steps gif folder> <owner cut-out png>
Icons: Flaticon UIcons (npm pack @flaticon/flaticon-uicons). Steps: Flaticon animated icons
checklist 6416398, calendar 6416392 and toast 13373609. Both are free with a credit, which the footer carries.
Needs fonttools, brotli, pillow and numpy.
"""
import glob, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageSequence
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

U, GIFS, OWNER = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
OUT = Path("public/images/home")
INK, RED = (26, 20, 19), (237, 25, 33)
SETS = {"rr": "regular", "br": "bold", "sr": "solid", "brands": "brands"}
cache = {}


def load(st):
    if st not in cache:
        a = SETS[st]
        css = (U / (f"{a}/all.css" if st == "brands" else f"{a}/rounded.css")).read_text()
        m = dict(re.findall(r"\.fi-" + st + r'-([a-z0-9-]+):+before\s*\{\s*content:\s*"\\?([0-9a-f]+)"', css))
        t = TTFont(glob.glob(str(U / (f"uicons-{a}-*.woff2" if st == "brands" else f"uicons-{a}-rounded-*.woff2")))[0])
        cache[st] = (m, t.getGlyphSet(), t.getBestCmap())
    return cache[st]


def path(src, flip=False, size=512):
    st, n = src.split(":")
    m, gs, cm = load(st)
    g = gs[cm[int(m[n], 16)]]
    b = BoundsPen(gs)
    g.draw(b)
    x0, y0, x1, y1 = b.bounds
    w, h = x1 - x0, y1 - y0
    k = size / max(w, h)
    ox, oy = (size - w * k) / 2, (size - h * k) / 2
    p = SVGPathPen(gs, ntos=lambda v: ("%.0f" % v))
    g.draw(TransformPen(p, (-k, 0, 0, -k, ox + x1 * k, oy + y1 * k) if flip else (k, 0, 0, -k, ox - x0 * k, oy + y1 * k)))
    return p.getCommands()


ICONS = {
    "interior": "rr:paint-roller", "exterior": "rr:house-chimney", "cabinet": "rr:drawer", "drywall": "rr:tools",
    "popcorn": "rr:light-ceiling", "stucco": "rr:block-brick", "trim": "rr:ruler-combined", "color": "rr:swatchbook",
    "rental": "rr:key", "wallpaper": "rr:paintbrush-pencil", "ceiling": "rr:house-blank", "garage": "rr:garage", "deck": "rr:fence",
    "arrow": "br:arrow-right", "check": "br:check", "phone": "sr:phone-flip", "pin": "sr:marker", "mail": "sr:envelope", "clock": "sr:clock",
    "badge": "sr:badge-check", "caret": "br:angle-down", "menu": "br:menu-burger", "close": "br:cross", "plus": "br:plus", "minus": "br:minus",
    "bolt": "sr:bolt", "calendar": "rr:calendar", "star": "sr:star", "google": "brands:google", "facebook": "brands:facebook",
    "instagram": "brands:instagram", "yelp": "brands:yelp",
}
rows = []
for k, s in ICONS.items():
    st, n = s.split(":")
    if n not in load(st)[0]:
        sys.exit(f"no icon {s}")
    rows.append(f"  {k}: '{path(s, flip=k == 'phone')}',")
Path("src/components/home/icons.ts").write_text("// Flaticon UIcons (flaticon.com/uicons), made by scripts/build-home-assets.py. 512 x 512 paths.\nexport const ICONS = {\n" + "\n".join(rows) + "\n} as const;\n\nexport type IconName = keyof typeof ICONS;\n")


def recolor(rgb):
    """Black lines become brand ink, the teal accent becomes brand red, white becomes clear."""
    a = np.asarray(rgb.convert("RGB")).astype(np.float32) / 255
    mx, mn = a.max(axis=2), a.min(axis=2)
    acc, ink = np.clip((mx - mn) / 0.5, 0, 1), np.clip(1 - mx / 0.8, 0, 1)
    tot = np.maximum(acc + ink, 1e-6)
    col = (np.array(RED) * acc[..., None] + np.array(INK) * ink[..., None]) / tot[..., None]
    return Image.fromarray(np.dstack([col, np.clip(acc + ink, 0, 1) * 255]).astype(np.uint8), "RGBA")


for src, name in {"checklist": "quote", "calendar": "schedule", "toast": "done"}.items():
    gif, frames, durs = Image.open(GIFS / f"{src}.gif"), [], []
    for fr in ImageSequence.Iterator(gif):
        rgba, bg = fr.convert("RGBA"), Image.new("RGB", gif.size, "white")
        bg.paste(rgba, (0, 0), rgba)
        frames.append(recolor(bg.resize((152, 152), Image.LANCZOS)))
        durs.append(max(20, fr.info.get("duration", 40)))
    frames[0].save(OUT / f"step-{name}.webp", save_all=True, append_images=frames[1:], duration=durs, loop=0, quality=62, method=6, minimize_size=True)
    frames[0].save(OUT / f"step-{name}-still.webp", quality=88, method=6)

im = Image.open(OWNER).convert("RGBA")
im = im.crop(im.getbbox())
im.save(OUT / "israel-cutout.png", optimize=True)
roller = Image.open("public/images/paint-roller-hero-transparent.png").convert("RGBA")
roller.crop(roller.getbbox()).save(OUT / "paint-roller.png", optimize=True)
print("owner", im.size, "roller", roller.getbbox())
