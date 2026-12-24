#!/usr/bin/env python3
"""Static quality and lightweight performance checks for TheMaxTool preview."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import posixpath
import re
import subprocess
import sys
import xml.etree.ElementTree as ET

ROOT = Path(".")
errors = []
warnings = []
html_files = sorted(ROOT.glob("*.html"))

class AuditParser(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.duplicates = set()
        self.refs = []
        self.robots = ""
        self.meta = {}
        self.canonical = ""
        self.jsonld = []
        self.in_jsonld = False
        self.jsonld_buffer = ""
        self.viewport = False
        self.images = []
        self.inline_script_bytes = 0
        self.inline_style_bytes = 0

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
        if tag.lower() == "meta":
            key = a.get("name", "").lower() or a.get("property", "").lower()
            if key and a.get("content"):
                self.meta[key] = a["content"].strip()
            if key == "robots":
                self.robots = a.get("content", "").lower().replace(" ", "")
            if key == "viewport":
                self.viewport = True
        if tag.lower() == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href", "").strip()
        if tag.lower() == "img":
            self.images.append(a)
        if tag.lower() == "script" and a.get("type", "").lower() == "application/ld+json":
            self.in_jsonld = True
            self.jsonld_buffer = ""

    def handle_data(self, data):
        if self.in_jsonld:
            self.jsonld_buffer += data

    def handle_endtag(self, tag):
        if tag.lower() == "script" and self.in_jsonld:
            self.jsonld.append(self.jsonld_buffer.strip())
            self.in_jsonld = False
            self.jsonld_buffer = ""

for file in html_files:
    source = file.read_text(encoding="utf-8")
    parser = AuditParser(file)
    try:
        parser.feed(source)
        parser.close()
    except Exception as exc:
        errors.append(f"{file}: HTML parse failed: {exc}")
        continue
    if parser.duplicates:
        errors.append(f"{file}: duplicate IDs: {', '.join(sorted(parser.duplicates))}")
    if "noindex" not in parser.robots or "nofollow" not in parser.robots:
        errors.append(f"{file}: preview robots meta must include noindex,nofollow")
    if not parser.viewport:
        errors.append(f"{file}: missing mobile viewport meta")
    if file.name != "contact-success.html":
        if not parser.meta.get("description"):
            errors.append(f"{file}: missing meta description")
        if not parser.canonical:
            errors.append(f"{file}: missing canonical URL")
        elif not parser.canonical.startswith("https://themaxtool.com/"):
            errors.append(f"{file}: canonical must point to production domain")
    for block in parser.jsonld:
        try:
            json.loads(block)
        except json.JSONDecodeError as exc:
            errors.append(f"{file}: invalid JSON-LD: {exc}")
    for ref in parser.refs:
        if ref.startswith(("#", "//")) or re.match(r"^(https?:|mailto:|tel:|data:|javascript:)", ref, re.I) or "${" in ref:
            continue
        raw = unquote(urlsplit(ref).path)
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
    if len(source.encode("utf-8")) > 50000:
        warnings.append(f"{file}: HTML document exceeds 50 KB")
    for img in parser.images:
        if img.get("src") and not img.get("width") and not img.get("height"):
            warnings.append(f"{file}: image without intrinsic width/height: {img.get('src')}")
    if re.search(r"<script(?![^>]*type=['\"]application/ld\+json['\"])[^>]*>\s*[^<]", source, re.I):
        warnings.append(f"{file}: inline JavaScript present; consider external/deferred loading after browser testing")

js = ROOT / "emi-tool.js"
if js.exists():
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
print("Checks: local assets, duplicate IDs, mobile viewport, preview noindex, SEO description/canonical, JSON-LD syntax, JS syntax, robots and sitemap.")
if errors:
    print("\\n".join("FAIL: " + e for e in errors))
    sys.exit(1)
for warning in warnings:
    print("WARN: " + warning)
print(f"Warnings: {len(warnings)}")
print("PASS: all required static quality checks.")
