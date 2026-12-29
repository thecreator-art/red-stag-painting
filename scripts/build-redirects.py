"""Writes src/data/redirects.json and docs/old-to-new-pages.md.

Usage: python3 scripts/build-redirects.py
The old site had 13 services x 30 cities and 30 posts. Pages kept in the new site are read from src/content,
every other old address is sent to its city page, service page or closest post.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
read = lambda folder: "\n".join(p.read_text() for p in sorted((ROOT / "src/content" / folder).glob("*.ts")))
services = re.findall(r"^\s+slug: '([a-z-]+)', name:", read("services"), re.M)
cities = re.findall(r"^\s+slug: '([a-z-]+)', name:", read("cities"), re.M)
local = set(re.findall(r"service: '([a-z-]+)', city: '([a-z-]+)'", read("local")))
posts = set(re.findall(r"slug: '([a-z-]+)', service:", read("guides")))
assert (len(services), len(cities), len(local), len(posts)) == (13, 30, 20, 12), (len(services), len(cities), len(local), len(posts))

POSTS = {
    "exterior-painting-cost-los-angeles": "/exterior-painting",
    "cabinet-painting-vs-replacing-cabinets-los-angeles": "/cabinet-painting",
    "best-paint-for-stucco-homes-los-angeles": "/stucco-painting",
    "best-white-paint-colors-for-los-angeles-homes": "/interior-painting",
    "ceiling-painting-cost-and-tips-los-angeles": "/ceiling-painting",
    "dark-to-light-color-change-cost-los-angeles": "/color-change-repaint",
    "deck-staining-cost-los-angeles": "/wood-deck-staining",
    "how-long-does-it-take-to-paint-a-house-interior": "/interior-painting",
    "how-often-should-you-repaint-exterior-los-angeles": "/exterior-painting",
    "how-to-budget-for-exterior-painting-near-the-coast": "/exterior-painting/santa-monica",
    "how-to-choose-paint-sheen-for-every-room": "/interior-painting",
    "how-to-paint-baseboards-without-mess": "/trim-baseboard-painting",
    "how-to-prep-an-occupied-home-for-painting": "/interior-painting",
    "how-to-remove-wallpaper-without-damaging-drywall": "/blog/wallpaper-removal-cost-los-angeles",
    "interior-painting-estimate-by-room-los-angeles": "/blog/how-much-does-interior-painting-cost-los-angeles",
    "kitchen-cabinet-paint-colors-that-sell-in-la": "/cabinet-painting",
    "what-paint-finish-is-best-for-rentals": "/rental-turnover-painting",
    "when-to-prime-walls-before-painting": "/blog/drywall-repair-before-painting-what-to-fix",
}
assert not posts & set(POSTS)
rows = [[f"/{s}/{c}", f"/areas/{c}"] for s in services for c in cities if (s, c) not in local]
rows += [[f"/blog/{k}", v] for k, v in POSTS.items()]
(ROOT / "src/data").mkdir(exist_ok=True)
(ROOT / "src/data/redirects.json").write_text(json.dumps(rows, indent=0) + "\n")

name = lambda slug: slug.replace("-", " ").title()
doc = ["# Old pages to new pages", "", f"{len(rows)} old addresses now forward (301) to the page that covers the same thing.", "",
       "## Service-in-city pages kept (20)", ""] + [f"- /{s}/{c}" for s, c in sorted(local)]
doc += ["", "## Service-in-city pages that forward to their city page (370)", "", "| City page | Old pages that now open it |", "| --- | --- |"]
doc += [f"| /areas/{c} | " + ", ".join(name(s) for s in services if (s, c) not in local) + " |" for c in cities]
doc += ["", "## Blog posts kept and rewritten (12)", ""] + [f"- /blog/{p}" for p in sorted(posts)]
doc += ["", "## Blog posts that forward (18)", "", "| Old post | Opens now |", "| --- | --- |"] + [f"| /blog/{k} | {v} |" for k, v in POSTS.items()]
(ROOT / "docs").mkdir(exist_ok=True)
(ROOT / "docs/old-to-new-pages.md").write_text("\n".join(doc) + "\n")
print(len(rows), "redirects")
