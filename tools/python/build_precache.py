#!/usr/bin/env python3
"""Génère precache-list.js (liste des fichiers à mettre en cache + version = empreinte du contenu).

Usage : python3 tools/python/build_precache.py [dossier_du_site]
"""
import hashlib
import os
import sys

EXCLUDE_DIRS = {"tools", "tests", ".github", ".git", "node_modules"}
EXCLUDE_FILES = {"precache-list.js", "sw.js", "LISEZMOI.md", ".nojekyll"}


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    files = []
    for base, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in EXCLUDE_DIRS)
        for n in sorted(names):
            rel = os.path.relpath(os.path.join(base, n), root).replace(os.sep, "/")
            if n in EXCLUDE_FILES and "/" not in rel:
                continue
            files.append(rel)
    h = hashlib.sha256()
    for rel in files:
        h.update(rel.encode())
        with open(os.path.join(root, rel), "rb") as f:
            h.update(f.read())
    version = h.hexdigest()[:12]
    urls = ["./"] + files
    with open(os.path.join(root, "precache-list.js"), "w", encoding="utf-8") as f:
        f.write("/* Fichier généré par tools/python/build_precache.py — ne pas modifier */\n")
        f.write("self.TS_VERSION = %r;\n" % version)
        f.write("self.TS_PRECACHE = [\n" + ",\n".join("  " + repr(u).replace("'", '"') for u in urls) + "\n];\n")
    print("precache-list.js : %d fichiers, version %s" % (len(urls), version))


if __name__ == "__main__":
    main()
