#!/usr/bin/env python3
"""Apply the explicitly requested TheMaxTool preview fixes."""
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(".")
IMAGE = "https://ramdevsingh832-ship-it.github.io/themaxtool-preview/og-image.jpg"
TARGETS = {
    "age.html": "age-calculator.html",
    "emi.html": "emi-calculator.html",
    "fd.html": "fd-calculator.html",
    "rd.html": "rd-calculator.html",
    "sip.html": "sip-calculator.html",
}

changed = []

def save(path: Path, content: str):
    old = path.read_text(encoding="utf-8")
    if old != content:
        path.write_text(content, encoding="utf-8")
        changed.append(path.as_posix())

# 1. Social preview metadata on every HTML page.
for path in sorted(ROOT.glob("*.html")):
    html = path.read_text(encoding="utf-8")
    updated = html.replace("og-image.png", "og-image.jpg")
    if re.search(r'<meta\s+property=["\']og:image["\']', updated, re.I):
        updated = re.sub(
            r'\s*<meta\s+property=["\']og:image:(?:width|height)["\'][^>]*>',
            "",
            updated,
            flags=re.I,
        )
        image_tag = re.search(
            r'<meta\s+property=["\']og:image["\'][^>]*>',
            updated,
            re.I,
        )
        if image_tag:
            dims = (
                '\n<meta property="og:image:width" content="1200">'
                '\n<meta property="og:image:height" content="630">'
            )
            updated = updated[:image_tag.end()] + dims + updated[image_tag.end():]
    save(path, updated)

# 2. Remove the implementation notes and accurately describe the current setup.
privacy = ROOT / "privacy.html"
html = privacy.read_text(encoding="utf-8")
html = re.sub(r'<div class="notice">.*?</div>', "", html, flags=re.S | re.I)

def replace_section(doc, heading_pattern, paragraph):
    pattern = r'(<h2>' + heading_pattern + r'</h2>)\s*<p>.*?</p>'
    result, count = re.subn(
        pattern,
        lambda m: m.group(1) + "<p>" + paragraph + "</p>",
        doc,
        count=1,
        flags=re.S | re.I,
    )
    if count != 1:
        raise SystemExit("Privacy policy section not found: " + heading_pattern)
    return result

html = replace_section(
    html,
    r'4\.\s*Cookies,\s*analytics\s*and\s*advertising',
    "The current website does not include Google Analytics or Google AdSense code. "
    "The site does not currently use analytics or advertising scripts. Your browser "
    "may still store local preferences such as theme settings. You can manage or "
    "clear browser cookies and site data through your browser settings.",
)
html = replace_section(
    html,
    r'5\.\s*Third-party services',
    "The site loads fonts and selected tool libraries from third-party content delivery "
    "networks (CDNs). When a page needs one of these resources, your browser connects "
    "to the relevant provider to retrieve it. The contact form is processed through "
    "FormSubmit. These providers handle requests under their own terms and privacy practices.",
)
html = replace_section(
    html,
    r'4\.\s*Cookies,\s*Analytics\s*और\s*विज्ञापन',
    "वर्तमान वेबसाइट में Google Analytics या Google AdSense का कोड शामिल नहीं है। "
    "अभी वेबसाइट Analytics या विज्ञापन स्क्रिप्ट का उपयोग नहीं करती। ब्राउज़र में "
    "थीम जैसी स्थानीय पसंदें सेव हो सकती हैं। आप ब्राउज़र सेटिंग्स से Cookies और "
    "Site Data को नियंत्रित या साफ़ कर सकते हैं।",
)
html = replace_section(
    html,
    r'5\.\s*बाहरी\s*सेवाएँ',
    "वेबसाइट Fonts और चुनिंदा Tool Libraries को Third-party Content Delivery Networks "
    "(CDN) से लोड करती है। जरूरत पड़ने पर आपका ब्राउज़र संबंधित सेवा से ये संसाधन "
    "प्राप्त करता है। Contact Form के लिए FormSubmit का उपयोग होता है। इन सेवाओं "
    "की अपनी शर्तें और Privacy Practices लागू होती हैं।",
)
save(privacy, html)

# 3. Redirect legacy short URLs to the full calculator pages.
for old, target in TARGETS.items():
    path = ROOT / old
    title = target.removesuffix(".html").replace("-", " ").title()
    redirect = f'''<!doctype html>
<html lang="en">
<head>
<meta name="robots" content="noindex,nofollow">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Redirecting to {title} | TheMaxTool</title>
<link rel="canonical" href="https://themaxtool.com/{target}">
<meta http-equiv="refresh" content="0;url=./{target}">
<script>window.location.replace("./{target}");</script>
</head>
<body>
<p>This calculator has moved. <a href="./{target}">Continue to {title}</a>.</p>
</body>
</html>
'''
    save(path, redirect)

# Update any remaining internal links or literal references to the old short URLs.
for path in sorted(ROOT.glob("*.html")):
    html = path.read_text(encoding="utf-8")
    updated = html
    for old, target in TARGETS.items():
        updated = re.sub(r'(?<![A-Za-z0-9_-])' + re.escape(old) + r'(?=([?#"\']|$))', target, updated)
    save(path, updated)

# Keep only the full calculator URLs in the sitemap; make sure each is present once.
sitemap = ROOT / "sitemap.xml"
xml = sitemap.read_text(encoding="utf-8")
for old, target in TARGETS.items():
    xml = xml.replace("https://themaxtool.com/" + old, "https://themaxtool.com/" + target)
root = ET.fromstring(xml)
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
seen = set()
for node in list(root):
    loc = node.find("sm:loc", ns)
    if loc is None:
        continue
    if loc.text in seen:
        root.remove(node)
    else:
        seen.add(loc.text)
for target in TARGETS.values():
    url = "https://themaxtool.com/" + target
    if url not in seen:
        node = ET.SubElement(root, "{http://www.sitemaps.org/schemas/sitemap/0.9}url")
        ET.SubElement(node, "{http://www.sitemaps.org/schemas/sitemap/0.9}loc").text = url
ET.indent(root, space="  ")
out = '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding="unicode") + "\n"
save(sitemap, out)

# 4. Pin the Noto Sans Devanagari font to an immutable repository commit.
pdf = ROOT / "pdf-editor.html"
html = pdf.read_text(encoding="utf-8")
html = html.replace(
    "https://cdn.jsdelivr.net/gh/notofonts/devanagari@main/fonts/NotoSansDevanagari/full/ttf/NotoSansDevanagari-Regular.ttf",
    "https://cdn.jsdelivr.net/gh/notofonts/devanagari@7810f785f3e530048852cd14c226e8b3d3b4654f/fonts/NotoSansDevanagari/full/ttf/NotoSansDevanagari-Regular.ttf",
)
if "@main/fonts/NotoSansDevanagari" in html:
    raise SystemExit("Unpinned Devanagari font URL remains.")
save(pdf, html)

print("Changed files:")
for name in sorted(set(changed)):
    print(name)
print(f"Total changed files: {len(set(changed))}")
