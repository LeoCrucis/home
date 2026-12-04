/**
 * Leo Crucis Documentenbibliotheek
 * ---------------------------------
 * Voeg hier eenvoudig nieuwe documenten toe.
 * Kopieer een bestaand object en pas de velden aan.
 * Geen andere bestanden hoeven te worden gewijzigd.
 *
 * BELANGRIJK:
 * - Een PDF in de map "files/" is NIET genoeg.
 *   Je moet het document HIER in de array pdfDocuments zetten.
 * - date altijd als YYYY-MM-DD (bijv. "2026-12-01")
 * - fileUrl: relatief pad naar de echte PDF of HTML, bijv. "files/wiskunde/naam.pdf"
 * - type: "pdf" (standaard) of "html" voor interactieve applets
 */

const CATEGORIES = [
  "Alle bestanden",
  "Sjablonen & Formulieren",
  "Handleidingen",
  "Financieel & Juridisch",
  "Educatie & E-books",
  "Techniek",
  "Leo Crucis Intern",
  "Wiskunde",
  "Latex",
  "Simulaties"
];

const CATEGORY_ICONS = {
  "Alle bestanden": "folder-open",
  "Sjablonen & Formulieren": "file-spreadsheet",
  "Handleidingen": "book-open",
  "Financieel & Juridisch": "scale",
  "Educatie & E-books": "graduation-cap",
  "Techniek": "cpu",
  "Leo Crucis Intern": "shield",
  "Wiskunde": "calculator",
  "Latex": "cpu",
  "Simulaties": "play-circle"
};

const pdfDocuments = [
  {
    id: "wiskunde-vaktaal-1egraad",
    code: "VIVES-01122026",
    title: "Wiskunde Vaktaal 1ste Graad",
    category: "Wiskunde",
    type: "pdf",
    sizeMB: 0.85,
    pages: 31,
    date: "2026-12-01",
    version: "v1.0",
    downloads: 0,
    author: "Lander Cocquit",
    tags: ["wiskunde", "1ste_graad", "vaktaal", "astroom"],
    description:
      "Hoe je alle vaktaal moet gebruiken en spreken van de eerste graad A-stroom.",
    toc: ["Inhoud"],
    fileUrl: "files/wiskunde/Wiskunde_Vaktaal_1eGraad.pdf"
  },
  {
    id: "Techniek vakinhoud 1",
    code: "VIVES-021220261419",
    title: "Techniek vankinhoud 1",
    category: "Techniek",
    type: "pdf",
    sizeMB: 3.6,
    pages: 56,
    date: "2026-12-02",
    version: "v1.0",
    downloads: 0,
    author: "Lander Cocquit",
    tags: ["techniek", "1ste_graad", "astroom"],
    description:
      "De helft van de leerstof van techniek S1F1",
    toc: ["Inhoud"],
    fileUrl: "files/techniek/Techniek_vakinhoud_1.pdf"
  },
  {
    id: "Latex cursus",
    code: "LaC-031220261019",
    title: "Latex cursus",
    category: "Latex",
    type: "pdf",
    sizeMB: 1,
    pages: 35,
    date: "2026-12-03",
    version: "v1.0",
    downloads: 0,
    author: "Lander Cocquit",
    tags: ["Latex"],
    description:
      "Hoe ga je te werk met latex voor beginners",
    toc: ["Inhoud"],
    fileUrl: "files/latex/LaTeX_Cursus_Leo_Crucis.pdf"
  },
  {
    id: "applet-tandwiel-simulatie",
    code: "SIM-TAND-04122026",
    title: "Tandwiel Simulatie",
    category: "Simulaties",
    type: "html",
    sizeMB: 0.05,
    pages: 0,
    date: "2026-12-04",
    version: "v1.0",
    downloads: 0,
    author: "Lander Cocquit",
    tags: ["tandwiel", "simulatie", "techniek", "interactief", "applet"],
    description:
      "Interactieve HTML-simulatie van tandwielen. Voeg tandwielen toe, pas het aantal tanden aan, wijzig snelheid en draairichting, en zie live hoe de overbrenging werkt.",
    toc: ["Canvas-simulatie", "Bedieningspaneel", "Thema licht/donker"],
    fileUrl: "applets/tandwiel_simulatie.html"
  },
  {
    id: "applet-overbrengingen-simulatie",
    code: "SIM-OVER-04122026",
    title: "Overbrengingen Simulatie — Riem, Ketting & Spanrol",
    category: "Simulaties",
    type: "html",
    sizeMB: 0.07,
    pages: 0,
    date: "2026-12-04",
    version: "v1.0",
    downloads: 0,
    author: "Lander Cocquit",
    tags: ["riem", "ketting", "spanrol", "overbrenging", "simulatie", "techniek", "interactief", "applet"],
    description:
      "Interactieve HTML-simulatie van vijf overbrengingstypes: gewone riem, gekruiste riem, tandriem, ketting en riemschijf met spanrol. Stel diameters/tanden in en bekijk trek- en slappe zijde live.",
    toc: ["Canvas-simulatie", "5 overbrengingstypes", "Spanrol-instellingen", "Thema licht/donker"],
    fileUrl: "applets/overbrengingen_simulatie.html"
  }
];
