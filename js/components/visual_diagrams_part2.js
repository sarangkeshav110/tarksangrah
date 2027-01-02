(function () {
  'use strict';

  window.NYAYA_DIAGRAMS = window.NYAYA_DIAGRAMS || {};
  window.NYAYA_DIAGRAM_META = window.NYAYA_DIAGRAM_META || [];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function registerMeta(meta) {
    for (var i = 0; i < window.NYAYA_DIAGRAM_META.length; i++) {
      if (window.NYAYA_DIAGRAM_META[i].id === meta.id) {
        window.NYAYA_DIAGRAM_META[i] = meta;
        return;
      }
    }
    window.NYAYA_DIAGRAM_META.push(meta);
  }

  function injectStyles() {
    if (document.getElementById('nyaya-vdp2-styles')) return;
    var css = [
      '.vdp2-root { font-family: var(--font-sans, system-ui, sans-serif); color: var(--text-primary); display: flex; flex-direction: column; gap: 12px; width: 100%; box-sizing: border-box; }',
      '.vdp2-root * { box-sizing: border-box; }',
      '.vdp2-bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }',
      '.vdp2-bar-between { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; }',
      '.vdp2-tab, .vdp2-pill { appearance: none; border: 1px solid var(--border-glass); background: var(--glass-surface-recessed); color: var(--text-secondary, var(--text-primary)); padding: 7px 12px; border-radius: 999px; font-size: 0.82rem; font-weight: 600; cursor: pointer; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 6px; line-height: 1.3; white-space: normal; text-align: left; max-width: 100%; }',
      '.vdp2-tab:hover, .vdp2-pill:hover { border-color: var(--accent-primary); color: var(--text-primary); }',
      '.vdp2-tab.is-active, .vdp2-pill.is-active { background: var(--accent-soft, rgba(96,165,250,0.16)); border-color: var(--accent-primary); color: var(--text-primary); box-shadow: 0 0 0 1px var(--accent-primary) inset; }',
      '.vdp2-pill.is-gold.is-active { background: var(--accent-secondary-soft, rgba(245,184,65,0.16)); border-color: var(--accent-secondary); box-shadow: 0 0 0 1px var(--accent-secondary) inset; }',
      '.vdp2-pill.is-ok.is-active { background: var(--ok-soft, rgba(16,185,129,0.16)); border-color: var(--ok); box-shadow: 0 0 0 1px var(--ok) inset; }',
      '.vdp2-pill.is-err.is-active { background: var(--err-soft, rgba(239,68,68,0.16)); border-color: var(--err); box-shadow: 0 0 0 1px var(--err) inset; }',
      '.vdp2-btn { appearance: none; border: 1px solid var(--accent-primary); background: var(--accent-primary); color: var(--accent-primary-ink, #07101F); padding: 8px 15px; border-radius: 10px; font-size: 0.84rem; font-weight: 700; cursor: pointer; transition: transform 0.15s ease, opacity 0.2s ease, box-shadow 0.2s ease; display: inline-flex; align-items: center; gap: 6px; }',
      '.vdp2-btn:hover { opacity: 0.92; transform: translateY(-1px); }',
      '.vdp2-btn:active { transform: translateY(0); }',
      '.vdp2-btn.is-secondary { background: var(--glass-surface-recessed); color: var(--text-primary); border-color: var(--border-glass); }',
      '.vdp2-btn.is-gold { background: var(--accent-secondary); border-color: var(--accent-secondary); color: #1A1205; }',
      '.vdp2-btn.is-danger { background: var(--err); border-color: var(--err); color: #FFFFFF; }',
      '.vdp2-stage { position: relative; width: 100%; border-radius: 16px; border: 1px solid var(--border-glass); background: var(--glass-surface-recessed); overflow: hidden; padding: 10px; }',
      '.vdp2-stage svg { display: block; width: 100%; height: auto; max-height: 380px; }',
      '.vdp2-dev { font-family: var(--font-dev, serif); color: var(--text-dev, var(--text-primary)); }',
      '.vdp2-mono { font-family: var(--font-mono, monospace); }',
      '.vdp2-info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }',
      '.vdp2-card { border: 1px solid var(--border-glass); background: var(--glass-surface-recessed); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }',
      '.vdp2-card-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted, var(--text-secondary)); font-weight: 700; }',
      '.vdp2-card-val { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); line-height: 1.35; overflow-wrap: break-word; }',
      '.vdp2-callout { border: 1px solid var(--border-glass); border-left: 3px solid var(--accent-secondary); background: var(--glass-surface-recessed); border-radius: 12px; padding: 10px 13px; font-size: 0.84rem; line-height: 1.5; color: var(--text-secondary, var(--text-primary)); }',
      '.vdp2-callout strong { color: var(--text-primary); }',
      '.vdp2-callout.is-ok { border-left-color: var(--ok); }',
      '.vdp2-callout.is-err { border-left-color: var(--err); }',
      '.vdp2-callout.is-accent { border-left-color: var(--accent-primary); }',
      '.vdp2-badge { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 5px; font-size: 0.74rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--border-glass); background: var(--glass-surface-recessed); color: var(--text-primary); white-space: normal; max-width: 100%; line-height: 1.3; }',
      '.vdp2-badge.is-gold { border-color: var(--accent-secondary); color: var(--accent-secondary); }',
      '.vdp2-badge.is-ok { border-color: var(--ok); color: var(--ok); }',
      '.vdp2-badge.is-err { border-color: var(--err); color: var(--err); }',
      '.vdp2-badge.is-accent { border-color: var(--accent-primary); color: var(--accent-primary); }',
      '.vdp2-group-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted, var(--text-secondary)); margin-bottom: 4px; }',
      /* Animations */
      '@keyframes vdp2PopIn { 0% { opacity: 0; transform: scale(0.55); } 70% { opacity: 1; transform: scale(1.06); } 100% { opacity: 1; transform: scale(1); } }',
      '@keyframes vdp2PulseHalo { 0%, 100% { opacity: 0.35; transform: scale(0.96); } 50% { opacity: 0.82; transform: scale(1.06); } }',
      '@keyframes vdp2FlowDash { from { stroke-dashoffset: 36; } to { stroke-dashoffset: 0; } }',
      '@keyframes vdp2HeatWave { 0% { opacity: 0.25; transform: translateY(10px); } 50% { opacity: 0.9; transform: translateY(-6px); } 100% { opacity: 0.2; transform: translateY(-18px); } }',
      '@keyframes vdp2StrainLeft { 0% { transform: translateX(0); } 22% { transform: translateX(-28px); } 36% { transform: translateX(-22px); } 50% { transform: translateX(-30px); } 65% { transform: translateX(-18px); } 82% { transform: translateX(4px); } 100% { transform: translateX(0); } }',
      '@keyframes vdp2StrainRight { 0% { transform: translateX(0); } 22% { transform: translateX(28px); } 36% { transform: translateX(22px); } 50% { transform: translateX(30px); } 65% { transform: translateX(18px); } 82% { transform: translateX(-4px); } 100% { transform: translateX(0); } }',
      '@keyframes vdp2TetherFlare { 0%, 100% { stroke-width: 5; opacity: 0.9; } 40% { stroke-width: 9; opacity: 1; } }',
      '.vdp2-pop { transform-box: fill-box; transform-origin: center; animation: vdp2PopIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both; }',
      '.vdp2-halo { transform-box: fill-box; transform-origin: center; animation: vdp2PulseHalo 2.4s ease-in-out infinite; }',
      '.vdp2-flow { stroke-dasharray: 7 5; animation: vdp2FlowDash 1.1s linear infinite; }',
      '.vdp2-heat { animation: vdp2HeatWave 1.3s ease-in-out infinite; }',
      '.vdp2-strain-l { animation: vdp2StrainLeft 0.95s ease-in-out; }',
      '.vdp2-strain-r { animation: vdp2StrainRight 0.95s ease-in-out; }',
      '.vdp2-tether-flare { animation: vdp2TetherFlare 0.95s ease-in-out; }',
      '@media (max-width: 680px) { .vdp2-stage { overflow-x: auto; -webkit-overflow-scrolling: touch; padding: 8px; } .vdp2-stage svg { min-width: 640px; width: 100%; height: auto; max-height: none; } .vdp2-stage::after { content: "← Swipe diagram →"; display: block; text-align: center; font-size: 0.78rem; font-weight: 600; color: var(--text-muted, var(--text-secondary)); padding-top: 6px; letter-spacing: 0.03em; position: sticky; left: 0; } .vdp2-callout { font-size: 0.94rem; line-height: 1.58; padding: 12px 14px; } .vdp2-card-val { font-size: 0.98rem; line-height: 1.42; } .vdp2-card-label { font-size: 0.78rem; } .vdp2-tab, .vdp2-pill { font-size: 0.88rem; padding: 7px 12px; } .vdp2-btn { font-size: 0.9rem; padding: 9px 15px; } .vdp2-badge { font-size: 0.85rem; padding: 4px 10px; } .vdp2-group-label { font-size: 0.8rem; } }'
    ].join('\n');

    var style = document.createElement('style');
    style.id = 'nyaya-vdp2-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ==========================================================================
     DIAGRAM 5: NYĀYA ATOMISM & PĪLUPĀKAVĀDA KILN MOTION GRAPHIC
     Sūtras [9, 10, 11, 12, 23, 25]
     ========================================================================== */
  registerMeta({
    id: 'atomism_kiln',
    num: 5,
    dev: 'परमाणुवादः एवं पीलुपाकवादः',
    title: 'Nyāya Atomism & Pīlupākavāda Kiln',
    sutraIds: [9, 10, 11, 12, 23, 25],
    prakarana: 'द्रव्य-गुणप्रकरणम्',
    summary: 'Step from eternal invisible Paramāṇus to the first visible Tryaṇuka, then fire an unbaked clay pot in the Vaiśeṣika kiln to witness Pīlupākavāda atomic color change.'
  });

  window.NYAYA_DIAGRAMS.atomism_kiln = function (container) {
    injectStyles();
    if (!container) return;

    var activeTab = 'assembly'; // 'assembly' | 'kiln'
    var stepIdx = 0;
    var kilnPhase = 0; // 0: raw dark pot, 1: dissolving, 2: atomic color flip, 3: baked red pot
    var kilnTimer = null;
    var kilnRunning = false;

    var ASSEMBLY_STEPS = [
      {
        key: 'paramanu',
        pill: '1 परमाणुः',
        dev: 'परमाणुः (1)',
        title: 'Paramāṇu — Eternal Partless Atom',
        count: '1 Atom',
        dim: 'पारिमाण्डल्यम् (Infinitesimal · Aṇu)',
        vis: 'अतीन्द्रियम् (Invisible)',
        isVisible: false,
        desc: 'The ultimate indivisible particle of Earth (Pṛthivī), Water (Ap), Fire (Tejas), or Air (Vāyu). Eternal (nitya), spherical, and beyond sensory perception.'
      },
      {
        key: 'dvyanuka',
        pill: '2 → द्व्यणुकम्',
        dev: 'द्व्यणुकम् (2)',
        title: 'Dvyaṇuka — Binary Dyad',
        count: '2 Paramāṇus',
        dim: 'अणु (Minute · Still Invisible)',
        vis: 'अतीन्द्रियम् (Invisible)',
        isVisible: false,
        desc: 'Two eternal Paramāṇus unite by saṃyoga to produce a transient Dvyaṇuka. Its dimension is still minute (aṇu), so it cannot yet be seen.'
      },
      {
        key: 'tryanuka',
        pill: '6 → त्र्यणुकम् ★',
        dev: 'त्र्यणुकम् / त्रसरेणुः (6)',
        title: 'Tryaṇuka — First Visible Triad!',
        count: '3 Dvyaṇukas = 6 Paramāṇus',
        dim: 'महत् (Gross · Macroscopic Threshold)',
        vis: 'प्रथमं प्रत्यक्षम् (First Visible!)',
        isVisible: true,
        desc: 'Three Dvyaṇukas combine via multiplicity (bahutva-saṅkhyā) to cross the visibility threshold! Like a glowing dust mote dancing in a sunbeam (jālasūryamarīcistha).'
      },
      {
        key: 'caturanuka',
        pill: '24 → चतुरणुकम् → घटः',
        dev: 'चतुरणुकम् → घटः (24+)',
        title: 'Caturaṇuka → Macroscopic Clay Pot',
        count: '4 Tryaṇukas = 24 Paramāṇus → Avayavin',
        dim: 'महत् (Gross Composite Whole)',
        vis: 'प्रत्यक्षम् (Fully Perceptible)',
        isVisible: true,
        desc: 'Four Tryaṇukas form a Caturaṇuka, cascading upward into tangible composite wholes (avayavin) such as a clay pot (ghaṭa) or woven cloth.'
      }
    ];

    var KILN_PHASES = [
      {
        label: '1. Unbaked Pot',
        dev: 'आमघटः (श्यामरूपम्)',
        badge: 'Cold Kiln · Raw Earth',
        desc: 'An unbaked clay pot (āma-ghaṭa) sits in the kiln. Its dark charcoal color (śyāma) belongs to the earth atoms composing it.'
      },
      {
        label: '2. Tejas Dissolves',
        dev: 'तेजःसंयोगः · विभागः',
        badge: 'Pīlupākavāda Dissolution',
        desc: 'Fire (Tejas) penetrates the clay. In Vaiśeṣika Pīlupākavāda, intense heat breaks the conjunctions (vibhāga), dissolving the pot down to individual dark earth Paramāṇus (pīlu).'
      },
      {
        label: '3. Atomic Flip',
        dev: 'पीलुपाकः (श्याम → रक्त)',
        badge: 'Sūtra 23 · Pākaja (पाकज)',
        desc: 'Direct Tejas contact destroys each atom’s dark color and generates crimson-red (rakta) inside every single Paramāṇu. Earth’s rūpa, rasa, gandha, and sparśa are pākaja (fire-born); water/fire/air are apākaja.'
      },
      {
        label: '4. Re-assembled Pot',
        dev: 'पक्वघटः (रक्तरूपम्)',
        badge: 'Baked Red Pot Formed',
        desc: 'Driven by adṛṣṭa and fresh conjunctions (punaḥ-saṃyoga), the crimson Paramāṇus re-form Dvyaṇukas → Tryaṇukas → a brand-new baked red clay pot (pakva-ghaṭa)!'
      }
    ];

    function clearTimer() {
      if (kilnTimer) {
        clearTimeout(kilnTimer);
        kilnTimer = null;
      }
      kilnRunning = false;
    }

    function renderAssemblySVG(idx) {
      var defs = [
        '<defs>',
        '  <radialGradient id="vdp2AtomGrad" cx="35%" cy="30%" r="70%">',
        '    <stop offset="0%" stop-color="#93C5FD"/>',
        '    <stop offset="55%" stop-color="#3B82F6"/>',
        '    <stop offset="100%" stop-color="#1E3A8A"/>',
        '  </radialGradient>',
        '  <radialGradient id="vdp2AtomGold" cx="35%" cy="30%" r="70%">',
        '    <stop offset="0%" stop-color="#FEF3C7"/>',
        '    <stop offset="55%" stop-color="#F59E0B"/>',
        '    <stop offset="100%" stop-color="#B45309"/>',
        '  </radialGradient>',
        '  <radialGradient id="vdp2HaloGrad" cx="50%" cy="50%" r="50%">',
        '    <stop offset="0%" stop-color="#F5B841" stop-opacity="0.45"/>',
        '    <stop offset="65%" stop-color="#F5B841" stop-opacity="0.12"/>',
        '    <stop offset="100%" stop-color="#F5B841" stop-opacity="0"/>',
        '  </radialGradient>',
        '</defs>'
      ].join('');

      var body = '';

      // Subtle step progression bar inside SVG top (viewBox 0 0 720 284)
      var labels = ['1 परमाणुः', '2 द्व्यणुकम्', '6 त्र्यणुकम् ★', '24 चतुरणुकम् → घटः'];
      var pillWidths = [140, 148, 158, 194];
      var curX = 22;
      for (var s = 0; s < 4; s++) {
        var pw = pillWidths[s];
        var bx = curX;
        var active = s === idx;
        var done = s < idx;
        var strokeCol = active ? 'var(--accent-secondary)' : (done ? 'var(--accent-primary)' : 'var(--border-glass)');
        var fillCol = active ? 'var(--accent-secondary-soft, rgba(245,184,65,0.16))' : 'transparent';
        body += '<rect x="' + bx + '" y="14" width="' + pw + '" height="28" rx="14" fill="' + fillCol + '" stroke="' + strokeCol + '" stroke-width="' + (active ? '1.8' : '1') + '"/>';
        body += '<text x="' + (bx + pw / 2) + '" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="' + (active ? 'var(--text-dev)' : 'var(--text-muted)') + '" font-family="var(--font-dev), sans-serif">' + labels[s] + '</text>';
        if (s < 3) {
          body += '<line x1="' + (bx + pw + 2) + '" y1="28" x2="' + (bx + pw + 10) + '" y2="28" stroke="var(--border-glass)" stroke-width="1.5"/>';
        }
        curX += pw + 12;
      }

      if (idx === 0) {
        // Single eternal Paramanu
        body += '<g class="vdp2-pop">';
        body += '<circle cx="360" cy="160" r="56" fill="none" stroke="var(--accent-primary)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/>';
        body += '<circle cx="360" cy="160" r="22" fill="url(#vdp2AtomGrad)" stroke="#DBEAFE" stroke-width="1.5"/>';
        body += '<text x="360" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">1</text>';
        body += '<text x="360" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-dev)" font-family="var(--font-dev)">परमाणुः · नित्यः · अतीन्द्रियः</text>';
        body += '<text x="360" y="262" text-anchor="middle" font-size="11" fill="var(--text-muted)">Partless, spherical (parimaṇḍala) — below sensory threshold</text>';
        body += '</g>';
      } else if (idx === 1) {
        // Dvyanuka: 2 atoms bonded
        body += '<g class="vdp2-pop">';
        body += '<rect x="276" y="118" width="168" height="84" rx="42" fill="none" stroke="var(--accent-primary)" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.6"/>';
        body += '<line x1="326" y1="160" x2="394" y2="160" stroke="var(--accent-primary)" stroke-width="4" class="vdp2-flow"/>';
        body += '<circle cx="326" cy="160" r="21" fill="url(#vdp2AtomGrad)" stroke="#DBEAFE" stroke-width="1.5"/>';
        body += '<circle cx="394" cy="160" r="21" fill="url(#vdp2AtomGrad)" stroke="#DBEAFE" stroke-width="1.5"/>';
        body += '<text x="326" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">P₁</text>';
        body += '<text x="394" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">P₂</text>';
        body += '<text x="360" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-primary)">संयोगः (Binary Bond)</text>';
        body += '<text x="360" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-dev)" font-family="var(--font-dev)">द्व्यणुकम् = २ परमाणू (Still Invisible)</text>';
        body += '<text x="360" y="262" text-anchor="middle" font-size="11" fill="var(--text-muted)">2 eternal atoms form 1 transient dyad — still aṇu (minute)</text>';
        body += '</g>';
      } else if (idx === 2) {
        // Tryanuka: 3 Dvyanukas = 6 atoms with Golden Visibility Halo!
        var dyads = [
          { x1: 310, y1: 116, x2: 350, y2: 116 },
          { x1: 266, y1: 180, x2: 302, y2: 200 },
          { x1: 358, y1: 200, x2: 394, y2: 180 }
        ];
        body += '<g class="vdp2-pop">';
        // Sunbeam diagonal rays + Visibility halo
        body += '<polygon points="160,52 260,52 430,272 240,272" fill="#F5B841" opacity="0.06"/>';
        body += '<circle cx="330" cy="162" r="96" fill="url(#vdp2HaloGrad)" class="vdp2-halo"/>';
        body += '<circle cx="330" cy="162" r="82" fill="none" stroke="var(--accent-secondary)" stroke-width="2" stroke-dasharray="6 4"/>';
        // Triangle linking 3 dyads
        body += '<polygon points="330,116 284,190 376,190" fill="none" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.7"/>';
        for (var d = 0; d < dyads.length; d++) {
          var dy = dyads[d];
          body += '<line x1="' + dy.x1 + '" y1="' + dy.y1 + '" x2="' + dy.x2 + '" y2="' + dy.y2 + '" stroke="#FDE68A" stroke-width="3.5"/>';
          body += '<circle cx="' + dy.x1 + '" cy="' + dy.y1 + '" r="14" fill="url(#vdp2AtomGold)" stroke="#FEF3C7" stroke-width="1.3"/>';
          body += '<circle cx="' + dy.x2 + '" cy="' + dy.y2 + '" r="14" fill="url(#vdp2AtomGold)" stroke="#FEF3C7" stroke-width="1.3"/>';
        }
        // Visibility badge right in SVG
        body += '<rect x="466" y="102" width="210" height="62" rx="12" fill="var(--glass-surface-elevated, rgba(24,33,56,0.8))" stroke="var(--accent-secondary)" stroke-width="1.6"/>';
        body += '<text x="571" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-secondary)">★ FIRST VISIBLE!</text>';
        body += '<text x="571" y="142" text-anchor="middle" font-size="11" fill="var(--text-dev)" font-family="var(--font-dev)">जालसूर्यमरीचिस्थम्</text>';
        body += '<text x="571" y="156" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Sunbeam dust mote</text>';
        body += '<text x="360" y="266" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-secondary)">त्र्यणुकम् (3 Dvyaṇukas = 6 Paramāṇus) → महत् (Gross Dimension)</text>';
        body += '</g>';
      } else {
        // Caturanuka (4 Tryanukas = 24 atoms) -> Macroscopic Pot
        var centers = [
          { cx: 185, cy: 124 },
          { cx: 275, cy: 124 },
          { cx: 185, cy: 198 },
          { cx: 275, cy: 198 }
        ];
        body += '<g class="vdp2-pop">';
        body += '<rect x="112" y="76" width="236" height="168" rx="18" fill="none" stroke="var(--accent-secondary)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.7"/>';
        body += '<text x="230" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-secondary)">चतुरणुकम् (4 × 6 = 24 Paramāṇus)</text>';
        // Link 4 clusters
        body += '<line x1="185" y1="124" x2="275" y2="124" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.6"/>';
        body += '<line x1="185" y1="198" x2="275" y2="198" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.6"/>';
        body += '<line x1="185" y1="124" x2="185" y2="198" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.6"/>';
        body += '<line x1="275" y1="124" x2="275" y2="198" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.6"/>';
        for (var c = 0; c < centers.length; c++) {
          var pt = centers[c];
          body += '<circle cx="' + pt.cx + '" cy="' + pt.cy + '" r="28" fill="url(#vdp2HaloGrad)"/>';
          var offsets = [
            [-9, -12], [9, -12], [-14, 5], [-4, 13], [4, 13], [14, 5]
          ];
          for (var o = 0; o < offsets.length; o++) {
            body += '<circle cx="' + (pt.cx + offsets[o][0]) + '" cy="' + (pt.cy + offsets[o][1]) + '" r="5.5" fill="url(#vdp2AtomGold)" stroke="#FEF3C7" stroke-width="0.9"/>';
          }
        }
        // Flowing arrow to Macroscopic Pot
        body += '<path d="M 358 160 L 448 160" stroke="var(--accent-primary)" stroke-width="3" class="vdp2-flow"/>';
        body += '<polygon points="446,154 458,160 446,166" fill="var(--accent-primary)"/>';
        body += '<text x="404" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-primary)">अवयवी</text>';
        // Macroscopic Clay Pot silhouette
        body += '<g transform="translate(538, 160)">';
        body += '<ellipse cx="0" cy="-58" rx="34" ry="9" fill="#B45309" stroke="#FDE68A" stroke-width="1.6"/>';
        body += '<path d="M -26 -55 C -24 -36, -54 -22, -54 14 C -54 50, -32 68, 0 68 C 32 68, 54 50, 54 14 C 54 -22, 24 -36, 26 -55 Z" fill="rgba(217, 119, 6, 0.34)" stroke="var(--accent-secondary)" stroke-width="2.2"/>';
        body += '<text x="0" y="14" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">घटः</text>';
        body += '<text x="0" y="34" text-anchor="middle" font-size="10" fill="var(--text-muted)">Visible Whole</text>';
        body += '</g>';
        body += '<text x="360" y="268" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">Cascading avayava → avayavin hierarchy builds the macroscopic world</text>';
        body += '</g>';
      }

      return '<svg viewBox="0 0 720 284" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nyaya Atomic Assembly">' + defs + body + '</svg>';
    }

    function renderKilnSVG(phase) {
      // 12 Earth Paramanus positioned either inside the pot wall (phases 0 & 3) or dispersed in the kiln chamber (phases 1 & 2)
      // Centered in viewBox 0 0 700 284 (cx = 350)
      var potAtoms = [
        [322, 126], [350, 123], [378, 126],
        [308, 150], [336, 148], [364, 148], [392, 150],
        [312, 176], [338, 174], [362, 174], [388, 176],
        [350, 194]
      ];
      var dispersedAtoms = [
        [248, 100], [315, 84], [392, 86],
        [460, 104], [232, 152], [298, 142], [374, 136], [448, 152],
        [266, 196], [335, 186], [404, 192], [472, 190]
      ];

      var heatActive = phase === 1 || phase === 2;
      var isDispersed = phase === 1 || phase === 2;
      var isRed = phase === 2 || phase === 3;

      var defs = [
        '<defs>',
        '  <radialGradient id="vdp2DarkAtom" cx="35%" cy="30%" r="70%">',
        '    <stop offset="0%" stop-color="#64748B"/>',
        '    <stop offset="60%" stop-color="#1E293B"/>',
        '    <stop offset="100%" stop-color="#090D16"/>',
        '  </radialGradient>',
        '  <radialGradient id="vdp2RedAtom" cx="35%" cy="30%" r="70%">',
        '    <stop offset="0%" stop-color="#FCA5A5"/>',
        '    <stop offset="55%" stop-color="#DC2626"/>',
        '    <stop offset="100%" stop-color="#7F1D1D"/>',
        '  </radialGradient>',
        '  <linearGradient id="vdp2FireGlow" x1="0" y1="1" x2="0" y2="0">',
        '    <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.48"/>',
        '    <stop offset="60%" stop-color="#EF4444" stop-opacity="0.16"/>',
        '    <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>',
        '  </linearGradient>',
        '</defs>'
      ].join('');

      var svg = '';

      // Top title cleanly above kiln dome
      svg += '<text x="350" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">पाकशाला (Vaiśeṣika Kiln)</text>';

      // Kiln dome arch
      svg += '<path d="M 140 240 L 140 140 C 140 48, 560 48, 560 140 L 560 240 Z" fill="none" stroke="var(--border-glass)" stroke-width="2.2"/>';
      svg += '<rect x="122" y="240" width="456" height="14" rx="7" fill="var(--glass-surface-elevated, rgba(30,41,59,0.7))" stroke="var(--border-glass)"/>';

      // Tejas fire glow & animated heat waves
      if (heatActive) {
        svg += '<path d="M 144 239 L 144 142 C 144 60, 556 60, 556 142 L 556 239 Z" fill="url(#vdp2FireGlow)"/>';
        var waveXs = [195, 255, 315, 375, 435, 495];
        for (var w = 0; w < waveXs.length; w++) {
          var wx = waveXs[w];
          var delay = (w % 3) * 0.28;
          svg += '<path class="vdp2-heat" style="animation-delay:' + delay + 's" d="M ' + wx + ' 236 Q ' + (wx - 10) + ' 212 ' + wx + ' 192 Q ' + (wx + 10) + ' 172 ' + wx + ' 150" fill="none" stroke="#F5B841" stroke-width="2.4" stroke-linecap="round"/>';
        }
        svg += '<text x="350" y="272" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F5B841">🔥 तेजःसंयोगः (Tejas Heat Waves Penetrating Every Paramāṇu)</text>';
      } else {
        svg += '<text x="350" y="272" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-muted)">' + (phase === 0 ? 'Unfired dark clay pot (श्यामघटः) — press "Fire Kiln" to begin' : 'Baked terracotta pot (रक्तघटः) — new pākaja color inheres in every atom') + '</text>';
      }

      // Pot silhouette: intact in phase 0 (dark) and phase 3 (crimson), fractured dashed ghost in phase 1
      if (phase === 0 || phase === 3) {
        var potFill = phase === 0 ? 'rgba(30, 41, 59, 0.72)' : 'rgba(185, 28, 28, 0.42)';
        var potStroke = phase === 0 ? '#64748B' : '#F87171';
        svg += '<g class="vdp2-pop">';
        svg += '<ellipse cx="350" cy="104" rx="34" ry="8" fill="' + potFill + '" stroke="' + potStroke + '" stroke-width="2"/>';
        svg += '<path d="M 324 107 C 326 122, 292 134, 292 166 C 292 200, 316 220, 350 220 C 384 220, 408 200, 408 166 C 408 134, 374 122, 376 107 Z" fill="' + potFill + '" stroke="' + potStroke + '" stroke-width="2.4"/>';
        svg += '</g>';
      } else if (phase === 1) {
        svg += '<path d="M 324 107 C 326 122, 292 134, 292 166 C 292 200, 316 220, 350 220 C 384 220, 408 200, 408 166 C 408 134, 374 122, 376 107 Z" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.45"/>';
      }

      // Render 12 Earth Paramanus
      var coords = isDispersed ? dispersedAtoms : potAtoms;
      for (var i = 0; i < coords.length; i++) {
        var ax = coords[i][0];
        var ay = coords[i][1];
        var grad = isRed ? 'url(#vdp2RedAtom)' : 'url(#vdp2DarkAtom)';
        var ring = isRed ? '#FECACA' : '#94A3B8';
        var animDelay = (i * 0.04).toFixed(2);
        svg += '<g class="vdp2-pop" style="animation-delay:' + animDelay + 's">';
        if (phase === 2) {
          svg += '<circle cx="' + ax + '" cy="' + ay + '" r="16" fill="none" stroke="#F5B841" stroke-width="1.5" opacity="0.7" class="vdp2-halo"/>';
        }
        svg += '<circle cx="' + ax + '" cy="' + ay + '" r="9.5" fill="' + grad + '" stroke="' + ring + '" stroke-width="1.3"/>';
        svg += '</g>';
      }

      // Phase stamp top-right (widened for Devanagari padding)
      var stampText = phase === 0 ? 'श्यामः (Dark)' : (phase === 1 ? 'विभागः (Dissolved)' : (phase === 2 ? 'श्याम → रक्त (Flip!)' : 'रक्तः (Baked Red)'));
      var stampCol = phase >= 2 ? '#F87171' : 'var(--accent-primary)';
      svg += '<rect x="502" y="42" width="180" height="28" rx="14" fill="var(--glass-surface-elevated, rgba(24,33,56,0.82))" stroke="' + stampCol + '" stroke-width="1.4"/>';
      svg += '<text x="592" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="' + stampCol + '" font-family="var(--font-dev), sans-serif">' + stampText + '</text>';

      return '<svg viewBox="0 0 700 284" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Pilupakavada Kiln Animation">' + defs + svg + '</svg>';
    }

    function runKilnSequence() {
      clearTimer();
      kilnRunning = true;
      kilnPhase = 1;
      render();
      kilnTimer = setTimeout(function () {
        kilnPhase = 2;
        render();
        kilnTimer = setTimeout(function () {
          kilnPhase = 3;
          kilnRunning = false;
          kilnTimer = null;
          render();
        }, 1700);
      }, 1500);
    }

    function render() {
      var html = '<div class="vdp2-root">';

      // Top Tab Switcher
      html += '<div class="vdp2-bar-between">';
      html += '  <div class="vdp2-bar">';
      html += '    <button type="button" class="vdp2-tab' + (activeTab === 'assembly' ? ' is-active' : '') + '" data-tab="assembly">⚛️ Tab A: Atomic Assembly</button>';
      html += '    <button type="button" class="vdp2-tab' + (activeTab === 'kiln' ? ' is-active' : '') + '" data-tab="kiln">🔥 Tab B: Pīlupākavāda Kiln</button>';
      html += '  </div>';
      if (activeTab === 'kiln') {
        html += '  <div class="vdp2-bar">';
        if (kilnPhase === 0 && !kilnRunning) {
          html += '    <button type="button" class="vdp2-btn is-gold" data-kiln-action="fire">🔥 Fire Kiln</button>';
        } else {
          html += '    <button type="button" class="vdp2-btn is-secondary" data-kiln-action="reset">↺ Reset Pot</button>';
          if (!kilnRunning && kilnPhase < 3) {
            html += '    <button type="button" class="vdp2-btn is-gold" data-kiln-action="fire">🔥 Fire Kiln</button>';
          }
        }
        html += '  </div>';
      }
      html += '</div>';

      if (activeTab === 'assembly') {
        var st = ASSEMBLY_STEPS[stepIdx];
        html += '<div class="vdp2-bar">';
        for (var i = 0; i < ASSEMBLY_STEPS.length; i++) {
          var cls = 'vdp2-pill' + (i === 2 ? ' is-gold' : '') + (i === stepIdx ? ' is-active' : '');
          html += '<button type="button" class="' + cls + '" data-step="' + i + '"><span class="vdp2-dev">' + ASSEMBLY_STEPS[i].pill + '</span></button>';
        }
        html += '</div>';

        html += '<div class="vdp2-stage">' + renderAssemblySVG(stepIdx) + '</div>';

        html += '<div class="vdp2-info-grid">';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Stage</span><span class="vdp2-card-val vdp2-dev">' + st.dev + '</span></div>';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Atomic Count</span><span class="vdp2-card-val">' + st.count + '</span></div>';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Dimension (परिमाणम्)</span><span class="vdp2-card-val">' + st.dim + '</span></div>';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Perceptibility</span><span class="vdp2-card-val" style="color:' + (st.isVisible ? 'var(--accent-secondary)' : 'var(--text-muted)') + '">' + st.vis + '</span></div>';
        html += '</div>';

        html += '<div class="vdp2-callout' + (st.isVisible ? '' : ' is-accent') + '"><strong>' + st.title + ':</strong> ' + st.desc + '</div>';
      } else {
        var kp = KILN_PHASES[kilnPhase];
        html += '<div class="vdp2-bar">';
        for (var p = 0; p < KILN_PHASES.length; p++) {
          var pcls = 'vdp2-pill' + (p >= 2 ? ' is-err' : ' is-gold') + (p === kilnPhase ? ' is-active' : '');
          html += '<button type="button" class="' + pcls + '" data-phase="' + p + '">' + KILN_PHASES[p].label + '</button>';
        }
        html += '</div>';

        html += '<div class="vdp2-stage">' + renderKilnSVG(kilnPhase) + '</div>';

        html += '<div class="vdp2-callout' + (kilnPhase >= 2 ? ' is-err' : '') + '">';
        html += '  <span class="vdp2-badge ' + (kilnPhase >= 2 ? 'is-err' : 'is-gold') + '" style="margin-right:6px;">' + kp.badge + '</span>';
        html += '  <strong class="vdp2-dev">' + kp.dev + '</strong> — ' + kp.desc;
        html += '</div>';

        html += '<div class="vdp2-info-grid">';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Sūtra 23 · पाकज (Pākaja)</span><span class="vdp2-card-val">Earth (पृथिवी) — color, taste, smell & touch change under fire</span></div>';
        html += '  <div class="vdp2-card"><span class="vdp2-card-label">Sūtra 23 · अपाकज (Apākaja)</span><span class="vdp2-card-val">Water, Fire, Air — qualities are NOT fire-transformed</span></div>';
        html += '</div>';
      }

      html += '</div>';
      container.innerHTML = html;

      // Bind events
      var tabs = container.querySelectorAll('[data-tab]');
      for (var t = 0; t < tabs.length; t++) {
        tabs[t].addEventListener('click', function () {
          clearTimer();
          activeTab = this.getAttribute('data-tab');
          render();
        });
      }

      var stepBtns = container.querySelectorAll('[data-step]');
      for (var sb = 0; sb < stepBtns.length; sb++) {
        stepBtns[sb].addEventListener('click', function () {
          stepIdx = parseInt(this.getAttribute('data-step'), 10);
          render();
        });
      }

      var phaseBtns = container.querySelectorAll('[data-phase]');
      for (var pb = 0; pb < phaseBtns.length; pb++) {
        phaseBtns[pb].addEventListener('click', function () {
          clearTimer();
          kilnPhase = parseInt(this.getAttribute('data-phase'), 10);
          render();
        });
      }

      var fireBtn = container.querySelector('[data-kiln-action="fire"]');
      if (fireBtn) {
        fireBtn.addEventListener('click', runKilnSequence);
      }

      var resetBtn = container.querySelector('[data-kiln-action="reset"]');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          clearTimer();
          kilnPhase = 0;
          render();
        });
      }
    }

    render();
  };

  /* ==========================================================================
     DIAGRAM 6: CAUSAL TRIAD FLOW DIAGRAM
     Sūtras [30, 31, 36, 37]
     ========================================================================== */
  registerMeta({
    id: 'causal_triad',
    num: 6,
    dev: 'त्रिविधकारणप्रवाहः',
    title: 'Causal Triad Flow Diagram',
    sutraIds: [30, 31, 36, 37],
    prakarana: 'कारणप्रकरणम्',
    summary: '3-preset interactive funnel for Woven Cloth (पटः), Cloth’s Color (पटरूपम्), and Initial Fall of a Fruit (आद्यपतनम्), highlighting the exact ekārtha-samavāya link.'
  });

  window.NYAYA_DIAGRAMS.causal_triad = function (container) {
    injectStyles();
    if (!container) return;

    var PRESETS = [
      {
        id: 'pata',
        pill: 'पटः (Woven Cloth)',
        badge: 'Classic Dravya Effect · Sūtra 37',
        shiftNote: null,
        samavayi: { dev: 'तन्तवः', sub: 'Threads (Dravya)', role: 'Substrate in which the cloth inheres' },
        asamavayi: { dev: 'तन्तुसंयोगः', sub: 'Thread Conjunction (Guṇa)', role: 'Inheres in the same threads' },
        nimitta: { dev: 'तुरी-वेम-कुविन्दः', sub: 'Shuttle, Loom & Weaver', role: 'Instrumental & efficient causes' },
        karya: { dev: 'पटः', sub: 'Woven Cloth (Dravya)' },
        linkLabel: 'एकार्थसमवायः (Both inhere in तन्तवः)',
        explain: 'Both the effect (पटः) and the non-inherent cause (तन्तुसंयोगः) inhere directly in the exact same inherent cause (तन्तवः). This direct co-inherence is ekārtha-samavāya.'
      },
      {
        id: 'patarupa',
        pill: 'पटरूपम् (Cloth’s Color)',
        badge: '⚡ Role Shift: पटः becomes Samavāyī!',
        shiftNote: 'Watch closely: पटः (previously the Effect!) now moves into the Samavāyī slot because a Guṇa (color) must inhere in its own Dravya.',
        samavayi: { dev: 'पटः ⚡', sub: 'The Cloth Itself! (Dravya)', role: 'Substrate in which cloth-color inheres' },
        asamavayi: { dev: 'तन्तुरूपम्', sub: 'Color of Threads (Guṇa)', role: 'Inheres in threads → which inhere in cloth' },
        nimitta: { dev: 'तुरी-वेमादिकम्', sub: 'Loom & Instrumental Conditions', role: 'Everything other than Samavāyī & Asamavāyī' },
        karya: { dev: 'पटरूपम्', sub: 'Color of Cloth (Guṇa)' },
        linkLabel: 'कारणसमवायः (तन्तुरूपम् → तन्तवः → पटः)',
        explain: 'Because quality (रूपम्) can only inhere in a substance (द्रव्यम्), the cloth (पटः) becomes the Samavāyī cause. The threads’ color (तन्तुरूपम्) acts as Asamavāyī via kāraṇa-samavāya (inhering in the cause of the cloth).'
      },
      {
        id: 'adyapatana',
        pill: 'आद्यपतनम् (Initial Fall)',
        badge: 'Karma Effect · Gurutva as Asamavāyī (Sūtra 30)',
        shiftNote: null,
        samavayi: { dev: 'फलम्', sub: 'The Fruit (Dravya)', role: 'Substrate in which downward motion inheres' },
        asamavayi: { dev: 'गुरुत्वम्', sub: 'Gravity / Weight (Guṇa)', role: 'Inheres in the exact same fruit' },
        nimitta: { dev: 'वृन्तच्छेदः', sub: 'Stem Release (संयोगाभावः)', role: 'Removal of blocking contact' },
        karya: { dev: 'आद्यपतनम्', sub: 'Initial Downward Fall (Karma)' },
        linkLabel: 'एकार्थसमवायः (Both inhere in फलम्)',
        explain: 'Sūtra 30 defines Gurutva (gravity) as the Asamavāyī cause of initial downward falling (ādyapatanāsamavāyikāraṇa). Both the fall (karma) and gravity (guṇa) co-inhere in the fruit (ekārtha-samavāya).'
      }
    ];

    var activeIdx = 0;

    function renderFunnelSVG(p) {
      var isShift = p.id === 'patarupa';
      var svg = '';

      // Pillar 1: Samavayi (Gold) — viewBox 0 0 740 318
      svg += '<g class="vdp2-pop">';
      svg += '<rect x="24" y="22" width="216" height="100" rx="14" fill="var(--accent-secondary-soft, rgba(245,184,65,0.14))" stroke="var(--accent-secondary)" stroke-width="' + (isShift ? '2.6' : '1.8') + '"/>';
      svg += '<text x="132" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-secondary)" font-family="var(--font-dev), sans-serif">१. समवायिकारणम्</text>';
      svg += '<text x="132" y="75" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + esc(p.samavayi.dev) + '</text>';
      svg += '<text x="132" y="96" text-anchor="middle" font-size="10.2" fill="var(--text-secondary)">' + esc(p.samavayi.sub) + '</text>';
      svg += '<text x="132" y="112" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Always a Dravya (द्रव्यमेव)</text>';
      svg += '</g>';

      // Pillar 2: Asamavayi (Blue)
      svg += '<g class="vdp2-pop" style="animation-delay:0.06s">';
      svg += '<rect x="262" y="22" width="216" height="100" rx="14" fill="var(--accent-soft, rgba(96,165,250,0.14))" stroke="var(--accent-primary)" stroke-width="1.8"/>';
      svg += '<text x="370" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-primary)" font-family="var(--font-dev), sans-serif">२. असमवायिकारणम्</text>';
      svg += '<text x="370" y="75" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + esc(p.asamavayi.dev) + '</text>';
      svg += '<text x="370" y="96" text-anchor="middle" font-size="10.2" fill="var(--text-secondary)">' + esc(p.asamavayi.sub) + '</text>';
      svg += '<text x="370" y="112" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Only Guṇa or Karma</text>';
      svg += '</g>';

      // Pillar 3: Nimitta (Violet/Highlight)
      svg += '<g class="vdp2-pop" style="animation-delay:0.12s">';
      svg += '<rect x="500" y="22" width="216" height="100" rx="14" fill="rgba(167,139,250,0.12)" stroke="var(--accent-highlight, #A78BFA)" stroke-width="1.8"/>';
      svg += '<text x="608" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-highlight, #A78BFA)" font-family="var(--font-dev), sans-serif">३. निमित्तकारणम्</text>';
      svg += '<text x="608" y="75" text-anchor="middle" font-size="15.5" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + esc(p.nimitta.dev) + '</text>';
      svg += '<text x="608" y="96" text-anchor="middle" font-size="10" fill="var(--text-secondary)">' + esc(p.nimitta.sub) + '</text>';
      svg += '<text x="608" y="112" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Distinct from 1 &amp; 2</text>';
      svg += '</g>';

      // Ekārtha-samavāya tether bridge between Pillar 1 & Pillar 2
      svg += '<path d="M 132 122 C 132 162, 370 162, 370 122" fill="none" stroke="var(--accent-secondary)" stroke-width="2.2" stroke-dasharray="5 4" opacity="0.9"/>';
      svg += '<rect x="86" y="142" width="330" height="26" rx="13" fill="var(--glass-surface-elevated, rgba(17,23,39,0.88))" stroke="var(--accent-secondary)" stroke-width="1.2"/>';
      svg += '<text x="251" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--accent-secondary)" font-family="var(--font-dev), sans-serif">' + p.linkLabel + '</text>';

      // Funnel flow paths down into Karya
      svg += '<path d="M 132 122 C 132 204, 294 190, 330 226" fill="none" stroke="var(--accent-secondary)" stroke-width="2.8" class="vdp2-flow"/>';
      svg += '<path d="M 370 122 L 370 226" fill="none" stroke="var(--accent-primary)" stroke-width="2.8" class="vdp2-flow"/>';
      svg += '<path d="M 608 122 C 608 204, 446 190, 410 226" fill="none" stroke="var(--accent-highlight, #A78BFA)" stroke-width="2.8" class="vdp2-flow"/>';

      // Arrowheads
      svg += '<polygon points="324,222 333,229 332,218" fill="var(--accent-secondary)"/>';
      svg += '<polygon points="365,221 370,230 375,221" fill="var(--accent-primary)"/>';
      svg += '<polygon points="408,218 407,229 416,222" fill="var(--accent-highlight, #A78BFA)"/>';

      // Effect (Karya) Node at bottom
      svg += '<g class="vdp2-pop" style="animation-delay:0.16s">';
      svg += '<rect x="215" y="230" width="310" height="74" rx="16" fill="var(--ok-soft, rgba(16,185,129,0.16))" stroke="var(--ok)" stroke-width="2.2"/>';
      svg += '<text x="370" y="250" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)" font-family="var(--font-dev), sans-serif">कार्यम् (PRODUCED EFFECT)</text>';
      svg += '<text x="370" y="276" text-anchor="middle" font-size="20" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + p.karya.dev + '</text>';
      svg += '<text x="370" y="294" text-anchor="middle" font-size="11" fill="var(--text-secondary)">' + p.karya.sub + '</text>';
      svg += '</g>';

      return '<svg viewBox="0 0 740 318" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Causal Triad Flow Diagram">' + svg + '</svg>';
    }

    function render() {
      var p = PRESETS[activeIdx];
      var html = '<div class="vdp2-root">';

      html += '<div class="vdp2-bar-between">';
      html += '  <div class="vdp2-bar">';
      for (var i = 0; i < PRESETS.length; i++) {
        var cls = 'vdp2-pill' + (i === 1 ? ' is-gold' : '') + (i === activeIdx ? ' is-active' : '');
        html += '<button type="button" class="' + cls + '" data-preset="' + i + '"><span class="vdp2-dev">' + PRESETS[i].pill + '</span></button>';
      }
      html += '  </div>';
      html += '  <span class="vdp2-badge ' + (activeIdx === 1 ? 'is-gold' : 'is-accent') + '">' + p.badge + '</span>';
      html += '</div>';

      if (p.shiftNote) {
        html += '<div class="vdp2-callout"><strong>⚡ Dynamic Ontology Shift:</strong> ' + p.shiftNote + '</div>';
      }

      html += '<div class="vdp2-stage">' + renderFunnelSVG(p) + '</div>';

      html += '<div class="vdp2-callout is-ok"><strong>Co-inherence Link:</strong> ' + p.explain + '</div>';

      html += '<div class="vdp2-info-grid">';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Samavāyī Rule</span><span class="vdp2-card-val">Only <span class="vdp2-dev">द्रव्यम्</span> (Substance)</span></div>';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Asamavāyī Rule</span><span class="vdp2-card-val">Only <span class="vdp2-dev">गुणः</span> or <span class="vdp2-dev">कर्म</span></span></div>';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Nimitta Rule</span><span class="vdp2-card-val">All other causes (<span class="vdp2-dev">तदुभयभिन्नम्</span>)</span></div>';
      html += '</div>';

      html += '</div>';
      container.innerHTML = html;

      var btns = container.querySelectorAll('[data-preset]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          activeIdx = parseInt(this.getAttribute('data-preset'), 10);
          render();
        });
      }
    }

    render();
  };

  /* ==========================================================================
     DIAGRAM 7: 4 ABHĀVAS TIMELINE & "PUT POT ON CLOTH" IDENTITY TEST
     Sūtras [8, 69]
     ========================================================================== */
  registerMeta({
    id: 'abhava_timeline',
    num: 7,
    dev: 'चतुर्विध-अभावकालरेखा',
    title: '4 Abhāvas Timeline & Identity Test',
    sutraIds: [8, 69],
    prakarana: 'अभावप्रकरणम्',
    summary: 'Explore the 5-era obsidian time axis (−∞ to +∞) for all 4 Nyāya absences, plus an interactive "Place Pot ON Cloth" test for Anyonyābhāva.'
  });

  window.NYAYA_DIAGRAMS.abhava_timeline = function (container) {
    injectStyles();
    if (!container) return;

    var ERAS = [
      {
        id: 'pragabhava',
        pill: '1. प्रागभावः',
        dev: 'प्रागभावः (Prior Absence)',
        cls: 'संसर्गाभावः (Relational)',
        start: 'अनादिः (−∞, No Beginning)',
        end: 'सान्तः (Ends at Creation t₁)',
        example: 'उत्पत्तेः पूर्वं कार्यस्य (Pot absent in clay before creation)',
        desc: 'Non-existence of an effect prior to its production. Beginningless (anādi) since eternity, yet ends the instant the pot is produced (sānta).'
      },
      {
        id: 'satta',
        pill: '2. कार्यसत्ता',
        dev: 'कार्यसत्ता (Pot Exists · भावः)',
        cls: 'भावपदार्थः (Positive Existence)',
        start: 'उत्पत्तिः (t₁ · Pot Created)',
        end: 'विनाशः (t₂ · Pot Broken)',
        example: 'विद्यमानः घटः (The intact pot exists)',
        desc: 'Between creation (t₁) and destruction (t₂), the pot actually exists! This positive span separates Prāgabhāva (before) from Pradhvaṃsābhāva (after).'
      },
      {
        id: 'pradhvamsa',
        pill: '3. प्रध्वंसाभावः',
        dev: 'प्रध्वंसाभावः (Destruction Absence)',
        cls: 'संसर्गाभावः (Relational)',
        start: 'सादिः (Begins at Destruction t₂)',
        end: 'अनन्तः (+∞, Never Ends)',
        example: 'भग्ने घटे तस्य अभावः (Shattered pot’s endless absence)',
        desc: 'Non-existence produced by destruction. It has a definite beginning (sādi) when the pot shatters, but never ends (ananta) — even a new pot is a different individual.'
      },
      {
        id: 'atyanta',
        pill: '4. अत्यन्ताभावः',
        dev: 'अत्यन्ताभावः (Absolute Absence)',
        cls: 'संसर्गाभावः (Relational)',
        start: 'त्रैकालिकः (−∞)',
        end: 'त्रैकालिकः (+∞)',
        example: 'वायौ रूपाभावः / भूतले घटाभावः',
        desc: 'Absolute relational absence across all three times — past, present, and future (traikālika-saṃsargāvacchinna-pratiyogitāka), such as absence of color in air.'
      },
      {
        id: 'anyonya',
        pill: '5. अन्योन्याभावः',
        dev: 'अन्योन्याभावः (Mutual Difference)',
        cls: 'अन्योन्याभावः (Identity Denial)',
        start: 'नित्यः (Always True)',
        end: 'नित्यः (घटः ≠ पटः)',
        example: 'घटः पटो न (A pot is not a cloth)',
        desc: 'Denial of identity (tādātmya-sambandhāvacchinna). Unlike relational contact absence, placing the pot directly ON the cloth does NOT make them identical — "Pot ≠ Cloth" remains 100% TRUE!'
      }
    ];

    var activeEra = 0;
    var potOnCloth = false;

    function renderTimelineSVG(idx) {
      if (idx === 4) {
        // Anyonyabhava interactive "Put Pot on Cloth" test stage (viewBox 0 0 740 242)
        var potX = potOnCloth ? 370 : 210;
        var potY = potOnCloth ? 104 : 124;
        var clothX = potOnCloth ? 370 : 530;
        var clothY = potOnCloth ? 160 : 140;

        var svg = '';
        svg += '<text x="370" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-secondary)" font-family="var(--font-dev), sans-serif">अन्योन्याभावपरीक्षा — "घटः पटो न" (Identity vs. Contact)</text>';

        // Cloth (Pata)
        svg += '<g style="transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);" transform="translate(' + clothX + ',' + clothY + ')">';
        svg += '<rect x="-78" y="-22" width="156" height="44" rx="10" fill="var(--accent-soft, rgba(96,165,250,0.22))" stroke="var(--accent-primary)" stroke-width="2"/>';
        // Woven grid lines
        svg += '<line x1="-60" y1="-22" x2="-60" y2="22" stroke="var(--accent-primary)" stroke-width="0.8" opacity="0.45"/>';
        svg += '<line x1="-20" y1="-22" x2="-20" y2="22" stroke="var(--accent-primary)" stroke-width="0.8" opacity="0.45"/>';
        svg += '<line x1="20" y1="-22" x2="20" y2="22" stroke="var(--accent-primary)" stroke-width="0.8" opacity="0.45"/>';
        svg += '<line x1="60" y1="-22" x2="60" y2="22" stroke="var(--accent-primary)" stroke-width="0.8" opacity="0.45"/>';
        svg += '<line x1="-78" y1="0" x2="78" y2="0" stroke="var(--accent-primary)" stroke-width="0.8" opacity="0.45"/>';
        svg += '<text x="0" y="6" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">पटः (Cloth)</text>';
        svg += '</g>';

        // Pot (Ghata)
        svg += '<g style="transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);" transform="translate(' + potX + ',' + potY + ')">';
        svg += '<ellipse cx="0" cy="-36" rx="22" ry="6" fill="rgba(245,184,65,0.35)" stroke="var(--accent-secondary)" stroke-width="1.8"/>';
        svg += '<path d="M -17 -34 C -15 -22, -38 -14, -38 8 C -38 30, -22 40, 0 40 C 22 40, 38 30, 38 8 C 38 -14, 15 -22, 17 -34 Z" fill="rgba(245,184,65,0.28)" stroke="var(--accent-secondary)" stroke-width="2.2"/>';
        svg += '<text x="0" y="13" text-anchor="middle" font-size="15" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">घटः</text>';
        svg += '</g>';

        // Status readouts left & right (widened to 334px each for zero overflow)
        var contactCol = potOnCloth ? 'var(--ok)' : 'var(--text-muted)';
        var contactTxt = potOnCloth ? 'संयोगः (Contact): TRUE' : 'संयोगः (Contact): FALSE';
        svg += '<rect x="24" y="190" width="334" height="36" rx="10" fill="var(--glass-surface-elevated, rgba(17,23,39,0.75))" stroke="' + contactCol + '" stroke-width="1.4"/>';
        svg += '<text x="191" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="' + contactCol + '">' + contactTxt + ' (Location Changed)</text>';

        svg += '<rect x="382" y="190" width="334" height="36" rx="10" fill="var(--accent-secondary-soft, rgba(245,184,65,0.18))" stroke="var(--accent-secondary)" stroke-width="1.8"/>';
        svg += '<text x="549" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-secondary)">घटः ≠ पटः : STILL TRUE! (अन्योन्याभावः)</text>';

        if (!potOnCloth) {
          svg += '<text x="370" y="132" text-anchor="middle" font-size="34" font-weight="900" fill="var(--accent-secondary)">≠</text>';
        } else {
          svg += '<circle cx="470" cy="110" r="24" fill="var(--accent-secondary-soft, rgba(245,184,65,0.22))" stroke="var(--accent-secondary)" stroke-width="2"/>';
          svg += '<text x="470" y="119" text-anchor="middle" font-size="24" font-weight="900" fill="var(--accent-secondary)">≠</text>';
        }

        return '<svg viewBox="0 0 740 242" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Anyonyabhava Identity Test">' + svg + '</svg>';
      }

      // Standard Obsidian Time Axis for Eras 0..3 (viewBox 0 0 740 232)
      var defs = [
        '<defs>',
        '  <linearGradient id="vdp2AxisGlow" x1="0" y1="0" x2="1" y2="0">',
        '    <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.25"/>',
        '    <stop offset="50%" stop-color="#F5B841" stop-opacity="0.9"/>',
        '    <stop offset="100%" stop-color="#A78BFA" stop-opacity="0.25"/>',
        '  </linearGradient>',
        '</defs>'
      ].join('');

      var axisY = 132;
      var t1 = 264; // Pot Created
      var t2 = 476; // Pot Broken
      var svg = '';

      // Base axis line
      svg += '<line x1="56" y1="' + axisY + '" x2="684" y2="' + axisY + '" stroke="var(--border-glass)" stroke-width="5" stroke-linecap="round"/>';
      svg += '<text x="32" y="' + (axisY + 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text-muted)">−∞</text>';
      svg += '<text x="708" y="' + (axisY + 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text-muted)">+∞</text>';

      // Active glowing span
      if (idx === 0) {
        svg += '<line x1="56" y1="' + axisY + '" x2="' + t1 + '" y2="' + axisY + '" stroke="var(--accent-primary)" stroke-width="8" stroke-linecap="round"/>';
        svg += '<rect x="56" y="40" width="200" height="48" rx="12" fill="var(--accent-soft, rgba(96,165,250,0.16))" stroke="var(--accent-primary)" stroke-width="1.8" class="vdp2-pop"/>';
        svg += '<text x="156" y="60" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">प्रागभावः</text>';
        svg += '<text x="156" y="78" text-anchor="middle" font-size="10.2" fill="var(--accent-primary)">अनादिः · सान्तः (−∞ → t₁)</text>';
      } else if (idx === 1) {
        svg += '<line x1="' + t1 + '" y1="' + axisY + '" x2="' + t2 + '" y2="' + axisY + '" stroke="var(--ok)" stroke-width="8" stroke-linecap="round"/>';
        svg += '<g class="vdp2-pop" transform="translate(370, 66)">';
        svg += '<ellipse cx="0" cy="-22" rx="15" ry="4" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>';
        svg += '<path d="M -11 -20 C -10 -12, -24 -7, -24 7 C -24 22, -13 28, 0 28 C 13 28, 24 22, 24 7 C 24 -7, 10 -12, 11 -20 Z" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>';
        svg += '<text x="0" y="10" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">घटः</text>';
        svg += '</g>';
        svg += '<text x="370" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">कार्यसत्ता (Pot Exists!)</text>';
      } else if (idx === 2) {
        svg += '<line x1="' + t2 + '" y1="' + axisY + '" x2="684" y2="' + axisY + '" stroke="var(--err)" stroke-width="8" stroke-linecap="round"/>';
        svg += '<rect x="484" y="40" width="200" height="48" rx="12" fill="var(--err-soft, rgba(239,68,68,0.16))" stroke="var(--err)" stroke-width="1.8" class="vdp2-pop"/>';
        svg += '<text x="584" y="60" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">प्रध्वंसाभावः</text>';
        svg += '<text x="584" y="78" text-anchor="middle" font-size="10.2" fill="var(--err)">सादिः · अनन्तः (t₂ → +∞)</text>';
      } else if (idx === 3) {
        svg += '<line x1="56" y1="' + axisY + '" x2="684" y2="' + axisY + '" stroke="url(#vdp2AxisGlow)" stroke-width="10" stroke-linecap="round"/>';
        svg += '<rect x="210" y="34" width="320" height="52" rx="14" fill="var(--accent-secondary-soft, rgba(245,184,65,0.16))" stroke="var(--accent-secondary)" stroke-width="2" class="vdp2-pop"/>';
        svg += '<text x="370" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">अत्यन्ताभावः (त्रैकालिकः)</text>';
        svg += '<text x="370" y="75" text-anchor="middle" font-size="10.5" fill="var(--accent-secondary)">Spans Past, Present &amp; Future (−∞ → +∞)</text>';
      }

      // Milestone t1: Pot Created
      svg += '<circle cx="' + t1 + '" cy="' + axisY + '" r="10" fill="var(--glass-surface-elevated, #0F172A)" stroke="var(--ok)" stroke-width="3"/>';
      svg += '<text x="' + t1 + '" y="' + (axisY + 30) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-dev)" font-family="var(--font-dev)">t₁ · उत्पत्तिः</text>';
      svg += '<text x="' + t1 + '" y="' + (axisY + 47) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">Pot Created</text>';

      // Milestone t2: Pot Broken
      svg += '<circle cx="' + t2 + '" cy="' + axisY + '" r="10" fill="var(--glass-surface-elevated, #0F172A)" stroke="var(--err)" stroke-width="3"/>';
      svg += '<text x="' + t2 + '" y="' + (axisY + 30) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-dev)" font-family="var(--font-dev)">t₂ · विनाशः</text>';
      svg += '<text x="' + t2 + '" y="' + (axisY + 47) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">Pot Broken</text>';

      // Clickable hint
      svg += '<text x="370" y="216" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Select any era above — try "5. अन्योन्याभावः" for the Put Pot on Cloth test</text>';

      return '<svg viewBox="0 0 740 232" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Four Abhavas Timeline">' + defs + svg + '</svg>';
    }

    function render() {
      var e = ERAS[activeEra];
      var html = '<div class="vdp2-root">';

      html += '<div class="vdp2-bar-between">';
      html += '  <div class="vdp2-bar">';
      for (var i = 0; i < ERAS.length; i++) {
        var extra = i === 1 ? ' is-ok' : (i === 2 ? ' is-err' : (i >= 3 ? ' is-gold' : ''));
        html += '<button type="button" class="vdp2-pill' + extra + (i === activeEra ? ' is-active' : '') + '" data-era="' + i + '"><span class="vdp2-dev">' + ERAS[i].pill + '</span></button>';
      }
      html += '  </div>';
      if (activeEra === 4) {
        html += '  <button type="button" class="vdp2-btn ' + (potOnCloth ? 'is-secondary' : 'is-gold') + '" data-toggle-contact="1">' + (potOnCloth ? '↩ Separate Pot & Cloth' : '🧪 Test: Place Pot ON Cloth') + '</button>';
      }
      html += '</div>';

      html += '<div class="vdp2-stage">' + renderTimelineSVG(activeEra) + '</div>';

      html += '<div class="vdp2-info-grid">';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Category</span><span class="vdp2-card-val vdp2-dev">' + e.cls + '</span></div>';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Beginning (आदिः)</span><span class="vdp2-card-val">' + e.start + '</span></div>';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">End (अन्तः)</span><span class="vdp2-card-val">' + e.end + '</span></div>';
      html += '  <div class="vdp2-card"><span class="vdp2-card-label">Example (उदाहरणम्)</span><span class="vdp2-card-val vdp2-dev">' + e.example + '</span></div>';
      html += '</div>';

      html += '<div class="vdp2-callout' + (activeEra === 1 ? ' is-ok' : (activeEra === 2 ? ' is-err' : '')) + '"><strong class="vdp2-dev">' + e.dev + ':</strong> ' + e.desc + '</div>';

      html += '</div>';
      container.innerHTML = html;

      var eraBtns = container.querySelectorAll('[data-era]');
      for (var b = 0; b < eraBtns.length; b++) {
        eraBtns[b].addEventListener('click', function () {
          activeEra = parseInt(this.getAttribute('data-era'), 10);
          render();
        });
      }

      var toggleBtn = container.querySelector('[data-toggle-contact]');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          potOnCloth = !potOnCloth;
          render();
        });
      }
    }

    render();
  };

  /* ==========================================================================
     DIAGRAM 8: SAMAVĀYA VS. SAṂYOGA "PULL-APART" STRESS-TEST
     Sūtras [7, 27, 28, 68]
     ========================================================================== */
  registerMeta({
    id: 'samavaya_test',
    num: 8,
    dev: 'समवाय-संयोग विभागपरीक्षा',
    title: 'Samavāya vs. Saṃyoga Stress-Test',
    sutraIds: [7, 27, 28, 68],
    prakarana: 'समवायप्रकरणम्',
    summary: 'Pull apart 2 Yutasiddha (Saṃyoga) pairs and all 5 Ayutasiddha (Samavāya) pairs to test temporary contact against eternal inherence.'
  });

  window.NYAYA_DIAGRAMS.samavaya_test = function (container) {
    injectStyles();
    if (!container) return;

    var PAIRS = [
      // 2 Samyoga (Yutasiddha) pairs
      {
        id: 'hand_book',
        type: 'samyoga',
        pill: 'Hand + Book',
        leftDev: 'हस्तः',
        leftSub: 'Hand (Dravya)',
        rightDev: 'पुस्तकम्',
        rightSub: 'Book (Dravya)',
        pairClass: 'युतसिद्धौ (Separable Substances)',
        relation: 'संयोगः (Temporary Guṇa #15)',
        note: 'Both the hand and the book can exist independently before and after touching. Pulling them apart cleanly breaks their temporary contact (vibhāga).'
      },
      {
        id: 'pot_floor',
        type: 'samyoga',
        pill: 'Pot + Floor',
        leftDev: 'घटः',
        leftSub: 'Clay Pot (Dravya)',
        rightDev: 'भूतलम्',
        rightSub: 'Floor (Dravya)',
        pairClass: 'युतसिद्धौ (Separable Substances)',
        relation: 'संयोगः (Temporary Guṇa #15)',
        note: 'Lifting the pot off the floor leaves both completely intact. Saṃyoga is non-eternal (anitya) and requires two distinct substances.'
      },
      // All 5 Samavaya (Ayutasiddha) pairs
      {
        id: 'threads_cloth',
        type: 'samavaya',
        pill: 'Threads–Cloth',
        leftDev: 'तन्तवः',
        leftSub: 'Threads (अवयवाः)',
        rightDev: 'पटः',
        rightSub: 'Cloth (अवयवी)',
        pairClass: '1. अवयव–अवयवी (Parts & Whole)',
        relation: 'समवायः (Eternal Padārtha #6)',
        note: 'The woven cloth (avayavin) cannot subsist apart from its threads (avayavas) without being destroyed.'
      },
      {
        id: 'pot_redness',
        type: 'samavaya',
        pill: 'Pot–Redness',
        leftDev: 'घटः',
        leftSub: 'Baked Pot (गुणी)',
        rightDev: 'रक्तरूपम्',
        rightSub: 'Redness (गुणः)',
        pairClass: '2. गुणी–गुणः (Substance & Quality)',
        relation: 'समवायः (Eternal Padārtha #6)',
        note: 'You cannot peel the pot’s redness off and carry it in a separate box; a quality (guṇa) subsists only in its substrate substance.'
      },
      {
        id: 'ball_motion',
        type: 'samavaya',
        pill: 'Ball–Motion',
        leftDev: 'कन्दुकः',
        leftSub: 'Moving Ball (क्रियावान्)',
        rightDev: 'गतिः',
        rightSub: 'Motion (क्रिया / कर्म)',
        pairClass: '3. क्रियावान्–क्रिया (Mover & Motion)',
        relation: 'समवायः (Eternal Padārtha #6)',
        note: 'Motion (karma) has no independent existence floating in space — it inheres inseparably in the moving substance.'
      },
      {
        id: 'cow_cowness',
        type: 'samavaya',
        pill: 'Cow–Cowness',
        leftDev: 'गौः',
        leftSub: 'Individual Cow (व्यक्तिः)',
        rightDev: 'गोत्वम्',
        rightSub: 'Cowness (जातिः)',
        pairClass: '4. व्यक्तिः–जातिः (Individual & Universal)',
        relation: 'समवायः (Eternal Padārtha #6)',
        note: 'As long as a cow exists, its universal essence (gotva / jāti) inheres inseparably in it via eternal Samavāya.'
      },
      {
        id: 'atom_visesa',
        type: 'samavaya',
        pill: 'Atom–Viśeṣa',
        leftDev: 'परमाणुः',
        leftSub: 'Eternal Atom (नित्यद्रव्यम्)',
        rightDev: 'विशेषः',
        rightSub: 'Particularity (विशेषः)',
        pairClass: '5. नित्यद्रव्यम्–विशेषः (Eternal Substance & Viśeṣa)',
        relation: 'समवायः (Eternal Padārtha #6)',
        note: 'Every eternal substance (Paramāṇu, Ākāśa, Kāla, Dik, Ātman, Manas) carries its own unique differentiator (Viśeṣa) via eternal inherence.'
      }
    ];

    var activeIdx = 0;
    var tested = false;
    var strainKey = 0;

    function renderArenaSVG(pair) {
      var isSamavaya = pair.type === 'samavaya';
      var separated = tested && !isSamavaya;
      var straining = tested && isSamavaya;

      // ViewBox 0 0 780 248 (center 390)
      var leftShift = separated ? -78 : 0;
      var rightShift = separated ? 78 : 0;
      var strokeCol = isSamavaya ? 'var(--accent-secondary)' : 'var(--accent-primary)';
      var fillSoft = isSamavaya ? 'var(--accent-secondary-soft, rgba(245,184,65,0.16))' : 'var(--accent-soft, rgba(96,165,250,0.16))';

      var svg = '';

      // Top status label
      svg += '<text x="390" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + strokeCol + '" font-family="var(--font-dev), sans-serif">' + esc(pair.pairClass) + '</text>';

      // Center tether bond
      if (isSamavaya) {
        // Solid glowing golden tether that resists and flares
        svg += '<line x1="300" y1="114" x2="480" y2="114" stroke="var(--accent-secondary)" stroke-width="' + (straining ? '7' : '5') + '" class="' + (straining ? 'vdp2-tether-flare' : '') + '"/>';
        if (straining) {
          svg += '<circle cx="390" cy="114" r="26" fill="none" stroke="var(--err)" stroke-width="2" class="vdp2-halo"/>';
          svg += '<rect x="330" y="138" width="120" height="24" rx="12" fill="var(--err-soft, rgba(239,68,68,0.18))" stroke="var(--err)" stroke-width="1.3"/>';
          svg += '<text x="390" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--err)">⚠ LOCKED!</text>';
        } else {
          svg += '<rect x="314" y="96" width="152" height="28" rx="14" fill="var(--glass-surface-elevated, rgba(17,23,39,0.88))" stroke="var(--accent-secondary)" stroke-width="1.4"/>';
          svg += '<text x="390" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-secondary)" font-family="var(--font-dev), sans-serif">समवायः (Eternal)</text>';
        }
      } else {
        // Dashed blue Samyoga tether that snaps cleanly when separated
        if (!separated) {
          svg += '<line x1="300" y1="114" x2="480" y2="114" stroke="var(--accent-primary)" stroke-width="3.5" stroke-dasharray="8 6" class="vdp2-flow"/>';
          svg += '<rect x="320" y="96" width="140" height="28" rx="14" fill="var(--glass-surface-elevated, rgba(17,23,39,0.88))" stroke="var(--accent-primary)" stroke-width="1.4"/>';
          svg += '<text x="390" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-primary)" font-family="var(--font-dev), sans-serif">संयोगः (Guṇa)</text>';
        } else {
          svg += '<line x1="222" y1="114" x2="300" y2="114" stroke="var(--accent-primary)" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.45"/>';
          svg += '<line x1="480" y1="114" x2="558" y2="114" stroke="var(--accent-primary)" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.45"/>';
          svg += '<rect x="304" y="98" width="172" height="32" rx="12" fill="var(--ok-soft, rgba(16,185,129,0.18))" stroke="var(--ok)" stroke-width="1.6" class="vdp2-pop"/>';
          svg += '<text x="390" y="118" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)" font-family="var(--font-dev), sans-serif">✂ विभागः (Snapped!)</text>';
        }
      }

      // Left Node (width 196, x=104..300, cx=202)
      svg += '<g class="' + (straining ? 'vdp2-strain-l' : '') + '" style="transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);" transform="translate(' + leftShift + ', 0)">';
      svg += '<rect x="104" y="66" width="196" height="96" rx="18" fill="' + fillSoft + '" stroke="' + strokeCol + '" stroke-width="2.2"/>';
      svg += '<text x="202" y="109" text-anchor="middle" font-size="19" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + pair.leftDev + '</text>';
      svg += '<text x="202" y="135" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">' + pair.leftSub + '</text>';
      svg += '</g>';

      // Right Node (width 196, x=480..676, cx=578)
      svg += '<g class="' + (straining ? 'vdp2-strain-r' : '') + '" style="transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);" transform="translate(' + rightShift + ', 0)">';
      svg += '<rect x="480" y="66" width="196" height="96" rx="18" fill="' + fillSoft + '" stroke="' + strokeCol + '" stroke-width="2.2"/>';
      svg += '<text x="578" y="109" text-anchor="middle" font-size="19" font-weight="800" fill="var(--text-dev)" font-family="var(--font-dev)">' + pair.rightDev + '</text>';
      svg += '<text x="578" y="135" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">' + pair.rightSub + '</text>';
      svg += '</g>';

      // Pull arrows hint & 2-line safe bottom caption
      if (!tested) {
        svg += '<text x="64" y="120" text-anchor="middle" font-size="18" fill="var(--text-muted)">←</text>';
        svg += '<text x="716" y="120" text-anchor="middle" font-size="18" fill="var(--text-muted)">→</text>';
        svg += '<text x="390" y="216" text-anchor="middle" font-size="11.2" fill="var(--text-muted)">Click "↔ Test Separation (विभागपरीक्षा)" to attempt pulling the pair apart</text>';
      } else if (separated) {
        svg += '<text x="390" y="216" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--ok)">✓ Cleanly detached! Both subsist independently → युतसिद्ध (Temporary Saṃyoga)</text>';
      } else {
        svg += '<text x="390" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="var(--err)">⚠ Inseparable (अयुतसिद्ध) — Eternal Padārtha #6</text>';
        svg += '<text x="390" y="228" text-anchor="middle" font-size="11" fill="var(--text-secondary)">One cannot subsist without the other unless destroyed!</text>';
      }

      return '<svg data-strain="' + strainKey + '" viewBox="0 0 780 248" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Samavaya vs Samyoga Separation Test">' + svg + '</svg>';
    }

    function render() {
      var pair = PAIRS[activeIdx];
      var isSamavaya = pair.type === 'samavaya';

      var html = '<div class="vdp2-root">';

      // Group 1: Samyoga pairs
      html += '<div>';
      html += '  <div class="vdp2-group-label">Saṃyoga — युतसिद्ध (2 Separable Pairs · Guṇa #15)</div>';
      html += '  <div class="vdp2-bar">';
      for (var i = 0; i < PAIRS.length; i++) {
        if (PAIRS[i].type !== 'samyoga') continue;
        html += '<button type="button" class="vdp2-pill' + (i === activeIdx ? ' is-active' : '') + '" data-pair="' + i + '">' + PAIRS[i].pill + '</button>';
      }
      html += '  </div>';
      html += '</div>';

      // Group 2: Samavaya pairs
      html += '<div>';
      html += '  <div class="vdp2-group-label">Samavāya — अयुतसिद्ध (All 5 Inseparable Pairs · Padārtha #6)</div>';
      html += '  <div class="vdp2-bar">';
      for (var j = 0; j < PAIRS.length; j++) {
        if (PAIRS[j].type !== 'samavaya') continue;
        html += '<button type="button" class="vdp2-pill is-gold' + (j === activeIdx ? ' is-active' : '') + '" data-pair="' + j + '">' + PAIRS[j].pill + '</button>';
      }
      html += '  </div>';
      html += '</div>';

      // Action bar
      html += '<div class="vdp2-bar-between">';
      html += '  <span class="vdp2-badge ' + (isSamavaya ? 'is-gold' : 'is-accent') + '">' + pair.relation + '</span>';
      html += '  <div class="vdp2-bar">';
      html += '    <button type="button" class="vdp2-btn ' + (isSamavaya ? 'is-gold' : '') + '" data-action="test">↔ Test Separation (विभागपरीक्षा)</button>';
      if (tested) {
        html += '  <button type="button" class="vdp2-btn is-secondary" data-action="reset">↺ Reset</button>';
      }
      html += '  </div>';
      html += '</div>';

      html += '<div class="vdp2-stage">' + renderArenaSVG(pair) + '</div>';

      if (tested) {
        if (isSamavaya) {
          html += '<div class="vdp2-callout is-err"><strong>⚠ Inseparable (अयुतसिद्ध):</strong> One cannot subsist without the other unless destroyed! Therefore the relation is <strong>Samavāya</strong> (eternal, single Padārtha #6). ' + pair.note + '</div>';
        } else {
          html += '<div class="vdp2-callout is-ok"><strong>✓ Cleanly Detached (युतसिद्ध):</strong> The dashed blue bond snaps cleanly via <em>vibhāga</em>. ' + pair.note + '</div>';
        }
      } else {
        html += '<div class="vdp2-callout is-accent"><strong>' + pair.pairClass + ':</strong> ' + pair.note + '</div>';
      }

      html += '</div>';
      container.innerHTML = html;

      var pairBtns = container.querySelectorAll('[data-pair]');
      for (var pb = 0; pb < pairBtns.length; pb++) {
        pairBtns[pb].addEventListener('click', function () {
          activeIdx = parseInt(this.getAttribute('data-pair'), 10);
          tested = false;
          render();
        });
      }

      var testBtn = container.querySelector('[data-action="test"]');
      if (testBtn) {
        testBtn.addEventListener('click', function () {
          tested = true;
          strainKey += 1;
          render();
        });
      }

      var resetBtn = container.querySelector('[data-action="reset"]');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          tested = false;
          render();
        });
      }
    }

    render();
  };
})();
