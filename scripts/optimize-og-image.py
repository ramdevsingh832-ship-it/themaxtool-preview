#!/usr/bin/env python3
"""Create a compact 1200x630 social preview image from the approved PNG."""
# Reproducible, preview-only asset optimization.
from pathlib import Path
import re
from PIL import Image

root = Path(".")
source = root / "og-image.png"
target = root / "og-image.jpg"
index = root / "index.html"

if not source.exists():
    if target.exists():
        print("OG image is already optimized; nothing to do.")
        raise SystemExit(0)
    raise SystemExit("Original OG image is missing.")

with Image.open(source) as original:
    image = original.convert("RGB")
    if image.size != (1200, 630):
        image = image.resize((1200, 630), Image.Resampling.LANCZOS)
    image.save(target, "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)

html = index.read_text(encoding="utf-8")
html, count = re.subn(
    r'(<meta\s+property=["\']og:image["\']\s+content=["\'])https://ramdevsingh832-ship-it\.github\.io/themaxtool-preview/og-image\.png(["\']\s*/?>)',
    r'\g<1>https://ramdevsingh832-ship-it.github.io/themaxtool-preview/og-image.jpg\g<2>',
    html,
    count=1,
)
if count != 1:
    raise SystemExit("Could not safely find the preview OG image metadata; no source image removed.")
index.write_text(html, encoding="utf-8")
if not target.exists() or target.stat().st_size == 0:
    raise SystemExit("Optimized OG image was not created.")
source.unlink()
print(f"OG image: {image.width}x{image.height}; {target.stat().st_size:,} bytes")
