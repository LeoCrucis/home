/**
 * Leo Crucis Documentenbibliotheek
 * ---------------------------------
 * Voeg hier eenvoudig nieuwe documenten toe.
 * Kopieer een bestaand object en pas de velden aan.
 * Geen andere bestanden hoeven te worden gewijzigd.
 *
 * Velden:
 *   id          unieke id (bijv. "doc-17")
 *   code        interne documentcode
 *   title       titel
 *   category    moet overeenkomen met een categorie hieronder
 *   sizeMB      bestandsgrootte in MB (getal)
 *   pages       aantal pagina's
 *   date        YYYY-MM-DD
 *   version     versie-string
 *   downloads   startaantal downloads
 *   author      auteur
 *   tags        array van trefwoorden (lowercase)
 *   description korte beschrijving
 *   toc         array met inhoudsopgave-items
 *   fileUrl     (optioneel) echte PDF-URL. Laat weg of null voor gegenereerde demo-PDF
 */

const CATEGORIES = [
  "Alle bestanden",
  "Sjablonen & Formulieren",
  "Handleidingen",
  "Financieel & Juridisch",
  "Educatie & E-books",
  "Technische Docs",
  "Leo Crucis Intern",
  "Wiskunde"
];

const CATEGORY_ICONS = {
  "Alle bestanden": "folder-open",
  "Sjablonen & Formulieren": "file-spreadsheet",
  "Handleidingen": "book-open",
  "Financieel & Juridisch": "scale",
  "Educatie & E-books": "graduation-cap",
  "Technische Docs": "cpu",
  "Leo Crucis Intern": "shield",
  "Wiskunde": "shield"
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
    description: "Direct bruikbaar, professioneel opgemaakt factuursjabloon voor Nederlandse ondernemers. Voldoet aan alle wettelijke eisen van de Belastingdienst (KvK, BTW-id, IBAN en betalingstermijn).",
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
  date: "2026-12-01",          // ← YYYY-MM-DD
  version: "v1.0",
  downloads: 0,
  author: "Lander Cocquit",
  tags: ["wiskunde", "1ste_graad", "vaktaal"],
  description: "Hoe je alle vaktaal moet gebruiken…",
  toc: ["Inhoud"],
  fileUrl: "files/wiskunde/Wiskunde_Vaktaal_1eGraad.pdf"  // ← pad naar de echte PDF
} 
];
