# Leo Crucis — Documentenarchief (single-page)

Alles in **één HTML-pagina** met hash-navigatie (`#archief`, `#applets`, `#over-ons`, `#crucisos`).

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
| `index.html` | De hele site (archief + applets + over-ons + CrucisOS) |
| `documents.js` | PDF-documenten (`pdfDocuments`) én applets (`htmlApplets`) |
| `app.js` | Applicatielogica |
| `logo.png` | Logo |
| `files/` | PDF-bestanden |
| `applets/` | HTML-simulaties |

## Documenten toevoegen

Open `documents.js` en voeg een object toe aan `pdfDocuments`.

## Applets toevoegen

1. Zet het `.html`-bestand in `applets/`
2. Voeg een object toe aan `htmlApplets` in `documents.js`

Applets staan **niet** in het archief. Ze hebben een eigen tabblad **Applets** in de header.
- **Openen in nieuw tabblad**
- **Download** van het HTML-bestand

## Lokaal testen

```bash
npx serve .
```

Open daarna `http://localhost:3000` (of de poort die serve toont).  
Navigeer met de header of direct via `#applets` / `#over-ons` / `#crucisos`.

## Publiceren op GitHub Pages

Push de inhoud van deze map naar de root (of `/docs`) van je repo en zet Pages aan.
