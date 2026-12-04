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
 * - fileUrl: relatief pad naar de echte PDF, bijv. "files/wiskunde/naam.pdf"
 * - language: taal van het document, bijv. "Nederlands" (voor de taalfilter)
 * - year: (optioneel) publicatiejaar; ontbreekt het, dan wordt het jaar uit date gehaald
 * - type: bestandstype, bijv. "pdf" (voor de documenttype-filter)
 * - author: "Leo Crucis" geeft automatisch de Leo Crucis-badge (zie LEO_CRUCIS_AUTHORS)
 * - Er worden max. 20 bestanden per pagina getoond; daarna verschijnt paginering onderaan.
 *
 * HTML-applets horen NIET in pdfDocuments.
 * Zet die in htmlApplets (eigen tabblad in de header).
 */

/**
 * Auteurs die een officiële Leo Crucis-badge (het wapen) krijgen,
 * zowel in het archief als bij de applets.
 * Zet bij een document/applet gewoon author: "Leo Crucis" en de badge verschijnt vanzelf.
 * Elke andere auteur wordt zonder badge getoond.
 */
const LEO_CRUCIS_AUTHORS = ["Leo Crucis"];

const CATEGORIES = [
  "Alle bestanden",
  "Sjablonen & Formulieren",
  "Handleidingen",
  "Financieel & Juridisch",
  "Educatie & E-books",
  "Techniek",
  "Leo Crucis Intern",
  "Wiskunde",
  "Latex"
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
  "Latex": "cpu"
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
    language: "Nederlands",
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
    language: "Nederlands",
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
    language: "Nederlands",
    tags: ["Latex"],
    description:
      "Hoe ga je te werk met latex voor beginners",
    toc: ["Inhoud"],
    fileUrl: "files/latex/LaTeX_Cursus_Leo_Crucis.pdf"
  }
];

/**
 * Interactieve HTML-applets — eigen tabblad in de header.
 * Verschijnen NIET in het documentenarchief.
 */
const APPLET_CATEGORIES = [
  "Alle applets",
  "Mechanica",
  "Wiskunde",
  "Elektriciteit",
  "Overig"
];

const htmlApplets = [
  {
    id: "applet-bijbel",
    title: "Bijbel",
    category: "Overig",
    description:
      "Lees de Bijbel digitaal. Neem even de tijd om tot rust te komen en dichter bij Christus te komen.",
    fileUrl: "applets/bijbel.html",
    tags: ["bijbel", "geloof", "lezen"],
    version: "v1.0",
    date: "2026-12-04",
    author: "Leo Crucis"
  },
  {
    id: "applet-tandwiel-simulatie",
    title: "Tandwiel Simulatie",
    category: "Mechanica",
    description:
      "Interactieve simulatie van tandwielen. Voeg tandwielen toe, pas het aantal tanden aan, wijzig snelheid en draairichting, en zie live hoe de overbrenging werkt.",
    fileUrl: "applets/tandwiel_simulatie.html",
    tags: ["tandwielen", "techniek", "simulatie"],
    version: "v1.0",
    date: "2026-12-04",
    author: "Lander Cocquit"
  },

  {
    id: "applet-overbrengingen-simulatie",
    title: "Overbrengingen Simulatie — Riem, Ketting & Spanrol",
    category: "Mechanica",
    description:
      "Vijf overbrengingstypes: gewone riem, gekruiste riem, tandriem, ketting en riemschijf met spanrol. Stel diameters/tanden in en bekijk trek- en slappe zijde live.",
    fileUrl: "applets/overbrengingen_simulatie.html",
    tags: ["overbrengingen", "tandwielen", "techniek"],
    version: "v1.0",
    date: "2026-12-04",
    author: "Lander Cocquit"
  }
];
