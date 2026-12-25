// Study Tools Component for Tarka Sadhana (Nyaya Quest)
// Exposes:
//   1. window.NYAYA_ABHYASA        — Mistake Vault & Focused Abhyāsa Drill (localStorage-backed)
//   2. window.NYAYA_PADACCHEDA_UI  — Interactive Sandhi-Split Padaccheda Word Inspector
// Classic <script> compatible, zero external dependencies.

(function () {
  const ABHYASA_STORAGE_KEY = "tarka_sadhana_abhyasa_v1";

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPrefs(override) {
    const body = document.body;
    const hasHideIast = body && body.classList.contains("hide-iast");
    const hasShowIast = body && body.classList.contains("show-iast");
    const hasHideEng = body && body.classList.contains("hide-english");
    const hasShowEng = body && body.classList.contains("show-english");

    const showIast = override && override.showIast !== undefined
      ? Boolean(override.showIast)
      : (hasHideIast ? false : (hasShowIast ? true : true));

    const showEnglish = override && override.showEnglish !== undefined
      ? Boolean(override.showEnglish)
      : (hasHideEng ? false : (hasShowEng ? true : true));

    const sanskritFirst = override && override.sanskritFirst !== undefined
      ? Boolean(override.sanskritFirst)
      : Boolean(body && body.classList.contains("sanskrit-first"));

    return { showIast, showEnglish, sanskritFirst };
  }

  function uiLabel(section, key, fallbackEng) {
    const dict = window.NYAYA_SANSKRIT_UI;
    if (dict && dict[section] && dict[section][key]) {
      return dict[section][key];
    }
    return { dev: fallbackEng, iast: fallbackEng, eng: fallbackEng };
  }

  // =========================================================================
  // SCOPED STYLES (Injected once so both widgets work standalone immediately)
  // =========================================================================
  function injectStyles() {
    if (document.getElementById("nyaya-study-tools-styles")) return;
    const style = document.createElement("style");
    style.id = "nyaya-study-tools-styles";
    style.textContent = `
      /* --- Padaccheda Interactive Inspector --- */
      .pada-inspector {
        margin-top: 0.85rem;
        padding: 0.9rem 1rem;
        background: var(--bg-recessed, #F3EAD9);
        border: 1px solid var(--border-subtle, #E3D6BF);
        border-radius: var(--radius-md, 14px);
      }
      .pada-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
        flex-wrap: wrap;
        margin-bottom: 0.65rem;
      }
      .pada-title-group {
        display: flex;
        align-items: baseline;
        gap: 0.45rem;
        flex-wrap: wrap;
      }
      .pada-heading-dev {
        font-family: var(--font-dev, "Noto Serif Devanagari", serif);
        font-weight: 700;
        font-size: 0.98rem;
        color: var(--vermilion, #A62C2B);
      }
      .pada-heading-sub {
        font-size: 0.78rem;
        color: var(--ink-muted, #75695A);
        font-weight: 600;
      }
      .pada-toggle-all {
        background: var(--bg-card, #FFFDF8);
        border: 1px solid var(--border-strong, #C9B591);
        color: var(--ink-primary, #1B2538);
        border-radius: 999px;
        padding: 0.25rem 0.7rem;
        font-size: 0.75rem;
        font-weight: 600;
        transition: all 0.16s ease;
      }
      .pada-toggle-all:hover {
        border-color: var(--vermilion, #A62C2B);
        color: var(--vermilion, #A62C2B);
      }
      .pada-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
      }
      .pada-chip {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 0.1rem;
        padding: 0.42rem 0.72rem;
        background: var(--bg-card, #FFFDF8);
        border: 1.5px solid var(--border-subtle, #E3D6BF);
        border-radius: var(--radius-sm, 8px);
        color: var(--ink-primary, #1B2538);
        transition: transform 0.14s ease, border-color 0.14s ease, background-color 0.14s ease, box-shadow 0.14s ease;
        text-align: center;
      }
      .pada-chip:hover,
      .pada-chip:focus-visible {
        border-color: var(--saffron, #C78B20);
        background: var(--saffron-soft, #FDF6E4);
        transform: translateY(-1px);
        outline: none;
      }
      .pada-chip.is-active {
        border-color: var(--vermilion, #A62C2B);
        background: var(--vermilion-soft, #FDF1EF);
        box-shadow: 0 2px 8px rgba(166, 44, 43, 0.14);
      }
      .pada-chip-dev {
        font-family: var(--font-dev, "Noto Serif Devanagari", serif);
        font-size: 1.05rem;
        font-weight: 600;
        line-height: 1.3;
      }
      .pada-chip-iast {
        font-size: 0.72rem;
        color: var(--ink-muted, #75695A);
        font-style: italic;
      }
      .pada-chip-inline-meaning {
        display: none;
        font-size: 0.72rem;
        color: var(--indigo, #1E3252);
        font-weight: 600;
        max-width: 170px;
        line-height: 1.25;
        margin-top: 0.15rem;
      }
      .pada-inspector.show-all .pada-chip-inline-meaning {
        display: block;
      }
      .pada-detail-bar {
        margin-top: 0.75rem;
        padding: 0.65rem 0.85rem;
        background: var(--bg-card, #FFFDF8);
        border: 1px solid var(--border-strong, #C9B591);
        border-left: 4px solid var(--vermilion, #A62C2B);
        border-radius: var(--radius-sm, 8px);
        display: flex;
        align-items: baseline;
        gap: 0.6rem;
        flex-wrap: wrap;
        min-height: 2.6rem;
      }
      .pada-detail-placeholder {
        font-size: 0.82rem;
        color: var(--ink-muted, #75695A);
        font-style: italic;
      }
      .pada-detail-dev {
        font-family: var(--font-dev, "Noto Serif Devanagari", serif);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--vermilion, #A62C2B);
      }
      .pada-detail-iast {
        font-size: 0.88rem;
        font-style: italic;
        color: var(--saffron-dark, #9D6A10);
        font-weight: 600;
      }
      .pada-detail-sep {
        color: var(--border-strong, #C9B591);
      }
      .pada-detail-meaning {
        font-size: 0.92rem;
        color: var(--ink-primary, #1B2538);
        font-weight: 500;
      }
      body.hide-iast .pada-chip-iast,
      body.hide-iast .pada-detail-iast {
        display: none !important;
      }

      /* --- Abhyāsa Mistake Vault Modal & Drill --- */
      .abhyasa-overlay {
        position: fixed;
        inset: 0;
        z-index: 90;
        background: rgba(27, 37, 56, 0.56);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.2rem;
      }
      .abhyasa-modal {
        width: 100%;
        max-width: 680px;
        max-height: 90vh;
        overflow-y: auto;
        background: var(--bg-parchment, #FBF6EC);
        border: 1.5px solid var(--border-strong, #C9B591);
        border-radius: var(--radius-lg, 20px);
        box-shadow: var(--shadow-lg, 0 18px 46px rgba(27, 37, 56, 0.22));
        padding: 1.4rem 1.6rem 1.6rem;
      }
      .abhyasa-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        border-bottom: 1px solid var(--border-subtle, #E3D6BF);
        padding-bottom: 0.9rem;
        margin-bottom: 1.1rem;
      }
      .abhyasa-title-dev {
        font-family: var(--font-dev, "Noto Serif Devanagari", serif);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--vermilion, #A62C2B);
        margin: 0;
        line-height: 1.25;
      }
      .abhyasa-title-sub {
        font-size: 0.85rem;
        color: var(--ink-muted, #75695A);
        margin: 0.2rem 0 0;
      }
      .abhyasa-close-btn {
        background: var(--bg-card, #FFFDF8);
        border: 1px solid var(--border-strong, #C9B591);
        color: var(--ink-primary, #1B2538);
        width: 34px;
        height: 34px;
        border-radius: 50%;
        font-size: 1rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .abhyasa-close-btn:hover {
        border-color: var(--vermilion, #A62C2B);
        color: var(--vermilion, #A62C2B);
      }
      .abhyasa-meta-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
        flex-wrap: wrap;
        margin-bottom: 0.9rem;
        font-size: 0.8rem;
        color: var(--ink-muted, #75695A);
      }
      .abhyasa-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.2rem 0.65rem;
        border-radius: 999px;
        background: var(--bg-recessed, #F3EAD9);
        border: 1px solid var(--border-subtle, #E3D6BF);
        font-weight: 600;
        color: var(--ink-secondary, #434E61);
      }
      .abhyasa-pill-miss {
        background: var(--vermilion-soft, #FDF1EF);
        border-color: rgba(166, 44, 43, 0.28);
        color: var(--vermilion, #A62C2B);
      }
      .abhyasa-card {
        background: var(--bg-card, #FFFDF8);
        border: 1.5px solid var(--border-subtle, #E3D6BF);
        border-radius: var(--radius-md, 14px);
        padding: 1.35rem;
        box-shadow: var(--shadow-sm, 0 2px 8px rgba(45, 32, 16, 0.06));
      }
      .abhyasa-sanskrit-lead {
        font-family: var(--font-dev, "Noto Serif Devanagari", serif);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--indigo, #1E3252);
        line-height: 1.5;
        margin: 0 0 0.6rem;
      }
      .abhyasa-prompt {
        font-size: 1rem;
        color: var(--ink-primary, #1B2538);
        font-weight: 600;
        margin: 0 0 1rem;
      }
      .abhyasa-reveal-btn {
        width: 100%;
        padding: 0.8rem 1rem;
        border-radius: var(--radius-sm, 8px);
        border: 1.5px dashed var(--saffron, #C78B20);
        background: var(--saffron-soft, #FDF6E4);
        color: var(--saffron-dark, #9D6A10);
        font-weight: 700;
        font-size: 0.92rem;
        transition: all 0.16s ease;
      }
      .abhyasa-reveal-btn:hover {
        background: #FAEDC7;
        border-style: solid;
      }
      .abhyasa-back {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-subtle, #E3D6BF);
        animation: abhyasaFadeIn 0.2s ease;
      }
      @keyframes abhyasaFadeIn {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .abhyasa-iast-line {
        font-style: italic;
        color: var(--saffron-dark, #9D6A10);
        font-size: 0.92rem;
        margin: 0 0 0.65rem;
      }
      .abhyasa-answer-box {
        background: var(--emerald-soft, #EDF7F3);
        border: 1px solid rgba(36, 106, 83, 0.28);
        border-radius: var(--radius-sm, 8px);
        padding: 0.7rem 0.9rem;
        margin-bottom: 0.75rem;
      }
      .abhyasa-answer-label {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: 700;
        color: var(--emerald, #246A53);
        margin-bottom: 0.2rem;
      }
      .abhyasa-answer-text {
        font-size: 0.98rem;
        font-weight: 700;
        color: var(--ink-primary, #1B2538);
      }
      .abhyasa-explanation {
        font-size: 0.9rem;
        color: var(--ink-secondary, #434E61);
        line-height: 1.55;
        margin: 0 0 0.75rem;
      }
      .abhyasa-class-note {
        background: var(--saffron-soft, #FDF6E4);
        border-left: 3px solid var(--saffron, #C78B20);
        padding: 0.55rem 0.8rem;
        border-radius: 6px;
        font-size: 0.85rem;
        color: var(--ink-secondary, #434E61);
        font-family: var(--font-guj, "Noto Serif Gujarati", sans-serif);
        margin-bottom: 0.75rem;
      }
      .abhyasa-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1.1rem;
        flex-wrap: wrap;
      }
      .abhyasa-btn-secondary {
        flex: 1;
        min-width: 150px;
        padding: 0.72rem 1rem;
        border-radius: var(--radius-sm, 8px);
        border: 1.5px solid var(--border-strong, #C9B591);
        background: var(--bg-card, #FFFDF8);
        color: var(--ink-primary, #1B2538);
        font-weight: 700;
        font-size: 0.88rem;
      }
      .abhyasa-btn-secondary:hover {
        border-color: var(--indigo, #1E3252);
        background: var(--indigo-soft, #EDF2F8);
      }
      .abhyasa-btn-mastered {
        flex: 1;
        min-width: 150px;
        padding: 0.72rem 1rem;
        border-radius: var(--radius-sm, 8px);
        border: none;
        background: var(--emerald, #246A53);
        color: #FFFFFF;
        font-weight: 700;
        font-size: 0.88rem;
      }
      .abhyasa-btn-mastered:hover {
        background: #1C5441;
      }
      .abhyasa-empty {
        text-align: center;
        padding: 2rem 1rem;
      }
      .abhyasa-empty-icon {
        font-size: 2.4rem;
        margin-bottom: 0.5rem;
      }
      .abhyasa-empty h3 {
        margin: 0 0 0.4rem;
        color: var(--emerald, #246A53);
        font-size: 1.25rem;
      }
      .abhyasa-empty p {
        margin: 0 auto 1.2rem;
        max-width: 440px;
        color: var(--ink-secondary, #434E61);
        font-size: 0.92rem;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 1. PADACCHEDA INTERACTIVE INSPECTOR (window.NYAYA_PADACCHEDA_UI)
  // =========================================================================
  let padacchedaEventsBound = false;

  function updateDetailBar(inspectorEl, chipEl) {
    const detailBar = inspectorEl.querySelector(".pada-detail-bar");
    if (!detailBar || !chipEl) return;

    inspectorEl.querySelectorAll(".pada-chip.is-active").forEach(c => c.classList.remove("is-active"));
    chipEl.classList.add("is-active");

    const dev = chipEl.getAttribute("data-dev") || "";
    const iast = chipEl.getAttribute("data-iast") || "";
    const meaning = chipEl.getAttribute("data-meaning") || "";
    const prefs = getPrefs();

    detailBar.innerHTML = `
      <span class="pada-detail-dev">${esc(dev)}</span>
      ${prefs.showIast && iast ? `<span class="pada-detail-iast">${esc(iast)}</span>` : ""}
      <span class="pada-detail-sep">—</span>
      <span class="pada-detail-meaning">${esc(meaning)}</span>
    `;
  }

  function ensurePadacchedaDelegation() {
    if (padacchedaEventsBound) return;
    padacchedaEventsBound = true;

    document.addEventListener("click", function (e) {
      const chip = e.target.closest(".pada-chip");
      if (chip) {
        const inspector = chip.closest(".pada-inspector");
        if (inspector) {
          updateDetailBar(inspector, chip);
        }
        return;
      }

      const toggleBtn = e.target.closest(".pada-toggle-all");
      if (toggleBtn) {
        const inspector = toggleBtn.closest(".pada-inspector");
        if (inspector) {
          const isAll = inspector.classList.toggle("show-all");
          const showLbl = uiLabel("padaccheda", "showAll", "Show All Glosses");
          const hideLbl = uiLabel("padaccheda", "hideAll", "Compact Chips");
          toggleBtn.textContent = isAll ? hideLbl.eng : showLbl.eng;
          toggleBtn.setAttribute("aria-pressed", String(isAll));
        }
      }
    });

    document.addEventListener("mouseover", function (e) {
      const chip = e.target.closest(".pada-chip");
      if (!chip) return;
      const inspector = chip.closest(".pada-inspector");
      if (inspector) {
        updateDetailBar(inspector, chip);
      }
    });

    document.addEventListener("focusin", function (e) {
      const chip = e.target.closest(".pada-chip");
      if (!chip) return;
      const inspector = chip.closest(".pada-inspector");
      if (inspector) {
        updateDetailBar(inspector, chip);
      }
    });
  }

  const PadacchedaUI = {
    hasData: function (sutraId) {
      return Boolean(window.NYAYA_PADACCHEDA && window.NYAYA_PADACCHEDA[sutraId]);
    },

    render: function (sutraId, options) {
      injectStyles();
      ensurePadacchedaDelegation();

      const dataMap = window.NYAYA_PADACCHEDA || {};
      const entry = dataMap[sutraId];
      if (!entry || !Array.isArray(entry.words) || entry.words.length === 0) {
        return "";
      }

      const opts = options || {};
      const prefs = getPrefs(opts);
      const heading = uiLabel("padaccheda", "heading", "Word-by-Word Breakdown");
      const prompt = uiLabel("padaccheda", "prompt", "Click or hover any Sanskrit word to inspect its IAST & meaning");
      const showAllLbl = uiLabel("padaccheda", "showAll", "Show All Glosses");

      const chipsHtml = entry.words.map(function (w, idx) {
        return `
          <button
            type="button"
            class="pada-chip"
            data-pada-index="${idx}"
            data-dev="${esc(w.dev)}"
            data-iast="${esc(w.iast)}"
            data-meaning="${esc(w.meaning)}"
            title="${esc(w.iast)} — ${esc(w.meaning)}"
          >
            <span class="pada-chip-dev">${esc(w.dev)}</span>
            ${prefs.showIast ? `<span class="pada-chip-iast">${esc(w.iast)}</span>` : ""}
            <span class="pada-chip-inline-meaning">${esc(w.meaning)}</span>
          </button>
        `;
      }).join("");

      const html = `
        <div class="pada-inspector${opts.expandAll ? " show-all" : ""}" data-sutra-id="${esc(sutraId)}">
          <div class="pada-header">
            <div class="pada-title-group">
              <span class="pada-heading-dev">${esc(heading.dev)}</span>
              ${prefs.showIast ? `<span class="pada-heading-sub">· ${esc(heading.iast)}</span>` : ""}
              ${prefs.showEnglish ? `<span class="pada-heading-sub">(${esc(heading.eng)})</span>` : ""}
            </div>
            <button type="button" class="pada-toggle-all" aria-pressed="${opts.expandAll ? "true" : "false"}">
              ${esc(showAllLbl.eng)}
            </button>
          </div>
          <div class="pada-chips" role="list">
            ${chipsHtml}
          </div>
          <div class="pada-detail-bar" aria-live="polite">
            <span class="pada-detail-placeholder">${esc(prompt.eng)}</span>
          </div>
        </div>
      `;

      if (opts.container && typeof opts.container === "object") {
        opts.container.innerHTML = html;
        return opts.container;
      }
      return html;
    }
  };

  // =========================================================================
  // 2. MISTAKE VAULT / ABHYĀSA REVIEW (window.NYAYA_ABHYASA)
  // =========================================================================
  const listeners = [];
  let activeOverlay = null;
  let drillQueue = [];
  let drillIndex = 0;
  let drillRevealed = false;
  let drillSessionMastered = 0;

  function loadVault() {
    try {
      const raw = localStorage.getItem(ABHYASA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
    return [];
  }

  function saveVault(items) {
    try {
      localStorage.setItem(ABHYASA_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage errors
    }
    notifyListeners(items);
  }

  function notifyListeners(items) {
    const due = items.filter(i => !i.mastered);
    listeners.forEach(fn => {
      try {
        fn(due.length, due);
      } catch (e) {
        // Keep other listeners safe
      }
    });
  }

  function makeItemKey(item) {
    if (item.id) return String(item.id);
    const base = [item.stageId || "stage", item.sutraId != null ? item.sutraId : "", item.prompt || item.sanskrit || ""].join("::");
    return base.slice(0, 140);
  }

  function handleDrillKeydown(e) {
    if (!activeOverlay) return;
    if (e.key === "Escape") {
      Abhyasa.closeDrill();
    } else if ((e.key === " " || e.key === "Enter") && !drillRevealed && drillQueue.length > 0) {
      const tag = (e.target && e.target.tagName) || "";
      if (tag !== "BUTTON") {
        e.preventDefault();
        drillRevealed = true;
        renderDrillModal();
      }
    }
  }

  function renderDrillModal() {
    if (!activeOverlay) return;
    const modal = activeOverlay.querySelector(".abhyasa-modal");
    if (!modal) return;

    const titleLbl = uiLabel("abhyasa", "title", "Abhyāsa Mistake Vault");
    const subLbl = uiLabel("abhyasa", "subtitle", "Focused Active-Recall Drill for Missed Concepts");
    const emptyTitle = uiLabel("abhyasa", "emptyTitle", "All Clear — Zero Missed Items!");
    const emptyBody = uiLabel("abhyasa", "emptyBody", "No missed items waiting for review. Any mistake from any stage is automatically saved here.");
    const revealLbl = uiLabel("abhyasa", "revealBtn", "Reveal Transliteration & Explanation");
    const keepLbl = uiLabel("abhyasa", "keepReviewing", "Review Again Later");
    const masteredLbl = uiLabel("abhyasa", "markMastered", "Mark Mastered");
    const prefs = getPrefs();

    if (drillQueue.length === 0) {
      modal.innerHTML = `
        <div class="abhyasa-top">
          <div>
            <h2 class="abhyasa-title-dev">${esc(titleLbl.dev)} ${prefs.showEnglish ? `<span style="font-family:var(--font-sans);font-size:1rem;color:var(--ink-secondary)">· ${esc(titleLbl.eng)}</span>` : ""}</h2>
            <p class="abhyasa-title-sub">${esc(subLbl.eng)}</p>
          </div>
          <button type="button" class="abhyasa-close-btn" data-abhyasa-close aria-label="Close Abhyāsa Drill">✕</button>
        </div>
        <div class="abhyasa-empty">
          <div class="abhyasa-empty-icon">✦</div>
          <h3>${esc(emptyTitle.dev)} · ${esc(emptyTitle.eng)}</h3>
          <p>${drillSessionMastered > 0
            ? `You mastered ${drillSessionMastered} item${drillSessionMastered === 1 ? "" : "s"} in this Abhyāsa session! Your Mistake Vault is now spotless.`
            : esc(emptyBody.eng)
          }</p>
          <button type="button" class="abhyasa-btn-mastered" style="max-width:220px" data-abhyasa-close>Return to Quest</button>
        </div>
      `;
      bindModalEvents(modal);
      return;
    }

    if (drillIndex >= drillQueue.length) {
      drillIndex = 0;
    }
    const item = drillQueue[drillIndex];
    const hasPada = item.sutraId != null && PadacchedaUI.hasData(item.sutraId);

    modal.innerHTML = `
      <div class="abhyasa-top">
        <div>
          <h2 class="abhyasa-title-dev">${esc(titleLbl.dev)} ${prefs.showEnglish ? `<span style="font-family:var(--font-sans);font-size:1rem;color:var(--ink-secondary)">· ${esc(titleLbl.eng)}</span>` : ""}</h2>
          <p class="abhyasa-title-sub">${esc(subLbl.eng)}</p>
        </div>
        <button type="button" class="abhyasa-close-btn" data-abhyasa-close aria-label="Close Abhyāsa Drill">✕</button>
      </div>

      <div class="abhyasa-meta-row">
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <span class="abhyasa-pill">Card ${drillIndex + 1} / ${drillQueue.length}</span>
          ${item.stageTitle ? `<span class="abhyasa-pill">${esc(item.stageTitle)}</span>` : ""}
          ${item.sutraId != null ? `<span class="abhyasa-pill">Sūtra ${esc(item.sutraId)}</span>` : ""}
        </div>
        <span class="abhyasa-pill abhyasa-pill-miss">Missed ${item.missCount || 1}×</span>
      </div>

      <div class="abhyasa-card">
        ${item.sanskrit ? `<div class="abhyasa-sanskrit-lead">${esc(item.sanskrit)}</div>` : ""}
        ${item.prompt ? `<p class="abhyasa-prompt">${esc(item.prompt)}</p>` : ""}

        ${!drillRevealed ? `
          <button type="button" class="abhyasa-reveal-btn" data-abhyasa-reveal>
            ${esc(revealLbl.dev)} · ${esc(revealLbl.eng)}
          </button>
        ` : `
          <div class="abhyasa-back">
            ${item.iast ? `<div class="abhyasa-iast-line">${esc(item.iast)}</div>` : ""}
            ${item.correctAnswer ? `
              <div class="abhyasa-answer-box">
                <div class="abhyasa-answer-label">Correct Nyāya Answer · सम्यक् उत्तरम्</div>
                <div class="abhyasa-answer-text">${esc(item.correctAnswer)}</div>
              </div>
            ` : ""}
            ${item.explanation ? `<p class="abhyasa-explanation">${esc(item.explanation)}</p>` : ""}
            ${item.classNote ? `<div class="abhyasa-class-note">✦ ${esc(item.classNote)}</div>` : ""}
            ${hasPada ? PadacchedaUI.render(item.sutraId) : ""}
          </div>

          <div class="abhyasa-actions">
            <button type="button" class="abhyasa-btn-secondary" data-abhyasa-next>
              ${esc(keepLbl.eng)} →
            </button>
            <button type="button" class="abhyasa-btn-mastered" data-abhyasa-master>
              ${esc(masteredLbl.dev)} · ${esc(masteredLbl.eng)}
            </button>
          </div>
        `}
      </div>
    `;

    bindModalEvents(modal);
  }

  function bindModalEvents(modal) {
    modal.querySelectorAll("[data-abhyasa-close]").forEach(btn => {
      btn.addEventListener("click", () => Abhyasa.closeDrill());
    });

    const revealBtn = modal.querySelector("[data-abhyasa-reveal]");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        drillRevealed = true;
        renderDrillModal();
      });
    }

    const nextBtn = modal.querySelector("[data-abhyasa-next]");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        drillIndex = (drillIndex + 1) % Math.max(1, drillQueue.length);
        drillRevealed = false;
        renderDrillModal();
      });
    }

    const masterBtn = modal.querySelector("[data-abhyasa-master]");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const current = drillQueue[drillIndex];
        if (current) {
          Abhyasa.markMastered(current.id);
          drillQueue.splice(drillIndex, 1);
          drillSessionMastered++;
          if (drillIndex >= drillQueue.length) drillIndex = 0;
          drillRevealed = false;
          renderDrillModal();
        }
      });
    }
  }

  const Abhyasa = {
    recordMiss: function (rawItem) {
      if (!rawItem || typeof rawItem !== "object") return null;
      const items = loadVault();
      const id = makeItemKey(rawItem);
      const now = Date.now();
      const existingIdx = items.findIndex(x => x.id === id);

      if (existingIdx !== -1) {
        const existing = items[existingIdx];
        items[existingIdx] = Object.assign({}, existing, {
          stageId: rawItem.stageId || existing.stageId || "",
          stageTitle: rawItem.stageTitle || existing.stageTitle || "",
          realmId: rawItem.realmId || existing.realmId || "",
          sutraId: rawItem.sutraId != null ? rawItem.sutraId : existing.sutraId,
          sanskrit: rawItem.sanskrit || existing.sanskrit || "",
          iast: rawItem.iast || existing.iast || "",
          prompt: rawItem.prompt || existing.prompt || "",
          correctAnswer: rawItem.correctAnswer || existing.correctAnswer || "",
          userAnswer: rawItem.userAnswer || existing.userAnswer || "",
          explanation: rawItem.explanation || existing.explanation || "",
          classNote: rawItem.classNote || existing.classNote || "",
          missCount: (existing.missCount || 1) + 1,
          lastMissedAt: now,
          mastered: false
        });
      } else {
        items.push({
          id: id,
          stageId: rawItem.stageId || "",
          stageTitle: rawItem.stageTitle || "",
          realmId: rawItem.realmId || "",
          sutraId: rawItem.sutraId != null ? rawItem.sutraId : null,
          sanskrit: rawItem.sanskrit || "",
          iast: rawItem.iast || "",
          prompt: rawItem.prompt || "",
          correctAnswer: rawItem.correctAnswer || "",
          userAnswer: rawItem.userAnswer || "",
          explanation: rawItem.explanation || "",
          classNote: rawItem.classNote || "",
          missCount: 1,
          firstMissedAt: now,
          lastMissedAt: now,
          mastered: false
        });
      }

      saveVault(items);
      return id;
    },

    markMastered: function (id) {
      const items = loadVault();
      const target = items.find(x => x.id === id);
      if (target) {
        target.mastered = true;
        target.masteredAt = Date.now();
        saveVault(items);
        return true;
      }
      return false;
    },

    resetMastered: function (id) {
      const items = loadVault();
      const target = items.find(x => x.id === id);
      if (target) {
        target.mastered = false;
        saveVault(items);
        return true;
      }
      return false;
    },

    remove: function (id) {
      const items = loadVault().filter(x => x.id !== id);
      saveVault(items);
    },

    clearAll: function () {
      saveVault([]);
    },

    getDueItems: function () {
      return loadVault()
        .filter(x => !x.mastered)
        .sort((a, b) => (b.missCount - a.missCount) || (b.lastMissedAt - a.lastMissedAt));
    },

    getMasteredItems: function () {
      return loadVault().filter(x => x.mastered);
    },

    getAllItems: function () {
      return loadVault();
    },

    getCount: function () {
      return this.getDueItems().length;
    },

    getDueCount: function () {
      return this.getDueItems().length;
    },

    subscribe: function (callback) {
      if (typeof callback !== "function") return function () {};
      listeners.push(callback);
      return function unsubscribe() {
        const idx = listeners.indexOf(callback);
        if (idx !== -1) listeners.splice(idx, 1);
      };
    },

    openDrill: function (options) {
      injectStyles();
      ensurePadacchedaDelegation();
      this.closeDrill();

      const opts = options || {};
      let due = this.getDueItems();
      if (opts.stageId) {
        due = due.filter(i => i.stageId === opts.stageId);
      }
      if (opts.realmId) {
        due = due.filter(i => i.realmId === opts.realmId);
      }

      drillQueue = due.slice();
      drillIndex = 0;
      drillRevealed = false;
      drillSessionMastered = 0;

      const overlay = document.createElement("div");
      overlay.className = "abhyasa-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Abhyāsa Mistake Vault Drill");
      overlay.innerHTML = `<div class="abhyasa-modal"></div>`;

      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
          Abhyasa.closeDrill();
        }
      });

      document.body.appendChild(overlay);
      activeOverlay = overlay;
      document.addEventListener("keydown", handleDrillKeydown);
      renderDrillModal();
    },

    closeDrill: function () {
      if (activeOverlay && activeOverlay.parentNode) {
        activeOverlay.parentNode.removeChild(activeOverlay);
      }
      activeOverlay = null;
      document.removeEventListener("keydown", handleDrillKeydown);
    }
  };

  window.NYAYA_PADACCHEDA_UI = PadacchedaUI;
  window.NYAYA_ABHYASA = Abhyasa;
})();
