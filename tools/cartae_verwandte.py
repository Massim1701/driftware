#!/usr/bin/env python3
"""Fuegt auf allen Kartenseiten (Tarot + Lenormand, DE/EN/ES/IT/FR) einen Block "Verwandte Karten" ein,
direkt vor der Vor/Zurueck-Zeile (nav2). Die Reihenfolge der Karten kommt von der jeweiligen Uebersichtsseite.
Pro Seite 6 Karten aus derselben Gruppe (Grosse Arkana, je eine Farbe, Lenormand) im Abstand 2 bis 4 Plaetze
(Plaetze +-1 stehen schon in der Vor/Zurueck-Zeile) plus Links auf die beiden Uebersichten. Wiederholbar (Marker).
Aufruf im Repo-Wurzelordner: python3 tools/cartae_verwandte.py [--trocken]"""
import re, os, sys, html

ROOT = "cartae-online"
SPR = {
    "de": dict(h="Verwandte Karten", t="Alle Tarot-Karten", l="Alle Lenormand-Karten", tar="tarot-karten", len="karten", pre=""),
    "en": dict(h="Related cards", t="All tarot cards", l="All Lenormand cards", tar="tarot-cards", len="lenormand-cards", pre="en/"),
    "es": dict(h="Cartas relacionadas", t="Todas las cartas de tarot", l="Todas las cartas Lenormand", tar="cartas-de-tarot", len="cartas-lenormand", pre="es/"),
    "it": dict(h="Carte correlate", t="Tutte le carte dei tarocchi", l="Tutte le carte Lenormand", tar="carte-dei-tarocchi", len="carte-lenormand", pre="it/"),
    "fr": dict(h="Cartes associées", t="Toutes les cartes de tarot", l="Toutes les cartes Lenormand", tar="cartes-de-tarot", len="cartes-lenormand", pre="fr/"),
}
MARK = "<!--verw-->"
END = "<!--/verw-->"
CSS = ("<style>.verw{margin:36px 0 0}.verw h2{font-size:1.3rem;margin:0 0 12px}"
       ".verw ul{list-style:none;padding:0;margin:0 0 14px;display:flex;flex-wrap:wrap;gap:8px 10px}"
       ".verw li a{display:inline-block;padding:7px 14px;border:1px solid #c9d6cd;border-radius:999px;color:#244c39;font-weight:600;text-decoration:none}"
       ".verw li a:hover{background:#eef3ef}.verw p{margin:0}.verw p a{color:#244c39;font-weight:600;margin-right:16px}</style>")


def order(hub_dir, urlprefix):
    t = open(f"{ROOT}{hub_dir}index.html", encoding="utf-8").read()
    seen, out = set(), []
    for m in re.finditer(r'href="(%s[^/"]+/)"' % re.escape(urlprefix), t):
        u = m.group(1)
        if u not in seen and os.path.exists(f"{ROOT}{u}index.html"):
            seen.add(u)
            out.append(u)
    return out


def title(u):
    t = open(f"{ROOT}{u}index.html", encoding="utf-8").read()
    m = re.search(r"<h1[^>]*>([^<]+)</h1>", t)
    return m.group(1).strip() if m else None


def groups_tarot(lst):
    if len(lst) != 78:
        raise SystemExit(f"Tarot: {len(lst)} statt 78 Karten")
    return [lst[:22]] + [lst[22 + 14 * i: 36 + 14 * i] for i in range(4)]


def picks(g, i):
    n, res = len(g), []
    for off in (2, -2, 3, -3, 4, -4):
        u = g[(i + off) % n]
        if u != g[i] and u not in res:
            res.append(u)
    return res


def main(dry):
    done = 0
    for lg, s in SPR.items():
        pre = "/" + s["pre"]
        thub = f"{pre}{s['tar']}/"
        lhub = f"{pre}{s['len']}/"
        for kind, hub, url in (("tar", thub, thub), ("len", lhub, lhub)):
            lst = order(hub, url)
            if kind == "len" and len(lst) != 36:
                raise SystemExit(f"{lg} Lenormand: {len(lst)} statt 36")
            gs = groups_tarot(lst) if kind == "tar" else [lst]
            for g in gs:
                for i, u in enumerate(g):
                    f = f"{ROOT}{u}index.html"
                    t = open(f, encoding="utf-8").read()
                    t = re.sub(r"[ \t]*" + re.escape(MARK) + r".*?" + re.escape(END) + r"\n?", "", t, flags=re.S)
                    items = []
                    for p in picks(g, i):
                        tt = title(p)
                        if tt:
                            items.append(f'<li><a href="{p}">{tt}</a></li>')
                    block = (f'{MARK}<section class="verw" aria-label="{s["h"]}">{CSS}<h2 class="bed-h">{s["h"]}</h2>'
                             f'<ul>{"".join(items)}</ul><p><a href="{thub}">{s["t"]}</a><a href="{lhub}">{s["l"]}</a></p></section>{END}\n    ')
                    m = re.search(r'<nav class="nav2"', t)
                    if not m:
                        print("ohne nav2:", f)
                        continue
                    t2 = t[:m.start()] + block + t[m.start():]
                    if not dry:
                        open(f, "w", encoding="utf-8").write(t2)
                    done += 1
    print(done, "Seiten", "(trocken)" if dry else "geaendert")


main("--trocken" in sys.argv)
