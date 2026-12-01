# Leo Crucis Website

Eenvoudige, nette HTML-website voor Leo Crucis.

## Structuur

```
leo-crucis-site/
├── index.html          → Startpagina
├── downloads.html      → Alle downloads
├── over.html           → Over Leo Crucis
├── contact.html        → Contactpagina
├── css/
│   └── style.css       → Alle stijlen
└── pdfs/
    ├── geloof/         → Geloofsmateriaal (PDF’s hier plaatsen)
    ├── school/         → Schoolmateriaal
    └── over/           → Bio en overige documenten
```

## Hoe PDF’s toevoegen

1. Zet de PDF-bestanden in de juiste map onder `pdfs/`.
2. Pas indien nodig de bestandsnamen aan in `downloads.html` (de `href` van de downloadlinks).

Voorbeeld:
```html
<a href="pdfs/geloof/mijn-bestand.pdf" class="download-link" download>
  ⬇ Download PDF
</a>
```

## Online zetten (gratis)

### Optie 1 – GitHub Pages (aanbevolen)
1. Maak een account op github.com
2. Maak een nieuwe repository (bijv. `leo-crucis`)
3. Upload alle bestanden
4. Ga naar Settings → Pages → Source: main branch
5. Klaar. Site staat op `jouwnaam.github.io/leo-crucis`

### Optie 2 – Cloudflare Pages
1. Account maken op pages.cloudflare.com
2. Verbind met GitHub of sleep de map erin
3. Klaar

## Eigen logo toevoegen

Vervang het schildje (het †-teken) door een echte afbeelding:

1. Zet je logo (bijv. `logo.png`) in de map `css/` of een nieuwe map `img/`.
2. Vervang in alle HTML-bestanden dit stuk:

```html
<div class="logo-shield">†</div>
```

door:

```html
<img src="img/logo.png" alt="Leo Crucis" style="height: 55px; width: auto;">
```

## Kleuren

- Donkerrood: `#6b1e2a`
- Goud: `#c9a227`
- Crème achtergrond: `#f8f1e9`

Je kunt deze aanpassen in `css/style.css` bovenaan bij `:root`.
