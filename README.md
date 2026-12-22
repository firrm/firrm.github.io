# firrm.github.io

Dieses Repository enthält die [FiRRM-Projektübersicht](https://firrm.github.io/) und die Weiterleitung von `/vorsorgedepot/` auf `/depot/`. GitHub Pages baut die Seite mit Jekyll aus `main`.

## Projekte pflegen

Neue Projekte in `_data/projekte.yml` eintragen. Die Reihenfolge der Einträge bestimmt die Reihenfolge auf der Startseite. Optionale SVG-Motive liegen in `_includes/motive/`. Startseite und `404.html` teilen sich das Layout `_layouts/seite.html` und laden ihre Schrift aus `assets/fonts/`. Das Vorschaubild `assets/vorschau.png` bei neuen Projekten anpassen.

Das [Vorsorgedepot](https://firrm.github.io/depot/) hat ein [eigenes Repository](https://github.com/firrm/depot). Dort liegen Anwendung, Anbieterdaten, Tests und Designdokumentation. GitHub Pages veröffentlicht es unabhängig von der Projektübersicht.
