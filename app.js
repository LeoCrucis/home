/**
 * Leo Crucis Documentenbibliotheek — Applicatielogica
 * Afhankelijk van documents.js (pdfDocuments, CATEGORIES, CATEGORY_ICONS)
 */

let state = {
  searchQuery: "",
  selectedCategory: "Alle bestanden",
  selectedTag: null,
  sortBy: "popular",
  viewMode: "grid",
  selectedIds: new Set(),
  activeModalDocId: null
};


function isHtmlDoc(doc) {
  return doc && (doc.type === "html" || (doc.fileUrl && doc.fileUrl.toLowerCase().endsWith(".html")));
}


const appletState = {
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
  appletState.searchQuery = value || "";
  const clearBtn = document.getElementById("clearAppletSearchBtn");
  if (clearBtn) {
    if (appletState.searchQuery.trim()) clearBtn.classList.remove("hidden");
    else clearBtn.classList.add("hidden");
  }
  renderAppletsPage();
}

function clearAppletSearch() {
  appletState.searchQuery = "";
  const input = document.getElementById("appletSearchInput");
  if (input) input.value = "";
  const clearBtn = document.getElementById("clearAppletSearchBtn");
  if (clearBtn) clearBtn.classList.add("hidden");
  renderAppletsPage();
}

