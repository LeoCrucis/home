/**
 * Leo Crucis Documentenbibliotheek — Applicatielogica
 * Afhankelijk van documents.js (pdfDocuments, CATEGORIES, CATEGORY_ICONS)
 */

const PAGE_SIZE = 20; // maximaal aantal bestanden/applets per pagina

let state = {
  page: 1,
  searchQuery: "",
  selectedCategory: "Alle bestanden",
  selectedTag: null,
  selectedAuthor: "all",
  pagesMin: null,
  pagesMax: null,
  selectedTypes: new Set(),
  selectedLanguages: new Set(),
  yearMin: null,
  yearMax: null,
  tagSearch: "",
  sortBy: "popular",
  viewMode: "grid",
  selectedIds: new Set(),
};



/* ---------- Auteur + Leo Crucis-badge ---------- */

// Auteurs die een officiële Leo Crucis-badge krijgen (lijst staat in documents.js)
function isLeoCrucisAuthor(author) {
  const list = typeof LEO_CRUCIS_AUTHORS !== "undefined" ? LEO_CRUCIS_AUTHORS : ["Leo Crucis"];
  const a = String(author || "").trim().toLowerCase();
  return list.some(name => String(name).trim().toLowerCase() === a);
}

// Kleine "geverifieerd"-badge met het Leo Crucis-wapen
function leoCrucisBadgeHtml() {
  return `<img src="logo.png" alt="Leo Crucis" title="Gemaakt door Leo Crucis" class="inline-block h-4 w-auto object-contain align-[-3px] shrink-0 drop-shadow-sm">`;
}

function authorLineHtml(author) {
  const name = String(author || "").trim();
  if (!name) return "";
  const badge = isLeoCrucisAuthor(name) ? leoCrucisBadgeHtml() : "";
  return `<p class="text-xs text-slate-500 flex items-center gap-1.5 min-w-0">
    <i data-lucide="user" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
    <span class="truncate ${badge ? "font-semibold text-slate-700" : ""}">${escapeHtml(name)}</span>${badge}
  </p>`;
}

/* ---------- Paginering ---------- */

function getPageSlice(list, page) {
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * PAGE_SIZE;
  return { items: list.slice(start, start + PAGE_SIZE), current, totalPages, start, total: list.length };
}

