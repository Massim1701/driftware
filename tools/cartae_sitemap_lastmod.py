#!/usr/bin/env python3
"""Traegt in cartae-online/sitemap.xml je URL das Datum der letzten Aenderung (Git) als <lastmod> ein.
Aufruf im Repo-Wurzelordner: python3 tools/cartae_sitemap_lastmod.py
Wiederholbar: vorhandene lastmod-Zeilen werden ersetzt. Seiten ohne Datei bleiben ohne lastmod."""
import re, subprocess, os

SM = "cartae-online/sitemap.xml"
BASE = "https://cartae.online"

def files_for(path):
    p = path.lstrip("/")
    if p == "":
        return ["cartae-online/index.html"]
    if p.endswith("/"):
        return [f"cartae-online/{p}index.html"]
    return [f"cartae-online/{p}", p]  # z. B. impressum.html (gemeinsam im Wurzelordner)

def lastmod(paths):
    best = ""
    for f in paths:
        if os.path.exists(f):
            out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", f], capture_output=True, text=True).stdout.strip()
            best = max(best, out)
    return best

src = open(SM, encoding="utf-8").read()
src = re.sub(r"<lastmod>[^<]*</lastmod>", "", src)
n = miss = 0
def add(m):
    global n, miss
    url = m.group(1)
    lm = lastmod(files_for(url[len(BASE):]))
    if not lm:
        miss += 1
        return m.group(0)
    n += 1
    return f"<url><loc>{url}</loc><lastmod>{lm}</lastmod></url>"
out = re.sub(r"<url><loc>([^<]*)</loc></url>", add, src)
open(SM, "w", encoding="utf-8").write(out)
print(f"{n} URLs mit lastmod, {miss} ohne Datei/Datum")