function selectAppletTag(tag) {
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
    const inTags = (applet.tags || []).some(t => t.toLowerCase().includes(q));
    return inTitle || inDesc || inTags;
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

  const list = getFilteredApplets();
  if (countEl) countEl.textContent = String(list.length);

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
  renderCategories();
  renderPopularTags();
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

    if (q.length > 0) {
      const inTitle = doc.title.toLowerCase().includes(q);
      const inDesc = doc.description.toLowerCase().includes(q);
      const inCat = doc.category.toLowerCase().includes(q);
      const inCode = doc.code.toLowerCase().includes(q);
      const inTags = doc.tags.some(t => t.toLowerCase().includes(q));
      return inTitle || inDesc || inCat || inCode || inTags;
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
      const iconName = CATEGORY_ICONS[cat] || "file-text";

      return `
        <button
          onclick="selectCategory('${cat.replace(/'/g, "\\'")}')"
          class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            isActive
              ? "bg-lc-maroon text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }"
        >
          <span class="flex items-center gap-2.5 truncate">
            <i data-lucide="${iconName}" class="w-4 h-4 shrink-0 ${
              isActive ? "text-lc-gold" : "text-slate-400"
            }"></i>
            <span class="truncate">${cat}</span>
          </span>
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

function renderPopularTags() {
  const container = document.getElementById("popularTagsContainer");
  if (!container) return;

  const tagCounts = {};
  pdfDocuments.forEach(doc => {
    doc.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(e => e[0]);

  container.innerHTML = topTags
    .map(tag => {
      const isSelected = state.selectedTag === tag;
      return `
        <button
          onclick="selectTag('${tag}')"
          class="px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
            isSelected
              ? "bg-lc-maroon text-white border-lc-maroon shadow-2xs"
              : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
          }"
        >#${tag}</button>
      `;
    })
    .join("");

  const resetBtn = document.getElementById("resetTagBtn");
  if (resetBtn) {
    if (state.selectedTag) resetBtn.classList.remove("hidden");
    else resetBtn.classList.add("hidden");
  }
}

function renderDocuments() {
  const docs = getFilteredDocuments();
  const gridContainer = document.getElementById("gridContainer");
  const listContainer = document.getElementById("listContainer");
  const listTableBody = document.getElementById("listTableBody");
  const emptyState = document.getElementById("emptyState");

  const resultCount = document.getElementById("resultCount");
  if (resultCount) resultCount.textContent = docs.length;

  const filterNotes = [];
  if (state.selectedCategory !== "Alle bestanden")
    filterNotes.push(`in "${state.selectedCategory}"`);
  if (state.selectedTag) filterNotes.push(`met tag #${state.selectedTag}`);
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
                    <span class="text-[9px] font-extrabold tracking-wider">${isHtmlDoc(doc) ? "HTML" : "PDF"}</span>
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

              <h3 onclick="openPreviewModal('${doc.id}')" class="text-base font-bold text-slate-900 group-hover:text-lc-maroon transition-colors leading-snug mb-2 cursor-pointer line-clamp-2">
                ${escapeHtml(doc.title)}
              </h3>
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
                <button onclick="openPreviewModal('${doc.id}')"
                  class="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer"
                  title="Details">
                  <i data-lucide="eye" class="w-4 h-4"></i>
                </button>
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
                  ${isHtmlDoc(doc) ? "HTML" : "PDF"}
                </div>
                <div class="min-w-0">
                  <button onclick="openPreviewModal('${doc.id}')" class="font-semibold text-slate-900 hover:text-lc-maroon text-left line-clamp-1 cursor-pointer">
                    ${escapeHtml(doc.title)}
                  </button>
                  <p class="text-xs text-slate-500 line-clamp-1 max-w-md">${escapeHtml(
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
                <button onclick="openPreviewModal('${doc.id}')"
                  class="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
                  title="Details">
                  <i data-lucide="eye" class="w-4 h-4"></i>
                </button>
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
                  <span class="hidden sm:inline">${isHtmlDoc(doc) ? "HTML" : "PDF"}</span>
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
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  if (searchInput) searchInput.value = "";
  state.searchQuery = "";
  if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
  if (searchInput) searchInput.focus();
  renderDocuments();
}

function selectCategory(category) {
  state.selectedCategory = category;
  renderCategories();
  renderDocuments();
  if (window.innerWidth < 1024) {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.add("hidden");
  }
}

function selectTag(tag) {
  state.selectedTag = state.selectedTag === tag ? null : tag;
  renderPopularTags();
  renderDocuments();
}

function handleSortChange(value) {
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

function resetAllFilters() {
  state.searchQuery = "";
  state.selectedCategory = "Alle bestanden";
  state.selectedTag = null;
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  if (searchInput) searchInput.value = "";
  if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
  renderCategories();
  renderPopularTags();
  renderDocuments();
  if (window.lucide) lucide.createIcons();
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.classList.toggle("hidden");
}

/* ---------- Bulk selectie ---------- */

function toggleSelectDocument(docId) {
  if (state.selectedIds.has(docId)) state.selectedIds.delete(docId);
  else state.selectedIds.add(docId);
  updateBulkActionBar();
  renderDocuments();
  if (state.activeModalDocId === docId) updateModalSelectButton(docId);
}

function toggleMasterSelect(checked) {
  const visibleDocs = getFilteredDocuments();
  if (checked) visibleDocs.forEach(d => state.selectedIds.add(d.id));
  else visibleDocs.forEach(d => state.selectedIds.delete(d.id));
  updateBulkActionBar();
  renderDocuments();
}

function selectAllVisible() {
  const visibleDocs = getFilteredDocuments();
  visibleDocs.forEach(d => state.selectedIds.add(d.id));
  updateBulkActionBar();
  renderDocuments();
  showToast(`${visibleDocs.length} zichtbare documenten geselecteerd.`, "info");
}

function clearSelection() {
  state.selectedIds.clear();
  updateBulkActionBar();
  renderDocuments();
  if (state.activeModalDocId) updateModalSelectButton(state.activeModalDocId);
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

/* ---------- Preview modal ---------- */

function openPreviewModal(docId) {
  const doc = pdfDocuments.find(d => d.id === docId);
  if (!doc) return;

  state.activeModalDocId = docId;

  setText("modalTitle", doc.title);
  setText("modalSubtitle", `${doc.category} • Versie ${doc.version}`);
  setText("previewDocCode", doc.code);
  setText("previewCategoryPill", doc.category);
  setText("previewPageTitle", doc.title);
  setText("previewPageDesc", doc.description);
  setText("previewAuthor", `Auteur: ${doc.author}`);
  setText("previewTotalPages", String(doc.pages));

  const tocList = document.getElementById("previewTocList");
  if (tocList) {
    tocList.innerHTML = doc.toc
      .map(
        (item, idx) => `
      <li class="flex items-center justify-between gap-2 border-b border-slate-200/50 pb-1 last:border-0">
        <span class="truncate">${escapeHtml(item)}</span>
        <span class="text-[10px] font-mono text-slate-400 shrink-0">p. ${Math.max(
          1,
          Math.floor((idx / doc.toc.length) * doc.pages) + 1
        )}</span>
      </li>`
      )
      .join("");
  }

  setText("modalFullDesc", doc.description);
  setText("modalSize", `${doc.sizeMB.toFixed(1)} MB`);
  setText("modalPages", isHtmlDoc(doc) ? "Interactieve applet" : `${doc.pages} pagina's`);
  setText("modalDate", formatDateNL(doc.date));
  setText("modalVersion", doc.version);
  setText(
    "modalDownloads",
    `${doc.downloads.toLocaleString("nl-NL")}x`
  );

  const tagsEl = document.getElementById("modalTags");
  if (tagsEl) {
    tagsEl.innerHTML = doc.tags
      .map(
        tag =>
          `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">#${tag}</span>`
      )
      .join("");
  }

  const downloadBtn = document.getElementById("modalDownloadBtn");
  if (downloadBtn) {
    downloadBtn.onclick = () => downloadSinglePdf(doc.id);
    const span = downloadBtn.querySelector("span");
    if (span) span.textContent = isHtmlDoc(doc) ? "Download HTML Bestand" : "Download PDF Bestand";
  }

  // Extra "Openen" knop in modal voor HTML-applets
  let openBtn = document.getElementById("modalOpenAppletBtn");
  if (isHtmlDoc(doc)) {
    if (!openBtn && downloadBtn && downloadBtn.parentElement) {
      openBtn = document.createElement("button");
      openBtn.id = "modalOpenAppletBtn";
      openBtn.className = "w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer mb-2";
      openBtn.innerHTML = '<i data-lucide="external-link" class="w-4 h-4"></i><span>Openen in nieuw tabblad</span>';
      downloadBtn.parentElement.insertBefore(openBtn, downloadBtn);
    }
    if (openBtn) {
      openBtn.classList.remove("hidden");
      openBtn.onclick = () => openAppletInNewTab(doc.id);
    }
  } else if (openBtn) {
    openBtn.classList.add("hidden");
  }

  updateModalSelectButton(doc.id);

  const modal = document.getElementById("previewModal");
  if (modal) modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (window.lucide) lucide.createIcons();
}

function updateModalSelectButton(docId) {
  const btn = document.getElementById("modalToggleSelectBtn");
  if (!btn) return;
  const isSelected = state.selectedIds.has(docId);
  btn.onclick = () => toggleSelectDocument(docId);

  if (isSelected) {
    btn.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-lc-maroon"></i><span class="text-lc-maroon font-semibold">Geselecteerd in bundel</span>`;
    btn.className =
      "w-full py-2.5 px-4 rounded-xl bg-red-50 border border-red-200 text-lc-maroon font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer";
  } else {
    btn.innerHTML = `<i data-lucide="plus-circle" class="w-4 h-4"></i><span>Toevoegen aan bulkselectie</span>`;
    btn.className =
      "w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer";
  }
  if (window.lucide) lucide.createIcons();
}

function closePreviewModal() {
  const modal = document.getElementById("previewModal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
  state.activeModalDocId = null;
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
    if (state.activeModalDocId === doc.id) {
      setText("modalDownloads", `${doc.downloads.toLocaleString("nl-NL")}x`);
    }
    showToast(`"${doc.title}" wordt gedownload...`, "success");
    return;
  }

  doc.downloads += 1;
  if (state.activeModalDocId === doc.id) {
    setText(
      "modalDownloads",
      `${doc.downloads.toLocaleString("nl-NL")}x`
    );
  }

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

  const selectedDocs = pdfDocuments.filter(d => state.selectedIds.has(d.id) && !isHtmlDoc(d));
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
    if (e.key === "Escape" && state.activeModalDocId) {
      closePreviewModal();
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      state.searchQuery = e.target.value;
      const clearSearchBtn = document.getElementById("clearSearchBtn");
      if (clearSearchBtn) {
        if (state.searchQuery.length > 0) clearSearchBtn.classList.remove("hidden");
        else clearSearchBtn.classList.add("hidden");
      }
      renderDocuments();
    });
  }
}
