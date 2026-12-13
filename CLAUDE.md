# Hinweise für Claude Code in diesem Repository

## Cartae (cartae-online/)
- Für jede neue oder geänderte Cartae-Seite gilt **DESIGN.md** im Repository-Hauptordner. Vor Arbeit an Layout, CSS, Komponenten oder neuen Seiten lesen.
- Markenidentität bleibt: Farben und Schriften aus DESIGN.md sind Referenzwerte, keine Freigabe zur Änderung. Kein pauschales Redesign, größere visuelle Änderungen erst als Musterseite mit Vorher/Nachher-Screenshot zeigen und die Freigabe von Massimo abwarten.
- Zentrale Tokens und wiederverwendbare Komponenten bevorzugen, keine parallelen CSS-Systeme aufbauen.
- Jede Änderung gilt für alle fünf Sprachen (DE, EN, ES, IT, FR). Lange Übersetzungen mitprüfen.
- Erhalten bleiben: URLs, Canonicals, hreflang, Metadaten, strukturierte Daten, interne Links sowie Kauf-, Download-, Tageskarten- und E-Mail-Funktionen.
- Keine unerwünschten KI-Designmuster (Liste in DESIGN.md). Barrierefreiheit: WCAG 2.2 AA, `prefers-reduced-motion` beachten.
- Veröffentlichen erst nach ausdrücklicher Freigabe.
- Bilder, Videos und PDFs liefert nginx aus `cartae/`, nur Texte und Skripte aus `cartae-online/`.
