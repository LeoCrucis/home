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
 */

const CATEGORIES = [
  "Alle bestanden",
  "Sjablonen & Formulieren",
  "Handleidingen",
  "Financieel & Juridisch",
  "Educatie & E-books",
  "Techniek",
  "Leo Crucis Intern",
  "Wiskunde"
];

const CATEGORY_ICONS = {
  "Alle bestanden": "folder-open",
  "Sjablonen & Formulieren": "file-spreadsheet",
  "Handleidingen": "book-open",
  "Financieel & Juridisch": "scale",
  "Educatie & E-books": "graduation-cap",
  "Techniek": "cpu",
  "Leo Crucis Intern": "shield",
  "Wiskunde": "calculator"
};

const pdfDocuments = [
  {
    id: "doc-01",
    code: "LC-2026-01",
    title: "Factuur Sjabloon ZZP & MKB (Inclusief BTW-berekening)",
    category: "Sjablonen & Formulieren",
    sizeMB: 0.8,
    pages: 2,
    date: "2026-11-18",
    version: "v3.2",
    downloads: 4890,
    author: "Leo Crucis Finance",
    tags: ["factuur", "btw", "zzp", "boekhouding", "sjabloon"],
    description:
      "Direct bruikbaar, professioneel opgemaakt factuursjabloon voor Nederlandse ondernemers. Voldoet aan alle wettelijke eisen van de Belastingdienst (KvK, BTW-id, IBAN en betalingstermijn).",
    toc: [
      "1. Standaard Factuurvoorblad (21% en 9% BTW)",
      "2. Specificatie Uren & Onkosten Bijlage"
    ]
  },
  {
    id: "wiskunde-vaktaal-1egraad",
    code: "VIVES-01122026",
    title: "Wiskunde Vaktaal 1ste Graad",
    category: "Wiskunde",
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
  }
];
