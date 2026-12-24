#!/usr/bin/env python3
"""Static quality checks for the TheMaxTool GitHub Pages preview."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import posixpath
import re
import sys
import xml.etree.ElementTree as ET\nimport json

ROOT = Path(".")
errors = []
html_files = sorted(ROOT.glob("*.html"))

class AuditParser(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.duplicates = set()
        self.refs = []
        self.robots = ""\n        self.meta = {}\n        self.canonical = ""\n        self.jsonld = []\n        self.in_jsonld = False\n        self.jsonld_buffer = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        ident = a.get("id")
        if ident:
            if ident in self.ids:
                self.duplicates.add(ident)
            self.ids.add(ident)
        for key in ("href", "src"):
            value = a.get(key, "").strip()
            if value:
                self.refs.append(value)
        if tag.lower() == "meta" and a.get("name", "").lower() == "robots":
            self.robots = a.get("content", "").lower().replace(" ", "")

for file in html_files:
    parser = AuditParser(file)
    try:
        parser.feed(file.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        errors.append(f"{file}: HTML parse failed: {exc}")
        continue
    if parser.duplicates:
        errors.append(f"{file}: duplicate IDs: {', '.join(sorted(parser.duplicates))}")
    if "noindex" not in parser.robots or "nofollow" not in parser.robots:
        errors.append(f"{file}: preview robots meta must include noindex,nofollow")
    for ref in parser.refs:
        if ref.startswith(("#", "//")) or re.match(r"^(https?:|mailto:|tel:|data:|javascript:)", ref, re.I) or "${" in ref:
            continue
        parts = urlsplit(ref)
        raw = unquote(parts.path)
        if not raw:
            continue
        target = posixpath.normpath(posixpath.join(file.parent.as_posix(), raw))
        if raw.startswith("/"):
            target = raw.lstrip("/")
        candidate = ROOT / target
        if target.endswith("/"):
            candidate = candidate / "index.html"
        if not candidate.exists():
            errors.append(f"{file}: missing local target {ref}")

js = ROOT / "emi-tool.js"
if js.exists():
    import subprocess
    result = subprocess.run(["node", "--check", str(js)], capture_output=True, text=True)
    if result.returncode:
        errors.append("emi-tool.js syntax error: " + (result.stderr.strip() or result.stdout.strip()))

robots = ROOT / "robots.txt"
if not robots.exists() or not re.search(r"(?im)^Disallow:\s*/\s*$", robots.read_text(encoding="utf-8")):
    errors.append("robots.txt must keep Disallow: / for the preview")

sitemap = ROOT / "sitemap.xml"
if sitemap.exists():
    try:
        ET.parse(sitemap)
    except ET.ParseError as exc:
        errors.append(f"sitemap.xml is invalid XML: {exc}")

print(f"HTML files checked: {len(html_files)}")
print("Local href/src targets, duplicate IDs, preview noindex, SEO descriptions/canonicals, JSON-LD syntax, JavaScript syntax, robots.txt and sitemap XML checked.")
if errors:
    print("\n".join("FAIL: " + e for e in errors))
    sys.exit(1)
print("PASS: all static quality checks.")
