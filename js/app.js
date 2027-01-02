// Core Application Controller for Tarka Sadhana v2.0
// Interactive Mangalacharana Landing Page + 7-Theme Glass Studio + Sanskrit-First Learning + Settings Drawer

(function () {
  const STORAGE_KEY_V2 = "tarka_sadhana_state_v2_2";
  const STORAGE_KEY_PREV = "tarka_sadhana_state_v2_1";
  const STORAGE_KEY_V1 = "tarka_sadhana_state_v1";
  const SESSION_NAV_KEY = "tarksangrah_session_nav_v1";
  const AUTH_STORAGE_KEY = "tarksangrah_auth_v1";
  const AUTH_HASH = "635d6c317ecc9370d20ed3b7cde3af399570abd06af36ccaebc998c3fe46c3f8";

  // Compact SHA-256 fallback for environments without WebCrypto subtle
  function sha256Fallback(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    const maxWord = Math.pow(2, 32);
    let result = "", i, j;
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [], k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (j = 0; j < words.length;) {
      const w = words.slice(j, j += 16);
      const oldHash = hash.slice(0);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7]
          + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashPassword(pw) {
    try {
      if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) {}
    return sha256Fallback(unescape(encodeURIComponent(pw)));
  }

  function isAuthenticated() {
    try {
      if (localStorage.getItem(AUTH_STORAGE_KEY) === AUTH_HASH) return true;
      if (sessionStorage.getItem(AUTH_STORAGE_KEY) === AUTH_HASH) return true;
    } catch (e) {}
    return false;
  }

  function initAuthGate() {
    const gate = document.getElementById("auth-gate");
    if (!gate) return;
    if (isAuthenticated()) {
      gate.classList.add("auth-unlocked");
      gate.style.display = "none";
      return;
    }
    document.body.classList.add("drawer-open");
    gate.innerHTML = `
      <form class="auth-card" id="auth-form" autocomplete="on">
        <img src="assets/logo.png" alt="Tarksangrah" class="auth-logo" />
        <div class="auth-eyebrow">॥ श्रीस्वामिनारायणो विजयते ॥</div>
        <h1 class="auth-title">तर्कसंग्रहः</h1>
        <p class="auth-sub">Enter password to continue</p>

        <input type="text" name="username" autocomplete="username" value="tarksangrah" aria-hidden="true" tabindex="-1" class="auth-hidden-user" />

        <div class="auth-input-wrap">
          <input type="password" id="auth-password" name="password" autocomplete="current-password"
                 class="auth-input" placeholder="Password" required autofocus />
        </div>

        <label class="auth-remember-row">
          <input type="checkbox" id="auth-remember" checked />
          <span>Remember this device</span>
        </label>

        <div class="auth-error" id="auth-error" role="alert" aria-live="polite"></div>

        <button type="submit" class="auth-submit-btn">Unlock</button>
      </form>
    `;

    const form = gate.querySelector("#auth-form");
    const pwInput = gate.querySelector("#auth-password");
    const remInput = gate.querySelector("#auth-remember");
    const errEl = gate.querySelector("#auth-error");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = pwInput.value || "";
      const digest = await hashPassword(val);
      if (digest === AUTH_HASH) {
        try {
          if (remInput && remInput.checked) {
            localStorage.setItem(AUTH_STORAGE_KEY, AUTH_HASH);
          } else {
            sessionStorage.setItem(AUTH_STORAGE_KEY, AUTH_HASH);
          }
        } catch (err) {}
        if (errEl) errEl.textContent = "";
        gate.classList.add("auth-unlocked");
        if (!splashActive) document.body.classList.remove("drawer-open");
        setTimeout(() => { gate.style.display = "none"; }, 360);
      } else {
        if (errEl) errEl.textContent = "Incorrect password. Please try again.";
        pwInput.select();
      }
    });
  }

  function saveSessionNav(navObj) {
    try {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(SESSION_NAV_KEY, JSON.stringify(navObj));
      }
    } catch (e) {}
  }

  function loadSessionNav() {
    try {
      if (typeof sessionStorage !== "undefined") {
        const raw = sessionStorage.getItem(SESSION_NAV_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch (e) {}
    return null;
  }

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadState() {
    const defaults = {
      theme: "nilakantha-obsidian",
      colorMode: "dark",
      showIAST: true,
      showEnglish: true,
      progressiveHints: false,
      progress: {}
    };
    let loaded = defaults;
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) loaded = { ...defaults, ...JSON.parse(rawV2) };
      else {
        const rawPrev = localStorage.getItem(STORAGE_KEY_PREV);
        const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
        if (rawPrev) {
          const prev = JSON.parse(rawPrev);
          loaded = { ...defaults, ...prev, theme: "nilakantha-obsidian" };
        } else if (rawV1) {
          const v1 = JSON.parse(rawV1);
          loaded = {
            ...defaults,
            progress: v1.progress || {}
          };
        }
      }
      if (typeof window !== "undefined" && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const urlTheme = params.get("theme");
        if (urlTheme && (window.NYAYA_THEMES || []).some(t => t.id === urlTheme)) {
          loaded.theme = urlTheme;
        }
      }
    } catch (e) {}
    return loaded;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch (e) {}
  }

  const state = loadState();
  let currentView = "map"; // "map" | "realm" | "stage" | "results"
  let activeRealmId = null;
  let activeStageId = null;
  let lastResult = null;
  let confirmResetStep = false;
  let splashRafId = null;
  let splashActive = true;

  function calcStars(score, total) {
    if (!total) return 0;
    const pct = (score / total) * 100;
    if (pct >= 90) return 3;
    if (pct >= 70) return 2;
    if (pct >= 40) return 1;
    return 0;
  }

  function renderStars(earned, max = 3) {
    let html = `<span class="star-row" aria-label="${earned} of ${max} stars">`;
    for (let i = 1; i <= max; i++) {
      html += `<span class="star-icon ${i <= earned ? 'star-earned' : 'star-empty'}">★</span>`;
    }
    html += `</span>`;
    return html;
  }

  function getRealmStats(realm) {
    let earned = 0;
    let completed = 0;
    const maxStars = realm.stages.length * 3;
    realm.stages.forEach(st => {
      const p = state.progress[st.id];
      if (p) {
        earned += p.stars || 0;
        if (p.stars > 0) completed++;
      }
    });
    return { earned, maxStars, completed, totalStages: realm.stages.length };
  }

  function getGlobalStats() {
    const realms = window.NYAYA_REALMS;
    let totalStars = 0;
    let maxStars = 0;
    let completedStages = 0;
    let totalStages = 0;
    let nextRecommended = null;

    realms.forEach(r => {
      r.stages.forEach(st => {
        totalStages++;
        maxStars += 3;
        const p = state.progress[st.id];
        if (p) {
          totalStars += p.stars || 0;
          if (p.stars > 0) completedStages++;
        }
        if (!nextRecommended && (!p || (p.stars || 0) < 2)) {
          nextRecommended = { realm: r, stage: st };
        }
      });
    });

    if (!nextRecommended && realms.length) {
      nextRecommended = { realm: realms[0], stage: realms[0].stages[0] };
    }
    return { totalStars, maxStars, completedStages, totalStages, nextRecommended };
  }

  function getNextStageInfo(realmId, stageId) {
    const realms = window.NYAYA_REALMS;
    const rIdx = realms.findIndex(r => r.id === realmId);
    if (rIdx === -1) return null;
    const sIdx = realms[rIdx].stages.findIndex(s => s.id === stageId);
    if (sIdx + 1 < realms[rIdx].stages.length) {
      return { realm: realms[rIdx], stage: realms[rIdx].stages[sIdx + 1] };
    }
    if (rIdx + 1 < realms.length) {
      return { realm: realms[rIdx + 1], stage: realms[rIdx + 1].stages[0] };
    }
    return null;
  }

  function syncSectionTheme() {
    const isLight = state.colorMode === "light";
    const isStudyOrSplash = splashActive || currentView === "study";
    const activeTheme = isLight
      ? (isStudyOrSplash ? "sphatika-liquid" : "dipika-alabaster")
      : (isStudyOrSplash ? "nilakantha-obsidian" : "ganges-twilight");
    document.documentElement.dataset.theme = activeTheme;
    document.body.classList.toggle("mode-light", isLight);
    document.body.classList.toggle("mode-dark", !isLight);
  }

  function applyPreferencesToDOM() {
    syncSectionTheme();
    document.body.classList.toggle("show-iast", state.showIAST);
    document.body.classList.toggle("hide-iast", !state.showIAST);
    document.body.classList.toggle("show-english", state.showEnglish);
    document.body.classList.toggle("progressive-hints", state.progressiveHints);
  }

  // =========================================================================
  // FULL-SCREEN SAPTAPADĀRTHA OBSERVATORY SPLASH OVERLAY
  // Sits on top of main website; interactive hover/tap word explanations; ONLY ONE button ("Begin Learning")
  // =========================================================================
  function startObservatoryCanvas(overlay) {
    if (splashRafId) cancelAnimationFrame(splashRafId);
    const canvas = overlay.querySelector("#splash-canvas");
    if (!canvas || !canvas.getContext) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    let w = window.innerWidth || 1280;
    let h = window.innerHeight || 800;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth || 1280;
      h = window.innerHeight || 800;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const mouse = { x: -999, y: -999 };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };
    overlay._cleanupCanvas = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      if (splashRafId) { cancelAnimationFrame(splashRafId); splashRafId = null; }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.4 + 0.5
    }));

    let t = 0;
    function frame() {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const rad = Math.min(w, h) * 0.37;
      const nodes = [];
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + t * 0.14;
        let nx = cx + Math.cos(a) * rad;
        let ny = cy + Math.sin(a) * rad * 0.82;
        const d = Math.hypot(mouse.x - nx, mouse.y - ny);
        if (d < 180) {
          nx += (mouse.x - nx) * 0.12;
          ny += (mouse.y - ny) * 0.12;
        }
        nodes.push({ x: nx, y: ny, hot: d < 160 });
      }

      for (let i = 0; i < 7; i++) {
        const a = nodes[i];
        const b = nodes[(i + 1) % 7];
        const c = nodes[(i + 2) % 7];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = (a.hot || b.hot) ? "rgba(245, 184, 65, 0.46)" : "rgba(96, 165, 250, 0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(c.x, c.y);
        ctx.strokeStyle = "rgba(139, 92, 246, 0.12)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.hot ? 3.8 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = n.hot ? "#F5B841" : "#93C5FD";
        ctx.fill();
      });

      motes.forEach(m => {
        m.x = (m.x + m.vx + w) % w;
        m.y = (m.y + m.vy + h) % h;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
        ctx.fill();
      });

      if (!reduced) splashRafId = requestAnimationFrame(frame);
    }
    frame();
  }

  function showSplash() {
    const overlay = document.getElementById("splash-overlay");
    if (!overlay) return;
    const shlokas = window.NYAYA_MANGALACHARANA || [];
    splashActive = true;
    syncSectionTheme();
    saveSessionNav({ screen: "splash" });
    overlay.classList.remove("splash-hidden", "splash-exiting");
    document.body.classList.add("drawer-open");

    overlay.innerHTML = `
      <canvas id="splash-canvas" class="splash-canvas" aria-hidden="true"></canvas>
      <div class="splash-content">
        <div class="splash-header-stack">
          <div class="splash-eyebrow">॥ श्रीस्वामिनारायणो विजयते ॥</div>
          <h1 class="splash-main-title">तर्कसंग्रहः</h1>
          <div class="splash-subtext">मङ्गलाचरणम्</div>
        </div>

        <div class="splash-panes">
          ${shlokas.map((sh, idx) => `
            <article class="crystal-pane ${idx === 0 ? 'pane-left' : 'pane-right'}" data-pane-shloka="${sh.id}">
              <div class="pane-verses">
                ${sh.lines.map((line, lIdx) => `
                  <div class="pane-line">
                    ${line.map((w, wIdx) => `
                      <span class="splash-word" role="button" tabindex="0"
                            data-shloka-id="${sh.id}" data-line="${lIdx}" data-word="${wIdx}">
                        ${esc(w.dev)}
                      </span>
                    `).join("")}
                  </div>
                `).join("")}
              </div>

              <div class="splash-meaning-box">
                <div class="splash-box-label">Overall Meaning</div>
                <div>${esc(sh.translation)}</div>
              </div>

              <div class="splash-gloss" id="splash-gloss-${sh.id}">
                <div class="splash-gloss-idle">
                  ✦ Hover or tap any Sanskrit word above to see its meaning &amp; samāsa breakdown
                </div>
              </div>
            </article>
          `).join("")}
        </div>

        <button type="button" class="splash-begin-btn" id="btn-splash-begin">Begin Learning</button>
      </div>
    `;

    // Cursor spotlight inside each crystal pane
    overlay.querySelectorAll(".crystal-pane").forEach(pane => {
      pane.addEventListener("pointermove", (e) => {
        const r = pane.getBoundingClientRect();
        pane.style.setProperty("--mx", `${e.clientX - r.left}px`);
        pane.style.setProperty("--my", `${e.clientY - r.top}px`);
      }, { passive: true });
    });

    // Interactive word hover / tap / keyboard focus explanation
    function illuminateWord(el) {
      const shId = el.dataset.shlokaId;
      const lIdx = Number(el.dataset.line);
      const wIdx = Number(el.dataset.word);
      const sh = shlokas.find(s => s.id === shId);
      if (!sh) return;
      const w = sh.lines[lIdx][wIdx];

      const pane = overlay.querySelector(`[data-pane-shloka="${shId}"]`);
      if (pane) {
        pane.querySelectorAll(".splash-word").forEach(n => n.classList.remove("word-active"));
        el.classList.add("word-active");
      }

      const gloss = document.getElementById(`splash-gloss-${shId}`);
      if (gloss) {
        gloss.classList.add("has-active-word");
        const samasaHtml = (w.samasa && w.samasa.length > 1)
          ? `<div class="splash-samasa-row">
               <span class="samasa-tag">पदच्छेदः · Split:</span>
               ${w.samasa.map((p, i) => `<span class="samasa-pill">${esc(p)}</span>${i < w.samasa.length - 1 ? '<span class="samasa-plus">+</span>' : ''}`).join("")}
             </div>`
          : "";
        gloss.innerHTML = `
          <div class="splash-gloss-top">
            <span class="splash-gloss-dev">${esc(w.dev)}</span>
            <span class="splash-gloss-iast">${esc(w.iast)}</span>
          </div>
          ${samasaHtml}
          <div class="splash-gloss-eng">${esc(w.meaning)}</div>
        `;
      }
    }

    overlay.querySelectorAll(".splash-word").forEach(el => {
      el.addEventListener("mouseenter", () => illuminateWord(el));
      el.addEventListener("click", () => illuminateWord(el));
      el.addEventListener("focus", () => illuminateWord(el));
    });

    overlay.querySelector("#btn-splash-begin").addEventListener("click", showPathwaySplash);
    startObservatoryCanvas(overlay);
  }

  function showPathwaySplash(immediate = false) {
    const overlay = document.getElementById("splash-overlay");
    if (!overlay) return;
    splashActive = true;
    syncSectionTheme();
    saveSessionNav({ screen: "pathway" });
    overlay.classList.remove("splash-hidden", "splash-exiting");
    document.body.classList.add("drawer-open");

    const pathwayInnerHtml = `
      <div class="splash-header-stack">
        <div class="splash-eyebrow">॥ श्रीस्वामिनारायणो विजयते ॥</div>
        <h1 class="splash-main-title">तर्कसंग्रहः</h1>
        <div class="splash-subtext">Choose Your Learning Path</div>
      </div>

      <div class="gateway-panes">
        <button type="button" class="gateway-card" id="btn-choose-study">
          <span class="gateway-title-box">अध्ययनम्</span>
          <p class="gateway-desc">
            Read Mūla-Tarkasaṃgraha by Prakaraṇa with Padaccheda splits, meanings, and recitation tools.
          </p>
          <span class="gateway-cta-pill">Study Room</span>
        </button>

        <button type="button" class="gateway-card" id="btn-choose-practice">
          <span class="gateway-title-box">अभ्यासः</span>
          <p class="gateway-desc">
            Master Nyāya categories, Lakṣaṇas, and logic through 6 realms of interactive games.
          </p>
          <span class="gateway-cta-pill">Nyay Quest</span>
        </button>
      </div>

      <button type="button" class="splash-home-btn" id="btn-pathway-home">⌂ Home</button>
    `;

    function bindPathway(container) {
      container.querySelector("#btn-choose-study").addEventListener("click", () => {
        openStudy();
        dismissSplash();
      });
      container.querySelector("#btn-choose-practice").addEventListener("click", () => {
        openMap();
        dismissSplash();
      });
      container.querySelector("#btn-pathway-home").addEventListener("click", () => {
        showSplash();
      });
    }

    const existingContent = overlay.querySelector(".splash-content");
    if (immediate || !existingContent) {
      overlay.innerHTML = `
        <canvas id="splash-canvas" class="splash-canvas" aria-hidden="true"></canvas>
        <div class="splash-content">${pathwayInnerHtml}</div>
      `;
      bindPathway(overlay);
      startObservatoryCanvas(overlay);
      return;
    }

    existingContent.style.transition = "opacity 0.28s ease, transform 0.28s ease";
    existingContent.style.opacity = "0";
    existingContent.style.transform = "translateY(-10px)";

    setTimeout(() => {
      existingContent.innerHTML = pathwayInnerHtml;
      existingContent.style.opacity = "1";
      existingContent.style.transform = "translateY(0)";
      bindPathway(existingContent);
    }, 260);
  }

  function dismissSplash() {
    const overlay = document.getElementById("splash-overlay");
    if (!overlay || !splashActive) return;
    splashActive = false;
    syncSectionTheme();
    overlay.classList.add("splash-exiting");
    if (typeof overlay._cleanupCanvas === "function") overlay._cleanupCanvas();
    document.body.classList.remove("drawer-open");
    setTimeout(() => {
      if (!splashActive) overlay.classList.add("splash-hidden");
    }, 920);
  }

  // =========================================================================
  // VIEW 1: QUEST MAP (SANSKRIT-FIRST BENTO GLASS)
  // =========================================================================
  function renderMapView(main) {
    const realms = window.NYAYA_REALMS;
    const stats = getGlobalStats();
    const pct = stats.maxStars ? Math.round((stats.totalStars / stats.maxStars) * 100) : 0;
    const rec = stats.nextRecommended;
    const dueCount = window.NYAYA_ABHYASA ? window.NYAYA_ABHYASA.getDueCount() : 0;

    main.innerHTML = `
      <section class="hero-banner glass-card glass-reveal">
        <div class="hero-content">
          <div class="hero-eyebrow">
            <span>अन्नम्भट्टविरचितः तर्कसंग्रहः</span>
            <span class="dot-sep">·</span>
            <span class="iast-text" style="font-style:normal;">Sanskrit-First Nyāya Quest</span>
          </div>
          <h1 class="hero-title">बालानां सुखबोधाय क्रियते तर्कसंग्रहः</h1>
          <p class="hero-sub eng-helper">
            Master all <strong>70 Sūtras</strong> across six open glass realms — with word-by-word <em>Padaccheda</em>,
            <strong>Lakṣaṇa Inspector</strong>, <strong>24-Guṇa Vṛtti Matrix</strong>, <strong>6 Sannikarṣas</strong>, and the <strong>Hetvābhāsa Court</strong>.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn-primary btn-lg" id="btn-continue-quest">
              ${stats.completedStages === 0 ? 'प्रारभताम् · Begin' : 'अग्रे · Continue'}: ${esc(rec.stage.title)} →
            </button>
            ${dueCount > 0 ? `
              <button type="button" class="btn-secondary btn-lg" id="btn-hero-abhyasa">
                अभ्यासः · Review ${dueCount} Missed
              </button>
            ` : `
              <button type="button" class="btn-secondary btn-lg" id="btn-hero-codex">
                📜 कोषः · Sūtra Codex
              </button>
            `}
          </div>
        </div>

        <aside class="hero-mastery-card">
          <div class="mastery-top">
            <span class="mastery-label">साधना-प्रगतिः</span>
            <span class="mastery-stars">★ ${stats.totalStars} / ${stats.maxStars}</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${pct}%"></div>
          </div>
          <div class="mastery-foot">
            <span>${stats.completedStages} / ${stats.totalStages} stages mastered</span>
            <span>${pct}%</span>
          </div>
          <div class="quick-codex-links">
            <button type="button" class="mini-codex-btn" data-codex-tab="tree">सप्तपदार्थाः · Tree</button>
            <button type="button" class="mini-codex-btn" data-codex-tab="vrtti">गुणवृत्तिः · 24×9</button>
            <button type="button" class="mini-codex-btn" data-codex-tab="logic">लक्षण-सन्निकर्षः</button>
            <button type="button" class="mini-codex-btn" data-codex-tab="fallacies">हेत्वाभासाः · 5</button>
          </div>
        </aside>
      </section>

      <div class="section-divider">
        <span class="divider-ornament">❖</span>
        <span>षट् प्रकरणानि · Six Open Realms (Guided Order)</span>
        <span class="divider-ornament">❖</span>
      </div>

      <section class="realm-grid">
        ${realms.map(r => {
          const rStats = getRealmStats(r);
          const isRec = rec && rec.realm.id === r.id;
          return `
            <article class="realm-card glass-card ${isRec ? 'realm-recommended' : ''}" data-open-realm="${r.id}">
              ${isRec ? `<div class="rec-ribbon">Recommended</div>` : ""}
              <div class="realm-card-header">
                <div class="realm-numeral">${esc(r.number)}</div>
                <div class="realm-meta">
                  <span class="realm-badge">${esc(r.badge)}</span>
                  <span class="realm-range">${esc(r.sutraRange)}</span>
                </div>
              </div>
              <h2 class="realm-title-dev">${esc(r.devanagari)}</h2>
              <div class="realm-title-iast iast-text" style="font-style:normal;">${esc(r.title)}</div>
              <p class="realm-subtitle eng-helper">${esc(r.subtitle)}</p>

              <div class="realm-pips-row">
                <div class="stage-pips" title="Stage completion">
                  ${r.stages.map(st => {
                    const sp = state.progress[st.id];
                    return `<span class="stage-pip ${sp && sp.stars > 0 ? 'pip-done' : ''}" title="${esc(st.title)}"></span>`;
                  }).join("")}
                </div>
                <span class="realm-star-total">★ ${rStats.earned} / ${rStats.maxStars}</span>
              </div>

              <div class="realm-card-footer">
                <span>${r.stages.length} Interactive Stages</span>
                <button type="button" class="btn-realm-enter" data-open-realm="${r.id}">प्रविशतु · Enter →</button>
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `;

    main.querySelector("#btn-continue-quest").addEventListener("click", () => openStage(rec.realm.id, rec.stage.id));
    const abhBtn = main.querySelector("#btn-hero-abhyasa");
    if (abhBtn) abhBtn.addEventListener("click", () => window.NYAYA_ABHYASA && window.NYAYA_ABHYASA.openDrill());
    const codBtn = main.querySelector("#btn-hero-codex");
    if (codBtn) codBtn.addEventListener("click", () => window.NYAYA_CODEX.open("sutras"));
    main.querySelectorAll("[data-codex-tab]").forEach(btn => {
      btn.addEventListener("click", () => window.NYAYA_CODEX.open(btn.dataset.codexTab));
    });
    main.querySelectorAll("[data-open-realm]").forEach(el => {
      el.addEventListener("click", (e) => { e.stopPropagation(); openRealm(el.dataset.openRealm); });
    });
  }

  // =========================================================================
  // VIEW 2: REALM HUB
  // =========================================================================
  function renderRealmView(main) {
    const realm = window.NYAYA_REALMS.find(r => r.id === activeRealmId);
    if (!realm) return openMap();
    const rStats = getRealmStats(realm);

    main.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="btn-back" id="btn-back-map">← मुख्यपृष्ठम् · Quest Map</button>
        <button type="button" class="btn-sutra-link" id="btn-study-realm-sutras">📜 Study ${esc(realm.sutraRange)} in Codex</button>
      </div>

      <section class="realm-hero glass-card glass-reveal">
        <div class="realm-hero-left">
          <div class="realm-hero-badge">प्रकरणम् ${esc(realm.number)} · ${esc(realm.sutraRange)}</div>
          <h1 class="realm-hero-dev">${esc(realm.devanagari)}</h1>
          <div class="realm-hero-title iast-text" style="font-style:normal;">${esc(realm.title)}</div>
          <p class="realm-hero-desc eng-helper">${esc(realm.description)}</p>
        </div>
        <div class="realm-hero-score">
          <div class="score-ring-label">Realm Stars</div>
          <div class="score-ring-val">★ ${rStats.earned}<span> / ${rStats.maxStars}</span></div>
          <div class="score-ring-sub">${rStats.completed} / ${rStats.totalStages} mastered</div>
        </div>
      </section>

      <section class="stage-list">
        ${realm.stages.map((st, idx) => {
          const p = state.progress[st.id];
          const stars = p ? p.stars : 0;
          const bestPct = p && p.total ? Math.round((p.bestScore / p.total) * 100) : null;
          return `
            <article class="stage-card glass-card">
              <div class="stage-num-col">
                <div class="stage-circle">${realm.number}.${idx + 1}</div>
              </div>
              <div class="stage-info-col">
                <div class="stage-tags">
                  <span class="engine-badge">${esc(st.badge)}</span>
                  <span class="sutra-tag">Sūtras: ${st.sutraIds.map(id => id === 0 ? "Inv." : id).slice(0, 6).join(", ")}${st.sutraIds.length > 6 ? "…" : ""}</span>
                </div>
                <h2 class="stage-title">${esc(st.title)}</h2>
                <p class="stage-desc eng-helper">${esc(st.intro)}</p>
              </div>
              <div class="stage-action-col">
                ${renderStars(stars)}
                ${bestPct !== null ? `<div class="best-score-note">Best: ${bestPct}% (${p.bestScore}/${p.total})</div>` : `<div class="best-score-note">Not yet played</div>`}
                <button type="button" class="btn-primary" data-play-stage="${st.id}">
                  ${stars > 0 ? 'पुनः · Replay' : 'प्रारभताम् · Play'} →
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `;

    main.querySelector("#btn-back-map").addEventListener("click", openMap);
    main.querySelector("#btn-study-realm-sutras").addEventListener("click", () => window.NYAYA_CODEX.open("sutras", null, realm.id));
    main.querySelectorAll("[data-play-stage]").forEach(btn => {
      btn.addEventListener("click", () => openStage(realm.id, btn.dataset.playStage));
    });
  }

  // =========================================================================
  // VIEW 3: ACTIVE STAGE PLAYGROUND
  // =========================================================================
  function renderStageView(main) {
    const realm = window.NYAYA_REALMS.find(r => r.id === activeRealmId);
    const stage = realm && realm.stages.find(s => s.id === activeStageId);
    if (!realm || !stage) return openMap();

    main.innerHTML = `
      <div class="stage-topbar glass-surface">
        <button type="button" class="btn-back" id="btn-exit-stage">← ${esc(realm.devanagari)}</button>
        <div class="stage-topbar-center">
          <div class="stage-topbar-title">
            <span class="engine-badge">${esc(stage.badge)}</span>
            <strong>${esc(stage.title)}</strong>
          </div>
          <div class="stage-progress-wrap">
            <div class="progress-bar-track sm-track">
              <div class="progress-bar-fill" id="stage-progress-fill" style="width: 0%"></div>
            </div>
            <span class="stage-progress-label" id="stage-progress-label">1 / 1</span>
          </div>
        </div>
        <div class="stage-live-score">अङ्काः · <strong id="stage-live-score">0</strong></div>
      </div>

      <div id="stage-engine-mount" class="stage-mount"></div>
    `;

    main.querySelector("#btn-exit-stage").addEventListener("click", () => openRealm(realm.id));

    const mount = main.querySelector("#stage-engine-mount");
    const engineFn = window.NYAYA_ENGINES[stage.engine];
    if (!engineFn) {
      mount.innerHTML = `<div class="empty-state">Engine "${esc(stage.engine)}" not found.</div>`;
      return;
    }

    engineFn(stage, mount, {
      onProgress(currentIdx, total, currentScore) {
        const fill = document.getElementById("stage-progress-fill");
        const label = document.getElementById("stage-progress-label");
        const scoreEl = document.getElementById("stage-live-score");
        if (fill) fill.style.width = `${Math.round(((currentIdx + 1) / total) * 100)}%`;
        if (label) label.textContent = `${Math.min(currentIdx + 1, total)} / ${total}`;
        if (scoreEl) scoreEl.textContent = String(currentScore);
      },
      onComplete({ score, total, missed }) {
        const stars = calcStars(score, total);
        const prev = state.progress[stage.id];
        state.progress[stage.id] = {
          bestScore: prev ? Math.max(prev.bestScore, score) : score,
          total,
          stars: prev ? Math.max(prev.stars, stars) : stars,
          plays: (prev ? prev.plays : 0) + 1
        };
        saveState();
        lastResult = { realm, stage, score, total, stars, missed };
        currentView = "results";
        renderApp();
      }
    });
  }

  // =========================================================================
  // VIEW 4: RESULTS
  // =========================================================================
  function renderResultsView(main) {
    if (!lastResult) return openMap();
    const { realm, stage, score, total, stars, missed } = lastResult;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const nextInfo = getNextStageInfo(realm.id, stage.id);

    let praise = "Abhyāsaḥ Kāryaḥ — Keep Practicing";
    let praiseDev = "अभ्यासः कार्यः";
    if (stars === 3) { praise = "Uttamam! Supreme Mastery"; praiseDev = "उत्तमम् — सिद्धान्तसिद्धिः"; }
    else if (stars === 2) { praise = "Sādhu! Strong Nyāya Grasp"; praiseDev = "साधु — सुप्रयुक्तम्"; }
    else if (stars === 1) { praise = "Good Start — Revisit & Sharpen"; praiseDev = "प्रयत्नः प्रशंसनीयः"; }

    main.innerHTML = `
      <section class="results-card glass-card glass-reveal">
        <div class="results-eyebrow">${esc(realm.devanagari)} · ${esc(stage.title)}</div>
        <div class="results-stars-lg">${renderStars(stars)}</div>
        <h1 class="results-dev">${esc(praiseDev)}</h1>
        <div class="results-praise iast-text">${esc(praise)}</div>

        <div class="results-score-pill">
          <span>${score} / ${total} Correct</span>
          <span class="dot-sep">·</span>
          <strong>${pct}% Accuracy</strong>
        </div>

        <div class="results-actions">
          <button type="button" class="btn-secondary" id="btn-replay-stage">↻ पुनः · Replay</button>
          <button type="button" class="btn-secondary" id="btn-res-realm">प्रकरणम् · Realm</button>
          ${missed && missed.length > 0 ? `<button type="button" class="btn-secondary" id="btn-res-abhyasa">अभ्यासः · Drill Missed</button>` : ""}
          ${nextInfo ? `<button type="button" class="btn-primary" id="btn-next-stage">अग्रे · ${esc(nextInfo.stage.title)} →</button>`
                     : `<button type="button" class="btn-primary" id="btn-back-home">Quest Map →</button>`}
        </div>

        ${missed && missed.length > 0 ? `
          <div class="missed-review-section">
            <h3 class="missed-heading">पुनरभ्यासः · Saved to Abhyāsa Vault (${missed.length})</h3>
            <div class="missed-list">
              ${missed.map(m => `
                <div class="missed-item">
                  ${m.sanskrit ? `<div class="dev-primary" style="font-size:1.05rem;">${esc(m.sanskrit)}</div>` : ""}
                  <div class="missed-prompt">${esc(m.prompt)}</div>
                  <div class="missed-ans"><strong>सिद्धान्तः:</strong> ${esc(m.correct)}</div>
                  <p class="missed-exp">${esc(m.explanation)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : `<div class="perfect-banner">✦ निर्दोषम्! Flawless run — zero concepts missed!</div>`}
      </section>
    `;

    main.querySelector("#btn-replay-stage").addEventListener("click", () => openStage(realm.id, stage.id));
    main.querySelector("#btn-res-realm").addEventListener("click", () => openRealm(realm.id));
    const abhBtn = main.querySelector("#btn-res-abhyasa");
    if (abhBtn) abhBtn.addEventListener("click", () => window.NYAYA_ABHYASA && window.NYAYA_ABHYASA.openDrill({ stageId: stage.id }));
    const nextBtn = main.querySelector("#btn-next-stage");
    if (nextBtn && nextInfo) nextBtn.addEventListener("click", () => openStage(nextInfo.realm.id, nextInfo.stage.id));
    const homeBtn = main.querySelector("#btn-back-home");
    if (homeBtn) homeBtn.addEventListener("click", openMap);
  }

  // =========================================================================
  // GLASS SETTINGS POP-UP MODAL
  // =========================================================================
  function renderSettingsDrawer() {
    const body = document.getElementById("settings-body");
    if (!body) return;

    body.innerHTML = `
      <section>
        <h3 class="settings-group-title">Appearance</h3>
        <div class="setting-row">
          <div class="setting-row-text">
            <strong>Theme Mode</strong>
            <span>Switch between Dark and Light glass themes</span>
          </div>
          <div class="mode-toggle-group" role="group" aria-label="Theme Mode">
            <button type="button" class="mode-toggle-btn ${state.colorMode !== 'light' ? 'active' : ''}" data-color-mode="dark">☾ Dark</button>
            <button type="button" class="mode-toggle-btn ${state.colorMode === 'light' ? 'active' : ''}" data-color-mode="light">☀ Light</button>
          </div>
        </div>
      </section>

      <section>
        <h3 class="settings-group-title">Language &amp; Script Layers</h3>

        <div class="primary-script-pill">
          <span>Original Sanskrit (Devanāgarī)</span>
          <span>PRIMARY</span>
        </div>

        <div class="setting-row">
          <div class="setting-row-text">
            <strong>English Transliteration (IAST)</strong>
            <span>Show Latin diacritics (e.g., Sapta Padārthāḥ)</span>
          </div>
          <button type="button" role="switch" aria-checked="${state.showIAST}" class="switch-btn ${state.showIAST ? 'on' : ''}" id="sw-iast"></button>
        </div>

        <div class="setting-row">
          <div class="setting-row-text">
            <strong>English Meanings &amp; Hints</strong>
            <span>Show English translations &amp; helper prompts</span>
          </div>
          <button type="button" role="switch" aria-checked="${state.showEnglish}" class="switch-btn ${state.showEnglish ? 'on' : ''}" id="sw-english"></button>
        </div>

        <div class="live-script-preview">
          <div class="dev-primary" style="font-size:1.22rem;">गन्धवती पृथिवी</div>
          <div class="iast-text" style="font-size:0.88rem;">Gandhavatī pṛthivī</div>
          <div class="eng-helper" style="font-size:0.8rem;color:var(--text-muted);">Earth is that which possesses smell.</div>
        </div>
      </section>

      <section>
        <h3 class="settings-group-title">Study Preferences</h3>

        <div class="setting-row">
          <div class="setting-row-text">
            <strong>Progressive Hint Mode</strong>
            <span>Hide hints in Sūtra Forge &amp; Vṛtti Matrix until you press H</span>
          </div>
          <button type="button" role="switch" aria-checked="${state.progressiveHints}" class="switch-btn ${state.progressiveHints ? 'on' : ''}" id="sw-hints"></button>
        </div>

        <div class="kbd-grid" style="margin: 0.75rem 0;">
          <div><kbd>1–9</kbd> Pick option / medallion</div>
          <div><kbd>Enter</kbd> Verify / Next</div>
          <div><kbd>H</kbd> Reveal hint</div>
          <div><kbd>C</kbd> Toggle Codex</div>
          <div><kbd>?</kbd> Toggle Guide</div>
          <div><kbd>,</kbd> Toggle Settings</div>
        </div>

        <button type="button" class="btn-secondary" id="btn-settings-landing" style="width:100%;margin-bottom:0.6rem;">
          Revisit Landing Page
        </button>

        ${!confirmResetStep ? `
          <button type="button" class="danger-zone-btn" id="btn-reset-step1">Reset All Progress</button>
        ` : `
          <div style="display:flex;gap:0.5rem;">
            <button type="button" class="btn-secondary" id="btn-reset-cancel" style="flex:1;">Cancel</button>
            <button type="button" class="danger-zone-btn" id="btn-reset-confirm" style="flex:1;">Confirm Clear All</button>
          </div>
        `}
      </section>
    `;

    body.querySelectorAll("[data-color-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.colorMode = btn.dataset.colorMode === "light" ? "light" : "dark";
        saveState();
        applyPreferencesToDOM();
        renderSettingsDrawer();
      });
    });

    body.querySelector("#sw-iast").addEventListener("click", () => {
      state.showIAST = !state.showIAST;
      saveState();
      applyPreferencesToDOM();
      renderSettingsDrawer();
    });

    body.querySelector("#sw-english").addEventListener("click", () => {
      state.showEnglish = !state.showEnglish;
      saveState();
      applyPreferencesToDOM();
      renderSettingsDrawer();
    });

    body.querySelector("#sw-hints").addEventListener("click", () => {
      state.progressiveHints = !state.progressiveHints;
      saveState();
      applyPreferencesToDOM();
      renderSettingsDrawer();
    });

    body.querySelector("#btn-settings-landing").addEventListener("click", () => {
      closeSettings();
      openLanding();
    });

    const r1 = body.querySelector("#btn-reset-step1");
    if (r1) r1.addEventListener("click", () => { confirmResetStep = true; renderSettingsDrawer(); });
    const rc = body.querySelector("#btn-reset-cancel");
    if (rc) rc.addEventListener("click", () => { confirmResetStep = false; renderSettingsDrawer(); });
    const r2 = body.querySelector("#btn-reset-confirm");
    if (r2) r2.addEventListener("click", () => {
      state.progress = {};
      saveState();
      if (window.NYAYA_ABHYASA) window.NYAYA_ABHYASA.clearAll();
      if (window.NYAYA_STUDY) window.NYAYA_STUDY.resetProgress();
      confirmResetStep = false;
      closeSettings();
      openMap();
    });
  }

  function isSettingsOpen() {
    const d = document.getElementById("settings-drawer");
    return !!(d && d.classList.contains("open"));
  }

  function openSettings() {
    confirmResetStep = false;
    renderSettingsDrawer();
    document.getElementById("settings-overlay").classList.add("open");
    document.getElementById("settings-drawer").classList.add("open");
    document.body.classList.add("drawer-open");
  }

  function closeSettings() {
    const ov = document.getElementById("settings-overlay");
    const dr = document.getElementById("settings-drawer");
    if (ov) ov.classList.remove("open");
    if (dr) dr.classList.remove("open");
    if (!window.NYAYA_CODEX.isOpen() && !isGuideOpen()) document.body.classList.remove("drawer-open");
  }

  // =========================================================================
  // PLATFORM GUIDE POP-UP MODAL
  // =========================================================================
  function renderGuideModal() {
    const body = document.getElementById("guide-body");
    if (!body) return;
    body.innerHTML = `
      <div class="guide-intro-card">
        <strong>Welcome to Tarksangrah!</strong> This platform is designed to take you from reading and memorizing the original Sanskrit text of Annambhaṭṭa’s <em>Tarkasaṃgraha</em> to mastering its logic, categories, and definitions through interactive practice.
      </div>

      <div class="guide-grid">
        <section class="guide-card">
          <div class="guide-card-head">
            <span class="guide-num">1</span>
            <h3>Study Room</h3>
          </div>
          <p class="guide-purpose"><strong>Purpose:</strong> Read, listen to, and memorize all 70 Sūtras in order across the 6 classical Prakaraṇas.</p>
          <ul class="guide-list">
            <li><strong>Focused vs. Scroll Mode:</strong> Study one Sūtra at a time (<code>←</code>/<code>→</code>) or read an entire Prakaraṇa continuously with Next/Previous Prakaraṇa buttons.</li>
            <li><strong>Pronunciation Audio:</strong> Play the exact Sanskrit audio for any single Sūtra, toggle <strong>Loop</strong> for repetition, adjust speed (<code>0.75× / 1× / 1.25×</code>), or play the full Prakaraṇa.</li>
            <li><strong>On-Demand Layers:</strong> Reveal <em>Padaccheda</em> (word-by-word split), English meaning, IAST transliteration, or an interactive <strong>Visual Diagram</strong> whenever you need help.</li>
            <li><strong>Recite Mask (50% / 100%):</strong> Blur half or all of the Sanskrit words to test verbatim memorization—tap any blurred word to peek.</li>
            <li><strong>Study Tracking:</strong> Mark Sūtras as <strong>Studied</strong> to track progress, or click <strong>Ask in Class</strong> to bookmark tough Sūtras under the Flagged filter.</li>
          </ul>
        </section>

        <section class="guide-card">
          <div class="guide-card-head">
            <span class="guide-num">2</span>
            <h3>Nyay Quest &amp; Review</h3>
          </div>
          <p class="guide-purpose"><strong>Purpose:</strong> Turn passive reading into active mastery through interactive logic games.</p>
          <ul class="guide-list">
            <li><strong>6 Open Realms (18 Stages):</strong> Progress through categories, substances, qualities, perception, inference, fallacies, and absence across 10 mini-game formats.</li>
            <li><strong>Star Mastery:</strong> Earn up to 3 stars per stage to measure how well you recall definitions, classifications, and Nyāya reasoning.</li>
            <li><strong>Review (Mistake Vault):</strong> Every question you miss in Nyay Quest is automatically saved to the <strong>Review</strong> tab in the top bar so you can drill your weak spots until they stick.</li>
          </ul>
        </section>

        <section class="guide-card">
          <div class="guide-card-head">
            <span class="guide-num">3</span>
            <h3>Codex (Quick Reference Desk)</h3>
          </div>
          <p class="guide-purpose"><strong>Purpose:</strong> An always-available pocket reference (press <code>C</code> anytime) that slides open without losing your place.</p>
          <ul class="guide-list">
            <li><strong>Sūtras Search:</strong> Instantly search all 72 entries by Sanskrit, IAST, English keyword, or Sūtra number.</li>
            <li><strong>7 Padārthas:</strong> Bird’s-eye hierarchy of all 7 categories and their exact subdivisions.</li>
            <li><strong>24×9 Matrix:</strong> Interactive grid showing which of the 24 Guṇas reside in which of the 9 Dravyas.</li>
            <li><strong>Lakṣaṇa &amp; Sannikarṣa:</strong> Cheat sheet for the 3 definition defects and 6 sensory contact chains.</li>
            <li><strong>5 Hetvābhāsas:</strong> Side-by-side summary of all 5 inference fallacies and their subtypes.</li>
            <li><strong>Visual Atlas (8 Diagrams):</strong> All 8 interactive concept simulators (Ontology Flow, Venn Simulator, Ray Chains, Anumāna Radar, Kiln Firing, Causal Triad, Abhāva Timeline, and Samavāya Test) in one hub.</li>
          </ul>
        </section>

        <section class="guide-card">
          <div class="guide-card-head">
            <span class="guide-num">4</span>
            <h3>Landing Page, Settings &amp; Shortcuts</h3>
          </div>
          <p class="guide-purpose"><strong>Purpose:</strong> Tailor how much English/transliteration support you see and navigate quickly.</p>
          <ul class="guide-list">
            <li><strong>Maṅgalācaraṇa Splash:</strong> Hover or tap any word in the opening ślokas to inspect its meaning and compound word split (<em>samāsa</em>).</li>
            <li><strong>Settings (<code>⚙</code>):</strong> Toggle IAST transliteration, English helper text, or Progressive Hints, revisit the landing page, or reset your local progress.</li>
            <li><strong>Keyboard Shortcuts:</strong> Press <code>C</code> for Codex, <code>?</code> for this Guide, <code>,</code> for Settings, <code>←</code>/<code>→</code> in Study Room, <code>1–9</code> in Quest games, and <code>Esc</code> to close any window.</li>
          </ul>
        </section>
      </div>

      <div class="guide-routine-box">
        <div class="guide-routine-title">Recommended Study Flow</div>
        <div class="guide-routine-steps">
          <span><strong>Step 1:</strong> Listen &amp; read a Prakaraṇa in <strong>Study Room</strong></span>
          <span>→</span>
          <span><strong>Step 2:</strong> Open <strong>Padaccheda</strong> &amp; <strong>Visual Diagrams</strong> for hard concepts</span>
          <span>→</span>
          <span><strong>Step 3:</strong> Practice recall with <strong>Recite Mask</strong></span>
          <span>→</span>
          <span><strong>Step 4:</strong> Test yourself in <strong>Nyay Quest</strong> &amp; clear your <strong>Review</strong> vault</span>
        </div>
      </div>
    `;
  }

  function isGuideOpen() {
    const d = document.getElementById("guide-drawer");
    return !!(d && d.classList.contains("open"));
  }

  function openGuide() {
    renderGuideModal();
    const ov = document.getElementById("guide-overlay");
    const dr = document.getElementById("guide-drawer");
    if (ov) ov.classList.add("open");
    if (dr) dr.classList.add("open");
    document.body.classList.add("drawer-open");
  }

  function closeGuide() {
    const ov = document.getElementById("guide-overlay");
    const dr = document.getElementById("guide-drawer");
    if (ov) ov.classList.remove("open");
    if (dr) dr.classList.remove("open");
    if (!window.NYAYA_CODEX.isOpen() && !isSettingsOpen()) document.body.classList.remove("drawer-open");
  }

  // =========================================================================
  // NAVIGATION & INTERACTIONS
  // =========================================================================
  function openLanding() {
    showSplash();
  }

  function openStudy() {
    currentView = "study";
    activeRealmId = null;
    activeStageId = null;
    saveSessionNav({ screen: "study" });
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.NYAYA_OPEN_STUDY_SUTRA = function (sutraId) {
    currentView = "study";
    activeRealmId = null;
    activeStageId = null;
    saveSessionNav({ screen: "study" });
    if (splashActive) dismissSplash();
    syncSectionTheme();
    syncHeaderModeSwitcher();
    const main = document.getElementById("app-main");
    if (main && window.NYAYA_STUDY && typeof window.NYAYA_STUDY.jumpToSutra === "function") {
      window.NYAYA_STUDY.jumpToSutra(Number(sutraId), main, {
        onPracticeRealm(realmId) { openRealm(realmId); }
      });
    } else {
      renderApp();
    }
  };

  function openMap() {
    currentView = "map";
    activeRealmId = null;
    activeStageId = null;
    saveSessionNav({ screen: "map" });
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openRealm(realmId) {
    currentView = "realm";
    activeRealmId = realmId;
    activeStageId = null;
    saveSessionNav({ screen: "realm", realmId });
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openStage(realmId, stageId) {
    currentView = "stage";
    activeRealmId = realmId;
    activeStageId = stageId;
    saveSessionNav({ screen: "realm", realmId });
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncHeaderModeSwitcher() {
    const isStudy = currentView === "study";
    const swStudy = document.getElementById("nav-mode-study");
    const swPractice = document.getElementById("nav-mode-practice");
    const btnAbhyasa = document.getElementById("btn-open-abhyasa");
    if (swStudy) swStudy.classList.toggle("active", isStudy);
    if (swPractice) swPractice.classList.toggle("active", !isStudy);
    if (btnAbhyasa) btnAbhyasa.style.display = isStudy ? "none" : "";
    document.body.classList.toggle("mode-study", isStudy);
  }

  function renderApp() {
    const main = document.getElementById("app-main");
    if (!main) return;
    syncSectionTheme();
    syncHeaderModeSwitcher();
    if (currentView === "study" && window.NYAYA_STUDY) {
      window.NYAYA_STUDY.render(main, {
        onPracticeRealm(realmId) { openRealm(realmId); }
      });
    } else if (currentView === "map") renderMapView(main);
    else if (currentView === "realm") renderRealmView(main);
    else if (currentView === "stage") renderStageView(main);
    else if (currentView === "results") renderResultsView(main);
  }

  function updateAbhyasaBadge() {
    const badge = document.getElementById("abhyasa-count-badge");
    if (!badge || !window.NYAYA_ABHYASA) return;
    const count = window.NYAYA_ABHYASA.getDueCount();
    badge.textContent = String(count);
    badge.style.display = count > 0 ? "inline-block" : "none";
  }

  function init() {
    initAuthGate();
    applyPreferencesToDOM();
    window.NYAYA_CODEX.init();

    if (window.NYAYA_ABHYASA) {
      updateAbhyasaBadge();
      window.NYAYA_ABHYASA.subscribe(updateAbhyasaBadge);
    }

    document.getElementById("brand-home").addEventListener("click", () => {
      showPathwaySplash(true);
    });

    const navStudy = document.getElementById("nav-mode-study");
    const navPractice = document.getElementById("nav-mode-practice");
    if (navStudy) navStudy.addEventListener("click", openStudy);
    if (navPractice) navPractice.addEventListener("click", openMap);

    document.getElementById("btn-open-codex").addEventListener("click", () => {
      closeSettings();
      closeGuide();
      window.NYAYA_CODEX.open();
    });

    const guideBtn = document.getElementById("btn-open-guide");
    if (guideBtn) {
      guideBtn.addEventListener("click", () => {
        window.NYAYA_CODEX.close();
        closeSettings();
        openGuide();
      });
    }

    const closeGuideBtn = document.getElementById("btn-close-guide");
    if (closeGuideBtn) closeGuideBtn.addEventListener("click", closeGuide);
    const guideOverlay = document.getElementById("guide-overlay");
    if (guideOverlay) {
      guideOverlay.addEventListener("click", (e) => {
        if (e.target.id === "guide-overlay") closeGuide();
      });
    }

    document.getElementById("btn-open-settings").addEventListener("click", () => {
      window.NYAYA_CODEX.close();
      closeGuide();
      openSettings();
    });

    document.getElementById("btn-close-settings").addEventListener("click", closeSettings);
    document.getElementById("settings-overlay").addEventListener("click", (e) => {
      if (e.target.id === "settings-overlay") closeSettings();
    });

    document.getElementById("btn-open-abhyasa").addEventListener("click", () => {
      if (window.NYAYA_ABHYASA) window.NYAYA_ABHYASA.openDrill();
    });

    document.getElementById("btn-footer-landing").addEventListener("click", openLanding);

    // Global delegated handler for inline "Open Sutra X in Codex" buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-sutra]");
      if (btn) window.NYAYA_CODEX.open("sutras", Number(btn.dataset.openSutra));
    });

    // Cursor-tracking specular spotlight on all .glass-card elements
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".glass-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    // Scroll-adaptive floating glass pill header
    const header = document.getElementById("top-header");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
    }, { passive: true });

    // Centralized Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") {
        if (e.key === "Escape") { window.NYAYA_CODEX.close(); closeSettings(); closeGuide(); }
        return;
      }
      if (e.key === "Escape") {
        window.NYAYA_CODEX.close();
        closeSettings();
        closeGuide();
        return;
      }
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        if (isGuideOpen()) closeGuide();
        else { window.NYAYA_CODEX.close(); closeSettings(); openGuide(); }
        return;
      }
      if (e.key === "," && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        if (isSettingsOpen()) closeSettings();
        else { window.NYAYA_CODEX.close(); closeGuide(); openSettings(); }
        return;
      }
      if ((e.key === "c" || e.key === "C") && !e.metaKey && !e.ctrlKey) {
        if (window.NYAYA_CODEX.isOpen()) window.NYAYA_CODEX.close();
        else { closeSettings(); closeGuide(); window.NYAYA_CODEX.open(); }
        return;
      }
      if ((e.key === "h" || e.key === "H") && currentView === "stage") {
        const hintBtn = document.getElementById("btn-reveal-hint");
        if (hintBtn) hintBtn.click();
        return;
      }
      if (currentView === "study" && !splashActive && !window.NYAYA_CODEX.isOpen() && !isSettingsOpen() && !isGuideOpen()) {
        const main = document.getElementById("app-main");
        if (e.key === "ArrowLeft" && window.NYAYA_STUDY) window.NYAYA_STUDY.step(-1, main, { onPracticeRealm: openRealm });
        else if (e.key === "ArrowRight" && window.NYAYA_STUDY) window.NYAYA_STUDY.step(1, main, { onPracticeRealm: openRealm });
        return;
      }
      if (currentView === "stage" && !window.NYAYA_CODEX.isOpen() && !isSettingsOpen() && !isGuideOpen()) {
        if (/^[1-9]$/.test(e.key)) {
          const target = document.querySelector(`[data-key-idx="${e.key}"]:not(:disabled)`);
          if (target) target.click();
        } else if (e.key === "Enter") {
          const primary = document.querySelector("#stage-engine-mount .btn-primary:not(:disabled)");
          if (primary) primary.click();
        }
      }
    });

    // Restore current screen on refresh (so Cmd+R stays where you are!),
    // while a brand-new tab / Desktop launch starts fresh on the Maṅgalācaraṇa Splash.
    const savedNav = loadSessionNav();
    const overlay = document.getElementById("splash-overlay");
    if (!savedNav || savedNav.screen === "splash") {
      renderApp();
      showSplash();
    } else if (savedNav.screen === "pathway") {
      renderApp();
      showPathwaySplash(true);
    } else {
      splashActive = false;
      if (overlay) overlay.classList.add("splash-hidden");
      if (savedNav.screen === "study") {
        currentView = "study";
      } else if (savedNav.screen === "realm" && savedNav.realmId) {
        currentView = "realm";
        activeRealmId = savedNav.realmId;
      } else {
        currentView = "map";
      }
      renderApp();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