function pageNumbersToShow(current, totalPages) {
  const pages = new Set([1, totalPages, current, current - 1, current + 1]);
  const sorted = [...pages].filter(p => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

// handlerName = naam van de globale functie die de pagina wijzigt (bv. "goToPage")
function renderPagination(containerId, info, handlerName) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (info.totalPages <= 1) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.classList.remove("hidden");

  const btnBase = "inline-flex items-center justify-center gap-1 min-w-9 h-9 px-3 rounded-xl border text-sm font-medium transition-colors";
  const enabled = "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer";
  const disabled = "border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed";
  const activeCls = "border-lc-maroon bg-lc-maroon text-white cursor-default";

  const numbers = pageNumbersToShow(info.current, info.totalPages)
    .map(p =>
      p === "…"
        ? `<span class="px-1 text-slate-400">…</span>`
        : `<button type="button" onclick="${handlerName}(${p})" ${p === info.current ? 'aria-current="page"' : ""} class="${btnBase} ${p === info.current ? activeCls : enabled}">${p}</button>`
    )
    .join("");

  const from = info.start + 1;
  const to = Math.min(info.start + PAGE_SIZE, info.total);

  el.innerHTML = `
    <p class="text-xs text-slate-500">${from}–${to} van ${info.total}</p>
    <nav class="flex flex-wrap items-center justify-center gap-1.5" aria-label="Paginering">
      <button type="button" ${info.current === 1 ? "disabled" : ""} onclick="${handlerName}(${info.current - 1})" class="${btnBase} ${info.current === 1 ? disabled : enabled}">
        <i data-lucide="chevron-left" class="w-4 h-4"></i><span>Vorige</span>
      </button>
      ${numbers}
      <button type="button" ${info.current === info.totalPages ? "disabled" : ""} onclick="${handlerName}(${info.current + 1})" class="${btnBase} ${info.current === info.totalPages ? disabled : enabled}">
        <span>Volgende</span><i data-lucide="chevron-right" class="w-4 h-4"></i>
      </button>
    </nav>`;
}

function goToPage(page) {
  state.page = page;
  renderDocuments();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToAppletPage(page) {
  appletState.page = page;
  renderAppletsPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function isHtmlDoc(doc) {
  return doc && (doc.type === "html" || (doc.fileUrl && doc.fileUrl.toLowerCase().endsWith(".html")));
}


const appletState = {
  page: 1,
  searchQuery: "",
  selectedTag: null,
  sortBy: "title-asc"
};

function openAppletInNewTab(appletId) {
  const list = typeof htmlApplets !== "undefined" ? htmlApplets : [];
  const applet = list.find(a => a.id === appletId);
  if (!applet || !applet.fileUrl) return;
  window.open(applet.fileUrl, "_blank", "noopener,noreferrer");
  showToast(`"${applet.title}" geopend in nieuw tabblad`, "success");
}

function downloadApplet(appletId) {
  const list = typeof htmlApplets !== "undefined" ? htmlApplets : [];
  const applet = list.find(a => a.id === appletId);
  if (!applet || !applet.fileUrl) return;
  const a = document.createElement("a");
  a.href = applet.fileUrl;
  a.download = applet.fileUrl.split("/").pop() || "applet.html";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast(`"${applet.title}" wordt gedownload...`, "success");
}

function handleAppletSearch(value) {
  appletState.page = 1;
  appletState.searchQuery = value || "";
  const clearBtn = document.getElementById("clearAppletSearchBtn");
  if (clearBtn) {
    if (appletState.searchQuery.trim()) clearBtn.classList.remove("hidden");
    else clearBtn.classList.add("hidden");
  }
  renderAppletsPage();
}

function clearAppletSearch() {
  appletState.page = 1;
  appletState.searchQuery = "";
  const input = document.getElementById("appletSearchInput");
  if (input) input.value = "";
  const clearBtn = document.getElementById("clearAppletSearchBtn");
  if (clearBtn) clearBtn.classList.add("hidden");
  renderAppletsPage();
}

function selectAppletTag(tag) {
  appletState.page = 1;
  appletState.selectedTag = tag || null;
  const resetBtn = document.getElementById("resetAppletTagBtn");
  if (resetBtn) {
    if (appletState.selectedTag) resetBtn.classList.remove("hidden");
    else resetBtn.classList.add("hidden");
  }
  renderAppletTags();
  renderAppletsPage();
}

function handleAppletSortChange(value) {
  appletState.page = 1;
  appletState.sortBy = value || "title-asc";
  renderAppletsPage();
}

function getFilteredApplets() {
  const list = typeof htmlApplets !== "undefined" ? htmlApplets : [];
  const q = appletState.searchQuery.trim().toLowerCase();

  let filtered = list.filter(applet => {
    if (appletState.selectedTag && !(applet.tags || []).includes(appletState.selectedTag)) {
      return false;
    }
    if (!q) return true;
    const inTitle = (applet.title || "").toLowerCase().includes(q);
    const inDesc = (applet.description || "").toLowerCase().includes(q);
    const inAuthor = (applet.author || "").toLowerCase().includes(q);
    const inTags = (applet.tags || []).some(t => t.toLowerCase().includes(q));
    return inTitle || inDesc || inAuthor || inTags;
  });

  filtered.sort((a, b) => {
    switch (appletState.sortBy) {
      case "newest":
        return new Date(b.date || 0) - new Date(a.date || 0);
      case "oldest":
        return new Date(a.date || 0) - new Date(b.date || 0);
      case "title-asc":
      default:
        return (a.title || "").localeCompare(b.title || "", "nl");
    }
  });

  return filtered;
}

function renderAppletTags() {
  const container = document.getElementById("appletTagsContainer");
  if (!container) return;
  const list = typeof htmlApplets !== "undefined" ? htmlApplets : [];
  const tagCounts = {};
  list.forEach(a => {
    (a.tags || []).forEach(t => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });
  const tags = Object.keys(tagCounts).sort((a, b) => a.localeCompare(b, "nl"));
  if (!tags.length) {
    container.innerHTML = `<span class="text-xs text-slate-400">Nog geen tags</span>`;
    return;
  }
  container.innerHTML = tags
    .map(tag => {
      const active = appletState.selectedTag === tag;
      const cls = active
        ? "bg-blue-600 text-white border-blue-600"
        : "bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200";
      return `<button onclick="selectAppletTag('${tag.replace(/'/g, "\\'")}')" class="text-[11px] px-2.5 py-1 rounded-lg border font-medium transition-colors cursor-pointer ${cls}">#${escapeHtml(tag)} <span class="opacity-70">${tagCounts[tag]}</span></button>`;
    })
    .join("");
}

function renderAppletsPage() {
  const grid = document.getElementById("appletsGrid");
  const empty = document.getElementById("appletsEmpty");
  const countEl = document.getElementById("appletResultCount");
  if (!grid) return;

  renderAppletTags();

  const allApplets = getFilteredApplets();
  const pageInfo = getPageSlice(allApplets, appletState.page);
  appletState.page = pageInfo.current;
  const list = pageInfo.items; // max. PAGE_SIZE per pagina
  if (countEl) countEl.textContent = String(allApplets.length);
  renderPagination("appletsPagination", pageInfo, "goToAppletPage");

  if (!list.length) {
    grid.innerHTML = "";
    if (empty) empty.classList.remove("hidden");
    if (window.lucide) lucide.createIcons();
    return;
  }
  if (empty) empty.classList.add("hidden");

  grid.innerHTML = list
    .map(applet => {
      const tags = (applet.tags || [])
        .slice(0, 4)
        .map(t => {
          const active = appletState.selectedTag === t;
          return `<button onclick="selectAppletTag('${t.replace(/'/g, "\\'")}')" class="text-[11px] px-2 py-0.5 rounded-md transition-colors cursor-pointer ${active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}">#${escapeHtml(t)}</button>`;
        })
        .join("");
      return `
      <article class="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
        <div class="p-5 flex-1">
          <div class="flex items-start gap-3 mb-3.5">
            <div class="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
              <i data-lucide="play-circle" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0">
              <h3 class="text-base font-bold text-slate-900 leading-snug">${escapeHtml(applet.title)}</h3>
              <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(applet.version || "v1.0")}${applet.date ? " · " + escapeHtml(applet.date) : ""}</p>
              <div class="mt-1">${authorLineHtml(applet.author)}</div>
            </div>
          </div>
          <p class="text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(applet.description || "")}</p>
          <div class="flex flex-wrap gap-1.5">${tags}</div>
        </div>
        <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-end gap-2">
          <button onclick="downloadApplet('${applet.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer">
            <i data-lucide="download" class="w-3.5 h-3.5"></i>
            <span>Download</span>
          </button>
          <button onclick="openAppletInNewTab('${applet.id}')"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            <span>Openen in nieuw tabblad</span>
          </button>
        </div>
      </article>`;
    })
    .join("");

  if (window.lucide) lucide.createIcons();
}


function updateAboutStats() {
  const docs = typeof pdfDocuments !== "undefined" ? pdfDocuments : [];
  const apps = typeof htmlApplets !== "undefined" ? htmlApplets : [];
  const publications = docs.length + apps.length;
  const pages = docs.reduce((sum, d) => sum + (Number(d.pages) || 0), 0);

  const pubEl = document.getElementById("aboutStatPublications");
  const pagesEl = document.getElementById("aboutStatPages");
  if (pubEl) pubEl.textContent = String(publications);
  if (pagesEl) pagesEl.textContent = pages.toLocaleString("nl-NL");
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof pdfDocuments === "undefined") {
    console.error("documents.js niet geladen");
    return;
  }
  renderSidebarFilters();
  renderDocuments();
  setupKeyboardShortcuts();
  if (window.lucide) lucide.createIcons();
});

function getFilteredDocuments() {
  const q = state.searchQuery.trim().toLowerCase();

  let filtered = pdfDocuments.filter(doc => {
    const matchesCategory =
      state.selectedCategory === "Alle bestanden" ||
      doc.category === state.selectedCategory;
    if (!matchesCategory) return false;

    const matchesTag = !state.selectedTag || doc.tags.includes(state.selectedTag);
    if (!matchesTag) return false;

    if (state.selectedAuthor !== "all" && (doc.author || "") !== state.selectedAuthor) return false;

    const pages = Number(doc.pages) || 0;
    if (state.pagesMin !== null && pages < state.pagesMin) return false;
    if (state.pagesMax !== null && pages > state.pagesMax) return false;

    if (state.selectedTypes.size && !state.selectedTypes.has(getDocType(doc))) return false;
    if (state.selectedLanguages.size && !state.selectedLanguages.has(doc.language || "")) return false;

    const year = getDocYear(doc);
    if (state.yearMin !== null && (year === null || year < state.yearMin)) return false;
    if (state.yearMax !== null && (year === null || year > state.yearMax)) return false;

    if (q.length > 0) {
      const inTitle = doc.title.toLowerCase().includes(q);
      const inDesc = doc.description.toLowerCase().includes(q);
      const inCat = doc.category.toLowerCase().includes(q);
      const inCode = doc.code.toLowerCase().includes(q);
      const inAuthor = (doc.author || "").toLowerCase().includes(q);
      const inTags = doc.tags.some(t => t.toLowerCase().includes(q));
      return inTitle || inDesc || inCat || inCode || inAuthor || inTags;
    }
    return true;
  });

  filtered.sort((a, b) => {
    switch (state.sortBy) {
      case "popular":
        return b.downloads - a.downloads;
      case "newest":
        return new Date(b.date) - new Date(a.date);
      case "title-asc":
        return a.title.localeCompare(b.title, "nl");
      case "size-desc":
        return b.sizeMB - a.sizeMB;
      case "size-asc":
        return a.sizeMB - b.sizeMB;
      case "pages-desc":
        return b.pages - a.pages;
      default:
        return 0;
    }
  });

  return filtered;
}

function renderCategories() {
  const container = document.getElementById("categoryList");
  if (!container) return;

  const categories = CATEGORIES.filter(
    c => c === "Alle bestanden" || pdfDocuments.some(d => d.category === c)
  );

  container.innerHTML = categories
    .map(cat => {
      const count =
        cat === "Alle bestanden"
          ? pdfDocuments.length
          : pdfDocuments.filter(d => d.category === cat).length;
      const isActive = state.selectedCategory === cat;

      return `
        <button
          onclick="selectCategory('${cat.replace(/'/g, "\\'")}')"
          class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            isActive
              ? "bg-lc-maroon text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }"
        >
          <span class="truncate">${cat}</span>
          <span class="ml-2 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            isActive ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
          }">${count}</span>
        </button>
      `;
    })
    .join("");

  const badge = document.getElementById("sidebarActiveBadge");
  if (badge) {
    badge.textContent =
      state.selectedCategory === "Alle bestanden" ? "Alle" : "Filter actief";
  }
  if (window.lucide) lucide.createIcons();
}

/* ---------- Zijbalk: helpers ---------- */

function getDocType(doc) {
  if (isHtmlDoc(doc)) return "html";
  const t = String(doc.type || "").trim().toLowerCase();
  if (t) return t;
  const m = String(doc.fileUrl || "").toLowerCase().match(/\.([a-z0-9]+)$/);
  return m ? m[1] : "pdf";
}

const DOC_TYPE_LABELS = {
  pdf: "PDF",
  html: "HTML-applet",
  docx: "Word (.docx)",
  doc: "Word (.doc)",
  pptx: "PowerPoint",
  xlsx: "Excel",
  csv: "CSV",
  txt: "Tekst",
  epub: "E-book (EPUB)"
};

function docTypeLabel(type) {
  return DOC_TYPE_LABELS[type] || String(type).toUpperCase();
}

function getDocYear(doc) {
  const y = Number(doc.year);
  if (Number.isFinite(y) && y > 0) return Math.trunc(y);
  const m = String(doc.date || "").match(/\d{4}/);
  return m ? Number(m[0]) : null;
}

// veilig meegeven van tekst aan inline onclick/onchange
function jsArg(value) {
  return `decodeURIComponent('${encodeURIComponent(String(value)).replace(/'/g, "%27")}')`;
}

function countBy(list, fn) {
  const counts = new Map();
  list.forEach(item => {
    const key = fn(item);
    if (key === null || key === undefined || key === "") return;
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  return counts;
}

function checkboxRowHtml(label, count, checked, onchangeCall) {
  return `
    <label class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs font-medium text-slate-600">
      <span class="flex items-center gap-2 min-w-0">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="${onchangeCall}" class="w-4 h-4 rounded border-slate-300 text-lc-maroon focus:ring-lc-maroon cursor-pointer">
        <span class="truncate">${escapeHtml(label)}</span>
      </span>
      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">${count}</span>
    </label>`;
}

/* ---------- Zijbalk: dichtklappen ---------- */

function toggleFilterSection(id) {
  const section = document.querySelector(`.filter-section[data-section="${id}"]`);
  if (!section) return;
  const collapsed = section.classList.toggle("collapsed");
  const btn = section.querySelector(".fs-header");
  if (btn) btn.setAttribute("aria-expanded", String(!collapsed));
  updateToggleAllLabel();
}

function toggleAllFilterSections() {
  const sections = [...document.querySelectorAll(".filter-section")];
  const anyOpen = sections.some(sec => !sec.classList.contains("collapsed"));
  sections.forEach(sec => {
    sec.classList.toggle("collapsed", anyOpen);
    const btn = sec.querySelector(".fs-header");
    if (btn) btn.setAttribute("aria-expanded", String(!anyOpen));
  });
  updateToggleAllLabel();
}

function updateToggleAllLabel() {
  const btn = document.getElementById("toggleAllFiltersBtn");
  if (!btn) return;
  const sections = [...document.querySelectorAll(".filter-section")];
  const anyOpen = sections.some(sec => !sec.classList.contains("collapsed"));
  btn.textContent = anyOpen ? "Alles inklappen" : "Alles uitklappen";
}

/* ---------- Zijbalk: filters renderen ---------- */

function renderSidebarFilters() {
  renderCategories();
  renderTypeFilter();
  renderAuthorFilter();
  renderLanguageFilter();
  renderYearPlaceholders();
  renderPopularTags();
  if (window.lucide) lucide.createIcons();
}

function renderTypeFilter() {
  const el = document.getElementById("typeFilterList");
  if (!el) return;
  const counts = countBy(pdfDocuments, getDocType);
  const types = [...counts.keys()].sort((a, b) => docTypeLabel(a).localeCompare(docTypeLabel(b), "nl"));
  el.innerHTML = types.length
    ? types
        .map(t => checkboxRowHtml(docTypeLabel(t), counts.get(t), state.selectedTypes.has(t), `toggleTypeFilter(${jsArg(t)})`))
        .join("")
    : `<span class="text-xs text-slate-400">Geen types</span>`;
}

function toggleTypeFilter(type) {
  if (state.selectedTypes.has(type)) state.selectedTypes.delete(type);
  else state.selectedTypes.add(type);
  state.page = 1;
  renderTypeFilter();
  renderDocuments();
}

function renderAuthorFilter() {
  const select = document.getElementById("authorFilter");
  if (!select) return;
  const counts = countBy(pdfDocuments, d => (d.author || "").trim());
  const authors = [...counts.keys()].sort((a, b) => a.localeCompare(b, "nl"));
  if (state.selectedAuthor !== "all" && !counts.has(state.selectedAuthor)) state.selectedAuthor = "all";
  select.innerHTML =
    `<option value="all">Alle auteurs (${pdfDocuments.length})</option>` +
    authors
      .map(
        a =>
          `<option value="${escapeHtml(a)}" ${a === state.selectedAuthor ? "selected" : ""}>${escapeHtml(a)} (${counts.get(a)})</option>`
      )
      .join("");
  select.value = state.selectedAuthor;
}

function handleAuthorChange(value) {
  state.selectedAuthor = value || "all";
  state.page = 1;
  renderDocuments();
}

function handlePagesRange() {
  const toNum = id => {
    const el = document.getElementById(id);
    const raw = el ? String(el.value).trim() : "";
    if (raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(0, n) : null;
  };
  state.pagesMin = toNum("pagesMin");
  state.pagesMax = toNum("pagesMax");
  state.page = 1;
  renderDocuments();
}

function renderLanguageFilter() {
  const el = document.getElementById("languageFilterList");
  if (!el) return;
  const counts = countBy(pdfDocuments, d => (d.language || "").trim());
  const langs = [...counts.keys()].sort((a, b) => a.localeCompare(b, "nl"));
  el.innerHTML = langs.length
    ? langs
        .map(l => checkboxRowHtml(l, counts.get(l), state.selectedLanguages.has(l), `toggleLanguageFilter(${jsArg(l)})`))
        .join("")
    : `<span class="text-xs text-slate-400">Nog geen talen ingesteld</span>`;
}

function toggleLanguageFilter(lang) {
  if (state.selectedLanguages.has(lang)) state.selectedLanguages.delete(lang);
  else state.selectedLanguages.add(lang);
  state.page = 1;
  renderLanguageFilter();
  renderDocuments();
}

function renderYearPlaceholders() {
  const years = pdfDocuments.map(getDocYear).filter(y => y !== null);
  const minEl = document.getElementById("yearMin");
  const maxEl = document.getElementById("yearMax");
  if (!years.length) return;
  if (minEl) minEl.placeholder = String(Math.min(...years));
  if (maxEl) maxEl.placeholder = String(Math.max(...years));
}

function handleYearRange() {
  const toNum = id => {
    const el = document.getElementById(id);
    const raw = el ? String(el.value).trim() : "";
    if (raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.trunc(n) : null;
  };
  state.yearMin = toNum("yearMin");
  state.yearMax = toNum("yearMax");
  state.page = 1;
  renderDocuments();
}

/* ---------- Zijbalk: trefwoorden (zoeken + slider) ---------- */

function renderPopularTags(resetScroll = false) {
  const container = document.getElementById("popularTagsContainer");
  if (!container) return;
  const prevScroll = container.scrollTop;

  const tagCounts = {};
  pdfDocuments.forEach(doc => {
    (doc.tags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  const q = state.tagSearch.trim().toLowerCase();
  const allTags = Object.keys(tagCounts).sort(
    (a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b, "nl")
  );
  const tags = q ? allTags.filter(t => t.toLowerCase().includes(q)) : allTags;

  container.innerHTML = tags.length
    ? tags
        .map(tag => {
          const isSelected = state.selectedTag === tag;
          return `
        <button
          onclick="selectTag(${jsArg(tag)})"
          class="px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
            isSelected
              ? "bg-lc-maroon text-white border-lc-maroon shadow-2xs"
              : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
          }"
        >#${escapeHtml(tag)} <span class="opacity-60">${tagCounts[tag]}</span></button>`;
        })
        .join("")
    : `<span class="text-xs text-slate-400">Geen trefwoorden gevonden</span>`;

  const countLabel = document.getElementById("tagCountLabel");
  if (countLabel) {
    countLabel.textContent = q ? `${tags.length} van ${allTags.length} trefwoorden` : `${allTags.length} trefwoorden`;
  }

  const resetBtn = document.getElementById("resetTagBtn");
  if (resetBtn) {
    if (state.selectedTag) resetBtn.classList.remove("hidden");
    else resetBtn.classList.add("hidden");
  }

  container.scrollTop = resetScroll ? 0 : prevScroll;
  syncTagSlider();
  if (!container.dataset.sliderBound) {
    container.dataset.sliderBound = "1";
    container.addEventListener("scroll", syncTagSlider);
  }
}

function handleTagSearch(value) {
  state.tagSearch = value || "";
  renderPopularTags(true);
}

function handleTagSlider(value) {
  const container = document.getElementById("popularTagsContainer");
  if (!container) return;
  const scrollable = container.scrollHeight - container.clientHeight;
  container.scrollTop = (scrollable * Number(value)) / 100;
}

function syncTagSlider() {
  const container = document.getElementById("popularTagsContainer");
  const slider = document.getElementById("tagSlider");
  if (!container || !slider) return;
  const scrollable = container.scrollHeight - container.clientHeight;
  slider.value = scrollable > 0 ? Math.round((container.scrollTop / scrollable) * 100) : 0;
}

function getVisibleDocuments() {
  return getPageSlice(getFilteredDocuments(), state.page).items;
}

function renderDocuments() {
  const allDocs = getFilteredDocuments();
  const pageInfo = getPageSlice(allDocs, state.page);
  state.page = pageInfo.current;
  const docs = pageInfo.items; // max. PAGE_SIZE per pagina
  const gridContainer = document.getElementById("gridContainer");
  const listContainer = document.getElementById("listContainer");
  const listTableBody = document.getElementById("listTableBody");
  const emptyState = document.getElementById("emptyState");

  const resultCount = document.getElementById("resultCount");
  if (resultCount) resultCount.textContent = allDocs.length;

  const filterNotes = [];
  if (state.selectedCategory !== "Alle bestanden")
    filterNotes.push(`in "${state.selectedCategory}"`);
  if (state.selectedTag) filterNotes.push(`met tag #${state.selectedTag}`);
  if (state.selectedAuthor !== "all") filterNotes.push(`van ${state.selectedAuthor}`);
  if (state.selectedTypes.size)
    filterNotes.push(`type ${[...state.selectedTypes].map(docTypeLabel).join("/")}`);
  if (state.selectedLanguages.size) filterNotes.push(`taal ${[...state.selectedLanguages].join("/")}`);
  if (state.pagesMin !== null || state.pagesMax !== null)
    filterNotes.push(`${state.pagesMin ?? 0}–${state.pagesMax ?? "∞"} pag.`);
  if (state.yearMin !== null || state.yearMax !== null)
    filterNotes.push(`jaar ${state.yearMin ?? "…"}–${state.yearMax ?? "…"}`);
  if (state.searchQuery.trim())
    filterNotes.push(`voor "${state.searchQuery.trim()}"`);
  const activeFilterLabel = document.getElementById("activeFilterLabel");
  if (activeFilterLabel) activeFilterLabel.textContent = filterNotes.join(" ");

  const masterCheckbox = document.getElementById("masterCheckbox");
  if (masterCheckbox) {
    if (docs.length > 0 && docs.every(d => state.selectedIds.has(d.id))) {
      masterCheckbox.checked = true;
      masterCheckbox.indeterminate = false;
    } else if (docs.some(d => state.selectedIds.has(d.id))) {
      masterCheckbox.checked = false;
      masterCheckbox.indeterminate = true;
    } else {
      masterCheckbox.checked = false;
      masterCheckbox.indeterminate = false;
    }
  }

  renderPagination("archiefPagination", pageInfo, "goToPage");

  if (docs.length === 0) {
    if (gridContainer) gridContainer.classList.add("hidden");
    if (listContainer) listContainer.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    if (window.lucide) lucide.createIcons();
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  if (state.viewMode === "grid") {
    if (gridContainer) gridContainer.classList.remove("hidden");
    if (listContainer) listContainer.classList.add("hidden");

    gridContainer.innerHTML = docs
      .map(doc => {
        const isSelected = state.selectedIds.has(doc.id);
        const formattedDate = formatDateNL(doc.date);

        return `
          <article class="group bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden hover:shadow-md ${
            isSelected
              ? "border-lc-maroon ring-2 ring-lc-maroon/15 bg-red-50/20"
              : "border-slate-200/90 hover:border-slate-300"
          }">
            <div class="p-5">
              <div class="flex items-start justify-between gap-3 mb-3.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="w-10 h-11 rounded-xl ${isHtmlDoc(doc) ? "bg-blue-50 border-blue-100 text-blue-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600" : "bg-red-50 border-red-100 text-lc-maroon group-hover:bg-lc-maroon group-hover:text-white group-hover:border-lc-maroon"} border flex flex-col items-center justify-center shrink-0 transition-colors">
                    <i data-lucide="${isHtmlDoc(doc) ? "play-circle" : "file-text"}" class="w-4 h-4 mb-0.5"></i>
                    <span class="text-[9px] font-extrabold tracking-wider">${escapeHtml(getDocType(doc).toUpperCase().slice(0, 4))}</span>
                  </div>
                  <div class="min-w-0">
                    <span class="inline-block text-[11px] font-semibold text-lc-maroon bg-red-50 px-2 py-0.5 rounded-md truncate max-w-full">
                      ${doc.category}
                    </span>
                    <div class="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span>${doc.version}</span>
                      <span>•</span>
                      <span>${formattedDate}</span>
                    </div>
                  </div>
                </div>
                <label class="p-1.5 -mr-1.5 -mt-1.5 rounded-lg hover:bg-slate-100 cursor-pointer" title="Selecteer voor bulkdownload">
                  <input type="checkbox" ${isSelected ? "checked" : ""}
                    onchange="toggleSelectDocument('${doc.id}')"
                    class="w-4 h-4 rounded border-slate-300 text-lc-maroon focus:ring-lc-maroon cursor-pointer">
                </label>
              </div>

              <h3 class="text-base font-bold text-slate-900 group-hover:text-lc-maroon transition-colors leading-snug mb-1.5 line-clamp-2">
                ${escapeHtml(doc.title)}
              </h3>
              <div class="mb-2.5">${authorLineHtml(doc.author)}</div>
              <p class="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-4">
                ${escapeHtml(doc.description)}
              </p>
              <div class="flex flex-wrap gap-1.5">
                ${doc.tags
                  .slice(0, 3)
                  .map(
                    tag => `
                  <button onclick="selectTag('${tag}')" class="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
                    #${tag}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span class="inline-flex items-center gap-1" title="Bestandsgrootte">
                  <i data-lucide="hard-drive" class="w-3.5 h-3.5 text-slate-400"></i>
                  ${doc.sizeMB.toFixed(1)} MB
                </span>
                <span class="inline-flex items-center gap-1" title="${isHtmlDoc(doc) ? "Interactieve applet" : "Aantal pagina's"}">
                  <i data-lucide="${isHtmlDoc(doc) ? "monitor-play" : "book-open"}" class="w-3.5 h-3.5 text-slate-400"></i>
                  ${isHtmlDoc(doc) ? "Applet" : doc.pages + " p."}
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                ${isHtmlDoc(doc) ? `
                <button onclick="openAppletInNewTab('${doc.id}')"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                  title="Openen in nieuw tabblad">
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                  <span>Openen</span>
                </button>` : ""}
                <button onclick="downloadSinglePdf('${doc.id}')"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lc-maroon hover:bg-lc-maroon-dark text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                  title="Downloaden">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i>
                  <span>Download</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  } else {
    if (gridContainer) gridContainer.classList.add("hidden");
    if (listContainer) listContainer.classList.remove("hidden");

    listTableBody.innerHTML = docs
      .map(doc => {
        const isSelected = state.selectedIds.has(doc.id);
        const formattedDate = formatDateNL(doc.date);

        return `
          <tr class="transition-colors hover:bg-slate-50/90 ${
            isSelected ? "bg-red-50/40" : ""
          }">
            <td class="py-3.5 pl-4 pr-2">
              <input type="checkbox" ${isSelected ? "checked" : ""}
                onchange="toggleSelectDocument('${doc.id}')"
                class="w-4 h-4 rounded border-slate-300 text-lc-maroon focus:ring-lc-maroon cursor-pointer">
            </td>
            <td class="py-3.5 px-3">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg ${isHtmlDoc(doc) ? "bg-blue-50 border-blue-100 text-blue-700" : "bg-red-50 border-red-100 text-lc-maroon"} border flex items-center justify-center shrink-0 font-bold text-[10px]">
                  ${escapeHtml(getDocType(doc).toUpperCase().slice(0, 4))}
                </div>
                <div class="min-w-0">
                  <span class="block font-semibold text-slate-900 text-left line-clamp-1">
                    ${escapeHtml(doc.title)}
                  </span>
                  <div class="mt-0.5">${authorLineHtml(doc.author)}</div>
                  <p class="text-xs text-slate-500 line-clamp-1 max-w-md mt-0.5">${escapeHtml(
                    doc.description
                  )}</p>
                </div>
              </div>
            </td>
            <td class="py-3.5 px-3 hidden sm:table-cell">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 whitespace-nowrap">
                ${doc.category}
              </span>
            </td>
            <td class="py-3.5 px-3 text-xs text-slate-600 hidden md:table-cell whitespace-nowrap">
              ${isHtmlDoc(doc) ? "Applet" : doc.pages + " pag."}
            </td>
            <td class="py-3.5 px-3 text-xs font-medium text-slate-700 whitespace-nowrap">
              ${doc.sizeMB.toFixed(1)} MB
            </td>
            <td class="py-3.5 px-3 text-xs text-slate-500 hidden xl:table-cell whitespace-nowrap">
              ${formattedDate}
            </td>
            <td class="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1.5">
                ${isHtmlDoc(doc) ? `
                <button onclick="openAppletInNewTab('${doc.id}')"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors cursor-pointer"
                  title="Openen in nieuw tabblad">
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                  <span class="hidden sm:inline">Openen</span>
                </button>` : ""}
                <button onclick="downloadSinglePdf('${doc.id}')"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-lc-maroon hover:bg-lc-maroon-dark text-white text-xs font-medium transition-colors cursor-pointer"
                  title="Downloaden">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i>
                  <span class="hidden sm:inline">${escapeHtml(getDocType(doc).toUpperCase().slice(0, 4))}</span>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  if (window.lucide) lucide.createIcons();
}

/* ---------- Filters & UI handlers ---------- */

function clearSearch() {
  state.page = 1;
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  if (searchInput) searchInput.value = "";
  state.searchQuery = "";
  if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
  if (searchInput) searchInput.focus();
  renderDocuments();
}

function selectCategory(category) {
  state.page = 1;
  state.selectedCategory = category;
  renderCategories();
  renderDocuments();
  if (window.innerWidth < 1024) {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.add("hidden");
  }
}

function selectTag(tag) {
  state.page = 1;
  state.selectedTag = state.selectedTag === tag ? null : tag;
  renderPopularTags();
  renderDocuments();
}

function handleSortChange(value) {
  state.page = 1;
  state.sortBy = value;
  renderDocuments();
}

function setViewMode(mode) {
  state.viewMode = mode;
  const gridBtn = document.getElementById("viewGridBtn");
  const listBtn = document.getElementById("viewListBtn");

  if (mode === "grid") {
    if (gridBtn)
      gridBtn.className =
        "p-1.5 rounded-lg bg-white text-slate-900 shadow-2xs transition-all";
    if (listBtn)
      listBtn.className =
        "p-1.5 rounded-lg text-slate-500 hover:text-slate-800 transition-all";
  } else {
    if (listBtn)
      listBtn.className =
        "p-1.5 rounded-lg bg-white text-slate-900 shadow-2xs transition-all";
    if (gridBtn)
      gridBtn.className =
        "p-1.5 rounded-lg text-slate-500 hover:text-slate-800 transition-all";
  }
  renderDocuments();
}

function resetSidebarFilters() {
  state.page = 1;
  state.selectedCategory = "Alle bestanden";
  state.selectedTag = null;
  state.selectedAuthor = "all";
  state.pagesMin = null;
  state.pagesMax = null;
  state.selectedTypes = new Set();
  state.selectedLanguages = new Set();
  state.yearMin = null;
  state.yearMax = null;
  state.tagSearch = "";
  ["pagesMin", "pagesMax", "yearMin", "yearMax", "tagSearchInput"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  renderSidebarFilters();
  renderDocuments();
}

function resetExtraFilters() {
  resetSidebarFilters();
}

function resetAllFilters() {
  state.searchQuery = "";
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  if (searchInput) searchInput.value = "";
  if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
  resetSidebarFilters();
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.classList.toggle("hidden");
  if (window.lucide) lucide.createIcons();
}

/* ---------- Bulk selectie ---------- */

function toggleSelectDocument(docId) {
  if (state.selectedIds.has(docId)) state.selectedIds.delete(docId);
  else state.selectedIds.add(docId);
  updateBulkActionBar();
  renderDocuments();
}

function toggleMasterSelect(checked) {
  const visibleDocs = getVisibleDocuments();
  if (checked) visibleDocs.forEach(d => state.selectedIds.add(d.id));
  else visibleDocs.forEach(d => state.selectedIds.delete(d.id));
  updateBulkActionBar();
  renderDocuments();
}

function selectAllVisible() {
  const visibleDocs = getVisibleDocuments();
  visibleDocs.forEach(d => state.selectedIds.add(d.id));
  updateBulkActionBar();
  renderDocuments();
  showToast(`${visibleDocs.length} zichtbare documenten geselecteerd.`, "info");
}

function clearSelection() {
  state.selectedIds.clear();
  updateBulkActionBar();
  renderDocuments();
}

function updateBulkActionBar() {
  const bar = document.getElementById("bulkActionBar");
  if (!bar) return;
  const count = state.selectedIds.size;

  if (count > 0) {
    bar.classList.remove("translate-y-28", "opacity-0", "pointer-events-none");
    bar.classList.add("translate-y-0", "opacity-100", "pointer-events-auto");

    let totalSize = 0;
    state.selectedIds.forEach(id => {
      const doc = pdfDocuments.find(d => d.id === id);
      if (doc) totalSize += doc.sizeMB;
    });

    const badge = document.getElementById("selectedCountBadge");
    const text = document.getElementById("selectedCountText");
    const sizeEl = document.getElementById("selectedTotalSize");
    if (badge) badge.textContent = count;
    if (text)
      text.textContent =
        count === 1
          ? "1 bestand geselecteerd"
          : `${count} bestanden geselecteerd`;
    if (sizeEl) sizeEl.textContent = `Totale omvang: ${totalSize.toFixed(1)} MB`;
  } else {
    bar.classList.add("translate-y-28", "opacity-0", "pointer-events-none");
    bar.classList.remove("translate-y-0", "opacity-100", "pointer-events-auto");
  }
}

/* ---------- PDF generatie (demo) ---------- */

function sanitizePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, char => {
      const map = {
        "\u00eb": "e",
        "\u00e9": "e",
        "\u00e8": "e",
        "\u00ef": "i",
        "\u00f6": "o",
        "\u00fc": "u",
        "\u20ac": "EUR",
        "\u2014": "-",
        "\u2013": "-"
      };
      return map[char] || " ";
    })
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapTextLines(text, maxChars = 78) {
  const words = String(text).split(" ");
  const lines = [];
  let currentLine = "";
  words.forEach(word => {
    if ((currentLine + " " + word).trim().length <= maxChars) {
      currentLine = (currentLine + " " + word).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  });
  if (currentLine) lines.push(currentLine);
  return lines;
}

function createValidPdfBlob(title, subtitle, bodyLines) {
  let streamCommands = [
    "BT",
    "/F2 18 Tf",
    "50 770 Td",
    `(${sanitizePdfText(title)}) Tj`,
    "/F1 10 Tf",
    "0 -22 Td",
    `(${sanitizePdfText(subtitle)}) Tj`,
    "0 -18 Td",
    "__________________________________________________________________________ Tj",
    "0 -24 Td",
    "/F1 11 Tf"
  ];

  bodyLines.forEach(line => {
    if (line === "") streamCommands.push("0 -14 Td");
    else {
      streamCommands.push(`(${sanitizePdfText(line)}) Tj`);
      streamCommands.push("0 -16 Td");
    }
  });
  streamCommands.push("ET");
  const streamData = streamCommands.join("\n");

  const objects = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n"
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream\nendobj\n`
  );
  objects.push(
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );

  let pdfContent = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach(obj => {
    offsets.push(pdfContent.length);
    pdfContent += obj;
  });

  const xrefPosition = pdfContent.length;
  pdfContent += `xref\n0 ${objects.length + 1}\n`;
  pdfContent += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdfContent += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdfContent += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPosition}\n%%EOF`;

  return new Blob([pdfContent], { type: "application/pdf" });
}

function triggerFileDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadSinglePdf(docId) {
  const doc = pdfDocuments.find(d => d.id === docId);
  if (!doc) return;

  // Als er een echte fileUrl is, download die
  if (doc.fileUrl) {
    const a = document.createElement("a");
    a.href = doc.fileUrl;
    // Forceer download met nette bestandsnaam
    const urlName = doc.fileUrl.split("/").pop() || "download";
    a.download = urlName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    doc.downloads = (doc.downloads || 0) + 1;
    showToast(`"${doc.title}" wordt gedownload...`, "success");
    return;
  }

  doc.downloads += 1;

  const bodyLines = [
    `Documentcode: ${doc.code}   |   Versie: ${doc.version}   |   Datum: ${formatDateNL(
      doc.date
    )}`,
    `Categorie: ${doc.category}   |   Omvang: ${doc.sizeMB.toFixed(1)} MB (${
      doc.pages
    } pagina's)`,
    `Auteur: ${doc.author}`,
    "",
    "SAMENVATTING:",
    ...wrapTextLines(doc.description, 80),
    "",
    "INHOUDSOPGAVE:",
    ...doc.toc.map(item => `  - ${item}`),
    "",
    "TREFWOORDEN:",
    `  ${doc.tags.map(t => "#" + t).join(", ")}`,
    "",
    "--------------------------------------------------------------------------",
    "Gegenereerd door Leo Crucis — Documentenarchief"
  ];

  const blob = createValidPdfBlob(
    doc.title,
    `Leo Crucis Archief Exemplaar (${doc.code})`,
    bodyLines
  );

  const safeFilename =
    doc.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") + ".pdf";

  triggerFileDownload(blob, safeFilename);
  showToast(`"${doc.title}" wordt gedownload...`, "success");
}

function downloadSelectedBundle() {
  if (state.selectedIds.size === 0) return;

  const selectedDocs = pdfDocuments.filter(d => state.selectedIds.has(d.id) && getDocType(d) === "pdf");
  if (selectedDocs.length === 0) {
    showToast("Selecteer minstens één PDF (HTML-applets horen niet in de PDF-bundel).", "info");
    return;
  }
  const totalPages = selectedDocs.reduce((sum, d) => sum + d.pages, 0);
  const totalSize = selectedDocs.reduce((sum, d) => sum + d.sizeMB, 0);

  const bodyLines = [
    `Aantal gebundelde documenten: ${selectedDocs.length}`,
    `Gecombineerde omvang: ${totalSize.toFixed(
      1
    )} MB   |   Totaal aantal pagina's: ${totalPages}`,
    `Exportdatum: ${new Date().toLocaleDateString("nl-NL")}`,
    "",
    "OVERZICHT VAN GESELECTEERDE DOCUMENTEN:",
    ""
  ];

  selectedDocs.forEach((doc, index) => {
    doc.downloads += 1;
    bodyLines.push(`${index + 1}. [${doc.code}] ${doc.title}`);
    bodyLines.push(
      `    Categorie: ${doc.category} | Versie: ${doc.version} | ${doc.sizeMB.toFixed(
        1
      )} MB (${doc.pages} pag.)`
    );
    bodyLines.push("");
  });

  bodyLines.push("--------------------------------------------------------------------------");
  bodyLines.push("Leo Crucis Bulk-Archief Export");

  const blob = createValidPdfBlob(
    "Leo Crucis — Geselecteerde Documentenbundel",
    `Verzameloverzicht van ${selectedDocs.length} geselecteerde PDF-bestanden`,
    bodyLines
  );

  triggerFileDownload(
    blob,
    `Leo-Crucis-Bundel-${selectedDocs.length}-bestanden.pdf`
  );
  showToast(
    `Bundel met ${selectedDocs.length} PDF's succesvol gedownload!`,
    "success"
  );
}

/* ---------- Helpers ---------- */

function formatDateNL(isoDate) {
  const months = [
    "jan",
    "feb",
    "mrt",
    "apr",
    "mei",
    "jun",
    "jul",
    "aug",
    "sep",
    "okt",
    "nov",
    "dec"
  ];
  // Accepteer YYYY-MM-DD (voorkeur) of DD-MM-YYYY
  const parts = String(isoDate || "").split("-");
  let year, month, day;
  if (parts.length === 3 && parts[0].length === 4) {
    year = parts[0];
    month = parts[1];
    day = parts[2];
  } else if (parts.length === 3) {
    day = parts[0];
    month = parts[1];
    year = parts[2];
  } else {
    return isoDate || "";
  }
  const m = months[parseInt(month, 10) - 1] || "?";
  return `${parseInt(day, 10)} ${m} ${year}`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  const icon = type === "success" ? "check-circle-2" : "info";
  const accent = type === "success" ? "text-emerald-400" : "text-lc-gold";

  toast.className =
    "pointer-events-auto flex items-center gap-3 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-xl border border-slate-700/80 transition-all duration-300 translate-x-4 opacity-0";
  toast.innerHTML = `
    <i data-lucide="${icon}" class="w-4 h-4 ${accent} shrink-0"></i>
    <span class="max-w-xs truncate">${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  requestAnimationFrame(() => {
    toast.classList.remove("translate-x-4", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-x-4");
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

function setupKeyboardShortcuts() {
  const searchInput = document.getElementById("searchInput");
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      state.searchQuery = e.target.value;
      state.page = 1;
      const clearSearchBtn = document.getElementById("clearSearchBtn");
      if (clearSearchBtn) {
        if (state.searchQuery.length > 0) clearSearchBtn.classList.remove("hidden");
        else clearSearchBtn.classList.add("hidden");
      }
      renderDocuments();
    });
  }
}
