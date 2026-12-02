# Leo Crucis — Documentenarchief (single-page)

Alles in **één HTML-pagina** met hash-navigatie (`#archief`, `#over-ons`, `#crucisos`).

## Waarom single-page?

De header was op drie aparte pagina’s gedupliceerd en liep snel uit de pas (active states, zoekbalk, badge, footer-links).  
Eén HTML + lichte client-side routing lost dat permanent op:

- Eén consistente sticky header
- Zoekbalk en mobiele filter-knop alleen op het archief
- Active nav-state altijd correct
- Geen full page reloads bij navigatie
- Zelfde GitHub Pages-workflow

## Bestanden

| Bestand | Doel |
|---------|------|
| `index.html` | De hele site (archief + over-ons + CrucisOS) |
| `documents.js` | Alle documenten — hier voeg je nieuwe PDF’s toe |
| `app.js` | Applicatielogica van het archief |
| `logo.png` | Logo |
| `files/` | PDF-bestanden |

## Documenten toevoegen

Open `documents.js` en voeg een object toe aan `pdfDocuments` (zie oude README voor het formaat).

## Lokaal testen

```bash
npx serve .
```

Open daarna `http://localhost:3000` (of de poort die serve toont).  
Navigeer met de header of direct via `#over-ons` / `#crucisos`.

## Publiceren op GitHub Pages

Zelfde als voorheen: push de inhoud van deze map naar de root (of `/docs`) van je repo en zet Pages aan.
