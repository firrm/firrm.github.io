# firrm.github.io

Dieses Repository enthält die [FiRRM-Projektübersicht](https://firrm.github.io/) und die Weiterleitung von `/vorsorgedepot/` auf `/depot/`. GitHub Pages baut die Seite mit Jekyll aus `main`.

## Projekte pflegen

Neue Projekte in `_data/projekte.yml` eintragen. Die Reihenfolge der Einträge bestimmt die Reihenfolge auf der Startseite. `flaeche` wählt den hellen oder dunklen Grund. Optionale Illustrationen liegen in `assets/motive/`, jeweils passend zum Grund als `-Hell.svg` oder `-Dunkel.svg`. Logo, Farben, Schrift und Illustrationen folgen dem FiRRM Design Guide 1.0. Startseite und `404.html` teilen sich das Layout `_layouts/seite.html` und laden ihre Schrift aus `assets/fonts/`. Das Vorschaubild `assets/vorschau.png` bei neuen Projekten anpassen.

## Datenschutz

Der Hinweis in `datenschutz.md` gilt für alle Seiten unter `firrm.github.io`. Ändert sich an Matomo oder am Hosting etwas, den Text anpassen.

Das [Vorsorgedepot](https://firrm.github.io/depot/) hat ein [eigenes Repository](https://github.com/firrm/depot). Dort liegen Anwendung, Anbieterdaten, Tests und Designdokumentation. GitHub Pages veröffentlicht es unabhängig von der Projektübersicht.
