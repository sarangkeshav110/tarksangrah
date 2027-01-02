// Interactive Sutra Codex & Reference Drawer (v2.0 — Sanskrit-First + Padaccheda + Glass UI)

(function () {
  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function annotate(str) {
    if (str == null) return "";
    if (window.NYAYA_GLOSSARY && typeof window.NYAYA_GLOSSARY.annotate === "function") {
      return window.NYAYA_GLOSSARY.annotate(String(str));
    }
    return esc(str);
  }

  let activeTab = "sutras";
  let searchQuery = "";
  let realmFilter = "all";
  let focusedSutraId = null;
  let activeGunaId = "rupa";
  let activeAtlasId = "ontology";

  function getDrawerElements() {
    return {
      overlay: document.getElementById("codex-overlay"),
      drawer: document.getElementById("codex-drawer"),
      body: document.getElementById("codex-body")
    };
  }

  function toDevNum(n) {
    const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return String(n).replace(/\d/g, d => digits[Number(d)]);
  }

  function getFilteredSutras() {
    const sutras = window.NYAYA_SUTRAS || [];
    const q = searchQuery.trim().toLowerCase();
    return sutras.filter(s => {
      if (realmFilter !== "all" && s.realmId !== realmFilter) return false;
      if (!q) return true;
      const hay = [
        s.id, toDevNum(s.id),
        s.label, s.iastTitle, s.englishTitle, s.sanskrit,
        s.translation, s.perspective,
        ...(s.perspectivePoints || [])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  function getPrakaranaTitle(id) {
    const n = Number(id);
    if (n === 0) return "मङ्गलाचरणम्";
    if (n >= 1 && n <= 8) return "उद्देशप्रकरणम्";
    if (n >= 9 && n <= 18) return "द्रव्यलक्षणप्रकरणम्";
    if (n >= 19 && n <= 33) return "गुणलक्षणप्रकरणम्";
    if (n >= 34 && n <= 54) return "बुद्धि-प्रमाणखण्डम्";
    if (n >= 55 && n <= 64) return "अवशिष्टगुणनिरूपणम्";
    if (n >= 65 && n <= 71) return "कर्मादिलक्षणप्रकरणम्";
    return "";
  }

  const BOOK_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a4 4 0 0 1 3 1.4A4 4 0 0 1 15 4h7v15h-7a3 3 0 0 0-3 2 3 3 0 0 0-3-2H2z"/><line x1="12" y1="5.4" x2="12" y2="21"/></svg>`;

  function renderSutraCardsHTML(filtered) {
    const total = (window.NYAYA_SUTRAS || []).length;
    if (filtered.length === 0) {
      return `<div class="empty-state">No sūtras match “${esc(searchQuery)}”. Try “द्रव्य”, “dravatva”, “vyāpti”, or “22”.</div>`;
    }
    let lastPrak = null;
    const itemsHTML = filtered.map(s => {
      const isHighlight = focusedSutraId === s.id;
      const prakDev = getPrakaranaTitle(s.id);
      let headerHTML = "";
      if (prakDev && prakDev !== lastPrak) {
        headerHTML = `<div class="codex-prak-break">${esc(prakDev)}</div>`;
        lastPrak = prakDev;
      }
      return `${headerHTML}
            <article class="sutra-card sutra-card-minimal ${isHighlight ? 'sutra-focused' : ''}" id="codex-sutra-${s.id}">
              <div class="sutra-sanskrit-block sutra-minimal-text">${esc(s.sanskrit).replace(/\n/g, "<br>")}</div>
              <button type="button" class="sutra-book-btn" data-jump-study-sutra="${s.id}" title="Open in Study Room" aria-label="Open in Study Room">${BOOK_ICON_SVG}</button>
            </article>
          `;
    }).join("");
    return `
      <div class="codex-count">${filtered.length} / ${total}</div>
      <div class="sutra-list">
        ${itemsHTML}
      </div>
    `;
  }

  function renderSutrasTab() {
    const sutras = window.NYAYA_SUTRAS || [];
    const countFor = (rid) => rid === "all" ? sutras.length : sutras.filter(s => s.realmId === rid).length;
    const filters = [
      { id: "all", label: `सर्वम् (${countFor("all")})` },
      { id: "realm1", label: `पदार्थ (${countFor("realm1")})` },
      { id: "realm2", label: `द्रव्य (${countFor("realm2")})` },
      { id: "realm3", label: `गुण (${countFor("realm3")})` },
      { id: "realm4", label: `प्रमाण (${countFor("realm4")})` },
      { id: "realm5", label: `अनुमान (${countFor("realm5")})` },
      { id: "realm6", label: `अभाव (${countFor("realm6")})` }
    ];

    const filtered = getFilteredSutras();
    return `
      <div class="codex-controls">
        <div class="codex-search-wrap">
          <span class="search-icon">⌕</span>
          <input type="search" id="codex-search-input" class="codex-search"
                 placeholder="Search संस्कृतम्, IAST, Sūtra #, or English…"
                 value="${esc(searchQuery)}" />
        </div>
        <div class="codex-filter-row">
          ${filters.map(f => `
            <button type="button" class="filter-pill ${realmFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
              ${esc(f.label)}
            </button>
          `).join("")}
        </div>
      </div>
      <div id="codex-sutra-results">${renderSutraCardsHTML(filtered)}</div>
    `;
  }

  function renderTreeTab() {
    const padarthas = window.NYAYA_KNOWLEDGE.padarthas;
    return `
      <div class="codex-section-intro codex-intro-stacked">
        <div class="dev-primary" style="font-size:1.18rem;font-weight:700;">सप्तपदार्थाः</div>
        <div class="codex-intro-sub eng-helper">Every knowable object (<span class="dev-primary">प्रमेयम्</span>) in <span class="dev-primary">न्याय-वैशेषिक</span> falls under one of these seven categories.</div>
      </div>
      <div class="padartha-tree">
        ${padarthas.map((p, idx) => `
          <div class="tree-card" style="--node-accent: ${p.color}">
            <div class="tree-card-head">
              <div class="tree-num">${toDevNum(idx + 1)}</div>
              <div class="tree-titles">
                <div class="tree-dev">${esc(p.devanagari)}</div>
                <h4><span class="tree-eng eng-helper">${esc(p.english)}</span></h4>
              </div>
              <span class="tree-count">${esc(p.count)}</span>
            </div>
            <p class="tree-summary eng-helper">${annotate(p.summary)}</p>
            <div class="tree-children">
              ${p.children.map(ch => `<span class="tree-leaf dev-primary">${esc(ch)}</span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderVrttiTab() {
    const dravyas = window.NYAYA_KNOWLEDGE.dravyas;
    const gunas = window.NYAYA_KNOWLEDGE.gunas;
    const active = gunas.find(g => g.id === activeGunaId) || gunas[0];

    return `
      <div class="codex-section-intro codex-intro-stacked">
        <div class="dev-primary" style="font-size:1.14rem;font-weight:700;">चतुर्विंशतिगुणानां नवद्रव्यवृत्तिः</div>
        <div class="codex-intro-sub eng-helper">Click any quality row to inspect its subtypes &amp; exact <span class="dev-primary">द्रव्य</span> loci.</div>
      </div>

      <div class="vrtti-spotlight">
        <div class="spot-head">
          <strong class="dev-primary" style="font-size:1.25rem;">${esc(active.devanagari)}</strong>
          <span class="eng-helper">(${esc(active.english)})</span>
          <span class="sutra-badge sutra-badge-dev">सूत्रम् ${toDevNum(active.sutraId)}</span>
        </div>
        <div class="spot-meta eng-helper"><strong>Kinds:</strong> ${annotate(active.kinds)}</div>
        <p class="spot-detail eng-helper">${annotate(active.detail)}</p>
      </div>

      <div class="vrtti-table-wrap">
        <table class="vrtti-table">
          <thead>
            <tr>
              <th>#</th>
              <th>गुणः</th>
              ${dravyas.map(d => `<th title="${esc(d.devanagari)} (${esc(d.english)})">${esc(d.devanagari.slice(0, 3))}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${gunas.map((g, i) => `
              <tr class="${g.id === active.id ? 'row-active' : ''}" data-guna-row="${g.id}">
                <td class="num-col">${toDevNum(i + 1)}</td>
                <td class="guna-col">
                  <strong class="dev-primary" style="font-size:0.98rem;">${esc(g.devanagari)}</strong>
                  <span class="guna-sub eng-helper">${esc(g.english)}</span>
                </td>
                ${dravyas.map(d => {
                  const has = g.vrtti.includes(d.id);
                  return `<td class="cell-dot ${has ? 'has-vrtti' : ''}">${has ? '●' : '·'}</td>`;
                }).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderLogicTab() {
    const dosas = window.NYAYA_KNOWLEDGE.laksanaDosas;
    const sannikarsas = window.NYAYA_KNOWLEDGE.sannikarsas;

    return `
      <div class="codex-section-intro codex-intro-stacked">
        <div class="dev-primary" style="font-size:1.14rem;font-weight:700;">लक्षणदोषाः (३)</div>
        <div class="codex-intro-sub eng-helper">Three Defects of a Definition (<span class="dev-primary">सूत्रम् १९</span>)</div>
      </div>

      <div class="codex-maxim-card">
        <div class="codex-maxim-skt dev-primary">एतद् दूषणत्रयरहितं लक्षणं स्यात्।</div>
        <div class="codex-maxim-guj">(લક્ષણના ત્રણ દોષો — લક્ષણનું લક્ષણ)</div>
      </div>

      <div class="ref-card-stack">
        ${dosas.map(d => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="ref-dev">${esc(d.devanagari)}</span>
              <span class="eng-helper">(${esc(d.english)})</span>
            </div>
            <div class="ref-formula dev-primary" style="font-style:normal;font-size:1rem;">${esc(d.formula)}</div>
            <p class="eng-helper">${annotate(d.meaning)}</p>
            <p class="ref-ex eng-helper"><strong>उदाहरणम्:</strong> <span class="dev-primary" style="font-size:0.98rem;">${esc(d.example)}</span></p>
          </div>
        `).join("")}
      </div>

      <div class="codex-section-intro codex-intro-stacked" style="margin-top: 1.45rem;">
        <div class="dev-primary" style="font-size:1.14rem;font-weight:700;">षड्विधः सन्निकर्षः</div>
        <div class="codex-intro-sub eng-helper">Six Sense-Object Contacts (<span class="dev-primary">सूत्रम् ३९</span>)</div>
      </div>

      <div class="codex-maxim-card">
        <div class="codex-maxim-skt dev-primary">यो गुणो यदिन्द्रियग्राह्यस्तदभावस्तदिन्द्रियग्राह्यः।</div>
        <div class="codex-maxim-sub dev-primary">यो गुणो येन इन्द्रियेण गृह्यते, तस्य अभावः अपि तेन इन्द्रियेण गृह्यते।</div>
      </div>

      <div class="ref-card-stack">
        ${sannikarsas.map((sn, i) => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="sutra-badge sutra-badge-dev">${toDevNum(i + 1)}</span>
              <span class="ref-dev">${esc(sn.devanagari)}</span>
            </div>
            <div class="ref-formula eng-helper">${esc(sn.english)} · <strong>Grasps:</strong> ${annotate(sn.targets)}</div>
            <div class="chain-steps mini-chain">
              ${sn.chain.map((step, k) => `<span class="chain-chip">${annotate(step)}</span>${k < sn.chain.length - 1 ? '<span class="chain-arrow">→</span>' : ''}`).join("")}
            </div>
            <p class="ref-ex eng-helper"><strong>उदाहरणम्:</strong> ${annotate(sn.example)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderFallaciesTab() {
    const hetvabhasas = window.NYAYA_KNOWLEDGE.hetvabhasas;
    return `
      <div class="codex-section-intro codex-intro-stacked">
        <div class="dev-primary" style="font-size:1.14rem;font-weight:700;">पञ्च हेत्वाभासाः (सूत्रम् ४६)</div>
        <div class="codex-intro-sub eng-helper">The five fallacies of inference obstructing valid <span class="dev-primary">अनुमितिः</span>.</div>
      </div>
      <div class="ref-card-stack">
        ${hetvabhasas.map((h, i) => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="sutra-badge sutra-badge-dev">${toDevNum(i + 1)}</span>
              <span class="ref-dev">${esc(h.devanagari)}</span>
            </div>
            <p class="eng-helper">${annotate(h.summary)}</p>
            <ul class="fallacy-sublist eng-helper">
              ${h.subtypes.map(st => `<li><strong class="dev-primary" style="font-size:0.96rem;">${esc(st.name)}:</strong> ${annotate(st.example)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderAtlasTab() {
    const metas = (window.NYAYA_DIAGRAM_META || []).slice().sort((a, b) => (a.num || 0) - (b.num || 0));
    if (!metas.length) {
      return `<div class="empty-state">Visual Atlas diagrams are loading…</div>`;
    }
    const active = metas.find(m => m.id === activeAtlasId) || metas[0];
    activeAtlasId = active.id;

    return `
      <div class="codex-section-intro">
        <strong class="dev-primary" style="font-size:1.05rem;">चित्रकोषः · Interactive Visual Atlas (8)</strong>
        <span class="eng-helper"> — Click any concept diagram below to explore Tarkasaṃgraha visually.</span>
      </div>

      <div class="codex-atlas-selector" role="tablist" aria-label="Visual Diagrams">
        ${metas.map(m => `
          <button type="button" class="atlas-pill ${m.id === active.id ? 'active' : ''}" data-atlas-id="${esc(m.id)}">
            <span class="atlas-pill-num">${esc(m.num)}</span>
            <span class="atlas-pill-text">${esc(m.dev.split('·')[0].split('—')[0].trim())}</span>
          </button>
        `).join("")}
      </div>

      <div class="codex-atlas-meta">
        <div class="codex-atlas-meta-top">
          <div>
            <div class="dev-primary" style="font-size:1.12rem;">${esc(active.dev)}</div>
            <div class="codex-atlas-title">${esc(active.title)}</div>
          </div>
          <span class="sutra-badge">Sūtras ${(active.sutraIds || []).join(", ")}</span>
        </div>
        <p class="codex-atlas-summary eng-helper">${esc(active.summary)}</p>
      </div>

      <div id="codex-atlas-stage" class="codex-atlas-stage"></div>
    `;
  }

  function bindStudyJumpButtons(root) {
    if (!root) return;
    root.querySelectorAll("[data-jump-study-sutra]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sutraId = Number(btn.dataset.jumpStudySutra);
        if (window.NYAYA_CODEX && typeof window.NYAYA_CODEX.close === "function") {
          window.NYAYA_CODEX.close();
        }
        if (typeof window.NYAYA_OPEN_STUDY_SUTRA === "function") {
          window.NYAYA_OPEN_STUDY_SUTRA(sutraId);
        }
      });
    });
  }

  function render() {
    const { body } = getDrawerElements();
    if (!body) return;

    document.querySelectorAll(".codex-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === activeTab);
    });

    if (activeTab === "sutras") body.innerHTML = renderSutrasTab();
    else if (activeTab === "tree") body.innerHTML = renderTreeTab();
    else if (activeTab === "vrtti") body.innerHTML = renderVrttiTab();
    else if (activeTab === "logic") body.innerHTML = renderLogicTab();
    else if (activeTab === "fallacies") body.innerHTML = renderFallaciesTab();
    else if (activeTab === "atlas") body.innerHTML = renderAtlasTab();

    bindStudyJumpButtons(body);

    // Smooth decoupled search (never loses input focus!)
    const searchInput = document.getElementById("codex-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        focusedSutraId = null;
        const resultsEl = document.getElementById("codex-sutra-results");
        if (resultsEl) {
          resultsEl.innerHTML = renderSutraCardsHTML(getFilteredSutras());
          bindStudyJumpButtons(resultsEl);
        }
      });
    }

    body.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        realmFilter = btn.dataset.filter;
        focusedSutraId = null;
        render();
      });
    });

    body.querySelectorAll("[data-guna-row]").forEach(row => {
      row.addEventListener("click", () => {
        activeGunaId = row.dataset.gunaRow;
        render();
      });
    });

    body.querySelectorAll("[data-atlas-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeAtlasId = btn.dataset.atlasId;
        render();
      });
    });

    if (activeTab === "atlas" && window.NYAYA_DIAGRAMS) {
      const stage = document.getElementById("codex-atlas-stage");
      const fn = window.NYAYA_DIAGRAMS[activeAtlasId];
      if (stage && typeof fn === "function") fn(stage);
    }

    if (activeTab === "sutras" && focusedSutraId !== null) {
      const target = document.getElementById(`codex-sutra-${focusedSutraId}`);
      if (target && typeof target.scrollIntoView === "function") {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      }
    }
  }

  window.NYAYA_CODEX = {
    init() {
      const { overlay } = getDrawerElements();
      const closeBtn = document.getElementById("btn-close-codex");
      if (closeBtn) closeBtn.addEventListener("click", () => this.close());
      if (overlay) {
        overlay.addEventListener("click", (e) => {
          if (e.target === overlay) this.close();
        });
      }
      document.querySelectorAll(".codex-tab").forEach(tab => {
        tab.addEventListener("click", () => {
          activeTab = tab.dataset.tab;
          focusedSutraId = null;
          render();
        });
      });
    },

    isOpen() {
      const { drawer } = getDrawerElements();
      return !!(drawer && drawer.classList.contains("open"));
    },

    open(tabName = null, sutraId = null, filterOverride = null) {
      const { overlay, drawer } = getDrawerElements();
      if (tabName) activeTab = tabName;
      if (filterOverride) {
        activeTab = "sutras";
        realmFilter = filterOverride === "padaccheda" ? "all" : filterOverride;
        searchQuery = "";
        focusedSutraId = null;
      } else if (sutraId !== null && sutraId !== undefined) {
        activeTab = "sutras";
        realmFilter = "all";
        searchQuery = "";
        focusedSutraId = Number(sutraId);
      }
      render();
      overlay.classList.add("open");
      drawer.classList.add("open");
      document.body.classList.add("drawer-open");
    },

    close() {
      const { overlay, drawer } = getDrawerElements();
      if (!overlay || !drawer) return;
      overlay.classList.remove("open");
      drawer.classList.remove("open");
      document.body.classList.remove("drawer-open");
    }
  };
})();
