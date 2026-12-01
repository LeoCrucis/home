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
  "Leo Crucis Intern"
];

const CATEGORY_ICONS = {
  "Alle bestanden": "folder-open",
  "Sjablonen & Formulieren": "file-spreadsheet",
  "Handleidingen": "book-open",
  "Financieel & Juridisch": "scale",
  "Educatie & E-books": "graduation-cap",
  "Technische Docs": "cpu",
  "Leo Crucis Intern": "shield"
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
    id: "doc-02",
    code: "LC-2026-04",
    title: "Modelovereenkomst Arbeidsovereenkomst Bepaalde Tijd",
    category: "Financieel & Juridisch",
    sizeMB: 1.4,
    pages: 9,
    date: "2026-11-10",
    version: "v4.0",
    downloads: 3420,
    author: "Mr. J. van der Berg",
    tags: ["contract", "hr", "arbeidsrecht", "personeel", "juridisch"],
    description: "Volledig juridisch gecontroleerd contract voor indiensttreding van nieuwe medewerkers. Inclusief optionele bepalingen voor proeftijd, geheimhouding, reiskosten en pensioenregeling.",
    toc: [
      "1. Gegevens Werkgever & Werknemer",
      "2. Duur, Functie en Proeftijd",
      "3. Salaris, Vakantiegeld & Secundaire Voorwaarden",
      "4. Geheimhoudingsplicht & Nevenwerkzaamheden",
      "5. Ondertekening & Toelichting"
    ]
  },
  {
    id: "doc-03",
    code: "LC-2026-12",
    title: "Uitgebreide Handleiding: Thuiswerken & Ergonomie",
    category: "Handleidingen",
    sizeMB: 4.6,
    pages: 24,
    date: "2026-10-28",
    version: "v2.1",
    downloads: 2150,
    author: "Arbo & Vitaliteit Nederland",
    tags: ["ergonomie", "thuiswerken", "werkplek", "arbo", "gezondheid"],
    description: "Praktische gids met duidelijke illustraties voor het optimaal instellen van je bureaustoel, monitorhoogte en verlichting om nek- en rugklachten te voorkomen.",
    toc: [
      "1. De Ideale Zithouding in 5 Stappen",
      "2. Beeldscherm & Verlichting Afstellen",
      "3. Microworkouts & Pauzeschema",
      "4. Checklist Thuiswerkplek Vergoeding"
    ]
  },
  {
    id: "doc-04",
    code: "LC-2026-08",
    title: "REST API Architectuur & Beveiligingsrichtlijnen",
    category: "Technische Docs",
    sizeMB: 3.2,
    pages: 42,
    date: "2026-11-24",
    version: "v5.0",
    downloads: 1890,
    author: "CloudDev Engineering",
    tags: ["api", "security", "oauth2", "json", "architectuur"],
    description: "Technische referentiedocumentatie voor software-architecten en backend-developers. Behandelt OAuth 2.1, rate limiting, foutafhandeling en versiebeheer van endpoints.",
    toc: [
      "1. Authenticatie met JWT & OAuth 2.1",
      "2. HTTP Statuscodes & Foutstructuren",
      "3. Paginering, Filtering & Caching",
      "4. Rate Limiting & DDoS Bescherming",
      "5. OpenAPI 3.1 Specificatie Voorbeelden"
    ]
  },
  {
    id: "doc-05",
    code: "LC-2026-03",
    title: "E-Book: Praktische Gids voor Effectief Projectmanagement",
    category: "Educatie & E-books",
    sizeMB: 6.8,
    pages: 68,
    date: "2026-09-15",
    version: "v1.5",
    downloads: 5310,
    author: "Academie voor Leiderschap",
    tags: ["projectmanagement", "scrum", "agile", "planning", "e-book"],
    description: "Compleet handboek dat zowel klassieke watervalmethodes als moderne Agile/Scrum-werkwijzen helder uitlegt met praktijkcases, risicomatrices en communicatieplannen.",
    toc: [
      "Hoofdstuk 1: Projectopstart & Scope Definitie",
      "Hoofdstuk 2: Stakeholderanalyse & Communicatie",
      "Hoofdstuk 3: Scrum Sprints & Kanban Borden",
      "Hoofdstuk 4: Risicobeheersing & Budgetbewaking",
      "Hoofdstuk 5: Evaluatie & Overdracht"
    ]
  },
  {
    id: "doc-06",
    code: "LC-2026-09",
    title: "AVG / GDPR Privacyverklaring & Verwerkingsregister",
    category: "Financieel & Juridisch",
    sizeMB: 1.9,
    pages: 15,
    date: "2026-11-02",
    version: "v3.0",
    downloads: 4120,
    author: "Privacy Desk Europa",
    tags: ["avg", "gdpr", "privacy", "website", "compliance"],
    description: "Kant-en-klare privacyverklaring voor websites en webshops, gecombineerd met een invulbaar verwerkingsregister volgens de richtlijnen van de Autoriteit Persoonsgegevens.",
    toc: [
      "1. Model Privacyverklaring Website",
      "2. Cookiebeleid & Toestemmingsregistratie",
      "3. Sjabloon Verwerkingsregister (Art. 30 AVG)",
      "4. Protocol Meldplicht Datalekken"
    ]
  },
  {
    id: "doc-07",
    code: "LC-2026-07",
    title: "Kilometerregistratie & Reiskostendeclaratie Formulier",
    category: "Sjablonen & Formulieren",
    sizeMB: 0.6,
    pages: 3,
    date: "2026-10-05",
    version: "v2.0",
    downloads: 2940,
    author: "Leo Crucis Finance",
    tags: ["declaratie", "kilometers", "reiskosten", "formulier", "administratie"],
    description: "Overzichtelijk declaratieformulier voor zakelijke ritten (à € 0,23/km) en openbaar vervoer. Geschikt voor zowel digitale archivering als print.",
    toc: [
      "1. Maandoverzicht Zakelijke Kilometers",
      "2. Overzicht OV- & Parkeerkosten",
      "3. Goedkeuringsverklaring Leidinggevende"
    ]
  },
  {
    id: "doc-08",
    code: "LC-2026-11",
    title: "Inleiding tot Kunstmatige Intelligentie & Prompt Engineering",
    category: "Educatie & E-books",
    sizeMB: 5.4,
    pages: 52,
    date: "2026-11-28",
    version: "v1.2",
    downloads: 6780,
    author: "Dr. E. de Vries",
    tags: ["ai", "prompting", "llm", "productiviteit", "e-book"],
    description: "Leer hoe grote taalmodellen werken en ontdek bewezen prompt-technieken (Chain-of-Thought, Few-Shot) om betere analyses, teksten en code te genereren.",
    toc: [
      "1. Hoe Werken Moderne Taalmodellen?",
      "2. Anatomie van een Krachtige Prompt",
      "3. Few-Shot & Chain-of-Thought Technieken",
      "4. Ethiek, Bronvermelding & Dataveiligheid"
    ]
  },
  {
    id: "doc-09",
    code: "LC-2026-05",
    title: "Installatie- & Onderhoudshandleiding Warmtepomp Hybride",
    category: "Handleidingen",
    sizeMB: 8.9,
    pages: 64,
    date: "2026-08-19",
    version: "v4.3",
    downloads: 1340,
    author: "EcoTherm Installatietechniek",
    tags: ["warmtepomp", "installatie", "duurzaam", "onderhoud", "schema"],
    description: "Volledige technische installatiehandleiding voor monteurs en huiseigenaren. Bevat hydraulische aansluitschema's, foutcodes, ontluchtingsstappen en jaarlijks onderhoudsschema.",
    toc: [
      "1. Veiligheidsvoorschriften & Plaatsing Buitenunit",
      "2. Hydraulische & Elektrische Schema's",
      "3. Inbedrijfstelling & Waterzijdig Inregelen",
      "4. Tabel Foutcodes & Diagnose"
    ]
  },
  {
    id: "doc-10",
    code: "LC-2026-14",
    title: "Jaarrekening & Liquiditeitsbegroting Voorbeeldmodel",
    category: "Financieel & Juridisch",
    sizeMB: 2.3,
    pages: 19,
    date: "2026-10-14",
    version: "v2.5",
    downloads: 2480,
    author: "Van Dijk Accountancy",
    tags: ["begroting", "jaarrekening", "liquiditeit", "financieel", "ondernemingsplan"],
    description: "Compleet voorbeeld van een balans, winst-en-verliesrekening en 12-maands liquiditeitsprognose. Ideaal ter voorbereiding op een financieringsaanvraag of jaarafsluiting.",
    toc: [
      "1. Balans per 31 december",
      "2. Winst- en Verliesrekening",
      "3. Liquiditeitsbegroting per Kwartaal",
      "4. Toelichting op Financiële Ratio's"
    ]
  },
  {
    id: "doc-11",
    code: "LC-2026-15",
    title: "Cybersecurity Checklist voor Het MKB (ISO 27001 Basis)",
    category: "Technische Docs",
    sizeMB: 2.1,
    pages: 16,
    date: "2026-11-20",
    version: "v3.1",
    downloads: 3190,
    author: "CyberVeilig Nederland",
    tags: ["cybersecurity", "iso27001", "wachtwoorden", "backup", "beveiliging"],
    description: "Concrete maatregelen om ransomware, phishing en dataverlies te voorkomen. Gebaseerd op de belangrijkste beheersmaatregelen uit ISO 27001 en het NCSC.",
    toc: [
      "1. Toegangsbeheer & Multi-Factor Authenticatie (MFA)",
      "2. 3-2-1 Back-up Strategie & Hersteltesten",
      "3. Netwerksegmentatie & Patchmanagement",
      "4. Incident Response Plan op 1 Pagina"
    ]
  },
  {
    id: "doc-12",
    code: "LC-2026-16",
    title: "Professioneel CV & Motivatiebrief Sjablonenbundel",
    category: "Sjablonen & Formulieren",
    sizeMB: 1.7,
    pages: 8,
    date: "2026-09-29",
    version: "v2.2",
    downloads: 5920,
    author: "LoopbaanCentrum NL",
    tags: ["cv", "solliciteren", "motivatiebrief", "carrière", "sjabloon"],
    description: "Vier moderne, ATS-vriendelijke CV-ontwerpen (klassiek, creatief, zakelijk en compact) inclusief voorbeelden van krachtige openingszinnen voor je motivatiebrief.",
    toc: [
      "1. Modern Zakelijk CV Layout",
      "2. Compact 1-Pagina CV voor Starters",
      "3. Opbouw Overtuigende Motivatiebrief",
      "4. Checklist Sollicitatiegesprek"
    ]
  },
  {
    id: "doc-13",
    code: "LC-2026-18",
    title: "Gebruikershandleiding Digitale Handtekening & PKIoverheid",
    category: "Handleidingen",
    sizeMB: 1.5,
    pages: 14,
    date: "2026-10-19",
    version: "v1.8",
    downloads: 1640,
    author: "Digitaal Ondertekenen NL",
    tags: ["handtekening", "pdf", "certificaat", "rechtsgeldig", "pki"],
    description: "Stap-voor-stap uitleg over hoe je PDF-documenten voorziet van een gekwalificeerde elektronische handtekening en hoe je de geldigheid van certificaten controleert.",
    toc: [
      "1. Verschil Gewone vs. Gekwalificeerde Handtekening",
      "2. Certificaat Configureren in PDF-readers",
      "3. Handtekening Valideren & Tijdstempels",
      "4. Veelgestelde Vragen over Rechtsgeldigheid"
    ]
  },
  {
    id: "doc-14",
    code: "LC-2026-20",
    title: "Duurzaam Ondernemen & CSRD Rapportage Gids",
    category: "Educatie & E-books",
    sizeMB: 4.1,
    pages: 36,
    date: "2026-11-05",
    version: "v2.0",
    downloads: 1780,
    author: "Groene Transitie Instituut",
    tags: ["duurzaamheid", "csrd", "esg", "co2", "rapportage"],
    description: "Heldere uitleg van de Europese duurzaamheidsrichtlijnen (CSRD/ESG). Leer hoe je de CO2-voetafdruk van je organisatie in kaart brengt en rapporteert.",
    toc: [
      "1. Wat betekent de CSRD voor jouw bedrijf?",
      "2. Dubbele Materialiteitsanalyse Uitvoeren",
      "3. Scope 1, 2 en 3 Emissies Berekenen",
      "4. Stappenplan Duurzaamheidsverslag"
    ]
  },
  {
    id: "doc-15",
    code: "LC-2026-21",
    title: "Git Workflow, Branching Strategie & Code Review Gids",
    category: "Technische Docs",
    sizeMB: 1.2,
    pages: 12,
    date: "2026-09-08",
    version: "v2.4",
    downloads: 2630,
    author: "CloudDev Engineering",
    tags: ["git", "github", "devops", "code-review", "ontwikkeling"],
    description: "Standaard werkwijze voor ontwikkelteams met Trunk-Based Development, Conventional Commits en een constructieve checklist voor pull requests.",
    toc: [
      "1. Branching Model & Naamgeving",
      "2. Conventional Commits Standaard",
      "3. Pull Request & Code Review Checklist",
      "4. Hotfixes & Release Tagging"
    ]
  },
  {
    id: "doc-16",
    code: "LC-2026-22",
    title: "Algemene Voorwaarden Dienstverlening & B2B Levering",
    category: "Financieel & Juridisch",
    sizeMB: 1.1,
    pages: 11,
    date: "2026-11-12",
    version: "v3.5",
    downloads: 3870,
    author: "Mr. J. van der Berg",
    tags: ["voorwaarden", "b2b", "aansprakelijkheid", "juridisch", "levering"],
    description: "Compleet pakket algemene voorwaarden voor zakelijke dienstverleners, consultants en bureaus. Regelt onder meer aansprakelijkheidsbeperking, intellectueel eigendom en overmacht.",
    toc: [
      "1. Offertes, Totstandkoming & Meerwerk",
      "2. Betalingstermijnen & Incassokosten",
      "3. Intellectueel Eigendom & Gebruiksrecht",
      "4. Aansprakelijkheid & Overmacht"
    ]
  },
  {
    id: "doc-17",
    code: "LC-2026-23",
    title: "Leo Crucis — Huisstijl & Merkrichtlijnen 2026",
    category: "Leo Crucis Intern",
    sizeMB: 3.4,
    pages: 18,
    date: "2026-11-25",
    version: "v1.0",
    downloads: 420,
    author: "Leo Crucis Brand Team",
    tags: ["huisstijl", "logo", "merk", "kleuren", "branding"],
    description: "Officiële merkrichtlijnen van Leo Crucis: logo-gebruik, kleurenpalet (karmijnrood & goud), typografie, toepassingen en do's & don'ts.",
    toc: [
      "1. Logo & Varianten",
      "2. Kleurcodes & Contrast",
      "3. Typografie & Toon of Voice",
      "4. Toepassingen op drukwerk & digitaal"
    ]
  }
];
