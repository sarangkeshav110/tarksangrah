// Bespoke Interactive Mini-Game Engines (v2.0 — Sanskrit-First + Glass UI + Progressive Hints + Abhyasa Vault)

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

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function isProgressiveHintsOn() {
    return document.body.classList.contains("progressive-hints");
  }

  function renderClassNote(note) {
    if (!note) return "";
    return `
      <div class="class-note-box">
        <div class="class-note-header"><span>✦</span><span>Class Notes Insight</span></div>
        <div class="class-note-body gujarati-text">${esc(note)}</div>
      </div>
    `;
  }

  function renderPadacchedaFor(sutraIds) {
    if (!window.NYAYA_PADACCHEDA_UI || !sutraIds) return "";
    const first = Array.isArray(sutraIds) ? sutraIds[0] : sutraIds;
    if (!window.NYAYA_PADACCHEDA_UI.hasData(first)) return "";
    return window.NYAYA_PADACCHEDA_UI.render(first);
  }

  function renderSutraRefBtn(sutraIds) {
    if (!sutraIds || (Array.isArray(sutraIds) && !sutraIds.length)) return "";
    const first = Array.isArray(sutraIds) ? sutraIds[0] : sutraIds;
    return `<button class="btn-sutra-link" data-open-sutra="${first}" type="button">सूत्रम् ${first === 0 ? "मङ्गलम्" : first} · Open in Codex →</button>`;
  }

  function recordMissToVault(stage, item) {
    if (window.NYAYA_ABHYASA && typeof window.NYAYA_ABHYASA.recordMiss === "function") {
      const firstSutra = stage.sutraIds && stage.sutraIds.length ? stage.sutraIds[0] : null;
      window.NYAYA_ABHYASA.recordMiss({
        stageId: stage.id,
        sutraId: item.sutraId != null ? item.sutraId : firstSutra,
        sanskrit: item.sanskrit || "",
        prompt: item.prompt,
        correct: item.correct,
        explanation: item.explanation,
        classNote: item.classNote || ""
      });
    }
  }

  function smoothFocusFeedback(container, nextBtnSelector) {
    setTimeout(() => {
      const fb = container.querySelector(".feedback-panel");
      if (fb && typeof fb.scrollIntoView === "function") {
        fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (nextBtnSelector) {
        const nb = container.querySelector(nextBtnSelector);
        if (nb && typeof nb.focus === "function") nb.focus({ preventScroll: true });
      }
    }, 45);
  }

  const LAKSANA_SVGS = {
    ativyapti: `<svg viewBox="0 0 80 48" class="defect-svg" aria-hidden="true">
      <circle cx="30" cy="24" r="14" fill="rgba(96,165,250,0.20)" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="42" cy="24" rx="28" ry="18" fill="rgba(248,113,113,0.18)" stroke="#F87171" stroke-width="2" stroke-dasharray="4 2"/>
    </svg>`,
    avyapti: `<svg viewBox="0 0 80 48" class="defect-svg" aria-hidden="true">
      <circle cx="40" cy="24" r="18" fill="rgba(96,165,250,0.16)" stroke="currentColor" stroke-width="2"/>
      <circle cx="33" cy="24" r="9" fill="rgba(245,184,65,0.32)" stroke="#F5B841" stroke-width="2" stroke-dasharray="3 2"/>
    </svg>`,
    asambhava: `<svg viewBox="0 0 80 48" class="defect-svg" aria-hidden="true">
      <circle cx="22" cy="24" r="13" fill="rgba(96,165,250,0.20)" stroke="currentColor" stroke-width="2"/>
      <circle cx="58" cy="24" r="13" fill="rgba(248,113,113,0.20)" stroke="#F87171" stroke-width="2" stroke-dasharray="3 2"/>
    </svg>`,
    valid: `<svg viewBox="0 0 80 48" class="defect-svg" aria-hidden="true">
      <circle cx="40" cy="24" r="17" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="2.5"/>
      <circle cx="40" cy="24" r="13" fill="none" stroke="#F5B841" stroke-width="1.5" stroke-dasharray="3 2"/>
    </svg>`
  };

  window.NYAYA_ENGINES = {
    // =====================================================================
    // 1. TAXONOMY / CONCEPT SORTER (Sanskrit-First)
    // =====================================================================
    sorter(stage, container, callbacks) {
      const items = shuffle(stage.items);
      let idx = 0;
      let score = 0;
      let answered = false;
      let lastChoice = null;
      const missed = [];
      const isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

      function render() {
        const item = items[idx];
        callbacks.onProgress(idx, items.length, score);

        container.innerHTML = `
          <div class="engine-wrap sorter-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="sorter-card-zone">
              <div class="specimen-slip glass-card ${answered ? (lastChoice === item.answer ? 'is-correct' : 'is-wrong shake-once') : 'is-draggable'}"
                   draggable="${!answered && !isTouch}" id="active-sort-card">
                <div class="slip-badge">पदम् ${idx + 1} / ${items.length} ${!answered ? (isTouch ? '· Tap a Category' : '· Click or Drag to Sort') : ''}</div>
                ${item.sanskrit ? `<div class="slip-dev">${esc(item.sanskrit)}</div>` : ""}
                <div class="slip-prompt">${esc(item.prompt)}</div>
              </div>
            </div>

            <div class="bucket-grid">
              ${stage.buckets.map((b, bIdx) => {
                let stateCls = "";
                if (answered) {
                  if (b.id === item.answer) stateCls = "bucket-correct";
                  else if (b.id === lastChoice) stateCls = "bucket-wrong";
                  else stateCls = "bucket-dim";
                }
                return `
                  <button type="button" class="sort-bucket ${stateCls}" data-bucket="${b.id}" data-key-idx="${bIdx + 1}" ${answered ? "disabled" : ""}>
                    <div class="bucket-dev">${esc(b.devanagari)}</div>
                    <div class="bucket-title iast-text" style="font-style:normal;">${esc(b.label)}</div>
                    <div class="bucket-hint eng-helper">${esc(b.hint)}</div>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${lastChoice === item.answer ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${lastChoice === item.answer ? '✓ साधु! Sādhu — Correct' : '✕ पुनः विचारयतु — Review'}</span>
                  <span class="fb-answer-tag">${esc(stage.buckets.find(b => b.id === item.answer).devanagari)} <span class="iast-text">(${esc(stage.buckets.find(b => b.id === item.answer).label)})</span></span>
                </div>
                <p class="fb-text">${esc(item.explanation)}</p>
                ${renderClassNote(item.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(stage.sutraIds)}
                  <button type="button" class="btn-primary" id="btn-next-item">${idx + 1 < items.length ? 'अग्रे · Next →' : 'फलम् · View Results →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          const card = container.querySelector("#active-sort-card");
          if (card && !isTouch) {
            card.addEventListener("dragstart", (e) => {
              e.dataTransfer.setData("text/plain", item.id);
              card.classList.add("dragging");
            });
            card.addEventListener("dragend", () => card.classList.remove("dragging"));
          }
          container.querySelectorAll(".sort-bucket").forEach(btn => {
            btn.addEventListener("click", () => handlePick(btn.dataset.bucket));
            btn.addEventListener("dragover", (e) => { e.preventDefault(); btn.classList.add("drag-over"); });
            btn.addEventListener("dragleave", () => btn.classList.remove("drag-over"));
            btn.addEventListener("drop", (e) => {
              e.preventDefault();
              btn.classList.remove("drag-over");
              handlePick(btn.dataset.bucket);
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-item");
          container.querySelector("#btn-next-item").addEventListener("click", () => {
            idx++;
            answered = false;
            lastChoice = null;
            if (idx >= items.length) callbacks.onComplete({ score, total: items.length, missed });
            else render();
          });
        }
      }

      function handlePick(bucketId) {
        if (answered) return;
        const item = items[idx];
        answered = true;
        lastChoice = bucketId;
        if (bucketId === item.answer) {
          score++;
        } else {
          const bObj = stage.buckets.find(b => b.id === item.answer);
          const missRec = {
            sanskrit: item.sanskrit,
            prompt: item.prompt,
            correct: `${bObj.devanagari} (${bObj.label})`,
            explanation: item.explanation,
            classNote: item.classNote
          };
          missed.push(missRec);
          recordMissToVault(stage, missRec);
        }
        render();
      }

      render();
    },

    // =====================================================================
    // 2. CONCEPT DUEL (Sanskrit-First Reasoning)
    // =====================================================================
    concept_duel(stage, container, callbacks) {
      const questions = stage.questions.map(q => ({
        ...q,
        shuffledOptions: shuffle(q.options.map((text, i) => ({ text, isCorrect: i === q.correct })))
      }));
      let idx = 0;
      let score = 0;
      let chosenIdx = null;
      const missed = [];
      const letters = ["A", "B", "C", "D"];

      function render() {
        const q = questions[idx];
        const answered = chosenIdx !== null;
        const isCorrect = answered && q.shuffledOptions[chosenIdx].isCorrect;
        callbacks.onProgress(idx, questions.length, score);

        container.innerHTML = `
          <div class="engine-wrap duel-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>
            <div class="question-scroll glass-card">
              <div class="q-meta">प्रश्नः ${idx + 1} / ${questions.length}</div>
              ${q.sanskrit ? `<div class="q-dev-primary">${esc(q.sanskrit)}</div>` : ""}
              <h3 class="q-prompt">${esc(q.prompt)}</h3>
            </div>

            <div class="option-list">
              ${q.shuffledOptions.map((opt, i) => {
                let cls = "";
                if (answered) {
                  if (opt.isCorrect) cls = "opt-correct";
                  else if (i === chosenIdx) cls = "opt-wrong shake-once";
                  else cls = "opt-dim";
                }
                return `
                  <button type="button" class="option-card ${cls}" data-opt="${i}" data-key-idx="${i + 1}" ${answered ? "disabled" : ""}>
                    <span class="opt-letter">${letters[i]}</span>
                    <span class="opt-text">${esc(opt.text)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${isCorrect ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isCorrect ? '✓ साधु! Well Reasoned' : '✕ सिद्धान्तं पश्यतु — Review'}</span>
                </div>
                <p class="fb-text">${esc(q.explanation)}</p>
                ${renderClassNote(q.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(stage.sutraIds)}
                  <button type="button" class="btn-primary" id="btn-next-q">${idx + 1 < questions.length ? 'अग्रे · Next →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          container.querySelectorAll(".option-card").forEach(btn => {
            btn.addEventListener("click", () => {
              chosenIdx = Number(btn.dataset.opt);
              if (q.shuffledOptions[chosenIdx].isCorrect) {
                score++;
              } else {
                const rightOpt = q.shuffledOptions.find(o => o.isCorrect);
                const missRec = {
                  sanskrit: q.sanskrit,
                  prompt: q.prompt,
                  correct: rightOpt.text,
                  explanation: q.explanation,
                  classNote: q.classNote
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-q");
          container.querySelector("#btn-next-q").addEventListener("click", () => {
            idx++;
            chosenIdx = null;
            if (idx >= questions.length) callbacks.onComplete({ score, total: questions.length, missed });
            else render();
          });
        }
      }

      render();
    },

    // =====================================================================
    // 3. SUTRA / LAKSANA TILE BUILDER (Devanagari Primary Tiles!)
    // =====================================================================
    tile_builder(stage, container, callbacks) {
      const puzzles = stage.puzzles;
      let idx = 0;
      let score = 0;
      let pool = [];
      let placed = [];
      let checked = false;
      let wasRight = false;
      let hintRevealed = false;
      const missed = [];

      function initPuzzle() {
        const p = puzzles[idx];
        const indexed = p.tiles.map((t, i) => ({ ...t, origIdx: i }));
        pool = shuffle(indexed);
        if (indexed.length > 1 && pool.every((t, i) => t.origIdx === i)) pool.reverse();
        placed = [];
        checked = false;
        wasRight = false;
        hintRevealed = false;
      }

      function render() {
        const p = puzzles[idx];
        const hideHint = isProgressiveHintsOn() && !hintRevealed && !checked;
        callbacks.onProgress(idx, puzzles.length, score);

        container.innerHTML = `
          <div class="engine-wrap tile-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>
            <div class="question-scroll glass-card">
              <div class="q-meta">सूत्रम् ${p.sutraId} · Forging ${idx + 1} / ${puzzles.length}</div>
              <h3 class="q-prompt">${esc(p.prompt)}</h3>
              ${hideHint
                ? `<button type="button" class="hint-reveal-btn" id="btn-reveal-hint">💡 अर्थं दर्शयतु · Reveal English Meaning (H)</button>`
                : `<p class="tile-eng-hint eng-helper"><strong>अर्थः · Meaning:</strong> “${esc(p.englishHint)}”</p>`}
            </div>

            <div class="forge-tray ${checked ? (wasRight ? 'tray-correct' : 'tray-wrong shake-once') : ''}">
              <div class="tray-label">सूत्रनिर्माणम् · Forged Sūtra Scroll (click a tile to return)</div>
              <div class="tray-slots">
                ${placed.length === 0
                  ? `<span class="tray-placeholder">Tap Sanskrit tiles below in exact Sūtra order…</span>`
                  : placed.map((t, pos) => `
                      <button type="button" class="sutra-tile placed-tile" data-remove="${pos}" ${checked ? "disabled" : ""}>
                        <span class="tile-dev-main">${esc(t.dev)}</span>
                        <span class="iast-text tile-iast">${esc(t.iast)}</span>
                      </button>
                    `).join("")}
              </div>
            </div>

            <div class="tile-bank glass-surface">
              ${pool.map((t, pos) => `
                <button type="button" class="sutra-tile bank-tile" data-add="${pos}" ${checked ? "disabled" : ""}>
                  <span class="tile-dev-main">${esc(t.dev)}</span>
                  <span class="iast-text tile-iast">${esc(t.iast)}</span>
                </button>
              `).join("")}
            </div>

            ${!checked ? `
              <div class="engine-actions">
                <button type="button" class="btn-secondary" id="btn-clear-tiles" ${placed.length === 0 ? "disabled" : ""}>पुनः · Reset</button>
                <button type="button" class="btn-primary" id="btn-check-tiles" ${pool.length > 0 ? "disabled" : ""}>परीक्षताम् · Verify Sūtra</button>
              </div>
            ` : `
              <div class="feedback-panel glass-reveal ${wasRight ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${wasRight ? '✓ उत्तमम्! Exact Sūtra Forged' : '✕ शुद्धक्रमः — Exact Sūtra Order'}</span>
                </div>
                <div class="correct-sutra-display">
                  <div class="sutra-dev-full">${esc(p.tiles.map(t => t.dev).join(" "))}</div>
                  <div class="iast-text sutra-iast-full">${esc(p.tiles.map(t => t.iast).join(" "))}</div>
                </div>
                ${renderPadacchedaFor(p.sutraId)}
                ${renderClassNote(p.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(p.sutraId)}
                  <button type="button" class="btn-primary" id="btn-next-puzzle">${idx + 1 < puzzles.length ? 'अग्रे · Next Sūtra →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            `}
          </div>
        `;

        const hintBtn = container.querySelector("#btn-reveal-hint");
        if (hintBtn) hintBtn.addEventListener("click", () => { hintRevealed = true; render(); });

        if (!checked) {
          container.querySelectorAll("[data-add]").forEach(btn => {
            btn.addEventListener("click", () => {
              placed.push(pool.splice(Number(btn.dataset.add), 1)[0]);
              render();
            });
          });
          container.querySelectorAll("[data-remove]").forEach(btn => {
            btn.addEventListener("click", () => {
              pool.push(placed.splice(Number(btn.dataset.remove), 1)[0]);
              render();
            });
          });
          container.querySelector("#btn-clear-tiles").addEventListener("click", () => {
            pool = pool.concat(placed);
            placed = [];
            render();
          });
          container.querySelector("#btn-check-tiles").addEventListener("click", () => {
            checked = true;
            wasRight = placed.every((t, i) => t.origIdx === i);
            if (wasRight) {
              score++;
            } else {
              const missRec = {
                sutraId: p.sutraId,
                sanskrit: p.tiles.map(t => t.dev).join(" "),
                prompt: p.prompt,
                correct: p.tiles.map(t => t.dev).join(" ") + " (" + p.tiles.map(t => t.iast).join(" ") + ")",
                explanation: p.englishHint,
                classNote: p.classNote
              };
              missed.push(missRec);
              recordMissToVault(stage, missRec);
            }
            render();
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-puzzle");
          container.querySelector("#btn-next-puzzle").addEventListener("click", () => {
            idx++;
            if (idx >= puzzles.length) callbacks.onComplete({ score, total: puzzles.length, missed });
            else { initPuzzle(); render(); }
          });
        }
      }

      initPuzzle();
      render();
    },

    // =====================================================================
    // 4. DRAVYA BLUEPRINT LAB (Sanskrit-First Specimen)
    // =====================================================================
    blueprint(stage, container, callbacks) {
      const specimens = stage.specimens.map(sp => ({
        ...sp,
        slots: sp.slots.map(sl => ({ ...sl, shuffled: shuffle(sl.options) }))
      }));
      let idx = 0;
      let score = 0;
      let selections = [];
      let checked = false;
      const missed = [];

      function initSpec() {
        selections = specimens[idx].slots.map(() => null);
        checked = false;
      }

      function render() {
        const sp = specimens[idx];
        const allPicked = selections.every(s => s !== null);
        const correctCount = checked ? sp.slots.filter((sl, i) => selections[i] === sl.answer).length : 0;
        const isPerfect = checked && correctCount === sp.slots.length;
        callbacks.onProgress(idx, specimens.length, score);

        container.innerHTML = `
          <div class="engine-wrap blueprint-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="blueprint-header-card glass-card">
              <div>
                <div class="q-meta">द्रव्यम् ${idx + 1} / ${specimens.length} · सूत्रम् ${sp.sutraId}</div>
                <h3 class="blueprint-dev">${esc(sp.devanagari)}</h3>
                <div class="blueprint-title iast-text" style="font-style:normal;">${esc(sp.name)}</div>
              </div>
              ${sp.sutraId === 9 ? `
                <div class="atomic-ribbon" title="Class Notes: Atomic Buildup">
                  <span>परमाणु (1)</span><span>→</span>
                  <span>द्व्यणुक (2)</span><span>→</span>
                  <span>त्र्यणुक (6)</span><span>→</span>
                  <span>चतुरणुक (24)</span>
                </div>
              ` : ""}
            </div>

            <div class="blueprint-slots">
              ${sp.slots.map((sl, sIdx) => {
                const picked = selections[sIdx];
                const slotRight = checked && picked === sl.answer;
                const slotWrong = checked && picked !== sl.answer;
                return `
                  <div class="bp-slot-group glass-surface ${slotRight ? 'bp-correct' : ''} ${slotWrong ? 'bp-wrong' : ''}">
                    <div class="bp-slot-label">
                      <span>${sIdx + 1}. ${esc(sl.label)}</span>
                      ${checked ? `<span class="bp-mark">${slotRight ? '✓ साधु' : '✕ Review'}</span>` : ""}
                    </div>
                    <div class="bp-chips">
                      ${sl.shuffled.map(opt => {
                        let cls = "";
                        if (!checked && picked === opt) cls = "chip-selected";
                        if (checked) {
                          if (opt === sl.answer) cls = "chip-correct";
                          else if (opt === picked) cls = "chip-wrong";
                          else cls = "chip-dim";
                        }
                        return `
                          <button type="button" class="bp-chip ${cls}" data-slot="${sIdx}" data-val="${esc(opt)}" ${checked ? "disabled" : ""}>
                            ${esc(opt)}
                          </button>
                        `;
                      }).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>

            ${!checked ? `
              <div class="engine-actions">
                <button type="button" class="btn-primary" id="btn-verify-bp" ${!allPicked ? "disabled" : ""}>परीक्षताम् · Inspect Specimen</button>
              </div>
            ` : `
              <div class="feedback-panel glass-reveal ${isPerfect ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isPerfect ? '✓ उत्तमम्! Flawless Dravya Blueprint' : `Matched ${correctCount} / ${sp.slots.length} attributes`}</span>
                </div>
                ${renderPadacchedaFor(sp.sutraId)}
                ${renderClassNote(sp.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(sp.sutraId)}
                  <button type="button" class="btn-primary" id="btn-next-bp">${idx + 1 < specimens.length ? 'अग्रे · Next Substance →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            `}
          </div>
        `;

        if (!checked) {
          container.querySelectorAll(".bp-chip").forEach(btn => {
            btn.addEventListener("click", () => {
              selections[Number(btn.dataset.slot)] = btn.dataset.val;
              render();
            });
          });
          container.querySelector("#btn-verify-bp").addEventListener("click", () => {
            checked = true;
            const right = sp.slots.filter((sl, i) => selections[i] === sl.answer).length;
            if (right === sp.slots.length) {
              score++;
            } else {
              sp.slots.forEach((sl, i) => {
                if (selections[i] !== sl.answer) {
                  const missRec = {
                    sutraId: sp.sutraId,
                    sanskrit: sp.devanagari,
                    prompt: `${sp.name} — ${sl.label}`,
                    correct: sl.answer,
                    explanation: sp.classNote || `Review Sūtra ${sp.sutraId}`,
                    classNote: sp.classNote
                  };
                  missed.push(missRec);
                  recordMissToVault(stage, missRec);
                }
              });
            }
            render();
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-bp");
          container.querySelector("#btn-next-bp").addEventListener("click", () => {
            idx++;
            if (idx >= specimens.length) callbacks.onComplete({ score, total: specimens.length, missed });
            else { initSpec(); render(); }
          });
        }
      }

      initSpec();
      render();
    },

    // =====================================================================
    // 5. LAKSANA INSPECTOR (Defect Lab: Ativyapti / Avyapti / Asambhava / Valid)
    // =====================================================================
    laksana_lab(stage, container, callbacks) {
      const cases = stage.cases;
      let idx = 0;
      let score = 0;
      let verdict = null;
      const missed = [];

      const VERDICTS = [
        { id: "ativyapti", label: "Ativyāpti", dev: "अतिव्याप्तिः", sub: "Over-extension (spills into non-targets)" },
        { id: "avyapti", label: "Avyāpti", dev: "अव्याप्तिः", sub: "Under-extension (misses part of target)" },
        { id: "asambhava", label: "Asaṃbhava", dev: "असंभवः", sub: "Impossibility (occurs in zero targets)" },
        { id: "valid", label: "Śuddha Lakṣaṇa", dev: "शुद्धलक्षणम्", sub: "Defect-free exact definition" }
      ];

      function render() {
        const c = cases[idx];
        const answered = verdict !== null;
        const isRight = answered && verdict === c.verdict;
        callbacks.onProgress(idx, cases.length, score);

        container.innerHTML = `
          <div class="engine-wrap laksana-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="question-scroll glass-card">
              <div class="q-meta">लक्षणपरीक्षा ${idx + 1} / ${cases.length} · लक्ष्यम्: <strong>${esc(c.target)}</strong></div>
              <div class="q-dev-primary">${esc(c.sanskrit)}</div>
              <div class="candidate-quote eng-helper">“${esc(c.candidate)}”</div>
            </div>

            <div class="verdict-grid">
              ${VERDICTS.map((v, vIdx) => {
                let cls = "";
                if (answered) {
                  if (v.id === c.verdict) cls = "verdict-correct";
                  else if (v.id === verdict) cls = "verdict-wrong shake-once";
                  else cls = "verdict-dim";
                }
                return `
                  <button type="button" class="verdict-card ${cls}" data-verdict="${v.id}" data-key-idx="${vIdx + 1}" ${answered ? "disabled" : ""}>
                    ${LAKSANA_SVGS[v.id]}
                    <div class="verdict-dev">${esc(v.dev)}</div>
                    <div class="verdict-title iast-text" style="font-style:normal;">${esc(v.label)}</div>
                    <div class="verdict-sub eng-helper">${esc(v.sub)}</div>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${isRight ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isRight ? '✓ साधु! Razor-Sharp Parīkṣā' : '✕ लक्षणदोषं पश्यतु'}</span>
                  <span class="fb-answer-tag">${esc(VERDICTS.find(v => v.id === c.verdict).dev)} <span class="iast-text">(${esc(VERDICTS.find(v => v.id === c.verdict).label)})</span></span>
                </div>
                <p class="fb-text">${esc(c.explanation)}</p>
                ${renderClassNote(c.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(stage.sutraIds)}
                  <button type="button" class="btn-primary" id="btn-next-case">${idx + 1 < cases.length ? 'अग्रे · Next Case →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          container.querySelectorAll(".verdict-card").forEach(btn => {
            btn.addEventListener("click", () => {
              verdict = btn.dataset.verdict;
              if (verdict === c.verdict) {
                score++;
              } else {
                const vObj = VERDICTS.find(v => v.id === c.verdict);
                const missRec = {
                  sanskrit: c.sanskrit,
                  prompt: c.candidate,
                  correct: `${vObj.dev} (${vObj.label})`,
                  explanation: c.explanation,
                  classNote: c.classNote
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-case");
          container.querySelector("#btn-next-case").addEventListener("click", () => {
            idx++;
            verdict = null;
            if (idx >= cases.length) callbacks.onComplete({ score, total: cases.length, missed });
            else render();
          });
        }
      }

      render();
    },

    // =====================================================================
    // 6. VRTTI MATRIX (9 Dravya Medallions — Sanskrit-First)
    // =====================================================================
    vrtti_matrix(stage, container, callbacks) {
      const challenges = stage.challenges;
      const dravyas = window.NYAYA_KNOWLEDGE.dravyas;
      let idx = 0;
      let score = 0;
      let selected = new Set();
      let checked = false;
      let isExact = false;
      let hintRevealed = false;
      const missed = [];

      function render() {
        const ch = challenges[idx];
        const ansSet = new Set(ch.answer);
        const hideHint = isProgressiveHintsOn() && !hintRevealed && !checked;
        callbacks.onProgress(idx, challenges.length, score);

        container.innerHTML = `
          <div class="engine-wrap vrtti-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="question-scroll glass-card">
              <div class="q-meta">वृत्तिपरीक्षा ${idx + 1} / ${challenges.length} · सूत्रम् ${ch.sutraId}</div>
              <div class="q-dev-primary">${esc(ch.devanagari)} — कस्मिन् द्रव्ये वर्तते?</div>
              <h3 class="q-prompt"><span class="iast-text" style="font-style:normal;">Where does <span class="highlight-term">${esc(ch.term)}</span> reside?</span></h3>
              ${hideHint
                ? `<button type="button" class="hint-reveal-btn" id="btn-reveal-hint">💡 सङ्केतः · Reveal Hint (H)</button>`
                : `<p class="vrtti-hint eng-helper"><em>Hint: ${esc(ch.hint)}</em></p>`}
            </div>

            <div class="medallion-grid">
              ${dravyas.map((d, i) => {
                const isSel = selected.has(d.id);
                const isAns = ansSet.has(d.id);
                let cls = isSel ? "med-selected" : "";
                let badge = "";
                if (checked) {
                  if (isSel && isAns) { cls = "med-correct"; badge = "✓"; }
                  else if (!isSel && isAns) { cls = "med-missed"; badge = "Missed"; }
                  else if (isSel && !isAns) { cls = "med-wrong"; badge = "✕"; }
                  else { cls = "med-dim"; }
                }
                return `
                  <button type="button" class="dravya-medallion ${cls}" data-dravya="${d.id}" data-key-idx="${i + 1}" ${checked ? "disabled" : ""}>
                    <span class="med-num">${i + 1}</span>
                    ${badge ? `<span class="med-badge">${badge}</span>` : ""}
                    <div class="med-dev">${esc(d.devanagari)}</div>
                    <div class="med-name iast-text" style="font-style:normal;">${esc(d.name)}</div>
                    <div class="med-eng eng-helper">${esc(d.english)}</div>
                  </button>
                `;
              }).join("")}
            </div>

            ${!checked ? `
              <div class="engine-actions">
                <button type="button" class="btn-secondary" id="btn-clear-vrtti" ${selected.size === 0 ? "disabled" : ""}>पुनः · Clear (${selected.size})</button>
                <button type="button" class="btn-primary" id="btn-verify-vrtti" ${selected.size === 0 ? "disabled" : ""}>परीक्षताम् · Verify Vṛtti (${selected.size})</button>
              </div>
            ` : `
              <div class="feedback-panel glass-reveal ${isExact ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isExact ? '✓ साधु! Exact Vṛtti Locus' : '✕ वृत्तिं परीक्षताम् — Compare'}</span>
                  <span class="fb-answer-tag">${ch.answer.length} / 9 द्रव्याणि</span>
                </div>
                <p class="fb-text">${esc(ch.explanation)}</p>
                ${renderPadacchedaFor(ch.sutraId)}
                ${renderClassNote(ch.classNote)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(ch.sutraId)}
                  <button type="button" class="btn-primary" id="btn-next-vrtti">${idx + 1 < challenges.length ? 'अग्रे · Next Quality →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            `}
          </div>
        `;

        const hintBtn = container.querySelector("#btn-reveal-hint");
        if (hintBtn) hintBtn.addEventListener("click", () => { hintRevealed = true; render(); });

        if (!checked) {
          container.querySelectorAll(".dravya-medallion").forEach(btn => {
            btn.addEventListener("click", () => {
              const id = btn.dataset.dravya;
              if (selected.has(id)) selected.delete(id);
              else selected.add(id);
              render();
            });
          });
          container.querySelector("#btn-clear-vrtti").addEventListener("click", () => { selected.clear(); render(); });
          container.querySelector("#btn-verify-vrtti").addEventListener("click", () => {
            checked = true;
            isExact = selected.size === ansSet.size && [...ansSet].every(id => selected.has(id));
            if (isExact) {
              score++;
            } else {
              const names = ch.answer.map(id => {
                const d = dravyas.find(x => x.id === id);
                return `${d.devanagari} (${d.name})`;
              }).join(", ");
              const missRec = {
                sutraId: ch.sutraId,
                sanskrit: ch.devanagari,
                prompt: `Vṛtti of ${ch.term}`,
                correct: names,
                explanation: ch.explanation,
                classNote: ch.classNote
              };
              missed.push(missRec);
              recordMissToVault(stage, missRec);
            }
            render();
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-vrtti");
          container.querySelector("#btn-next-vrtti").addEventListener("click", () => {
            idx++;
            selected = new Set();
            checked = false;
            isExact = false;
            hintRevealed = false;
            if (idx >= challenges.length) callbacks.onComplete({ score, total: challenges.length, missed });
            else render();
          });
        }
      }

      render();
    },

    // =====================================================================
    // 7. CAUSAL TRIAD LAB
    // =====================================================================
    causal_triad(stage, container, callbacks) {
      const scenarios = stage.scenarios;
      let idx = 0;
      let score = 0;
      let cards = [];
      let assigned = { samavayi: null, asamavayi: null, nimitta: null };
      let activeCardId = null;
      let checked = false;
      const missed = [];

      const PILLARS = [
        { id: "samavayi", title: "Samavāyī-kāraṇa", dev: "समवायिकारणम्", desc: "Inherent substratum in which the effect arises" },
        { id: "asamavayi", title: "Asamavāyī-kāraṇa", dev: "असमवायिकारणम्", desc: "Arrangement or quality inhering in the same substratum" },
        { id: "nimitta", title: "Nimitta-kāraṇa", dev: "निमित्तकारणम्", desc: "External agent, tool, or instrumental condition" }
      ];

      function initScenario() {
        cards = shuffle(scenarios[idx].cards);
        assigned = { samavayi: null, asamavayi: null, nimitta: null };
        activeCardId = cards[0].id;
        checked = false;
      }

      function render() {
        const sc = scenarios[idx];
        const placedIds = new Set(Object.values(assigned).filter(Boolean));
        const unplaced = cards.filter(c => !placedIds.has(c.id));
        const allPlaced = unplaced.length === 0;
        const isPerfect = checked && PILLARS.every(p => {
          const card = cards.find(c => c.id === assigned[p.id]);
          return card && card.answer === p.id;
        });
        callbacks.onProgress(idx, scenarios.length, score);

        container.innerHTML = `
          <div class="engine-wrap causal-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="question-scroll glass-card">
              <div class="q-meta">कार्यम् ${idx + 1} / ${scenarios.length} · सूत्रम् ${sc.sutraId}</div>
              <div class="q-dev-primary">${esc(sc.devanagari)}</div>
              <h3 class="q-prompt">Effect: <span class="highlight-term">${esc(sc.effect)}</span></h3>
              <p class="vrtti-hint eng-helper">${esc(sc.description)}</p>
            </div>

            ${!checked ? `
              <div class="causal-bank glass-surface">
                <div class="tray-label">Select a cause chip, then tap a pillar below</div>
                <div class="causal-chips">
                  ${unplaced.length === 0
                    ? `<span class="tray-placeholder">All 3 causes assigned — verify below or tap any pillar to swap!</span>`
                    : unplaced.map(c => `
                        <button type="button" class="causal-chip ${activeCardId === c.id ? 'chip-active' : ''}" draggable="true" data-card="${c.id}">
                          <span class="chip-dev">${esc(c.dev)}</span>
                          <span class="eng-helper">${esc(c.label)}</span>
                        </button>
                      `).join("")}
                </div>
              </div>
            ` : ""}

            <div class="pillar-grid">
              ${PILLARS.map(p => {
                const card = cards.find(c => c.id === assigned[p.id]);
                let cls = card ? "pillar-filled" : "";
                if (checked) cls = (card && card.answer === p.id) ? "pillar-correct" : "pillar-wrong";
                return `
                  <div class="causal-pillar glass-card ${cls}" data-pillar="${p.id}">
                    <div class="pillar-cap">
                      <div class="pillar-dev">${esc(p.dev)}</div>
                      <div class="pillar-title iast-text" style="font-style:normal;">${esc(p.title)}</div>
                    </div>
                    <div class="pillar-desc eng-helper">${esc(p.desc)}</div>
                    <div class="pillar-slot">
                      ${card ? `
                        <div class="slotted-cause">
                          <div class="dev-primary" style="font-size:1.05rem;">${esc(card.dev)}</div>
                          <strong class="eng-helper">${esc(card.label)}</strong>
                          ${!checked ? `<span class="remove-hint">(tap to unassign)</span>` : ""}
                        </div>
                      ` : `<span class="slot-empty">अत्र स्थापयतु · Place Here</span>`}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>

            ${!checked ? `
              <div class="engine-actions">
                <button type="button" class="btn-secondary" id="btn-reset-causal" ${placedIds.size === 0 ? "disabled" : ""}>पुनः · Reset</button>
                <button type="button" class="btn-primary" id="btn-verify-causal" ${!allPlaced ? "disabled" : ""}>परीक्षताम् · Verify Causes</button>
              </div>
            ` : `
              <div class="feedback-panel glass-reveal ${isPerfect ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isPerfect ? '✓ साधु! Causal Triad Mastered' : '✕ कारणत्रयं पश्यतु'}</span>
                </div>
                <p class="fb-text">${esc(sc.explanation)}</p>
                ${renderPadacchedaFor(sc.sutraId)}
                <div class="fb-actions">
                  ${renderSutraRefBtn(sc.sutraId)}
                  <button type="button" class="btn-primary" id="btn-next-causal">${idx + 1 < scenarios.length ? 'अग्रे · Next Effect →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            `}
          </div>
        `;

        if (!checked) {
          container.querySelectorAll(".causal-chip").forEach(btn => {
            btn.addEventListener("click", () => { activeCardId = btn.dataset.card; render(); });
            btn.addEventListener("dragstart", (e) => { activeCardId = btn.dataset.card; e.dataTransfer.setData("text/plain", btn.dataset.card); });
          });
          container.querySelectorAll(".causal-pillar").forEach(pil => {
            const pId = pil.dataset.pillar;
            pil.addEventListener("click", () => {
              if (assigned[pId]) {
                activeCardId = assigned[pId];
                assigned[pId] = null;
                render();
              } else if (activeCardId) {
                assigned[pId] = activeCardId;
                const rem = cards.filter(c => !Object.values(assigned).includes(c.id));
                activeCardId = rem.length ? rem[0].id : null;
                render();
              }
            });
            pil.addEventListener("dragover", (e) => { e.preventDefault(); pil.classList.add("drag-over"); });
            pil.addEventListener("dragleave", () => pil.classList.remove("drag-over"));
            pil.addEventListener("drop", (e) => {
              e.preventDefault();
              pil.classList.remove("drag-over");
              const cId = e.dataTransfer.getData("text/plain") || activeCardId;
              if (cId) {
                Object.keys(assigned).forEach(k => { if (assigned[k] === cId) assigned[k] = null; });
                assigned[pId] = cId;
                const rem = cards.filter(c => !Object.values(assigned).includes(c.id));
                activeCardId = rem.length ? rem[0].id : null;
                render();
              }
            });
          });
          container.querySelector("#btn-reset-causal").addEventListener("click", () => {
            assigned = { samavayi: null, asamavayi: null, nimitta: null };
            activeCardId = cards[0].id;
            render();
          });
          container.querySelector("#btn-verify-causal").addEventListener("click", () => {
            checked = true;
            const perfect = PILLARS.every(p => {
              const c = cards.find(x => x.id === assigned[p.id]);
              return c && c.answer === p.id;
            });
            if (perfect) {
              score++;
            } else {
              const missRec = {
                sutraId: sc.sutraId,
                sanskrit: sc.devanagari,
                prompt: `Causal Triad of ${sc.effect}`,
                correct: sc.cards.map(c => `${c.answer}: ${c.label}`).join(" · "),
                explanation: sc.explanation
              };
              missed.push(missRec);
              recordMissToVault(stage, missRec);
            }
            render();
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-causal");
          container.querySelector("#btn-next-causal").addEventListener("click", () => {
            idx++;
            if (idx >= scenarios.length) callbacks.onComplete({ score, total: scenarios.length, missed });
            else { initScenario(); render(); }
          });
        }
      }

      initScenario();
      render();
    },

    // =====================================================================
    // 8. SIX SANNIKARSA PATHWAY TRACER
    // =====================================================================
    sannikarsa_tracer(stage, container, callbacks) {
      const scenes = stage.scenes;
      const allSix = window.NYAYA_KNOWLEDGE.sannikarsas;
      let idx = 0;
      let score = 0;
      let picked = null;
      const missed = [];

      function render() {
        const sc = scenes[idx];
        const answered = picked !== null;
        const isRight = answered && picked === sc.answer;
        callbacks.onProgress(idx, scenes.length, score);

        container.innerHTML = `
          <div class="engine-wrap tracer-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="question-scroll glass-card">
              <div class="q-meta">प्रत्यक्ष-सन्निकर्षः ${idx + 1} / ${scenes.length} · सूत्रम् ३९</div>
              <div class="q-dev-primary">${esc(sc.sanskrit)}</div>
              <h3 class="q-prompt">${esc(sc.title)}</h3>

              <div class="pathway-diagram">
                <div class="path-node">
                  <span class="node-tag">इन्द्रियम् · Sense</span>
                  <strong>${esc(sc.sense)}</strong>
                </div>
                <div class="path-connector ${answered ? (isRight ? 'conn-lit' : 'conn-rev') : ''}">
                  <span class="conn-line"></span>
                  <span class="conn-pill">${answered ? esc(allSix.find(s => s.id === sc.answer).devanagari) : 'कः सन्निकर्षः?'}</span>
                  <span class="conn-line"></span>
                </div>
                <div class="path-node">
                  <span class="node-tag">अर्थः · Object</span>
                  <strong>${esc(sc.object)}</strong>
                </div>
              </div>

              ${answered ? `
                <div class="chain-steps">
                  ${sc.steps.map((st, i) => `<span class="chain-chip">${esc(st)}</span>${i < sc.steps.length - 1 ? `<span class="chain-arrow">→</span>` : ""}`).join("")}
                </div>
              ` : ""}
            </div>

            <div class="sannikarsa-grid">
              ${allSix.map((sn, i) => {
                let cls = "";
                if (answered) {
                  if (sn.id === sc.answer) cls = "opt-correct";
                  else if (sn.id === picked) cls = "opt-wrong shake-once";
                  else cls = "opt-dim";
                }
                return `
                  <button type="button" class="sannikarsa-btn ${cls}" data-sn="${sn.id}" data-key-idx="${i + 1}" ${answered ? "disabled" : ""}>
                    <div class="sn-num">${i + 1}</div>
                    <div>
                      <div class="sn-dev">${esc(sn.devanagari)}</div>
                      <div class="sn-name iast-text" style="font-style:normal;">${esc(sn.name)}</div>
                      <div class="sn-eng eng-helper">${esc(sn.english)}</div>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${isRight ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isRight ? '✓ साधु! Direct Realist Pathway Traced' : '✕ सन्निकर्षक्रमं पश्यतु'}</span>
                </div>
                <p class="fb-text">${esc(sc.explanation)}</p>
                <div class="fb-actions">
                  ${renderSutraRefBtn(39)}
                  <button type="button" class="btn-primary" id="btn-next-scene">${idx + 1 < scenes.length ? 'अग्रे · Next Scene →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          container.querySelectorAll(".sannikarsa-btn").forEach(btn => {
            btn.addEventListener("click", () => {
              picked = btn.dataset.sn;
              if (picked === sc.answer) {
                score++;
              } else {
                const sn = allSix.find(s => s.id === sc.answer);
                const missRec = {
                  sutraId: 39,
                  sanskrit: sc.sanskrit,
                  prompt: sc.title,
                  correct: `${sn.devanagari} (${sn.name})`,
                  explanation: sc.explanation
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-scene");
          container.querySelector("#btn-next-scene").addEventListener("click", () => {
            idx++;
            picked = null;
            if (idx >= scenes.length) callbacks.onComplete({ score, total: scenes.length, missed });
            else render();
          });
        }
      }

      render();
    },

    // =====================================================================
    // 9. PANCAVAYAVA SYLLOGISM FORGE + FOLLOW-UPS
    // =====================================================================
    syllogism_builder(stage, container, callbacks) {
      const limbs = stage.syllogismPuzzle.limbs;
      const followups = stage.followups.map(q => ({
        ...q,
        shuffledOptions: shuffle(q.options.map((text, i) => ({ text, isCorrect: i === q.correct })))
      }));
      const totalSteps = 1 + followups.length;
      let phase = "forge";
      let fIdx = 0;
      let score = 0;
      let pool = shuffle(limbs.map((l, i) => ({ ...l, origIdx: i })));
      if (pool.every((l, i) => l.origIdx === i)) pool.reverse();
      let placed = [];
      let forgeChecked = false;
      let forgeRight = false;
      let chosenOpt = null;
      const missed = [];

      function render() {
        if (phase === "forge") {
          callbacks.onProgress(0, totalSteps, score);
          container.innerHTML = `
            <div class="engine-wrap syllogism-engine glass-reveal">
              <p class="stage-intro eng-helper">${esc(stage.intro)}</p>
              <div class="question-scroll glass-card">
                <div class="q-meta">पञ्चावयवः · Part 1 / ${totalSteps} · सूत्रम् ४२</div>
                <div class="q-dev-primary">प्रतिज्ञा-हेतु-उदाहरण-उपनय-निगमनानि</div>
                <h3 class="q-prompt">${esc(stage.syllogismPuzzle.title)}</h3>
              </div>

              <div class="syllogism-pedestals">
                ${[0, 1, 2, 3, 4].map(pos => {
                  const l = placed[pos];
                  let cls = l ? "ped-filled" : "";
                  if (forgeChecked && l) cls = l.origIdx === pos ? "ped-correct" : "ped-wrong";
                  return `
                    <div class="syllogism-row ${cls}" data-remove-limb="${pos}">
                      <span class="ped-num">${pos + 1}</span>
                      ${l ? `
                        <div class="ped-content">
                          <div class="ped-statement">${esc(l.statement)}</div>
                          ${forgeChecked ? `<div class="ped-role"><strong class="dev-primary" style="font-size:0.96rem;">${esc(l.dev)}</strong> <span class="iast-text">(${esc(l.name)})</span> — ${esc(l.role)}</div>` : ""}
                        </div>
                      ` : `<span class="tray-placeholder">Tap limb #${pos + 1} from below…</span>`}
                    </div>
                  `;
                }).join("")}
              </div>

              ${!forgeChecked ? `
                <div class="limb-bank">
                  ${pool.map((l, i) => `
                    <button type="button" class="limb-card" data-add-limb="${i}">
                      <span>${esc(l.statement)}</span>
                    </button>
                  `).join("")}
                </div>
                <div class="engine-actions">
                  <button type="button" class="btn-secondary" id="btn-clear-limbs" ${placed.length === 0 ? "disabled" : ""}>पुनः · Reset</button>
                  <button type="button" class="btn-primary" id="btn-verify-limbs" ${pool.length > 0 ? "disabled" : ""}>परीक्षताम् · Verify Proof</button>
                </div>
              ` : `
                <div class="feedback-panel glass-reveal ${forgeRight ? 'fb-correct' : 'fb-wrong'}">
                  <div class="fb-heading">
                    <span class="fb-seal">${forgeRight ? '✓ साधु! Pañcāvayava Complete' : '✕ प्रतिज्ञा → हेतुः → उदाहरणम् → उपनयः → निगमनम्'}</span>
                  </div>
                  ${renderPadacchedaFor(42)}
                  <div class="fb-actions">
                    ${renderSutraRefBtn(42)}
                    <button type="button" class="btn-primary" id="btn-to-followups">अग्रे · Pakṣa &amp; Liṅga Drills →</button>
                  </div>
                </div>
              `}
            </div>
          `;

          if (!forgeChecked) {
            container.querySelectorAll("[data-add-limb]").forEach(btn => {
              btn.addEventListener("click", () => { placed.push(pool.splice(Number(btn.dataset.addLimb), 1)[0]); render(); });
            });
            container.querySelectorAll("[data-remove-limb]").forEach(row => {
              row.addEventListener("click", () => {
                const pos = Number(row.dataset.removeLimb);
                if (placed[pos]) { pool.push(placed.splice(pos, 1)[0]); render(); }
              });
            });
            container.querySelector("#btn-clear-limbs").addEventListener("click", () => { pool = pool.concat(placed); placed = []; render(); });
            container.querySelector("#btn-verify-limbs").addEventListener("click", () => {
              forgeChecked = true;
              forgeRight = placed.every((l, i) => l.origIdx === i);
              if (forgeRight) score++;
              else {
                const missRec = {
                  sutraId: 42,
                  sanskrit: "प्रतिज्ञाहेतूदाहरणोपनयनिगमनानि पञ्चावयवाः",
                  prompt: "Order of Pañcāvayava (5-Membered Syllogism)",
                  correct: "Pratijñā → Hetu → Udāharaṇa → Upanaya → Nigamana",
                  explanation: "Proposition, Reason, Universal Example, Application, Conclusion (Sūtra 42)."
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          } else {
            smoothFocusFeedback(container, "#btn-to-followups");
            container.querySelector("#btn-to-followups").addEventListener("click", () => { phase = "followup"; render(); });
          }
          return;
        }

        const q = followups[fIdx];
        const answered = chosenOpt !== null;
        const isRight = answered && q.shuffledOptions[chosenOpt].isCorrect;
        callbacks.onProgress(1 + fIdx, totalSteps, score);
        const letters = ["A", "B", "C", "D"];

        container.innerHTML = `
          <div class="engine-wrap duel-engine glass-reveal">
            <div class="question-scroll glass-card">
              <div class="q-meta">अनुमानम् · Part ${2 + fIdx} / ${totalSteps}</div>
              ${q.sanskrit ? `<div class="q-dev-primary">${esc(q.sanskrit)}</div>` : ""}
              <h3 class="q-prompt">${esc(q.prompt)}</h3>
            </div>

            <div class="option-list">
              ${q.shuffledOptions.map((opt, i) => {
                let cls = "";
                if (answered) {
                  if (opt.isCorrect) cls = "opt-correct";
                  else if (i === chosenOpt) cls = "opt-wrong shake-once";
                  else cls = "opt-dim";
                }
                return `
                  <button type="button" class="option-card ${cls}" data-opt="${i}" data-key-idx="${i + 1}" ${answered ? "disabled" : ""}>
                    <span class="opt-letter">${letters[i]}</span>
                    <span class="opt-text">${esc(opt.text)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${isRight ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isRight ? '✓ साधु!' : '✕ अनुमाननियमं पश्यतु'}</span>
                </div>
                <p class="fb-text">${esc(q.explanation)}</p>
                <div class="fb-actions">
                  ${renderSutraRefBtn(44)}
                  <button type="button" class="btn-primary" id="btn-next-fu">${fIdx + 1 < followups.length ? 'अग्रे · Next →' : 'समाप्तम् · Complete →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          container.querySelectorAll(".option-card").forEach(btn => {
            btn.addEventListener("click", () => {
              chosenOpt = Number(btn.dataset.opt);
              if (q.shuffledOptions[chosenOpt].isCorrect) score++;
              else {
                const missRec = {
                  sutraId: 44,
                  sanskrit: q.sanskrit,
                  prompt: q.prompt,
                  correct: q.shuffledOptions.find(o => o.isCorrect).text,
                  explanation: q.explanation
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-fu");
          container.querySelector("#btn-next-fu").addEventListener("click", () => {
            fIdx++;
            chosenOpt = null;
            if (fIdx >= followups.length) callbacks.onComplete({ score, total: totalSteps, missed });
            else render();
          });
        }
      }

      render();
    },

    // =====================================================================
    // 10. HETVABHASA COURT
    // =====================================================================
    fallacy_court(stage, container, callbacks) {
      const cases = stage.cases.map(c => ({ ...c, shuffledOpts: shuffle(c.options) }));
      let idx = 0;
      let score = 0;
      let chosen = null;
      const missed = [];

      function render() {
        const c = cases[idx];
        const answered = chosen !== null;
        const isRight = answered && chosen === c.verdict;
        callbacks.onProgress(idx, cases.length, score);

        container.innerHTML = `
          <div class="engine-wrap court-engine glass-reveal">
            <p class="stage-intro eng-helper">${esc(stage.intro)}</p>

            <div class="court-docket glass-card">
              <div class="docket-seal">⚖ न्यायसभा · Case ${idx + 1} / ${cases.length} · सूत्रम् ४६</div>
              <div class="docket-dev">${esc(c.sanskrit)}</div>
              <div class="docket-arg eng-helper">${esc(c.argument)}</div>
              <div class="docket-anatomy">
                <div class="anat-pill"><span>पक्षः · Pakṣa</span><strong>${esc(c.paksha)}</strong></div>
                <div class="anat-pill"><span>साध्यम् · Sādhya</span><strong>${esc(c.sadhya)}</strong></div>
                <div class="anat-pill"><span>हेतुः · Hetu</span><strong>${esc(c.hetu)}</strong></div>
              </div>
            </div>

            <div class="option-list">
              ${c.shuffledOpts.map((opt, i) => {
                let cls = "";
                if (answered) {
                  if (opt.id === c.verdict) cls = "opt-correct";
                  else if (opt.id === chosen) cls = "opt-wrong shake-once";
                  else cls = "opt-dim";
                }
                return `
                  <button type="button" class="option-card ${cls}" data-charge="${opt.id}" data-key-idx="${i + 1}" ${answered ? "disabled" : ""}>
                    <span class="opt-letter">${i + 1}</span>
                    <span class="opt-text">${esc(opt.label)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-panel glass-reveal ${isRight ? 'fb-correct' : 'fb-wrong'}">
                <div class="fb-heading">
                  <span class="fb-seal">${isRight ? '✓ साधु! Fallacy Exposed' : '✕ हेत्वाभासं पश्यतु'}</span>
                  <span class="fb-answer-tag">${esc(c.options.find(o => o.id === c.verdict).label)}</span>
                </div>
                <p class="fb-text">${esc(c.explanation)}</p>
                <div class="fb-actions">
                  ${renderSutraRefBtn(46)}
                  <button type="button" class="btn-primary" id="btn-next-docket">${idx + 1 < cases.length ? 'अग्रे · Next Case →' : 'समाप्तम् · View Score →'}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `;

        if (!answered) {
          container.querySelectorAll(".option-card").forEach(btn => {
            btn.addEventListener("click", () => {
              chosen = btn.dataset.charge;
              if (chosen === c.verdict) {
                score++;
              } else {
                const missRec = {
                  sutraId: 46,
                  sanskrit: c.sanskrit,
                  prompt: c.argument,
                  correct: c.options.find(o => o.id === c.verdict).label,
                  explanation: c.explanation
                };
                missed.push(missRec);
                recordMissToVault(stage, missRec);
              }
              render();
            });
          });
        } else {
          smoothFocusFeedback(container, "#btn-next-docket");
          container.querySelector("#btn-next-docket").addEventListener("click", () => {
            idx++;
            chosen = null;
            if (idx >= cases.length) callbacks.onComplete({ score, total: cases.length, missed });
            else render();
          });
        }
      }

      render();
    }
  };
})();
