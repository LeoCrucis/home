# Leo Crucis — Documentenarchief

Statische website voor GitHub Pages, gebaseerd op een professioneel PDF-archief.

## Bestanden

| Bestand | Doel |
|---------|------|
| `index.html` | Hoofdarchief (zoeken, filteren, downloaden) |
| `over-ons.html` | Over Leo Crucis |
| `crucisos.html` | CrucisOS — binnenkort (april 2027) |
| `documents.js` | **Alle documenten** — hier voeg je nieuwe PDF’s toe |
| `app.js` | Applicatielogica (niet nodig om te wijzigen) |
| `logo.png` | Officieel Leo Crucis-logo |

## Documenten toevoegen (geen HTML-wijzigingen)

Open `documents.js` en voeg een object toe aan de array `pdfDocuments`:

```js
{
  id: "doc-18",                    // uniek
  code: "LC-2027-01",
  title: "Titel van het document",
  category: "Technische Docs",     // bestaande of nieuwe categorie
  sizeMB: 2.5,
  pages: 12,
  date: "2027-01-15",              // YYYY-MM-DD
  version: "v1.0",
  downloads: 0,
  author: "Jouw naam",
  tags: ["voorbeeld", "handleiding"],
  description: "Korte beschrijving…",
  toc: [
    "1. Inleiding",
    "2. Stappen"
  ],
  // Optioneel: echte PDF-URL (anders wordt een demo-PDF gegenereerd)
  // fileUrl: "pdfs/mijn-document.pdf"
}
```

### Nieuwe categorie

1. Voeg de naam toe in `CATEGORIES` (bovenaan `documents.js`).
2. Optioneel: koppel een Lucide-icoon in `CATEGORY_ICONS`.

### Echte PDF’s hosten

1. Maak een map `pdfs/` in de repository.
2. Zet de PDF-bestanden daarin.
3. Zet bij het document `fileUrl: "pdfs/bestandsnaam.pdf"`.

## Publiceren op GitHub Pages

1. Maak een repository (bijv. `leo-crucis` of `username.github.io`).
2. Upload de inhoud van deze map naar de root (of `/docs`).
3. Ga naar **Settings → Pages**.
4. Source: **Deploy from a branch** → branch `main` → folder `/ (root)` of `/docs`.
5. De site is bereikbaar op `https://<username>.github.io/<repo>/`.

## Kleuren (uit logo)

- Karmijnrood: `#821516`
- Goud: `#E8B864`

## Lokaal testen

Open `index.html` in een browser, of:

```bash
npx serve .
```
