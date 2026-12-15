#!/usr/bin/env python3
"""Fabrique un index.html autonome (CSS + JS + logo en ligne) : un seul fichier à déposer sur GitHub Pages.
Usage : python3 tools/python/build_single.py [dossier_du_site] [sortie.html]"""
import base64
import os
import re
import sys

root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, "index-autonome.html")
read = lambda p: open(os.path.join(root, p), encoding="utf-8").read()
svg = base64.b64encode(open(os.path.join(root, "favicon.svg"), "rb").read()).decode()
png = base64.b64encode(open(os.path.join(root, "icons/icon-192.png"), "rb").read()).decode()
svg_uri = "data:image/svg+xml;base64," + svg
png_uri = "data:image/png;base64," + png

html = read("index.html")
html = re.sub(r'\s*<link rel="stylesheet" href="([^"]+)">', lambda m: "\n<style>\n" + read(m.group(1)) + "\n</style>", html)
html = re.sub(r'\s*<script src="([^"]+)"></script>', lambda m: "\n<script>\n" + read(m.group(1)).replace("</script", "<\\/script").replace("favicon.svg", svg_uri) + "\n</script>", html)
html = re.sub(r'\s*<link rel="manifest"[^>]*>', "", html)
html = re.sub(r'<link rel="icon" href="favicon.ico"[^>]*>\s*', "", html)
html = html.replace('href="favicon.svg"', 'href="%s"' % svg_uri).replace('src="favicon.svg"', 'src="%s"' % svg_uri)
html = re.sub(r'<link rel="icon" href="icons/icon-32.png"[^>]*>', '', html)
html = html.replace('href="icons/apple-touch-icon.png"', 'href="%s"' % png_uri)
open(out, "w", encoding="utf-8").write(html)
print(out, round(len(html) / 1024), "Ko")
