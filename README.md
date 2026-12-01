# Leo Crucis Website

Mooie single-page website (SPA) met de stijl van *Leo Crucis*.

## Structuur

```
leo-crucis-site/
├── index.html              ← Volledige site (Home / Downloads / Over / Contact)
├── css/
│   └── style.css           ← Alle styling
├── img/
│   └── logo.svg (placeholder — vervang door jouw echte logo)            ← **Hier jouw logo plaatsen** (zie img/README.txt)
├── pdfs/
│   ├── geloof/             ← Geloof & devotie PDF’s
│   ├── school/             ← Schoolmateriaal
│   └── over/               ← Bio e.d.
└── README.md
```

## Logo toevoegen

1. Zet je logo in de map `img/` als **`logo.svg (placeholder — vervang door jouw echte logo)`** (of `logo.svg`).
2. Klaar. De navigatie, hero en wapenschild gebruiken het automatisch.

## PDF’s toevoegen

Plaats de bestanden in de juiste submap onder `pdfs/` en controleer de bestandsnamen in `index.html` (zoek op `href="pdfs/..."`).

Huidige downloadlinks:

| Titel                         | Pad                                      |
|-------------------------------|------------------------------------------|
| Ecclesia Pressa et Libera     | `pdfs/geloof/ecclesia-pressa-et-libera.pdf` |
| Rooms-katholiek Vastensysteem | `pdfs/geloof/vastensysteem.pdf`          |
| Wie wij zijn                  | `pdfs/over/leo-crucis-bio.pdf`           |
| Techniek Vakinhoud 1          | `pdfs/school/techniek-vakinhoud-1.pdf`   |
| Wiskundige Vaktaal            | `pdfs/school/wiskunde-vaktaal-1e-graad.pdf` |

## Online zetten (gratis)

### GitHub Pages
1. Maak een repository (bijv. `leo-crucis`)
2. Upload de inhoud van deze map
3. Settings → Pages → Source: main branch
4. Site staat op `jouwnaam.github.io/leo-crucis`

### Cloudflare Pages
Sleep de map gewoon in pages.cloudflare.com.

## Kenmerken

- Sticky navigatie met hash-routing (`#home`, `#downloads`, `#over`, `#contact`)
- Boekplank-UI voor downloads
- Donkere modus ondersteuning (prefers-color-scheme + data-theme)
- Google Fonts: Cinzel + EB Garamond + Inter
- Volledig gratis, geen tracking, geen reclame
