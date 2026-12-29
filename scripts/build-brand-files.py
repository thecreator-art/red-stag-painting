"""Favicon set and the background-free stag mark used by the share image.

Usage: python3 scripts/build-brand-files.py <icon-only logo png>
"""
import sys
from PIL import Image, ImageDraw

src = Image.open(sys.argv[1]).convert("RGBA")
src = src.crop(src.getbbox())

white = Image.new("RGBA", src.size, (255, 255, 255, 0))
white.putalpha(src.getchannel("A"))
RED = (197, 22, 29, 255)

def tile(size, round_=True):
    """White stag on the brand red, so it shows in light and dark browser tabs."""
    big = size * 4
    im = Image.new("RGBA", (big, big), (0, 0, 0, 0) if round_ else RED)
    if round_:
        ImageDraw.Draw(im).rounded_rectangle((0, 0, big - 1, big - 1), big // 6, fill=RED)
    m = white.copy()
    m = m.resize((int(m.width * big * 0.88 / m.height), int(big * 0.88)), Image.LANCZOS)
    im.alpha_composite(m, ((big - m.width) // 2, (big - m.height) // 2))
    return im.resize((size, size), Image.LANCZOS)

tile(512).save("src/app/icon1.png", optimize=True)
tile(48).save("src/app/icon2.png", optimize=True)
tile(180, False).convert("RGB").save("src/app/apple-icon.png", optimize=True)
tile(256).save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
