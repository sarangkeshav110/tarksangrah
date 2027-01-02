// Dedicated Mula-Tarkasamgraha Study Studio (अध्ययनम्)
// 6 Classical Prakaranas · Focused & Scroll Views · Per-Sutra Layer Pills · Recitation Blur-and-Peek Mask · Studied & Flagged Persistence

(function () {
  const STUDY_STORAGE_KEY = "tarka_sadhana_study_v1";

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

  // Exact 6 Classical Prakaranas of Tarkasamgraha
  const PRAKARANAS = [
    {
      id: "uddesa",
      num: "१",
      dev: "उद्देशप्रकरणम्",
      iast: "Uddeśa-prakaraṇam",
      eng: "Enumeration of the 7 Categories",
      realmId: "realm1",
      sutraIds: [1, 2, 3, 4, 5, 6, 7, 8]
    },
    {
      id: "dravya",
      num: "२",
      dev: "द्रव्यलक्षणप्रकरणम्",
      iast: "Dravya-lakṣaṇa-prakaraṇam",
      eng: "The Nine Substances",
      realmId: "realm2",
      sutraIds: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
    },
    {
      id: "guna",
      num: "३",
      dev: "गुणलक्षणप्रकरणम्",
      iast: "Guṇa-lakṣaṇa-prakaraṇam",
      eng: "First 15 Qualities (Rūpa to Śabda)",
      realmId: "realm3",
      sutraIds: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33]
    },
    {
      id: "pramana",
      num: "४",
      dev: "बुद्धि-प्रमाणखण्डम्",
      iast: "Buddhi & Pramāṇa-khaṇḍam",
      eng: "Cognition, Causation, 4 Pramāṇas & Hetvābhāsas",
      realmId: "realm4",
      sutraIds: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54]
    },
    {
      id: "avasista",
      num: "५",
      dev: "अवशिष्टगुणनिरूपणम्",
      iast: "Avaśiṣṭa-guṇa-nirūpaṇam",
      eng: "Remaining Soul Qualities & Saṃskāra",
      realmId: "realm3",
      sutraIds: [55, 56, 57, 58, 59, 60, 61, 62, 63, 64]
    },
    {
      id: "karmadi",
      num: "६",
      dev: "कर्मादिलक्षणप्रकरणम्",
      iast: "Karmādi-lakṣaṇa-prakaraṇam",
      eng: "Karma, Sāmānya, Viśeṣa, Samavāya, Abhāva & Colophon",
      realmId: "realm6",
      sutraIds: [65, 66, 67, 68, 69, 70, 71]
    }
  ];

  function loadStudyState() {
    try {
      const raw = localStorage.getItem(STUDY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          studied: parsed.studied || {},     // { [sutraId]: true }
          flagged: parsed.flagged || {},     // { [sutraId]: true } ("Ask in Class" / Revisit)
          viewMode: parsed.viewMode || "focused", // "focused" | "scroll"
          activePrakarana: parsed.activePrakarana || "uddesa",
          activeSutraId: parsed.activeSutraId || 1
        };
      }
    } catch (e) {}
    return {
      studied: {},
      flagged: {},
      viewMode: "focused",
      activePrakarana: "uddesa",
      activeSutraId: 1
    };
  }

  const studyState = loadStudyState();
  let sidebarFilter = "all"; // "all" | "flagged" | "unstudied"
  let mobileSidebarOpen = false;
  let globalReciteMask = false;
  let selectedAudioTrackId = null;
  let audioUnsub = null;
  // Per-sutra ephemeral revealed layers: { [sutraId]: { padaccheda, english, gujarati, visual, activeWordIdx } }
  const openLayers = {};

  function saveStudyState() {
    try {
      localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(studyState));
    } catch (e) {}
  }

  function toDevNum(n) {
    const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return String(n).replace(/\d/g, d => digits[Number(d)]);
  }

  function getSanskritSutraBadge(sutra) {
    const id = Number(sutra.id);
    if (id === 0) return "मङ्गलाचरणम्";
    if (id === 71) return "उपसंहारः";
    return `सूत्रम् ${toDevNum(id)}`;
  }

  function getWordGrammar(sutraId, wordIdx) {
    const gMap = window.NYAYA_PADACCHEDA_GRAMMAR;
    if (!gMap) return "";
    const arr = gMap[sutraId] || gMap[String(sutraId)];
    return (arr && arr[wordIdx]) ? arr[wordIdx] : "";
  }

  function getLayerState(sutraId) {
    if (!openLayers[sutraId]) {
      openLayers[sutraId] = {
        activeTab: null, // null | "padaccheda" | "english" | "gujarati"
        visual: false,
        activeWordIdx: -1,
        showAllGlosses: false
      };
    }
    return openLayers[sutraId];
  }

  function getDiagramsForSutra(sutraId) {
    const meta = window.NYAYA_DIAGRAM_META || [];
    const sid = Number(sutraId);
    return meta
      .filter(d => Array.isArray(d.sutraIds) && d.sutraIds.includes(sid))
      .sort((a, b) => (a.num || 0) - (b.num || 0));
  }

  function getSutraById(id) {
    return (window.NYAYA_SUTRAS || []).find(s => s.id === Number(id));
  }

  function getPrakaranaForSutra(sutraId) {
    return PRAKARANAS.find(p => p.sutraIds.includes(Number(sutraId))) || PRAKARANAS[0];
  }

  function getStudiedCount(ids) {
    return ids.filter(id => studyState.studied[id]).length;
  }

  function getAll70StudiedCount() {
    let c = 0;
    for (let i = 1; i <= 70; i++) if (studyState.studied[i]) c++;
    return c;
  }

  function getFlaggedIds() {
    return Object.keys(studyState.flagged).filter(k => studyState.flagged[k]).map(Number).sort((a, b) => a - b);
  }

  // Render Mula Sanskrit text with optional global Recitation Blur-and-Peek Mask (0% or 100%)
  function renderMulaText(sutra, isMasked) {
    const raw = sutra.sanskrit || "";
    if (!isMasked) {
      return `<div class="study-mula-text">${esc(raw).replace(/\n/g, "<br>")}</div>`;
    }
    const lines = raw.split("\n");
    return `
      <div class="study-mula-text study-masked">
        ${lines.map(line => {
          const words = line.split(/\s+/).filter(Boolean);
          return `<div class="mula-line">${words.map(w => `<span class="recite-word" role="button" tabindex="0" aria-pressed="false" title="Tap or click to peek">${esc(w)}</span>`).join(" ")}</div>`;
        }).join("")}
      </div>
    `;
  }

  function renderSutraCard(sutra, isFocusedMode) {
    const ls = getLayerState(sutra.id);
    const padData = window.NYAYA_PADACCHEDA && window.NYAYA_PADACCHEDA[sutra.id];
    const gujText = window.NYAYA_GUJARATI && window.NYAYA_GUJARATI[String(sutra.id)];
    const sktNotes = window.NYAYA_SANSKRIT_NOTES && window.NYAYA_SANSKRIT_NOTES[String(sutra.id)];
    const hasSktNotes = Array.isArray(sktNotes) && sktNotes.length > 0;
    const isStudied = !!studyState.studied[sutra.id];
    const isFlagged = !!studyState.flagged[sutra.id];

    const activeWord = (padData && ls.activeWordIdx >= 0 && padData.words[ls.activeWordIdx]) ? padData.words[ls.activeWordIdx] : null;
    const activeGrammar = activeWord ? getWordGrammar(sutra.id, ls.activeWordIdx) : "";
    const ap = window.NYAYA_AUDIO_PLAYER;
    const hasAudio = ap && ap.getSutraAudio(sutra.id);
    const apState = ap ? ap.getState() : {};
    const isPlayingThis = !!(hasAudio && apState.mode === "sutra" && apState.activeSutraId === sutra.id && apState.isPlaying);
    const sutraDiags = getDiagramsForSutra(sutra.id);

    return `
      <article class="study-sutra-card glass-card ${isStudied ? 'is-studied' : ''}" data-study-sutra="${sutra.id}">
        <div class="study-card-top">
          <div class="study-card-id-group">
            <span class="sutra-badge sutra-badge-dev">${esc(getSanskritSutraBadge(sutra))}</span>
            <div class="study-card-title-stack">
              ${sutra.devTitle ? `<span class="study-card-dev-title dev-primary">${esc(sutra.devTitle)}</span>` : ""}
              ${sutra.englishTitle ? `<span class="study-card-eng-title">${esc(sutra.englishTitle)}</span>` : ""}
            </div>
          </div>
          <div class="study-card-status-actions">
            <button type="button" class="study-icon-action study-flag-btn ${isFlagged ? 'active' : ''}" data-toggle-flag="${sutra.id}" title="${isFlagged ? 'Flagged to ask in class' : 'Flag to ask in class'}" aria-label="Flag to ask in class" aria-pressed="${isFlagged ? 'true' : 'false'}">
              ${isFlagged ? '⚑' : '⚐'}
            </button>
            <button type="button" class="study-icon-action study-done-btn ${isStudied ? 'active' : ''}" data-toggle-studied="${sutra.id}" title="${isStudied ? 'Marked as studied' : 'Mark as studied'}" aria-label="Mark as studied" aria-pressed="${isStudied ? 'true' : 'false'}">
              ${isStudied ? '✓' : '○'}
            </button>
          </div>
        </div>

        <!-- Pure Mula Sanskrit Front-and-Center -->
        ${renderMulaText(sutra, globalReciteMask)}
        ${globalReciteMask ? `<div class="study-mask-hint" style="font-size:0.78rem;color:var(--text-secondary);margin:-0.35rem 0 0.75rem;opacity:0.85;">✦ Tap blurred words to peek</div>` : ""}
        ${!globalReciteMask && padData ? `<div class="study-iast-inline iast-text">${esc(padData.words.map(w => w.iast).join(" "))}</div>` : ""}

        <!-- Minimalist Controls: Audio Icons | 3-Option Segmented Toggle | Right-Aligned Visual -->
        <div class="study-layer-bar">
          ${hasAudio ? `
            <div class="layer-group layer-group-audio">
              <button type="button" class="layer-icon-btn ${isPlayingThis ? 'audio-playing' : ''}" data-play-sutra="${sutra.id}" title="${isPlayingThis ? 'Stop pronunciation audio' : 'Listen to Sūtra pronunciation'}" aria-label="${isPlayingThis ? 'Stop audio' : 'Listen'}">
                ${isPlayingThis ? '⏹' : '🔊'}
              </button>
              <button type="button" class="layer-icon-btn ${apState.loopSutra ? 'active' : ''}" data-toggle-loop="1" title="${apState.loopSutra ? 'Loop ON (click to disable)' : 'Loop Sūtra audio'}" aria-label="Loop audio" aria-pressed="${apState.loopSutra ? 'true' : 'false'}">
                ↻
              </button>
            </div>
            <span class="layer-sep" aria-hidden="true"></span>
          ` : ""}
          <div class="study-layer-segment" role="group" aria-label="Sūtra study layers">
            ${padData ? `
              <button type="button" class="seg-layer-btn ${ls.activeTab === 'padaccheda' ? 'active' : ''}" data-layer-tab="padaccheda" data-sid="${sutra.id}">
                पदच्छेदः
              </button>
            ` : ""}
            <button type="button" class="seg-layer-btn ${ls.activeTab === 'english' ? 'active' : ''}" data-layer-tab="english" data-sid="${sutra.id}">
              English
            </button>
            ${gujText ? `
              <button type="button" class="seg-layer-btn ${ls.activeTab === 'gujarati' ? 'active' : ''}" data-layer-tab="gujarati" data-sid="${sutra.id}">
                ગુજરાતી
              </button>
            ` : ""}
            ${hasSktNotes ? `
              <button type="button" class="seg-layer-btn ${ls.activeTab === 'samjuti' ? 'active' : ''}" data-layer-tab="samjuti" data-sid="${sutra.id}">
                व्याख्या
              </button>
            ` : ""}
          </div>
          ${sutraDiags.length ? `
            <button type="button" class="layer-pill layer-pill-visual layer-pill-right ${ls.visual ? 'active' : ''}" data-toggle-visual="${sutra.id}" title="Open interactive visual diagram for this Sūtra">
              Visual
            </button>
          ` : ""}
        </div>

        <!-- Optional On-Demand Layers -->
        ${ls.activeTab === 'padaccheda' && padData ? `
          <div class="study-drawer-box glass-reveal">
            <div class="study-pada-header-row">
              <div class="study-box-kicker" style="margin:0;">पदच्छेदः</div>
              <button type="button" class="study-show-all-btn ${ls.showAllGlosses ? 'active' : ''}" data-toggle-all-gloss="${sutra.id}">${ls.showAllGlosses ? 'Hide All' : 'Show All'}</button>
            </div>
            ${ls.showAllGlosses ? `
              <div class="study-all-glosses-list">
                ${padData.words.map((w, wIdx) => {
                  const gram = getWordGrammar(sutra.id, wIdx);
                  return `
                    <div class="study-all-gloss-item">
                      <div class="study-pada-main-row">
                        <span class="splash-gloss-dev">${esc(w.dev)}</span>
                        <span class="splash-gloss-iast iast-text">${esc(w.iast)}</span>
                        <span class="study-pada-meaning">— ${esc(w.meaning)}</span>
                      </div>
                      ${gram ? `
                        <div class="study-pada-grammar-row">
                          <span class="grammar-tag">व्याकरणम्</span>
                          <span class="study-pada-grammar-text">${esc(gram)}</span>
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            ` : `
              <div class="study-pada-chips">
                ${padData.words.map((w, wIdx) => `
                  <button type="button" class="study-pada-chip ${ls.activeWordIdx === wIdx ? 'active' : ''}"
                          data-pad-sid="${sutra.id}" data-pad-idx="${wIdx}">
                    ${esc(w.dev)}
                  </button>
                `).join("")}
              </div>
              <div class="study-pada-gloss" id="study-pad-gloss-${sutra.id}">
                ${activeWord ? `
                  <div class="study-pada-main-row">
                    <span class="splash-gloss-dev">${esc(activeWord.dev)}</span>
                    <span class="splash-gloss-iast">${esc(activeWord.iast)}</span>
                    <span class="study-pada-meaning">— ${esc(activeWord.meaning)}</span>
                  </div>
                  ${activeGrammar ? `
                    <div class="study-pada-grammar-row">
                      <span class="grammar-tag">व्याकरणम्</span>
                      <span class="study-pada-grammar-text">${esc(activeGrammar)}</span>
                    </div>
                  ` : ""}
                ` : `<span class="study-pada-idle">✦ पदं चिनुत · પદ પર હોવર કે ક્લિક કરો</span>`}
              </div>
            `}
          </div>
        ` : ""}

        ${ls.activeTab === 'english' ? `
          <div class="study-drawer-box glass-reveal">
            <div class="study-box-kicker">English Translation</div>
            <p class="study-eng-trans">${annotate(sutra.translation)}</p>
            ${sutra.perspective ? `<p class="study-eng-persp study-persp-divider"><strong>Nyāya Perspective:</strong> ${annotate(sutra.perspective)}</p>` : ""}
            ${sutra.perspectivePoints && sutra.perspectivePoints.length ? `
              <ul class="study-eng-list">
                ${sutra.perspectivePoints.map(pt => `<li>${annotate(pt)}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
        ` : ""}

        ${ls.activeTab === 'gujarati' && gujText ? `
          <div class="study-drawer-box study-guj-box glass-reveal">
            <div class="study-box-kicker">ગુજરાતી · Class Explanation</div>
            <p class="study-guj-text">${esc(gujText)}</p>
          </div>
        ` : ""}

        ${ls.activeTab === 'samjuti' && hasSktNotes ? `
          <div class="study-drawer-box study-skt-box glass-reveal">
            <div class="study-box-kicker">व्याख्या</div>
            <div class="study-skt-note-list">
              ${sktNotes.map(p => `<p class="study-skt-note-p">${esc(p)}</p>`).join("")}
            </div>
          </div>
        ` : ""}

        ${ls.visual && sutraDiags.length ? `
          <div class="study-drawer-box visual-diagram-box glass-reveal">
            <div class="study-box-kicker">◈ चित्रकोषः · Interactive Concept Diagram${sutraDiags.length > 1 ? "s" : ""}</div>
            ${sutraDiags.map(d => `
              <div class="visual-diagram-block">
                <div class="visual-diagram-head">
                  <span class="dev-primary" style="font-size:1rem;">${esc(d.dev)}</span>
                  <span class="visual-diagram-sub">${esc(d.title)}</span>
                </div>
                <div class="visual-diagram-mount" data-mount-diag="${esc(d.id)}"></div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </article>
    `;
  }

  function render(mount, callbacks) {
    const prak = PRAKARANAS.find(p => p.id === studyState.activePrakarana) || PRAKARANAS[0];
    if (!prak.sutraIds.includes(studyState.activeSutraId) && sidebarFilter === "all") {
      studyState.activeSutraId = prak.sutraIds[0];
    }

    const totalStudied = getAll70StudiedCount();
    const totalPct = Math.round((totalStudied / 70) * 100);
    const flaggedIds = getFlaggedIds();

    // Determine visible sutra IDs for the main pane
    let activeList = prak.sutraIds;
    if (sidebarFilter === "flagged") {
      activeList = flaggedIds;
    } else if (sidebarFilter === "unstudied") {
      activeList = prak.sutraIds.filter(id => !studyState.studied[id]);
    }

    const currentIdx = Math.max(0, activeList.indexOf(studyState.activeSutraId));
    const currentSutraId = activeList.length ? (activeList[currentIdx] || activeList[0]) : null;
    if (currentSutraId) studyState.activeSutraId = currentSutraId;
    const currentSutra = currentSutraId ? getSutraById(currentSutraId) : null;

    const currentSutraLabel = currentSutraId
      ? (currentSutraId === 71 ? "Colophon" : `Sūtra ${currentSutraId}`)
      : "No Sūtra";

    mount.innerHTML = `
      <div class="study-layout glass-reveal">
        <!-- Left Prakarana Navigator Sidebar -->
        <aside class="study-sidebar glass-surface ${mobileSidebarOpen ? 'mobile-open' : ''}">
          <button type="button" class="mobile-prak-toggle" id="btn-mobile-prak-toggle" aria-expanded="${mobileSidebarOpen ? 'true' : 'false'}">
            <span class="mobile-prak-toggle-left">
              <span class="mobile-prak-toggle-name dev-primary">${sidebarFilter === "flagged" ? "⚑ Flagged" : esc(prak.dev)}</span>
              <span class="mobile-prak-toggle-meta">${esc(currentSutraLabel)} · ${totalStudied}/70</span>
            </span>
            <span class="mobile-prak-toggle-chevron" aria-hidden="true">${mobileSidebarOpen ? '▴' : '▾'}</span>
          </button>

          <div class="study-sidebar-body">
          <div class="study-sidebar-head">
            <div class="study-progress-top">
              <span class="dev-primary" style="font-size:1.12rem;font-weight:700;">अध्ययनम् · Study</span>
              <span class="study-progress-num">${totalStudied} / 70</span>
            </div>
            <div class="progress-bar-track sm-track" style="margin:0.45rem 0 0.65rem;">
              <div class="progress-bar-fill" style="width:${totalPct}%"></div>
            </div>
            <div class="study-filter-row">
              <button type="button" class="study-filter-pill ${sidebarFilter === 'all' ? 'active' : ''}" data-study-filter="all">All</button>
              <button type="button" class="study-filter-pill ${sidebarFilter === 'flagged' ? 'active' : ''}" data-study-filter="flagged">⚑ Flagged (${flaggedIds.length})</button>
              <button type="button" class="study-filter-pill ${sidebarFilter === 'unstudied' ? 'active' : ''}" data-study-filter="unstudied">○ Unstudied</button>
            </div>
          </div>

          <nav class="prakarana-nav" aria-label="Tarkasamgraha Prakaranas">
            ${PRAKARANAS.map(p => {
              const isAct = sidebarFilter !== "flagged" && p.id === prak.id;
              const done = getStudiedCount(p.sutraIds);
              return `
                <div class="prak-group ${isAct ? 'active' : ''}">
                  <button type="button" class="prak-btn" data-select-prak="${p.id}">
                    <span class="prak-num">${esc(p.num)}</span>
                    <span class="prak-labels">
                      <span class="prak-dev">${esc(p.dev)}</span>
                      <span class="prak-sub prak-sub-iast">${esc(p.iast)}</span>
                    </span>
                    <span class="prak-count">${done}/${p.sutraIds.length}</span>
                  </button>
                  ${isAct ? `
                    <div class="prak-sutra-grid">
                      ${p.sutraIds.map(sid => {
                        const isCur = sid === studyState.activeSutraId;
                        const isDone = !!studyState.studied[sid];
                        const isFl = !!studyState.flagged[sid];
                        return `
                          <button type="button" class="sutra-num-chip ${isCur ? 'current' : ''} ${isDone ? 'done' : ''} ${isFl ? 'flagged' : ''}"
                                  data-jump-sutra="${sid}" title="Sūtra ${sid === 71 ? 'Colophon' : sid}">
                            ${sid === 71 ? 'उप' : sid}
                          </button>
                        `;
                      }).join("")}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </nav>

          <div class="study-sidebar-charts">
            <div class="study-box-kicker" style="margin-bottom:0.4rem;">Reference Charts &amp; Atlas</div>
            <div class="study-chart-btns">
              <button type="button" class="mini-codex-btn mini-codex-btn-atlas" data-codex-tab="atlas">◈ Visual Atlas (8)</button>
              <button type="button" class="mini-codex-btn" data-codex-tab="tree">७ पदार्थाः</button>
              <button type="button" class="mini-codex-btn" data-codex-tab="vrtti">२४×९ वृत्तिः</button>
              <button type="button" class="mini-codex-btn" data-codex-tab="logic">सन्निकर्षः</button>
              <button type="button" class="mini-codex-btn" data-codex-tab="fallacies">हेत्वाभासाः</button>
            </div>
          </div>
          </div>
        </aside>

        <!-- Main Reading Sanctuary -->
        <section class="study-main-col">
          <div class="study-toolbar glass-surface">
            <div>
              <div class="study-toolbar-dev">${sidebarFilter === "flagged" ? "⚑ पृष्टव्यसूत्राणि · Flagged for Class" : esc(prak.dev)}</div>
              <div class="study-toolbar-sub">
                ${sidebarFilter === "flagged"
                  ? `${flaggedIds.length} bookmarked sūtras across Tarkasaṃgraha`
                  : `<span class="iast-text" style="font-style:normal;">${esc(prak.iast)} · </span>${esc(prak.eng)}`}
              </div>
            </div>

            <div class="study-toolbar-right">
              <div class="study-view-switch" role="group" aria-label="Reading layout">
                <button type="button" class="view-sw-btn ${studyState.viewMode === 'focused' ? 'active' : ''}" data-set-view="focused">
                  एकसूत्रम् · Focused
                </button>
                <button type="button" class="view-sw-btn ${studyState.viewMode === 'scroll' ? 'active' : ''}" data-set-view="scroll">
                  प्रकरणपाठः · Scroll
                </button>
              </div>
              <button type="button" class="study-mask-global-btn study-mask-icon-only ${globalReciteMask ? 'active' : ''}" id="btn-global-recite-mask" aria-pressed="${globalReciteMask ? 'true' : 'false'}" aria-label="Toggle Recite Mask" title="${globalReciteMask ? 'Recite Mask ON (click to show text)' : 'Toggle Recite Mask (blur Sanskrit text)'}">
                👁
              </button>
            </div>
          </div>

          ${(() => {
            const ap = window.NYAYA_AUDIO_PLAYER;
            if (!ap) return "";
            const tracks = ap.getTracksForPrakarana(prak.id);
            if (!tracks.length) return "";
            if (!selectedAudioTrackId || !tracks.some(t => t.id === selectedAudioTrackId)) {
              selectedAudioTrackId = tracks[0].id;
            }
            const curTrack = tracks.find(t => t.id === selectedAudioTrackId) || tracks[0];
            const st = ap.getState();
            const isTrackPlaying = st.mode === "track" && st.activeTrackId === curTrack.id && st.isPlaying;
            const pct = (st.activeTrackId === curTrack.id && st.duration > 0) ? Math.min(100, (st.currentTime / st.duration) * 100) : 0;
            return `
              <div class="study-audio-bar glass-surface" id="study-audio-bar">
                <div class="audio-bar-top">
                  <button type="button" class="audio-play-prak-btn ${isTrackPlaying ? 'playing' : ''}" data-play-track="${curTrack.id}">
                    <span>${isTrackPlaying ? '⏸ Pause' : '▶ Play Prakaraṇa'}</span>
                    <span class="dev-primary" style="font-size:0.86rem;color:inherit;">· ${esc(curTrack.labelDev)}</span>
                  </button>
                  <div class="audio-controls-right" title="Playback Speed">
                    ${[0.75, 1, 1.25].map(sp => `
                      <button type="button" class="speed-pill ${st.playbackRate === sp ? 'active' : ''}" data-audio-speed="${sp}">${sp}×</button>
                    `).join("")}
                  </div>
                </div>
                ${tracks.length > 1 ? `
                  <div class="audio-subtracks">
                    ${tracks.map(tr => `
                      <button type="button" class="audio-sub-pill ${tr.id === curTrack.id ? 'active' : ''}" data-select-audio-track="${tr.id}">
                        ${esc(tr.labelEng)}
                      </button>
                    `).join("")}
                  </div>
                ` : ""}
                <div class="audio-scrubber-row">
                  <div class="audio-scrub-track" id="audio-scrub-track" title="Click to seek">
                    <div class="audio-scrub-fill" id="audio-scrub-fill" style="width:${pct.toFixed(1)}%"></div>
                  </div>
                  <span class="audio-time-label" id="audio-time-label">
                    ${st.activeTrackId === curTrack.id ? ap.fmtTime(st.currentTime) : "0:00"} / ${ap.fmtTime(curTrack.duration)}
                  </span>
                </div>
              </div>
            `;
          })()}

          ${activeList.length === 0 ? `
            <div class="study-empty glass-card">
              <div class="dev-primary" style="font-size:1.3rem;margin-bottom:0.4rem;">
                ${sidebarFilter === "flagged" ? "कोऽपि सूत्रं न चिह्नितम्" : "सर्वं पठितम्!"}
              </div>
              <p style="color:var(--text-secondary);margin:0 0 1rem;">
                ${sidebarFilter === "flagged"
                  ? "No Sūtras flagged yet. Click “⚐ Ask in Class” on any Sūtra to save it here."
                  : "You have marked every Sūtra in this Prakaraṇa as Studied!"}
              </p>
              <button type="button" class="btn-secondary" data-study-filter="all">Show All Sūtras</button>
            </div>
          ` : studyState.viewMode === "focused" ? `
            ${renderSutraCard(currentSutra, true)}

            <div class="study-focused-nav">
              <button type="button" class="btn-secondary" id="btn-study-prev" ${currentIdx <= 0 ? "disabled" : ""}>
                ← पूर्वसूत्रम् · Previous
              </button>
              <span class="study-pos-indicator">${currentIdx + 1} / ${activeList.length}</span>
              ${currentIdx + 1 < activeList.length ? `
                <button type="button" class="btn-primary" id="btn-study-next">
                  अग्रिमसूत्रम् · Next Sūtra →
                </button>
              ` : `
                <button type="button" class="btn-primary" id="btn-study-practice-bridge">
                  अभ्यासः · Practice This Prakaraṇa →
                </button>
              `}
            </div>
          ` : `
            <div class="study-scroll-stack">
              ${activeList.map(sid => {
                const s = getSutraById(sid);
                return s ? renderSutraCard(s, false) : "";
              }).join("")}
            </div>
            ${sidebarFilter !== "flagged" ? (() => {
              const prakIdx = PRAKARANAS.findIndex(p => p.id === prak.id);
              const prevPrak = prakIdx > 0 ? PRAKARANAS[prakIdx - 1] : null;
              const nextPrak = prakIdx >= 0 && prakIdx + 1 < PRAKARANAS.length ? PRAKARANAS[prakIdx + 1] : null;
              return `
                <div class="study-focused-nav study-prak-nav">
                  <button type="button" class="btn-secondary" id="btn-prak-prev" ${!prevPrak ? "disabled" : ""}>
                    ← पूर्वप्रकरणम् · ${prevPrak ? esc(prevPrak.dev) : "Previous"}
                  </button>
                  <span class="study-pos-indicator">${prakIdx + 1} / ${PRAKARANAS.length}</span>
                  <button type="button" class="btn-primary" id="btn-prak-next" ${!nextPrak ? "disabled" : ""}>
                    ${nextPrak ? esc(nextPrak.dev) : "Next"} · अग्रिमप्रकरणम् →
                  </button>
                </div>
              `;
            })() : ""}
            <div class="study-bridge-footer glass-surface">
              <div>
                <strong class="dev-primary" style="font-size:1.15rem;">${esc(prak.dev)} समाप्तम्</strong>
                <div style="font-size:0.84rem;color:var(--text-secondary);">Ready to test your recall of this Prakaraṇa in the interactive Quest?</div>
              </div>
              <button type="button" class="btn-primary" id="btn-study-practice-bridge">
                Practice in Quest →
              </button>
            </div>
          `}
        </section>
      </div>
    `;

    // Mount any open inline Visual Diagrams
    if (window.NYAYA_DIAGRAMS) {
      mount.querySelectorAll("[data-mount-diag]").forEach(el => {
        const diagId = el.dataset.mountDiag;
        const fn = window.NYAYA_DIAGRAMS[diagId];
        if (typeof fn === "function") fn(el);
      });
    }

    // Mobile Prakaraṇa & Sūtra Picker Toggle
    const mobileToggleBtn = mount.querySelector("#btn-mobile-prak-toggle");
    if (mobileToggleBtn) {
      mobileToggleBtn.addEventListener("click", () => {
        mobileSidebarOpen = !mobileSidebarOpen;
        const sidebar = mount.querySelector(".study-sidebar");
        if (sidebar) sidebar.classList.toggle("mobile-open", mobileSidebarOpen);
        mobileToggleBtn.setAttribute("aria-expanded", mobileSidebarOpen ? "true" : "false");
        const chevron = mobileToggleBtn.querySelector(".mobile-prak-toggle-chevron");
        if (chevron) chevron.textContent = mobileSidebarOpen ? "▴" : "▾";
      });
    }

    // Bind Sidebar & Filter Events
    mount.querySelectorAll("[data-study-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        sidebarFilter = btn.dataset.studyFilter;
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-select-prak]").forEach(btn => {
      btn.addEventListener("click", () => {
        sidebarFilter = "all";
        studyState.activePrakarana = btn.dataset.selectPrak;
        const p = PRAKARANAS.find(x => x.id === studyState.activePrakarana);
        if (p) studyState.activeSutraId = p.sutraIds[0];
        mobileSidebarOpen = false;
        saveStudyState();
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-jump-sutra]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.jumpSutra);
        studyState.activeSutraId = sid;
        mobileSidebarOpen = false;
        saveStudyState();
        if (studyState.viewMode === "scroll") {
          const sidebar = mount.querySelector(".study-sidebar");
          if (sidebar) sidebar.classList.remove("mobile-open");
          if (mobileToggleBtn) {
            mobileToggleBtn.setAttribute("aria-expanded", "false");
            const chevron = mobileToggleBtn.querySelector(".mobile-prak-toggle-chevron");
            if (chevron) chevron.textContent = "▾";
            const meta = mobileToggleBtn.querySelector(".mobile-prak-toggle-meta");
            if (meta) {
              const sLabel = sid === 71 ? "Colophon" : `Sūtra ${sid}`;
              meta.textContent = `${sLabel} · ${totalStudied}/70`;
            }
          }
          const card = mount.querySelector(`[data-study-sutra="${sid}"]`);
          if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "start" });
          mount.querySelectorAll(".sutra-num-chip").forEach(c => c.classList.toggle("current", Number(c.dataset.jumpSutra) === sid));
        } else {
          render(mount, callbacks);
        }
      });
    });

    mount.querySelectorAll("[data-set-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        studyState.viewMode = btn.dataset.setView;
        saveStudyState();
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-codex-tab]").forEach(btn => {
      btn.addEventListener("click", () => window.NYAYA_CODEX && window.NYAYA_CODEX.open(btn.dataset.codexTab));
    });

    // Audio Player Controls
    const ap = window.NYAYA_AUDIO_PLAYER;
    if (ap) {
      mount.querySelectorAll("[data-play-sutra]").forEach(btn => {
        btn.addEventListener("click", () => {
          ap.toggleSutra(Number(btn.dataset.playSutra));
          render(mount, callbacks);
        });
      });
      mount.querySelectorAll("[data-toggle-loop]").forEach(btn => {
        btn.addEventListener("click", () => {
          ap.toggleLoop();
          render(mount, callbacks);
        });
      });
      mount.querySelectorAll("[data-play-track]").forEach(btn => {
        btn.addEventListener("click", () => {
          ap.toggleTrack(btn.dataset.playTrack);
          render(mount, callbacks);
        });
      });
      mount.querySelectorAll("[data-select-audio-track]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedAudioTrackId = btn.dataset.selectAudioTrack;
          ap.stop();
          render(mount, callbacks);
        });
      });
      mount.querySelectorAll("[data-audio-speed]").forEach(btn => {
        btn.addEventListener("click", () => {
          ap.setSpeed(Number(btn.dataset.audioSpeed));
          render(mount, callbacks);
        });
      });
      const scrub = mount.querySelector("#audio-scrub-track");
      if (scrub) {
        scrub.addEventListener("click", (e) => {
          const r = scrub.getBoundingClientRect();
          ap.seekFraction((e.clientX - r.left) / r.width);
        });
      }
      if (audioUnsub) audioUnsub();
      audioUnsub = ap.subscribe((st) => {
        const fill = mount.querySelector("#audio-scrub-fill");
        const timeEl = mount.querySelector("#audio-time-label");
        if (fill && st.activeTrackId === selectedAudioTrackId && st.duration > 0) {
          fill.style.width = `${Math.min(100, (st.currentTime / st.duration) * 100).toFixed(1)}%`;
        }
        if (timeEl && st.activeTrackId === selectedAudioTrackId && st.duration > 0) {
          timeEl.textContent = `${ap.fmtTime(st.currentTime)} / ${ap.fmtTime(st.duration)}`;
        }
        // Sync play/stop button states cleanly without full re-render
        mount.querySelectorAll("[data-play-sutra]").forEach(b => {
          const sid = Number(b.dataset.playSutra);
          const playing = st.mode === "sutra" && st.activeSutraId === sid && st.isPlaying;
          b.classList.toggle("audio-playing", playing);
          b.textContent = playing ? "⏹" : "🔊";
          b.title = playing ? "Stop pronunciation audio" : "Listen to Sūtra pronunciation";
        });
      });
    }

    // Per-Sutra 3-Option Segmented Layer Switch (पदच्छेदः | English | ગુજરાતી) + Independent Visual Toggle
    mount.querySelectorAll("[data-layer-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.sid);
        const tab = btn.dataset.layerTab;
        const ls = getLayerState(sid);
        ls.activeTab = (ls.activeTab === tab) ? null : tab;
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-toggle-visual]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.toggleVisual);
        const ls = getLayerState(sid);
        ls.visual = !ls.visual;
        render(mount, callbacks);
      });
    });

    const globalMaskBtn = mount.querySelector("#btn-global-recite-mask");
    if (globalMaskBtn) {
      globalMaskBtn.addEventListener("click", () => {
        globalReciteMask = !globalReciteMask;
        render(mount, callbacks);
      });
    }

    // Recite Mask tap/click-to-peek toggle on touch & desktop
    mount.querySelectorAll(".recite-word").forEach(el => {
      const togglePeek = (e) => {
        if (e && e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
        if (e && e.type === "keydown") e.preventDefault();
        const isPeeked = el.classList.toggle("peeked");
        el.setAttribute("aria-pressed", isPeeked ? "true" : "false");
        if (!isPeeked && typeof el.blur === "function") el.blur();
      };
      el.addEventListener("click", togglePeek);
      el.addEventListener("keydown", togglePeek);
    });

    // Padaccheda Word Hover/Tap
    function showPada(btn) {
      const sid = Number(btn.dataset.padSid);
      const wIdx = Number(btn.dataset.padIdx);
      const padData = window.NYAYA_PADACCHEDA && window.NYAYA_PADACCHEDA[sid];
      if (!padData || !padData.words[wIdx]) return;
      const w = padData.words[wIdx];
      getLayerState(sid).activeWordIdx = wIdx;

      const card = mount.querySelector(`[data-study-sutra="${sid}"]`);
      if (card) {
        card.querySelectorAll(".study-pada-chip").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
      }
      const box = document.getElementById(`study-pad-gloss-${sid}`);
      if (box) {
        const gram = getWordGrammar(sid, wIdx);
        box.innerHTML = `
          <div class="study-pada-main-row">
            <span class="splash-gloss-dev">${esc(w.dev)}</span>
            <span class="splash-gloss-iast">${esc(w.iast)}</span>
            <span class="study-pada-meaning">— ${esc(w.meaning)}</span>
          </div>
          ${gram ? `
            <div class="study-pada-grammar-row">
              <span class="grammar-tag">व्याकरणम्</span>
              <span class="study-pada-grammar-text">${esc(gram)}</span>
            </div>
          ` : ""}
        `;
      }
    }

    mount.querySelectorAll("[data-toggle-all-gloss]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.toggleAllGloss);
        const ls = getLayerState(sid);
        ls.showAllGlosses = !ls.showAllGlosses;
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-pad-sid]").forEach(btn => {
      btn.addEventListener("mouseenter", () => showPada(btn));
      btn.addEventListener("click", () => showPada(btn));
    });

    // Studied & Flagged Persistence
    mount.querySelectorAll("[data-toggle-studied]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.toggleStudied);
        studyState.studied[sid] = !studyState.studied[sid];
        saveStudyState();
        render(mount, callbacks);
      });
    });

    mount.querySelectorAll("[data-toggle-flag]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.toggleFlag);
        studyState.flagged[sid] = !studyState.flagged[sid];
        saveStudyState();
        render(mount, callbacks);
      });
    });

    // Focused Mode Prev / Next & Practice Bridge
    const prevBtn = mount.querySelector("#btn-study-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (currentIdx > 0) {
          studyState.activeSutraId = activeList[currentIdx - 1];
          saveStudyState();
          render(mount, callbacks);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
    const nextBtn = mount.querySelector("#btn-study-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentIdx + 1 < activeList.length) {
          studyState.activeSutraId = activeList[currentIdx + 1];
          saveStudyState();
          render(mount, callbacks);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
    const bridgeBtn = mount.querySelector("#btn-study-practice-bridge");
    if (bridgeBtn && callbacks && typeof callbacks.onPracticeRealm === "function") {
      bridgeBtn.addEventListener("click", () => callbacks.onPracticeRealm(prak.realmId));
    }

    // Scroll Mode (PrakaraṇaPāṭha) Previous / Next Prakaraṇa Navigation
    const prakIdx = PRAKARANAS.findIndex(p => p.id === prak.id);
    const prevPrakBtn = mount.querySelector("#btn-prak-prev");
    if (prevPrakBtn && prakIdx > 0) {
      prevPrakBtn.addEventListener("click", () => {
        const targetPrak = PRAKARANAS[prakIdx - 1];
        sidebarFilter = "all";
        studyState.activePrakarana = targetPrak.id;
        studyState.activeSutraId = targetPrak.sutraIds[0];
        if (window.NYAYA_AUDIO_PLAYER) window.NYAYA_AUDIO_PLAYER.stop();
        saveStudyState();
        render(mount, callbacks);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const nextPrakBtn = mount.querySelector("#btn-prak-next");
    if (nextPrakBtn && prakIdx >= 0 && prakIdx + 1 < PRAKARANAS.length) {
      nextPrakBtn.addEventListener("click", () => {
        const targetPrak = PRAKARANAS[prakIdx + 1];
        sidebarFilter = "all";
        studyState.activePrakarana = targetPrak.id;
        studyState.activeSutraId = targetPrak.sutraIds[0];
        if (window.NYAYA_AUDIO_PLAYER) window.NYAYA_AUDIO_PLAYER.stop();
        saveStudyState();
        render(mount, callbacks);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  window.NYAYA_STUDY = {
    PRAKARANAS,
    render,
    jumpToSutra(sutraId, mount, callbacks) {
      const sid = Number(sutraId);
      const targetPrak = getPrakaranaForSutra(sid);
      sidebarFilter = "all";
      if (targetPrak) studyState.activePrakarana = targetPrak.id;
      studyState.activeSutraId = sid;
      mobileSidebarOpen = false;
      saveStudyState();
      render(mount, callbacks);
      if (studyState.viewMode === "scroll") {
        setTimeout(() => {
          const card = mount.querySelector(`[data-study-sutra="${sid}"]`);
          if (card && typeof card.scrollIntoView === "function") {
            card.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    step(dir, mount, callbacks) {
      if (studyState.viewMode !== "focused") return;
      const btn = mount.querySelector(dir < 0 ? "#btn-study-prev" : "#btn-study-next");
      if (btn && !btn.disabled) btn.click();
    },
    resetProgress() {
      studyState.studied = {};
      studyState.flagged = {};
      saveStudyState();
    }
  };
})();
