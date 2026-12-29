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

  function getFilteredSutras() {
    const sutras = window.NYAYA_SUTRAS || [];
    const q = searchQuery.trim().toLowerCase();
    return sutras.filter(s => {
      if (realmFilter === "padaccheda" && !(window.NYAYA_PADACCHEDA && window.NYAYA_PADACCHEDA[s.id])) return false;
      if (realmFilter !== "all" && realmFilter !== "padaccheda" && s.realmId !== realmFilter) return false;
      if (!q) return true;
      const hay = [
        s.label, s.iastTitle, s.englishTitle, s.sanskrit,
        s.translation, s.perspective,
        ...(s.perspectivePoints || [])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  function renderSutraCardsHTML(filtered) {
    const total = (window.NYAYA_SUTRAS || []).length;
    if (filtered.length === 0) {
      return `<div class="empty-state">No sūtras match “${esc(searchQuery)}”. Try “द्रव्य”, “dravatva”, “vyāpti”, or “22”.</div>`;
    }
    return `
      <div class="codex-count">Showing ${filtered.length} of ${total} entries</div>
      <div class="sutra-list">
        ${filtered.map(s => {
          const isHighlight = focusedSutraId === s.id;
          const hasPad = window.NYAYA_PADACCHEDA_UI && window.NYAYA_PADACCHEDA_UI.hasData(s.id);
          return `
            <article class="sutra-card ${isHighlight ? 'sutra-focused' : ''}" id="codex-sutra-${s.id}">
              <div class="sutra-card-top">
                <span class="sutra-badge">${esc(s.label)}</span>
                <h4 class="sutra-title">
                  <span class="dev-primary" style="font-size:1rem;">${esc(s.devTitle || s.iastTitle)}</span>
                  <span class="sutra-eng-sub eng-helper"> — ${esc(s.englishTitle)}</span>
                </h4>
              </div>
              <div class="sutra-sanskrit-block">${esc(s.sanskrit).replace(/\n/g, "<br>")}</div>
              ${hasPad ? window.NYAYA_PADACCHEDA_UI.render(s.id) : ""}
              <p class="sutra-translation eng-helper"><strong>Translation:</strong> ${annotate(s.translation)}</p>
              ${s.perspective ? `<p class="sutra-perspective eng-helper"><strong>Nyāya Perspective:</strong> ${annotate(s.perspective)}</p>` : ""}
              ${s.perspectivePoints && s.perspectivePoints.length ? `
                <ul class="sutra-points eng-helper">
                  ${s.perspectivePoints.map(pt => `<li>${annotate(pt)}</li>`).join("")}
                </ul>
              ` : ""}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderSutrasTab() {
    const filters = [
      { id: "all", label: "सर्वम् · All (72)" },
      { id: "padaccheda", label: "पदच्छेदः · Word-Split (72)" },
      { id: "realm1", label: "I · पदार्थ" },
      { id: "realm2", label: "II · द्रव्य" },
      { id: "realm3", label: "III · गुण" },
      { id: "realm4", label: "IV · प्रमाण" },
      { id: "realm5", label: "V · अनुमान" },
      { id: "realm6", label: "VI · अभाव" }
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
      <div class="codex-section-intro">
        <strong class="dev-primary" style="font-size:1.05rem;">सप्तपदार्थाः</strong>
        <span class="iast-text"> · Sapta Padārthāḥ:</span>
        <span class="eng-helper"> Every knowable object (<em>prameya</em>) in Nyāya–Vaiśeṣika falls under one of these seven categories.</span>
      </div>
      <div class="padartha-tree">
        ${padarthas.map((p, idx) => `
          <div class="tree-card" style="--node-accent: ${p.color}">
            <div class="tree-card-head">
              <div class="tree-num">${idx + 1}</div>
              <div class="tree-titles">
                <div class="tree-dev">${esc(p.devanagari)}</div>
                <h4><span class="iast-text" style="font-style:normal;">${esc(p.name)}</span> <span class="tree-eng eng-helper">(${esc(p.english)})</span></h4>
              </div>
              <span class="tree-count">${esc(p.count)}</span>
            </div>
            <p class="tree-summary eng-helper">${esc(p.summary)}</p>
            <div class="tree-children">
              ${p.children.map(ch => `<span class="tree-leaf">${esc(ch)}</span>`).join("")}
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
      <div class="codex-section-intro">
        <strong class="dev-primary" style="font-size:1.05rem;">चतुर्विंशतिगुणानां नवद्रव्यवृत्तिः</strong>
        <span class="eng-helper"> — Click any quality row to inspect its subtypes &amp; exact Dravya loci.</span>
      </div>

      <div class="vrtti-spotlight">
        <div class="spot-head">
          <strong class="dev-primary" style="font-size:1.25rem;">${esc(active.devanagari)}</strong>
          <span class="iast-text">${esc(active.name)}</span>
          <span class="eng-helper">(${esc(active.english)})</span>
          <span class="sutra-badge">Sūtra ${active.sutraId}</span>
        </div>
        <div class="spot-meta eng-helper"><strong>Kinds:</strong> ${esc(active.kinds)}</div>
        <p class="spot-detail eng-helper">${esc(active.detail)}</p>
      </div>

      <div class="vrtti-table-wrap">
        <table class="vrtti-table">
          <thead>
            <tr>
              <th>#</th>
              <th>गुणः</th>
              ${dravyas.map(d => `<th title="${esc(d.devanagari)} · ${esc(d.name)} (${esc(d.english)})">${esc(d.devanagari.slice(0, 3))}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${gunas.map((g, i) => `
              <tr class="${g.id === active.id ? 'row-active' : ''}" data-guna-row="${g.id}">
                <td class="num-col">${i + 1}</td>
                <td class="guna-col">
                  <strong class="dev-primary" style="font-size:0.96rem;">${esc(g.devanagari)}</strong>
                  <span class="guna-sub iast-text">${esc(g.name)}</span>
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
      <div class="codex-section-intro">
        <strong class="dev-primary" style="font-size:1.05rem;">लक्षणदोषाः (३)</strong>
        <span class="eng-helper"> — Three Defects of a Definition (Sūtra 19)</span>
      </div>
      <div class="ref-card-stack">
        ${dosas.map(d => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="ref-dev">${esc(d.devanagari)}</span>
              <strong class="iast-text" style="font-style:normal;">${esc(d.name)}</strong>
              <span class="eng-helper">(${esc(d.english)})</span>
            </div>
            <div class="ref-formula iast-text">${esc(d.formula)}</div>
            <p class="eng-helper">${esc(d.meaning)}</p>
            <p class="ref-ex eng-helper"><strong>Example:</strong> ${esc(d.example)}</p>
          </div>
        `).join("")}
      </div>

      <div class="codex-section-intro" style="margin-top: 1.4rem;">
        <strong class="dev-primary" style="font-size:1.05rem;">षड्विधः सन्निकर्षः</strong>
        <span class="eng-helper"> — Six Sense-Object Contacts (Sūtra 39)</span>
      </div>
      <div class="ref-card-stack">
        ${sannikarsas.map((sn, i) => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="sutra-badge">${i + 1}</span>
              <span class="ref-dev">${esc(sn.devanagari)}</span>
              <strong class="iast-text" style="font-style:normal;">${esc(sn.name)}</strong>
            </div>
            <div class="ref-formula eng-helper">${esc(sn.english)} · <strong>Grasps:</strong> ${esc(sn.targets)}</div>
            <div class="chain-steps mini-chain">
              ${sn.chain.map((step, k) => `<span class="chain-chip">${esc(step)}</span>${k < sn.chain.length - 1 ? '<span class="chain-arrow">→</span>' : ''}`).join("")}
            </div>
            <p class="ref-ex eng-helper"><strong>Paradigm:</strong> ${esc(sn.example)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderFallaciesTab() {
    const hetvabhasas = window.NYAYA_KNOWLEDGE.hetvabhasas;
    return `
      <div class="codex-section-intro">
        <strong class="dev-primary" style="font-size:1.05rem;">पञ्च हेत्वाभासाः (सूत्रम् ४६)</strong>
        <span class="eng-helper"> — The five fallacies of inference obstructing valid Anumiti.</span>
      </div>
      <div class="ref-card-stack">
        ${hetvabhasas.map((h, i) => `
          <div class="ref-card">
            <div class="ref-head">
              <span class="sutra-badge">${i + 1}</span>
              <span class="ref-dev">${esc(h.devanagari)}</span>
              <strong class="iast-text" style="font-style:normal;">${esc(h.name)}</strong>
            </div>
            <p class="eng-helper">${esc(h.summary)}</p>
            <ul class="fallacy-sublist eng-helper">
              ${h.subtypes.map(st => `<li><strong>${esc(st.name)}:</strong> ${esc(st.example)}</li>`).join("")}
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

    // Smooth decoupled search (never loses input focus!)
    const searchInput = document.getElementById("codex-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        focusedSutraId = null;
        const resultsEl = document.getElementById("codex-sutra-results");
        if (resultsEl) resultsEl.innerHTML = renderSutraCardsHTML(getFilteredSutras());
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
        realmFilter = filterOverride;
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
