> Verbindliche Referenz für alle neuen und geänderten Cartae-Seiten (cartae-online/). Stand 13.12.2026.
> Farben und Schriften in diesem Dokument sind Referenzwerte. Die bestehenden Markenwerte (Elfenbein #FBF6EC, Tannengrün #1E3328, Salbei #2C5A44, Gold #D4AE5E/#B8913F, System-Serif Iowan/Palatino/Georgia) bleiben, solange Massimo nichts anderes freigibt.
> Analyse und Plan: Cartae-Design-Analyse.pdf (Output-Ordner).

# Cartae – Design System und Arbeitsauftrag für Claude Code

## Ziel
Cartae als hochwertiges digitales Kultur- und Wissensmagazin mit angeschlossenem Buchshop gestalten. Die Website soll wie ein digitales Buch wirken: ruhig, eigenständig, vertrauenswürdig, gut lesbar und intuitiv. Kein typischer Esoterik-Shop und keine austauschbare KI-Oberfläche.

## Vorgehen
1. Bestehendes Repository, CSS, Templates, Komponenten, Schriftarten und alle fünf Sprachversionen (DE, EN, ES, IT, FR) analysieren.
2. Abweichungen von den folgenden Prinzipien mit konkreten Dateipfaden dokumentieren.
3. Bestehende Markenidentität erhalten. Kein pauschales Redesign. Die unten vorgeschlagenen Farben und Schriften sind Referenzwerte, keine Freigabe zur Änderung bestehender Markenfarben oder Schriften.
4. Zentrale Design-Tokens und wiederverwendbare Komponenten bevorzugen. Keine parallelen CSS-Systeme aufbauen.
5. Zunächst eine repräsentative Seite als Muster optimieren; größere visuelle Änderungen vor flächendeckender Umsetzung abstimmen.
6. Diese Datei als DESIGN.md im Repository hinterlegen und in CLAUDE.md als verbindliche Referenz für neue Seiten verankern.

## Gestaltungsprinzipien
- Premium Editorial Design: hochwertiges Buch, Kulturmagazin, digitale Bibliothek.
- Klare visuelle Hierarchie, eine dominante Hauptüberschrift und eine erkennbare Hauptaktion pro Abschnitt.
- Großzügige Freiräume, bewusst gesetzte Bilder und ruhige Komposition.
- Maximal zwei gut abgestimmte Schriftfamilien.
- Einheitliche Buttons, Links, Formulare, Bildformate und Abstände.
- Eigene Aquarellillustrationen und konsistente Bildsprache; vorhandene Motive bevorzugen.
- Navigation verständlich und vorhersehbar gestalten.
- Animationen nur funktional und dezent; prefers-reduced-motion beachten.

## Farbwelt (Vorschlag, gegen Bestand prüfen)
| Rolle | Farbe |
|---|---|
| Elfenbein / Hintergrund | #F6F2E9 |
| Pergament / Nebenflächen | #E5DAC6 |
| Waldgrün / Akzent | #485B49 |
| Altgold / dekorativer Akzent | #AA9160 |
| Anthrazit / Text | #302D28 |

Kontrast für jede konkrete Kombination prüfen. Altgold nicht ungeprüft als kleine Textfarbe verwenden. Semantische CSS-Variablen für Hintergrund, Text, Akzent, Rahmen, Fokus und Status verwenden.

## Typografie
Empfohlene Kombination: Cormorant Garamond für Überschriften, Source Sans 3 für Fließtext, Navigation und Buttons. Alternativen: Playfair Display oder Inter, jedoch nicht zusätzlich alle laden. Bestehende Schriften beibehalten, sofern sie die Ziele erfüllen. Schriftdateien möglichst lokal hosten und Ladeverhalten optimieren.
- Fließtext: 16–18 px als Ausgangspunkt.
- Zeilenhöhe: 1,5–1,8.
- Artikellesebreite: etwa 60–75 Zeichen.
- Responsive Überschriften, z. B. mit clamp().
- Semantische H1–H3-Hierarchie, keine Überschriften allein zur optischen Formatierung.

## Layout und Komponenten
Ein konsistentes Abstands­raster verwenden, beispielsweise 4/8/12/16/24/32/48/64 px, sofern mit dem Bestand vereinbar. Artikelspalten schmaler als Übersichtsseiten halten. Kartenraster nur dort einsetzen, wo gleichartige Inhalte verglichen werden. Editoriale Bild-Text-Kompositionen und einfache Listen als Alternativen nutzen.

### Startseite – konzeptioneller Aufbau
1. Ruhiger Header mit Logo, Hauptnavigation und Sprachwahl.
2. Hero: klare Aussage, z. B. „Altes Wissen neu entdecken“, kurze Erläuterung, eine Hauptaktion und eine hochwertige Illustration.
3. Thematische Einstiege: Lenormand, Tarot, Traditionen.
4. Saisonales Special, beispielsweise Silvesterbräuche oder Rauhnächte.
5. Tageskarte als wiederkehrender Besuchsanlass.
6. Bücher und kostenlose Ressourcen sinnvoll in den Kontext einbinden.
7. Übersichtlich strukturierter Footer mit Kontakt, rechtlichen Angaben und Navigation.

Dieser Aufbau ist ein Vorschlag, kein Auftrag zum ungeprüften Umbau der aktuellen Startseite.

### Artikel und Wissensseiten
- Klarer Titel, kurze Einführung, bei langen Artikeln Inhaltsverzeichnis.
- Gut lesbare Textspalte, sinnvolle Zwischenüberschriften, hochwertige Illustrationen.
- Quellen und historische Einordnung sichtbar machen; moderne spirituelle Deutungen von belegten Traditionen trennen.
- Verwandte Inhalte und passende kostenlose Werkzeuge kontextbezogen verlinken.
- Kaufangebote transparent und ohne aufdringliche Unterbrechungen einbinden.

## Unerwünschte KI-Designmuster
- Überall abgerundete Kacheln und identische dreispaltige Raster.
- Dekorative Badges und Icons an jeder Überschrift.
- Übermäßige Farbverläufe, Schatten, Glaseffekte und Animationen.
- Wechselnde Hintergründe ohne funktionalen Grund.
- Zu viele konkurrierende Buttons und unterschiedliche Button-Stile.
- Austauschbare Marketingfloskeln, künstliche Verknappung oder unbelegte Vertrauenssignale.
- Unnötige Rahmen, verschachtelte Karten und visuelle Überladung.

## Mobile Darstellung und Barrierefreiheit
- Mobile Layouts eigenständig prüfen; keine bloß verkleinerte Desktop-Version.
- Keine horizontale Überbreite; Navigation und Sprachwahl per Tastatur und Touch nutzbar.
- Sichtbare Fokuszustände, sinnvolle Alt-Texte, beschriftete Formularfelder und semantisches HTML.
- WCAG 2.2 AA als Ziel; Kontrast normaler Texte mindestens 4,5:1, großer Texte mindestens 3:1.
- Interaktive Ziele möglichst 44 × 44 CSS-Pixel groß gestalten.
- Lange Übersetzungen, Sonderzeichen und unterschiedliche Textlängen in allen fünf Sprachen testen.

## Performance und technische Qualität
Zielwerte, keine Aussage über den aktuellen Zustand:
- Lighthouse Performance: 95–100 als ambitionierter Labor-Zielwert.
- Lighthouse SEO: 95–100; ersetzt keine Prüfung der tatsächlichen Indexierung.
- LCP ≤ 2,5 s; CLS ≤ 0,1; INP ≤ 200 ms (Core Web Vitals, 75. Perzentil realer Besuche, sofern Felddaten verfügbar).
- Responsive Bilder, geeignete WebP/AVIF-Formate, feste Bildabmessungen, Lazy Loading unterhalb des sichtbaren Bereichs. Hero-Bild nicht unnötig verzögert laden.
- Unnötiges JavaScript und externe Abhängigkeiten vermeiden.
- Bestehende URLs, Canonicals, hreflang, Metadaten, strukturierte Daten und interne Links nicht unbeabsichtigt verändern.
- Bestehende Kauf-, Download-, Tageskarten- und E-Mail-Funktionen erhalten.

## Designreferenzen
Als Inspiration, nicht kopieren: Apple (Inszenierung), Aesop (Atmosphäre), Kinfolk (Editorial Design), Linear (Präzision), Stripe (Informationshierarchie).
Weitere Inspiration: https://www.awwwards.com/ · https://www.siteinspire.com/ · https://land-book.com/ · https://godly.website/ · https://minimal.gallery/ · https://mobbin.com/

## Abnahme und Abschlussbericht
- Vorher/Nachher-Screenshots repräsentativer Seiten auf Desktop und Mobilgeräten erstellen, sofern die Umgebung dies unterstützt.
- Startseite, Kartenartikel, saisonale Inhalte, Shop und interaktive Werkzeuge stichprobenartig prüfen.
- Alle fünf Sprachversionen auf Layoutfehler und funktionale Regressionen prüfen.
- Bestehende Tests und Build ausführen; Lighthouse und Barrierefreiheit prüfen, sofern verfügbar.
- Geänderte Dateien, Entscheidungen, Messwerte, verbleibende Probleme und nicht durchführbare Prüfungen dokumentieren. Keine Testergebnisse erfinden.
- Keine umfassende Neugestaltung oder Veröffentlichung ohne entsprechende Freigabe.

Leitsatz: Cartae soll wie ein digitales Buch aussehen, das man gerne aufschlägt, in dem man stöbert und zu dem man immer wieder zurückkehrt.
