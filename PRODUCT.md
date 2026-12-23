# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Zwei gleichrangige Gruppen:

- Studierende der TU Dortmund, die SelfFin suchen, um Investition und Finanzierung zu lernen und ihr Wissen zu testen.
- Finance-Laien, die das Vorsorgedepot suchen, um das Altersvorsorgedepot ab 2027 zu verstehen und durchzurechnen.

Beide wollen schnell zum passenden Projekt.

## Product Purpose

Die Projektübersicht unter https://firrm.github.io/ bündelt die interaktiven Lehr- und Rechentools von FiRRM. Erfolg: Besucher erkennen sofort, welches Projekt für sie gedacht ist und ob sie einen Zugang brauchen, und öffnen es.

## Positioning

„Finanzwirtschaft zum Ausprobieren“: Tools eines Universitätslehrstuhls, die man selbst bedient.

## Operating Context

Die Übersicht verteilt nur. Die Projekte laufen eigenständig:

- Vorsorgedepot: https://firrm.github.io/depot/, eigenes Repository `firrm/depot` mit eigener PRODUCT.md und DESIGN.md. Frei zugänglich.
- SelfFin: https://selffin.wiwi.tu-dortmund.de/, Anmeldung mit TU-Account.

## Capabilities and Constraints

- Aufgenommen wird nur, was man interaktiv ausprobieren kann. Keine Kurse, Videos, Materialsammlungen oder Forschungsdaten. Erwarteter Umfang: etwa 2 bis 6 Projekte.
- Jekyll auf GitHub Pages, gebaut aus `main`. Projekte stehen in `_data/projekte.yml`; die Reihenfolge dort ist die Reihenfolge auf der Seite. Motive sind optional.
- `/vorsorgedepot/` leitet auf `/depot/` weiter und übernimmt Suchparameter und Anker.
- Keine Dritt-Dienste, keine Cookies, keine CDNs, Schriften lokal. Statistik nur über das eigene Matomo im Netz der TU Dortmund, mit „Do Not Track“.
- Links zu Lehrstuhl und Impressum führen auf TU-Seiten. Der Datenschutzhinweis liegt unter `/datenschutz/` und verweist für den Rest auf die TU.
- Offen: Die Seite ist derzeit deutsch und in Du-Form. Ob das verbindlich ist, ist nicht entschieden.

## Brand Commitments

- Name: FiRRM. Titel der Seite: „FiRRM-Projekte“.
- Verbindlich ist der FiRRM Design Guide 1.0 vom 23. Dezember 2026: Wort-Bild-Marke 07M, Palette, Inter und Illustrationen.
- Im Kopf steht `assets/FiRRM-A2-07M-Hell.svg`. Logo und Illustrationen bleiben unverändert.
- Eigener Auftritt ohne TU-Corporate-Design. Das TU-Logo wird nicht verwendet, die TU Dortmund erscheint nur als Text.
- Der Link zur Lehrstuhlseite https://finance.wiwi.tu-dortmund.de/ steht sichtbar im Kopf.

## Evidence on Hand

- Projekttexte und Zugangsangaben: `_data/projekte.yml`
- Illustrationen aus dem Design Guide: `assets/motive/`
- Nutzerzahlen, Testimonials und Pressestimmen liegen nicht vor und werden nicht erfunden.

## Product Principles

1. Schnell zum passenden Projekt: Die Übersicht hält niemanden auf.
2. Beide Zielgruppen zählen gleich viel: Kein Projekt wird zum Anhängsel.
3. Zugang vor dem Klick klären: Wer sich anmelden muss, erfährt es vorher.
4. Nur Ausprobierbares: Was man nicht selbst bedienen kann, gehört woanders hin.

## Accessibility & Inclusion

WCAG 2.2 AA. Tastaturbedienbar, `prefers-reduced-motion` respektieren, mobil zuerst und ab 360 px Breite nutzbar.
