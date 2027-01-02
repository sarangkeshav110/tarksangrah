(function () {
  'use strict';

  window.NYAYA_DIAGRAMS = window.NYAYA_DIAGRAMS || {};
  window.NYAYA_DIAGRAM_META = window.NYAYA_DIAGRAM_META || [];

  var STYLE_ID = 'nyaya-diagrams-part1-styles';

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.nd-root{width:100%;color:var(--text-primary);font-family:var(--font-sans,system-ui,sans-serif);}',
      '.nd-root *{box-sizing:border-box;}',
      '.nd-card{background:var(--glass-surface-recessed);border:1px solid var(--border-glass);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:14px;}',
      '.nd-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;}',
      '.nd-pills{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}',
      '.nd-pill{appearance:none;border:1px solid var(--border-glass);background:var(--glass-surface-recessed);color:var(--text-secondary);border-radius:999px;padding:6px 12px;font-size:0.78rem;font-weight:600;cursor:pointer;transition:all .18s ease;display:inline-flex;align-items:center;gap:6px;line-height:1.3;white-space:normal;text-align:left;max-width:100%;}',
      '.nd-pill:hover{border-color:var(--accent-primary);color:var(--text-primary);}',
      '.nd-pill.active{background:var(--accent-soft,rgba(96,165,250,0.16));border-color:var(--accent-primary);color:var(--text-primary);box-shadow:0 0 14px rgba(96,165,250,0.22);}',
      '.nd-pill.ok{background:var(--ok-soft,rgba(16,185,129,0.16));border-color:var(--ok);color:var(--ok);}',
      '.nd-pill.err{background:var(--err-soft,rgba(239,68,68,0.16));border-color:var(--err);color:var(--err);}',
      '.nd-dev{font-family:var(--font-dev,serif);color:var(--text-dev);font-weight:700;}',
      '.nd-iast{font-family:var(--font-serif,serif);font-style:italic;color:var(--text-secondary);}',
      '.nd-mono{font-family:var(--font-mono,monospace);}',
      '.nd-badge{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;padding:4px 11px;border-radius:999px;font-size:0.76rem;font-weight:700;border:1px solid var(--accent-secondary);background:var(--accent-secondary-soft,rgba(245,184,65,0.14));color:var(--accent-secondary);white-space:normal;max-width:100%;line-height:1.3;}',
      '.nd-badge.ok{border-color:var(--ok);background:var(--ok-soft,rgba(16,185,129,0.16));color:var(--ok);}',
      '.nd-badge.err{border-color:var(--err);background:var(--err-soft,rgba(239,68,68,0.16));color:var(--err);}',
      '.nd-badge.warn{border-color:var(--warn,#FBBF24);background:var(--warn-soft,rgba(245,158,11,0.16));color:var(--warn,#FBBF24);}',
      '.nd-section-label{font-size:0.7rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '.nd-grid-padartha{display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:7px;}',
      '.nd-grid-dravya{display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:8px;}',
      '.nd-grid-guna{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:7px;}',
      '.nd-chip{appearance:none;text-align:left;border:1px solid var(--border-glass);background:var(--glass-surface-recessed);color:var(--text-primary);border-radius:11px;padding:8px 9px;cursor:pointer;transition:transform .16s ease,border-color .16s ease,background .16s ease,opacity .16s ease,box-shadow .16s ease;display:flex;flex-direction:column;gap:2px;min-width:0;}',
      '.nd-chip:hover{transform:translateY(-1px);border-color:var(--accent-primary);}',
      '.nd-chip.selected{border-color:var(--accent-primary);background:var(--accent-soft,rgba(96,165,250,0.18));box-shadow:0 0 18px rgba(96,165,250,0.28);}',
      '.nd-chip.linked{border-color:var(--accent-secondary);background:var(--accent-secondary-soft,rgba(245,184,65,0.16));box-shadow:0 0 14px rgba(245,184,65,0.22);}',
      '.nd-chip.dimmed{opacity:0.32;}',
      '.nd-chip-dev{font-family:var(--font-dev,serif);font-size:0.95rem;font-weight:700;color:var(--text-dev);line-height:1.32;white-space:normal;overflow-wrap:break-word;}',
      '.nd-chip-sub{font-size:0.71rem;color:var(--text-secondary);line-height:1.3;white-space:normal;overflow-wrap:break-word;}',
      '.nd-chip-meta{font-family:var(--font-mono,monospace);font-size:0.65rem;color:var(--text-muted);margin-top:2px;line-height:1.25;white-space:normal;overflow-wrap:break-word;}',
      '.nd-stage{width:100%;border-radius:14px;border:1px solid var(--border-glass);background:var(--glass-surface-recessed);overflow:hidden;position:relative;}',
      '.nd-stage svg{display:block;width:100%;height:auto;}',
      '.nd-info-box{border:1px solid var(--border-glass);background:var(--glass-surface-recessed);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;font-size:0.84rem;line-height:1.5;color:var(--text-secondary);}',
      '.nd-info-title{display:flex;flex-wrap:wrap;align-items:center;gap:8px;color:var(--text-primary);font-weight:700;font-size:0.92rem;}',
      '.nd-formula-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;border:1px solid var(--border-glass);background:var(--glass-surface-recessed);}',
      '.nd-word-static{font-family:var(--font-dev,serif);font-size:1.18rem;font-weight:700;color:var(--text-dev);padding:4px 6px;}',
      '.nd-word-toggle{appearance:none;font-family:var(--font-dev,serif);font-size:1.12rem;font-weight:700;border-radius:10px;padding:6px 12px;cursor:pointer;transition:all .18s ease;display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--ok);background:var(--ok-soft,rgba(16,185,129,0.16));color:var(--ok);}',
      '.nd-word-toggle.off{border-color:var(--err);background:var(--err-soft,rgba(239,68,68,0.14));color:var(--err);text-decoration:line-through;opacity:0.85;}',
      '.nd-legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:0.74rem;color:var(--text-muted);}',
      '.nd-legend-item{display:inline-flex;align-items:center;gap:6px;}',
      '.nd-legend-line{display:inline-block;width:24px;height:0;border-top-width:2.5px;}',
      '.nd-region-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;}',
      '.nd-region-tag{font-size:0.74rem;font-weight:700;padding:4px 10px;border-radius:8px;border:1px solid var(--border-glass);background:var(--glass-surface-recessed);display:inline-flex;align-items:center;gap:5px;}',
      '.nd-region-tag.present{border-color:var(--ok);color:var(--ok);background:var(--ok-soft,rgba(16,185,129,0.14));}',
      '.nd-region-tag.breach{border-color:var(--err);color:var(--err);background:var(--err-soft,rgba(239,68,68,0.14));}',
      '.nd-region-tag.absent{color:var(--text-muted);opacity:0.75;}',
      '.nd-svg-morph{transition:all .42s cubic-bezier(0.22,1,0.36,1);}',
      '@keyframes nd-ray-flow{from{stroke-dashoffset:28;}to{stroke-dashoffset:0;}}',
      '@keyframes nd-pulse-ring{0%,100%{opacity:0.45;stroke-width:2.5;}50%{opacity:0.95;stroke-width:4;}}',
      '.nd-ray-anim{animation:nd-ray-flow 1.15s linear infinite;}',
      '.nd-pulse{animation:nd-pulse-ring 1.6s ease-in-out infinite;}',
      '@media (max-width:720px){.nd-grid-padartha{grid-template-columns:repeat(auto-fit,minmax(98px,1fr));}.nd-grid-dravya{grid-template-columns:repeat(auto-fit,minmax(110px,1fr));}.nd-grid-guna{grid-template-columns:repeat(auto-fit,minmax(102px,1fr));}.nd-card{padding:12px;}.nd-word-static,.nd-word-toggle{font-size:1.06rem;}}',
      '@media (max-width:680px){.nd-stage{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:8px;}.nd-stage svg{min-width:640px;width:100%;height:auto;max-height:none;}.nd-stage::after{content:"← Swipe diagram →";display:block;text-align:center;font-size:0.78rem;font-weight:600;color:var(--text-muted);padding-top:6px;letter-spacing:0.03em;position:sticky;left:0;}.nd-info-box{font-size:0.94rem;line-height:1.58;}.nd-info-title{font-size:1rem;}.nd-pill{font-size:0.88rem;padding:7px 12px;}.nd-badge{font-size:0.86rem;padding:5px 11px;}.nd-chip-dev{font-size:1rem!important;}.nd-chip-sub{font-size:0.86rem;line-height:1.38;}.nd-chip-meta{font-size:0.78rem;}.nd-section-label{font-size:0.8rem;}.nd-legend,.nd-region-tag{font-size:0.85rem;}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function upsertMeta(meta) {
    var arr = window.NYAYA_DIAGRAM_META;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && arr[i].id === meta.id) {
        arr[i] = meta;
        return;
      }
    }
    arr.push(meta);
  }

  /* ==========================================================================
     DIAGRAM 1: 7 Padartha -> 9 Dravya -> 24 Guna Interactive Ontology Flow
     ========================================================================== */
  function renderOntologyDiagram(container) {
    injectStyles();
    var K = window.NYAYA_KNOWLEDGE || {};
    var padarthas = K.padarthas || [];
    var dravyas = K.dravyas || [];
    var gunas = K.gunas || [];

    var NITYA_ONLY_IDS = { akasa: true, kala: true, dik: true, atman: true, manas: true };

    var state = {
      filter: 'all', // 'all' | 'nitya' | 'anitya'
      selectedDravya: 'prthivi',
      selectedGuna: null,
      selectedPadartha: null
    };

    function dravyaMatchesFilter(d) {
      if (state.filter === 'nitya') return !!NITYA_ONLY_IDS[d.id];
      if (state.filter === 'anitya') return !NITYA_ONLY_IDS[d.id];
      return true;
    }

    function gunasForDravya(dravyaId) {
      var res = [];
      for (var i = 0; i < gunas.length; i++) {
        if (gunas[i].vrtti && gunas[i].vrtti.indexOf(dravyaId) !== -1) res.push(gunas[i]);
      }
      return res;
    }

    function findDravya(id) {
      for (var i = 0; i < dravyas.length; i++) if (dravyas[i].id === id) return dravyas[i];
      return null;
    }

    function findGuna(id) {
      for (var i = 0; i < gunas.length; i++) if (gunas[i].id === id) return gunas[i];
      return null;
    }

    function findPadartha(id) {
      for (var i = 0; i < padarthas.length; i++) if (padarthas[i].id === id) return padarthas[i];
      return null;
    }

    function draw() {
      var activeDravya = state.selectedDravya ? findDravya(state.selectedDravya) : null;
      var activeGuna = state.selectedGuna ? findGuna(state.selectedGuna) : null;
      var activePadartha = state.selectedPadartha ? findPadartha(state.selectedPadartha) : null;

      var linkedGunaMap = {};
      var linkedDravyaMap = {};
      var countBadgeHtml = '<span class="nd-badge">9 द्रव्याणि · 24 गुणाः</span>';

      if (activeDravya) {
        var matchedGunas = gunasForDravya(activeDravya.id);
        for (var i = 0; i < matchedGunas.length; i++) linkedGunaMap[matchedGunas[i].id] = true;
        countBadgeHtml =
          '<span class="nd-badge ok">' +
          '<span class="nd-dev" style="color:inherit;">' + esc(activeDravya.devanagari) + '</span> · ' +
          matchedGunas.length + ' / ' + gunas.length + ' गुणाः' +
          '</span>';
      } else if (activeGuna) {
        var vrtti = activeGuna.vrtti || [];
        for (var j = 0; j < vrtti.length; j++) linkedDravyaMap[vrtti[j]] = true;
        countBadgeHtml =
          '<span class="nd-badge">' +
          '<span class="nd-dev" style="color:inherit;">' + esc(activeGuna.devanagari) + '</span> · ' +
          vrtti.length + ' / ' + dravyas.length + ' द्रव्याणि' +
          '</span>';
      }

      // Build 7 Padartha strip
      var padHtml = padarthas.map(function (p) {
        var isRoot = p.id === 'dravya' || p.id === 'guna';
        var isSel = state.selectedPadartha === p.id;
        var cls = 'nd-chip' + (isSel ? ' selected' : isRoot ? ' linked' : '');
        return (
          '<button type="button" class="' + cls + '" data-padartha="' + esc(p.id) + '" style="padding:6px 8px;">' +
            '<span class="nd-chip-dev" style="font-size:0.88rem;">' + esc(p.devanagari) + '</span>' +
            '<span class="nd-chip-sub">' + esc(p.name) + ' · ' + esc(p.count) + '</span>' +
          '</button>'
        );
      }).join('');

      // Build 9 Dravya chips
      var dravyaHtml = dravyas.map(function (d) {
        var passes = dravyaMatchesFilter(d);
        var isSel = activeDravya && activeDravya.id === d.id;
        var isLinked = activeGuna && !!linkedDravyaMap[d.id];
        var dimmed = !passes || (activeGuna && !isLinked);
        var gCount = gunasForDravya(d.id).length;
        var cls = 'nd-chip' + (isSel ? ' selected' : '') + (isLinked ? ' linked' : '') + (dimmed ? ' dimmed' : '');
        var tag = NITYA_ONLY_IDS[d.id] ? 'नित्य' : 'नित्य/अनित्य';
        return (
          '<button type="button" class="' + cls + '" data-dravya="' + esc(d.id) + '">' +
            '<span class="nd-chip-dev">' + esc(d.devanagari) + '</span>' +
            '<span class="nd-chip-sub">' + esc(d.name) + ' · ' + esc(d.english) + '</span>' +
            '<span class="nd-chip-meta">' + gCount + ' गुणाः · ' + tag + '</span>' +
          '</button>'
        );
      }).join('');

      // Build 24 Guna chips
      var gunaHtml = gunas.map(function (g) {
        var isSel = activeGuna && activeGuna.id === g.id;
        var isLinked = activeDravya && !!linkedGunaMap[g.id];
        var dimmed = activeDravya && !isLinked;
        var cls = 'nd-chip' + (isSel ? ' selected' : '') + (isLinked ? ' linked' : '') + (dimmed ? ' dimmed' : '');
        return (
          '<button type="button" class="' + cls + '" data-guna="' + esc(g.id) + '">' +
            '<span class="nd-chip-dev" style="font-size:0.88rem;">' + esc(g.devanagari) + '</span>' +
            '<span class="nd-chip-sub">' + esc(g.name) + '</span>' +
            '<span class="nd-chip-meta">' + (g.vrtti ? g.vrtti.length : 0) + ' द्रव्य</span>' +
          '</button>'
        );
      }).join('');

      // Direction SVG connector between Dravyas & Gunas
      var flowLabel = activeDravya
        ? 'समवायः · ' + activeDravya.devanagari + ' → ' + gunasForDravya(activeDravya.id).length + ' गुणाः'
        : activeGuna
        ? 'समवायः · ' + activeGuna.devanagari + ' ↑ ' + (activeGuna.vrtti ? activeGuna.vrtti.length : 0) + ' द्रव्याणि'
        : 'समवाय-सम्बन्धः · Click any Dravya or Guṇa';
      var arrowDir = activeGuna ? '↑' : '↓';

      var connectorSvg =
        '<svg viewBox="0 0 720 44" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="width:100%;height:auto;max-height:46px;display:block;">' +
          '<defs>' +
            '<linearGradient id="ndOntGrad" x1="0" y1="0" x2="1" y2="0">' +
              '<stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.18"/>' +
              '<stop offset="50%" stop-color="var(--accent-secondary)" stop-opacity="0.75"/>' +
              '<stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0.18"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<path d="M 32 7 C 170 7, 250 37, 360 37 C 470 37, 550 7, 688 7" fill="none" stroke="url(#ndOntGrad)" stroke-width="2" stroke-dasharray="5 4" class="nd-ray-anim"/>' +
          '<rect x="120" y="6" width="480" height="30" rx="15" fill="var(--glass-surface-recessed)" stroke="var(--border-glass)"/>' +
          '<text x="360" y="25" text-anchor="middle" fill="var(--accent-secondary)" font-size="11.5" font-weight="700" font-family="var(--font-dev),var(--font-sans),sans-serif">' +
            arrowDir + '  ' + esc(flowLabel) + '  ' + arrowDir +
          '</text>' +
        '</svg>';

      // Inspector Detail Box
      var detailHtml = '';
      if (activePadartha) {
        detailHtml =
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-dev">' + esc(activePadartha.devanagari) + '</span>' +
              '<span>' + esc(activePadartha.name) + ' (' + esc(activePadartha.english) + ')</span>' +
              '<span class="nd-badge">Sūtra ' + esc(activePadartha.sutraId) + ' · ' + esc(activePadartha.count) + '</span>' +
            '</div>' +
            '<div>' + esc(activePadartha.summary) + '</div>' +
            '<div class="nd-mono" style="font-size:0.74rem;color:var(--text-muted);">Divisions: ' + esc((activePadartha.children || []).join(' · ')) + '</div>' +
          '</div>';
      } else if (activeDravya) {
        detailHtml =
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-dev">' + esc(activeDravya.devanagari) + '</span>' +
              '<span>' + esc(activeDravya.name) + ' (' + esc(activeDravya.english) + ')</span>' +
              '<span class="nd-badge ok">Sūtra ' + esc(activeDravya.sutraId) + '</span>' +
            '</div>' +
            '<div><span class="nd-dev" style="font-size:0.96rem;">' + esc(activeDravya.laksanaDev) + '</span> · <span class="nd-iast">' + esc(activeDravya.laksanaIast) + '</span> — ' + esc(activeDravya.laksanaEng) + '</div>' +
            '<div style="font-size:0.78rem;color:var(--text-muted);"><strong>Eternality:</strong> ' + esc(activeDravya.eternality) + ' · <strong>Size:</strong> ' + esc(activeDravya.size) + ' · <strong>Indriya:</strong> ' + esc(activeDravya.indriya) + '</div>' +
          '</div>';
      } else if (activeGuna) {
        var hostNames = (activeGuna.vrtti || []).map(function (id) {
          var d = findDravya(id);
          return d ? d.devanagari + ' (' + d.name + ')' : id;
        }).join(', ');
        detailHtml =
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-dev">' + esc(activeGuna.devanagari) + '</span>' +
              '<span>' + esc(activeGuna.name) + ' (' + esc(activeGuna.english) + ')</span>' +
              '<span class="nd-badge">Sūtra ' + esc(activeGuna.sutraId) + '</span>' +
            '</div>' +
            '<div><strong>Kinds:</strong> ' + esc(activeGuna.kinds) + ' — ' + esc(activeGuna.detail) + '</div>' +
            '<div style="font-size:0.78rem;color:var(--text-muted);"><strong>Resides in (' + (activeGuna.vrtti ? activeGuna.vrtti.length : 0) + '):</strong> ' + esc(hostNames) + '</div>' +
          '</div>';
      } else {
        detailHtml =
          '<div class="nd-info-box">' +
            '<div>Select any of the <strong>9 Dravyas</strong> to illuminate its exact inhering Guṇas, or click any of the <strong>24 Guṇas</strong> to trace its valid Dravya substrata.</div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="nd-root"><div class="nd-card">' +
          '<div class="nd-toolbar">' +
            '<div class="nd-pills" role="group" aria-label="Dravya Eternality Filter">' +
              '<button type="button" class="nd-pill' + (state.filter === 'all' ? ' active' : '') + '" data-filter="all">All Dravyas (9)</button>' +
              '<button type="button" class="nd-pill' + (state.filter === 'nitya' ? ' active' : '') + '" data-filter="nitya">नित्य Only (5)</button>' +
              '<button type="button" class="nd-pill' + (state.filter === 'anitya' ? ' active' : '') + '" data-filter="anitya">नित्य + अनित्य (4)</button>' +
              ((state.selectedDravya || state.selectedGuna || state.selectedPadartha)
                ? '<button type="button" class="nd-pill" data-action="clear">↺ Reset</button>'
                : '') +
            '</div>' +
            '<div>' + countBadgeHtml + '</div>' +
          '</div>' +

          '<div class="nd-section-label"><span>Tier 1 · सप्तपदार्थाः (7 Padārthas — Sūtra 1)</span><span>Click to inspect</span></div>' +
          '<div class="nd-grid-padartha">' + padHtml + '</div>' +

          '<div class="nd-section-label"><span>Tier 2 · नव द्रव्याणि (9 Substances — Sūtra 2)</span><span>Click a Dravya → highlight its Guṇas</span></div>' +
          '<div class="nd-grid-dravya">' + dravyaHtml + '</div>' +

          connectorSvg +

          '<div class="nd-section-label"><span>Tier 3 · चतुर्विंशतिगुणाः (24 Qualities — Sūtra 3)</span><span>Click a Guṇa → reverse-highlight Dravyas</span></div>' +
          '<div class="nd-grid-guna">' + gunaHtml + '</div>' +

          detailHtml +
        '</div></div>';

      // Bind listeners
      var filterBtns = container.querySelectorAll('[data-filter]');
      for (var f = 0; f < filterBtns.length; f++) {
        filterBtns[f].addEventListener('click', function (e) {
          state.filter = e.currentTarget.getAttribute('data-filter');
          if (state.selectedDravya) {
            var sd = findDravya(state.selectedDravya);
            if (sd && !dravyaMatchesFilter(sd)) state.selectedDravya = null;
          }
          draw();
        });
      }

      var clearBtn = container.querySelector('[data-action="clear"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          state.filter = 'all';
          state.selectedDravya = null;
          state.selectedGuna = null;
          state.selectedPadartha = null;
          draw();
        });
      }

      var pBtns = container.querySelectorAll('[data-padartha]');
      for (var p = 0; p < pBtns.length; p++) {
        pBtns[p].addEventListener('click', function (e) {
          var pid = e.currentTarget.getAttribute('data-padartha');
          state.selectedPadartha = state.selectedPadartha === pid ? null : pid;
          if (state.selectedPadartha) {
            state.selectedDravya = null;
            state.selectedGuna = null;
          }
          draw();
        });
      }

      var dBtns = container.querySelectorAll('[data-dravya]');
      for (var d = 0; d < dBtns.length; d++) {
        dBtns[d].addEventListener('click', function (e) {
          var did = e.currentTarget.getAttribute('data-dravya');
          state.selectedPadartha = null;
          state.selectedGuna = null;
          state.selectedDravya = state.selectedDravya === did ? null : did;
          draw();
        });
      }

      var gBtns = container.querySelectorAll('[data-guna]');
      for (var g = 0; g < gBtns.length; g++) {
        gBtns[g].addEventListener('click', function (e) {
          var gid = e.currentTarget.getAttribute('data-guna');
          state.selectedPadartha = null;
          state.selectedDravya = null;
          state.selectedGuna = state.selectedGuna === gid ? null : gid;
          draw();
        });
      }
    }

    draw();
  }

  /* ==========================================================================
     DIAGRAM 2: 3 Laksana-Dosas Interactive Venn Simulator
     ========================================================================== */
  function renderLaksanaVennDiagram(container) {
    injectStyles();

    var state = {
      mode: 'rupa', // 'rupa' | 'go'
      hasMatra: true,
      hasGuno: true,
      goPreset: 'sasna' // 'sasna' | 'srngi' | 'kapila' | 'ekasapha'
    };

    var GO_PRESETS = {
      sasna: {
        id: 'sasna',
        dev: 'सास्नादिमत्त्वम्',
        iast: 'Sāsnādimattva',
        eng: 'Having a dewlap',
        status: 'ok',
        dosaDev: 'शुद्धलक्षणम्',
        dosaEng: 'Śuddha Lakṣaṇa (Valid)',
        formula: 'अव्याप्ति-अतिव्याप्ति-असंभवरहितम्',
        desc: 'Covers every cow and excludes all non-cows — exact 1-to-1 match with the target class (लक्ष्यम्).',
        ring: { cx: 248, cy: 146, rx: 154, ry: 82 }
      },
      srngi: {
        id: 'srngi',
        dev: 'शृङ्गित्वम्',
        iast: 'Śṛṅgitva',
        eng: 'Having horns',
        status: 'err',
        dosaDev: 'अतिव्याप्तिः',
        dosaEng: 'Ativyāpti (Over-Extension)',
        formula: 'अलक्ष्ये लक्षणस्य वर्तनम्',
        desc: 'Spills beyond cows into non-targets (अलक्ष्य) such as buffaloes (महिषः) and deer (मृगः).',
        ring: { cx: 348, cy: 146, rx: 266, ry: 94 }
      },
      kapila: {
        id: 'kapila',
        dev: 'कपिलत्वम्',
        iast: 'Kapilatva',
        eng: 'Being tawny / brown',
        status: 'warn',
        dosaDev: 'अव्याप्तिः',
        dosaEng: 'Avyāpti (Under-Extension)',
        formula: 'लक्ष्यैकदेशावृत्तित्वम्',
        desc: 'Fails to cover part of the target class — excludes white (शुक्ला) and black (कृष्णा) cows!',
        ring: { cx: 176, cy: 146, rx: 72, ry: 50 }
      },
      ekasapha: {
        id: 'ekasapha',
        dev: 'एकशफवत्त्वम्',
        iast: 'Ekaśaphatva',
        eng: 'Having an uncloven hoof',
        status: 'err',
        dosaDev: 'असंभवः',
        dosaEng: 'Asaṃbhava (Impossibility)',
        formula: 'लक्ष्यमात्रावृत्तित्वम्',
        desc: 'Completely absent from EVERY cow — applies only to horses (अश्वः), zero overlap with the target!',
        ring: { cx: 632, cy: 178, rx: 82, ry: 44 }
      }
    };

    function getRupaDiagnosis() {
      if (state.hasMatra && state.hasGuno) {
        return {
          status: 'ok',
          badge: 'शुद्धलक्षणम् · Śuddha Lakṣaṇa',
          formula: 'चक्षुर्मात्रग्राह्यो गुणो रूपम् (Sūtra 19)',
          desc: 'Both guards active! मात्र excludes qualities grasped by Eye + Touch (Saṃkhyā, Parimāṇa), and गुणो excludes non-qualities grasped only by Eye (Rūpatva universal & Rūpābhāva absence).',
          ring: { cx: 380, cy: 142, rx: 118, ry: 78 },
          breachLeft: false,
          breachRight: false
        };
      }
      if (!state.hasMatra && state.hasGuno) {
        return {
          status: 'err',
          badge: 'अतिव्याप्तिः · Ativyāpti into Saṃkhyā & Parimāṇa',
          formula: 'अलक्ष्ये लक्षणस्य वर्तनम् — Missing मात्र',
          desc: 'Without मात्र ("exclusively"), "a quality grasped by the eye" over-extends into संख्या (Number), परिमाण (Dimension), and संयोग (Conjunction), which are grasped by BOTH Eye and Touch!',
          ring: { cx: 264, cy: 142, rx: 242, ry: 92 },
          breachLeft: true,
          breachRight: false
        };
      }
      if (state.hasMatra && !state.hasGuno) {
        return {
          status: 'err',
          badge: 'अतिव्याप्तिः · Ativyāpti into Rūpābhāva & Rūpatva',
          formula: 'अलक्ष्ये लक्षणस्य वर्तनम् — Missing गुणो',
          desc: 'Without गुणो ("quality"), "grasped exclusively by the eye" over-extends into रूपत्व (Colorness — Sāmānya) and रूपाभाव (Absence of Color — Abhāva)!',
          ring: { cx: 496, cy: 142, rx: 242, ry: 92 },
          breachLeft: false,
          breachRight: true
        };
      }
      return {
        status: 'err',
        badge: 'द्विविध-अतिव्याप्तिः · Double Ativyāpti',
        formula: 'अलक्ष्ये लक्षणस्य वर्तनम् — Missing मात्र & गुणो',
        desc: 'With both guards removed, "चक्षुर्ग्राह्यम्" ("grasped by the eye") floods BOTH sides — spilling into Saṃkhyā/Parimāṇa on the left and Rūpatva/Rūpābhāva on the right!',
        ring: { cx: 380, cy: 142, rx: 356, ry: 96 },
        breachLeft: true,
        breachRight: true
      };
    }

    function draw() {
      var modeTabs =
        '<div class="nd-toolbar">' +
          '<div class="nd-pills" role="tablist">' +
            '<button type="button" class="nd-pill' + (state.mode === 'rupa' ? ' active' : '') + '" data-mode="rupa"><span class="nd-dev" style="color:inherit;">रूप-लक्षणम्</span> · Mode A (Live Toggles)</button>' +
            '<button type="button" class="nd-pill' + (state.mode === 'go' ? ' active' : '') + '" data-mode="go"><span class="nd-dev" style="color:inherit;">गो-लक्षणम्</span> · Mode B (Classic Cow)</button>' +
          '</div>' +
        '</div>';

      var controlsHtml = '';
      var svgHtml = '';
      var infoHtml = '';

      if (state.mode === 'rupa') {
        var diag = getRupaDiagnosis();
        var strokeCol = diag.status === 'ok' ? 'var(--ok)' : 'var(--err)';
        var fillCol = diag.status === 'ok' ? 'rgba(52,211,153,0.16)' : 'rgba(248,113,113,0.16)';

        controlsHtml =
          '<div class="nd-formula-bar">' +
            '<span class="nd-word-static">चक्षुर्</span>' +
            '<button type="button" class="nd-word-toggle' + (state.hasMatra ? '' : ' off') + '" data-toggle="matra" title="Toggle मात्र (exclusively)">' +
              '<span>[मात्र]</span>' +
              '<span style="font-family:var(--font-sans);font-size:0.68rem;">' + (state.hasMatra ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
            '<span class="nd-word-static">ग्राह्यो</span>' +
            '<button type="button" class="nd-word-toggle' + (state.hasGuno ? '' : ' off') + '" data-toggle="guno" title="Toggle गुणो (quality)">' +
              '<span>[गुणो]</span>' +
              '<span style="font-family:var(--font-sans);font-size:0.68rem;">' + (state.hasGuno ? 'ON' : 'OFF') + '</span>' +
            '</button>' +
            '<span class="nd-word-static">रूपम्</span>' +
          '</div>';

        svgHtml =
          '<div class="nd-stage">' +
            '<svg viewBox="0 0 760 284" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Rupa Laksana Venn Diagram">' +
              '<rect x="12" y="12" width="736" height="260" rx="14" fill="none" stroke="var(--border-glass)" stroke-dasharray="4 4"/>' +
              '<text x="380" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">लक्षण-क्षेत्रम् · DEFINITION BOUNDARY SIMULATOR</text>' +

              // Left non-target: Samkhya / Parimana
              '<g opacity="' + (diag.breachLeft ? '1' : '0.66') + '">' +
                '<rect x="34" y="92" width="184" height="100" rx="14" fill="var(--glass-surface-recessed)" stroke="' + (diag.breachLeft ? 'var(--err)' : 'var(--border-glass)') + '" stroke-width="' + (diag.breachLeft ? '2' : '1.2') + '"/>' +
                '<text x="126" y="126" text-anchor="middle" fill="' + (diag.breachLeft ? 'var(--err)' : 'var(--text-dev)') + '" font-size="14" font-weight="700" font-family="var(--font-dev),serif">संख्या · परिमाण</text>' +
                '<text x="126" y="148" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">Saṃkhyā, Parimāṇa</text>' +
                '<text x="126" y="170" text-anchor="middle" fill="' + (diag.breachLeft ? 'var(--err)' : 'var(--text-muted)') + '" font-size="9.5" font-weight="700">' + (diag.breachLeft ? 'BREACHED (अलक्ष्य!)' : 'Eye + Touch Qualities') + '</text>' +
              '</g>' +

              // Right non-target: Rupatva & Rupabhava
              '<g opacity="' + (diag.breachRight ? '1' : '0.66') + '">' +
                '<rect x="542" y="92" width="184" height="100" rx="14" fill="var(--glass-surface-recessed)" stroke="' + (diag.breachRight ? 'var(--err)' : 'var(--border-glass)') + '" stroke-width="' + (diag.breachRight ? '2' : '1.2') + '"/>' +
                '<text x="634" y="126" text-anchor="middle" fill="' + (diag.breachRight ? 'var(--err)' : 'var(--text-dev)') + '" font-size="14" font-weight="700" font-family="var(--font-dev),serif">रूपत्व · रूपाभाव</text>' +
                '<text x="634" y="148" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">Sāmānya &amp; Abhāva</text>' +
                '<text x="634" y="170" text-anchor="middle" fill="' + (diag.breachRight ? 'var(--err)' : 'var(--text-muted)') + '" font-size="9.5" font-weight="700">' + (diag.breachRight ? 'BREACHED (अलक्ष्य!)' : 'Eye-Only Non-Qualities') + '</text>' +
              '</g>' +

              // Center true target: Rupam
              '<ellipse cx="380" cy="142" rx="106" ry="66" fill="rgba(96,165,250,0.10)" stroke="var(--accent-primary)" stroke-width="1.8" stroke-dasharray="5 4"/>' +
              '<text x="380" y="132" text-anchor="middle" fill="var(--text-dev)" font-size="20" font-weight="700" font-family="var(--font-dev),serif">रूपम्</text>' +
              '<text x="380" y="153" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Rūpa (Color · लक्ष्यम्)</text>' +
              '<text x="380" y="172" text-anchor="middle" fill="var(--accent-primary)" font-size="10" font-weight="700">7 Colors · Target Class</text>' +

              // Morphing Laksana Boundary
              '<ellipse class="nd-svg-morph" cx="' + diag.ring.cx + '" cy="' + diag.ring.cy + '" rx="' + diag.ring.rx + '" ry="' + diag.ring.ry + '" fill="' + fillCol + '" stroke="' + strokeCol + '" stroke-width="3"/>' +
              '<text x="380" y="260" text-anchor="middle" fill="' + strokeCol + '" font-size="12" font-weight="700">' + esc(diag.badge) + '</text>' +
            '</svg>' +
          '</div>';

        infoHtml =
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-badge ' + diag.status + '">' + esc(diag.badge) + '</span>' +
              '<span class="nd-dev" style="font-size:0.94rem;">' + esc(diag.formula) + '</span>' +
            '</div>' +
            '<div>' + esc(diag.desc) + '</div>' +
          '</div>';
      } else {
        var preset = GO_PRESETS[state.goPreset] || GO_PRESETS.sasna;
        var pStroke = preset.status === 'ok' ? 'var(--ok)' : preset.status === 'warn' ? 'var(--warn,#FBBF24)' : 'var(--err)';
        var pFill = preset.status === 'ok' ? 'rgba(52,211,153,0.16)' : preset.status === 'warn' ? 'rgba(251,191,36,0.18)' : 'rgba(248,113,113,0.16)';

        var presetBtns = ['sasna', 'srngi', 'kapila', 'ekasapha'].map(function (key) {
          var item = GO_PRESETS[key];
          return (
            '<button type="button" class="nd-pill' + (state.goPreset === key ? ' active' : '') + '" data-gopreset="' + key + '">' +
              '<span class="nd-dev" style="color:inherit;">' + esc(item.dev) + '</span>' +
              '<span>· ' + esc(item.dosaEng.split(' ')[0]) + '</span>' +
            '</button>'
          );
        }).join('');

        controlsHtml = '<div class="nd-pills" style="justify-content:center;">' + presetBtns + '</div>';

        svgHtml =
          '<div class="nd-stage">' +
            '<svg viewBox="0 0 760 284" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Go Laksana Venn Diagram">' +
              '<rect x="12" y="12" width="736" height="260" rx="14" fill="none" stroke="var(--border-glass)" stroke-dasharray="4 4"/>' +
              '<text x="380" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">गो-लक्षणम् · CLASSIC COW (GO) LAKṢAṆA-DOṢA PRESETS</text>' +

              // Target class: Cows
              '<ellipse cx="248" cy="146" rx="158" ry="86" fill="rgba(96,165,250,0.10)" stroke="var(--accent-primary)" stroke-width="2" stroke-dasharray="5 4"/>' +
              '<text x="248" y="88" text-anchor="middle" fill="var(--accent-primary)" font-size="10.5" font-weight="700">लक्ष्यम् · ALL COWS (गो-जातिः)</text>' +
              '<text x="176" y="142" text-anchor="middle" fill="var(--text-dev)" font-size="13.5" font-weight="700" font-family="var(--font-dev),serif">कपिला गौः</text>' +
              '<text x="176" y="160" text-anchor="middle" fill="var(--text-muted)" font-size="10">Brown Cows</text>' +
              '<text x="316" y="142" text-anchor="middle" fill="var(--text-dev)" font-size="13.5" font-weight="700" font-family="var(--font-dev),serif">शुक्ला / कृष्णा</text>' +
              '<text x="316" y="160" text-anchor="middle" fill="var(--text-muted)" font-size="10">White &amp; Black</text>' +

              // Non-target: Buffalo / Deer / Horse
              '<rect x="466" y="62" width="256" height="166" rx="16" fill="var(--glass-surface-recessed)" stroke="var(--border-glass)" stroke-width="1.3"/>' +
              '<text x="594" y="84" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-weight="700">अलक्ष्यम् · NON-COWS</text>' +
              '<text x="546" y="128" text-anchor="middle" fill="var(--text-dev)" font-size="13.5" font-weight="700" font-family="var(--font-dev),serif">महिषः · मृगः</text>' +
              '<text x="546" y="146" text-anchor="middle" fill="var(--text-muted)" font-size="10">Buffalo · Deer</text>' +
              '<text x="632" y="182" text-anchor="middle" fill="var(--text-dev)" font-size="13.5" font-weight="700" font-family="var(--font-dev),serif">अश्वः (एकशफः)</text>' +
              '<text x="632" y="199" text-anchor="middle" fill="var(--text-muted)" font-size="10">Horse (Uncloven)</text>' +

              // Morphing Laksana Circle
              '<ellipse class="nd-svg-morph" cx="' + preset.ring.cx + '" cy="' + preset.ring.cy + '" rx="' + preset.ring.rx + '" ry="' + preset.ring.ry + '" fill="' + pFill + '" stroke="' + pStroke + '" stroke-width="3"/>' +
              '<text x="380" y="260" text-anchor="middle" fill="' + pStroke + '" font-size="12" font-weight="700">' + esc(preset.dev + ' → ' + preset.dosaDev + ' (' + preset.dosaEng + ')') + '</text>' +
            '</svg>' +
          '</div>';

        infoHtml =
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-badge ' + preset.status + '">' + esc(preset.dosaDev + ' · ' + preset.dosaEng) + '</span>' +
              '<span class="nd-dev" style="font-size:0.94rem;">' + esc(preset.formula) + '</span>' +
            '</div>' +
            '<div><strong>' + esc(preset.iast) + '</strong> (' + esc(preset.eng) + '): ' + esc(preset.desc) + '</div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="nd-root"><div class="nd-card">' +
          modeTabs +
          controlsHtml +
          svgHtml +
          infoHtml +
        '</div></div>';

      var mBtns = container.querySelectorAll('[data-mode]');
      for (var m = 0; m < mBtns.length; m++) {
        mBtns[m].addEventListener('click', function (e) {
          state.mode = e.currentTarget.getAttribute('data-mode');
          draw();
        });
      }

      var tBtns = container.querySelectorAll('[data-toggle]');
      for (var t = 0; t < tBtns.length; t++) {
        tBtns[t].addEventListener('click', function (e) {
          var which = e.currentTarget.getAttribute('data-toggle');
          if (which === 'matra') state.hasMatra = !state.hasMatra;
          if (which === 'guno') state.hasGuno = !state.hasGuno;
          draw();
        });
      }

      var gBtns = container.querySelectorAll('[data-gopreset]');
      for (var g = 0; g < gBtns.length; g++) {
        gBtns[g].addEventListener('click', function (e) {
          state.goPreset = e.currentTarget.getAttribute('data-gopreset');
          draw();
        });
      }
    }

    draw();
  }

  /* ==========================================================================
     DIAGRAM 3: 6 Sannikarsas Animated Ray-and-Chain Diagram
     ========================================================================== */
  function renderSannikarsaDiagram(container) {
    injectStyles();

    var STAGES = [
      {
        idx: 0,
        pill: '१. संयोगः',
        dev: 'संयोगः',
        iast: 'Saṃyoga',
        eng: 'Conjunction',
        isEar: false,
        targetPadartha: 'द्रव्यम् (Substance)',
        exampleDev: 'चक्षुषा घट-प्रत्यक्षम्',
        exampleEng: 'Eye directly perceiving a Pot (Ghaṭa)',
        note: 'Direct physical contact (संयोग) between the visual sense organ (चक्षुः, made of Tejas) and a composite substance (घटः).',
        nodes: [
          { dev: 'चक्षुः', sub: 'Eye (Indriya)', kind: 'sense' },
          { dev: 'घटः', sub: 'Pot (Dravya)', kind: 'target' }
        ],
        links: [
          { type: 'samyoga', label: 'संयोगः', sub: 'Conjunction' }
        ]
      },
      {
        idx: 1,
        pill: '२. संयुक्तसमवायः',
        dev: 'संयुक्तसमवायः',
        iast: 'Saṃyukta-samavāya',
        eng: 'Inherence in the Conjoined',
        isEar: false,
        targetPadartha: 'गुणः · कर्म · द्रव्य-सामान्यम्',
        exampleDev: 'चक्षुषा घटरूप-प्रत्यक्षम्',
        exampleEng: 'Eye perceiving the Pot’s Color (Ghaṭa-rūpa)',
        note: 'The eye conjoins with the Pot (संयोग), and Color inheres inside that Pot (समवाय). Also grasps Karma (motion) and Ghaṭatva (potness).',
        nodes: [
          { dev: 'चक्षुः', sub: 'Eye', kind: 'sense' },
          { dev: 'घटः', sub: 'Pot (Conjoined)', kind: 'mid' },
          { dev: 'घटरूपम्', sub: 'Color (Guṇa)', kind: 'target' }
        ],
        links: [
          { type: 'samyoga', label: 'संयोगः', sub: 'Conjunction' },
          { type: 'samavaya', label: 'समवायः', sub: 'Inherence' }
        ]
      },
      {
        idx: 2,
        pill: '३. संयुक्तसमवेतसमवायः',
        dev: 'संयुक्तसमवेतसमवायः',
        iast: 'Saṃyukta-samaveta-samavāya',
        eng: 'Inherence in What Inheres in the Conjoined',
        isEar: false,
        targetPadartha: 'गुण-सामान्यम् · कर्म-सामान्यम्',
        exampleDev: 'चक्षुषा रूपत्व-प्रत्यक्षम्',
        exampleEng: 'Eye perceiving Colorness (Rūpatva)',
        note: 'A 3-hop chain: Eye conjoins with Pot → Color inheres in Pot → Colorness (रूपत्व universal) inheres in Color.',
        nodes: [
          { dev: 'चक्षुः', sub: 'Eye', kind: 'sense' },
          { dev: 'घटः', sub: 'Pot', kind: 'mid' },
          { dev: 'रूपम्', sub: 'Color', kind: 'mid' },
          { dev: 'रूपत्वम्', sub: 'Colorness', kind: 'target' }
        ],
        links: [
          { type: 'samyoga', label: 'संयोगः', sub: 'Conjunction' },
          { type: 'samavaya', label: 'समवायः', sub: 'Inherence' },
          { type: 'samavaya', label: 'समवायः', sub: 'Inherence' }
        ]
      },
      {
        idx: 3,
        pill: '४. समवायः',
        dev: 'समवायः',
        iast: 'Samavāya',
        eng: 'Direct Inherence (Skips Saṃyoga!)',
        isEar: true,
        targetPadartha: 'शब्दः (Sound · Guṇa of Ākāśa)',
        exampleDev: 'श्रोत्रेण शब्द-प्रत्यक्षम्',
        exampleEng: 'Ear (= Ākāśa) directly perceiving Sound (Śabda)',
        note: 'Why no Saṃyoga? Because the Ear (श्रोत्रम्) IS Ākāśa enclosed in the ear-cavity, and Sound (शब्दः) is a quality inhering directly in Ākāśa!',
        nodes: [
          { dev: 'श्रोत्रम् = आकाशः', sub: 'Ear IS Ether', kind: 'sense' },
          { dev: 'शब्दः', sub: 'Sound (Guṇa)', kind: 'target' }
        ],
        links: [
          { type: 'samavaya', label: 'समवायः', sub: 'Direct Inherence' }
        ]
      },
      {
        idx: 4,
        pill: '५. समवेतसमवायः',
        dev: 'समवेतसमवायः',
        iast: 'Samaveta-samavāya',
        eng: 'Inherence in the Inherent (Skips Saṃyoga!)',
        isEar: true,
        targetPadartha: 'शब्दत्वम् (Soundness · Universal)',
        exampleDev: 'श्रोत्रेण शब्दत्व-प्रत्यक्षम्',
        exampleEng: 'Ear (= Ākāśa) perceiving Soundness (Śabdatva)',
        note: 'Again skips Saṃyoga: Sound inheres in the Ear-Ākāśa (समवाय), and the universal Soundness (शब्दत्वम्) inheres in Sound (समवाय).',
        nodes: [
          { dev: 'श्रोत्रम् = आकाशः', sub: 'Ear IS Ether', kind: 'sense' },
          { dev: 'शब्दः', sub: 'Sound', kind: 'mid' },
          { dev: 'शब्दत्वम्', sub: 'Soundness', kind: 'target' }
        ],
        links: [
          { type: 'samavaya', label: 'समवायः', sub: 'Inherence' },
          { type: 'samavaya', label: 'समवायः', sub: 'Inherence' }
        ]
      },
      {
        idx: 5,
        pill: '६. विशेषणविशेष्यभावः',
        dev: 'विशेषणविशेष्यभावः',
        iast: 'Viśeṣaṇa-viśeṣya-bhāva',
        eng: 'Qualifier–Qualificand Relation',
        isEar: false,
        targetPadartha: 'अभावः (Non-Existence) & समवायः',
        exampleDev: 'घटाभाववद् भूतलम्',
        exampleEng: 'Eye perceiving Absence of a Pot on the Ground',
        note: 'Absence cannot conjoin or inhere! Instead, the Eye conjoins with the Ground (भूतलम्), and Pot-Absence (घटाभावः) qualifies that ground as its विशेषणम्.',
        nodes: [
          { dev: 'चक्षुः', sub: 'Eye', kind: 'sense' },
          { dev: 'भूतलम्', sub: 'Ground (Qualificand)', kind: 'mid' },
          { dev: 'घटाभावः', sub: 'Pot-Absence (Qualifier)', kind: 'target' }
        ],
        links: [
          { type: 'samyoga', label: 'संयोगः', sub: 'Conjunction' },
          { type: 'visesana', label: 'विशेषणम्', sub: 'Qualifier' }
        ]
      }
    ];

    var activeIdx = 0;

    function linkStyle(type) {
      if (type === 'samyoga') return { color: 'var(--accent-primary)', dash: '7 5' };
      if (type === 'samavaya') return { color: 'var(--accent-secondary)', dash: 'none' };
      return { color: 'var(--accent-highlight,#A78BFA)', dash: '3 4' };
    }

    function draw() {
      var st = STAGES[activeIdx];
      var count = st.nodes.length;
      var W = 860;
      var H = 244;
      var padX = count === 4 ? 96 : 124;
      var stepX = count > 1 ? (W - padX * 2) / (count - 1) : 0;
      var nodeW = count === 4 ? 136 : 186;
      var nodeH = 84;
      var cy = 136;

      var pillsHtml = STAGES.map(function (s) {
        return (
          '<button type="button" class="nd-pill' + (s.idx === activeIdx ? ' active' : '') + '" data-stage="' + s.idx + '">' +
            '<span class="nd-dev" style="color:inherit;font-size:0.86rem;">' + esc(s.pill) + '</span>' +
          '</button>'
        );
      }).join('');

      var svgParts = [];
      svgParts.push('<rect x="10" y="10" width="840" height="224" rx="14" fill="none" stroke="var(--border-glass)" stroke-dasharray="4 4"/>');

      // Top callout badge for Ear skipping Samyoga vs Eye
      if (st.isEar) {
        svgParts.push(
          '<rect x="190" y="20" width="480" height="28" rx="14" fill="var(--accent-secondary-soft,rgba(245,184,65,0.16))" stroke="var(--accent-secondary)"/>' +
          '<text x="430" y="38" text-anchor="middle" fill="var(--accent-secondary)" font-size="11.5" font-weight="700">श्रोत्रम् = आकाशः · संयोगः नास्ति (Skips Saṃyoga!)</text>'
        );
      } else {
        svgParts.push(
          '<text x="430" y="38" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">इन्द्रियार्थ-सन्निकर्षः · SENSORY RAY CHAIN (' + (activeIdx + 1) + ' / 6)</text>'
        );
      }

      // Draw links first
      for (var l = 0; l < st.links.length; l++) {
        var x1 = padX + l * stepX + nodeW / 2;
        var x2 = padX + (l + 1) * stepX - nodeW / 2;
        var midX = (x1 + x2) / 2;
        var ls = linkStyle(st.links[l].type);
        var dashAttr = ls.dash === 'none' ? '' : ' stroke-dasharray="' + ls.dash + '"';
        svgParts.push(
          '<line x1="' + x1 + '" y1="' + cy + '" x2="' + (x2 - 8) + '" y2="' + cy + '" stroke="' + ls.color + '" stroke-width="3.2"' + dashAttr + ' class="' + (ls.dash !== 'none' ? 'nd-ray-anim' : '') + '"/>' +
          (ls.dash === 'none'
            ? '<line x1="' + x1 + '" y1="' + cy + '" x2="' + (x2 - 8) + '" y2="' + cy + '" stroke="var(--text-primary)" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 14" class="nd-ray-anim"/>'
            : '') +
          '<polygon points="' + x2 + ',' + cy + ' ' + (x2 - 10) + ',' + (cy - 6) + ' ' + (x2 - 10) + ',' + (cy + 6) + '" fill="' + ls.color + '"/>' +
          '<text x="' + midX + '" y="' + (cy - 15) + '" text-anchor="middle" fill="' + ls.color + '" font-size="12" font-weight="700" font-family="var(--font-dev),serif">' + esc(st.links[l].label) + '</text>' +
          '<text x="' + midX + '" y="' + (cy + 24) + '" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="600">' + esc(st.links[l].sub) + '</text>'
        );
      }

      // Draw nodes
      for (var n = 0; n < count; n++) {
        var nd = st.nodes[n];
        var cx = padX + n * stepX;
        var rx = cx - nodeW / 2;
        var ry = cy - nodeH / 2;
        var border = nd.kind === 'sense'
          ? (st.isEar ? 'var(--accent-secondary)' : 'var(--accent-primary)')
          : nd.kind === 'target'
          ? 'var(--ok)'
          : 'var(--border-glass)';
        var bg = nd.kind === 'target'
          ? 'var(--ok-soft,rgba(16,185,129,0.14))'
          : nd.kind === 'sense'
          ? (st.isEar ? 'var(--accent-secondary-soft,rgba(245,184,65,0.14))' : 'var(--accent-soft,rgba(96,165,250,0.15))')
          : 'var(--glass-surface-recessed)';

        var glyph = '';
        if (nd.kind === 'sense') {
          glyph = st.isEar
            ? '<path d="M ' + (cx - 10) + ' ' + (ry + 16) + ' Q ' + cx + ' ' + (ry + 6) + ' ' + (cx + 10) + ' ' + (ry + 16) + '" fill="none" stroke="var(--accent-secondary)" stroke-width="2"/><circle cx="' + cx + '" cy="' + (ry + 17) + '" r="3" fill="var(--accent-secondary)"/>'
            : '<path d="M ' + (cx - 14) + ' ' + (ry + 16) + ' Q ' + cx + ' ' + (ry + 5) + ' ' + (cx + 14) + ' ' + (ry + 16) + ' Q ' + cx + ' ' + (ry + 26) + ' ' + (cx - 14) + ' ' + (ry + 16) + ' Z" fill="none" stroke="var(--accent-primary)" stroke-width="1.8"/><circle cx="' + cx + '" cy="' + (ry + 16) + '" r="3.5" fill="var(--accent-primary)"/>';
        }

        svgParts.push(
          '<rect x="' + rx + '" y="' + ry + '" width="' + nodeW + '" height="' + nodeH + '" rx="14" fill="' + bg + '" stroke="' + border + '" stroke-width="' + (nd.kind === 'mid' ? '1.5' : '2.2') + '"/>' +
          glyph +
          '<text x="' + cx + '" y="' + (nd.kind === 'sense' ? cy + 8 : cy - 2) + '" text-anchor="middle" fill="var(--text-dev)" font-size="' + (count === 4 ? '13.5' : '14.5') + '" font-weight="700" font-family="var(--font-dev),serif">' + esc(nd.dev) + '</text>' +
          '<text x="' + cx + '" y="' + (nd.kind === 'sense' ? cy + 27 : cy + 19) + '" text-anchor="middle" fill="var(--text-secondary)" font-size="10.2">' + esc(nd.sub) + '</text>'
        );
      }

      container.innerHTML =
        '<div class="nd-root"><div class="nd-card">' +
          '<div class="nd-pills" role="tablist">' + pillsHtml + '</div>' +
          '<div class="nd-stage">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Sannikarsa Ray Diagram">' +
              svgParts.join('') +
            '</svg>' +
          '</div>' +
          '<div class="nd-legend">' +
            '<span class="nd-legend-item"><span class="nd-legend-line" style="border-top-style:dashed;border-top-color:var(--accent-primary);"></span>संयोगः (Saṃyoga · Conjunction)</span>' +
            '<span class="nd-legend-item"><span class="nd-legend-line" style="border-top-style:solid;border-top-color:var(--accent-secondary);"></span>समवायः (Samavāya · Inherence)</span>' +
            '<span class="nd-legend-item"><span class="nd-legend-line" style="border-top-style:dotted;border-top-color:var(--accent-highlight,#A78BFA);"></span>विशेषणम् (Viśeṣaṇa · Qualifier)</span>' +
          '</div>' +
          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-dev">' + esc(st.dev) + '</span>' +
              '<span>' + esc(st.iast) + ' — ' + esc(st.eng) + '</span>' +
              '<span class="nd-badge ok">Grasps: ' + esc(st.targetPadartha) + '</span>' +
            '</div>' +
            '<div><span class="nd-dev" style="font-size:0.95rem;">' + esc(st.exampleDev) + '</span> · ' + esc(st.exampleEng) + '</div>' +
            '<div>' + esc(st.note) + '</div>' +
          '</div>' +
        '</div></div>';

      var btns = container.querySelectorAll('[data-stage]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function (e) {
          activeIdx = parseInt(e.currentTarget.getAttribute('data-stage'), 10) || 0;
          draw();
        });
      }
    }

    draw();
  }

  /* ==========================================================================
     DIAGRAM 4: Anumana & 5 Hetvabhasas 3-Region Radar
     ========================================================================== */
  function renderAnumanaRadarDiagram(container) {
    injectStyles();

    var CASES = [
      {
        id: 'saddhetu',
        pill: 'सद्धेतुः (Valid)',
        dev: 'सद्धेतुः · धूमः',
        eng: 'Valid Hetu (Smoke)',
        valid: true,
        inferenceDev: 'पर्वतो वह्निमान् धूमात् (यथा महानसम्)',
        inferenceEng: 'The hill has fire, because it has smoke (as in a kitchen).',
        paksa: 'present',
        sapaksa: 'present',
        vipaksa: 'absent',
        auraMode: 'valid',
        diagnosis: 'Satisfies all three marks of a valid Hetu: present in Pakṣa (पक्षधर्मता), present in Sapakṣa (सपक्षसत्त्वम्), and completely absent from Vipakṣa (विपक्षव्यावृत्तिः).'
      },
      {
        id: 'sadharana',
        pill: 'साधारणः (Too Broad)',
        dev: 'साधारण-सव्यभिचारः',
        eng: 'Sādhāraṇa (Too Broad · Knowable)',
        valid: false,
        inferenceDev: 'पर्वतो वह्निमान् प्रमेयत्वात्',
        inferenceEng: 'The hill has fire, because it is knowable (prameyatva).',
        paksa: 'present',
        sapaksa: 'present',
        vipaksa: 'breach',
        auraMode: 'broad',
        diagnosis: 'Breaches Vipakṣa! "Knowability" (प्रमेयत्वम्) exists in the fiery kitchen AND in the fireless lake (ह्रदः), destroying invariable concomitance (व्याप्तिः).'
      },
      {
        id: 'asadharana',
        pill: 'असाधारणः (Too Narrow)',
        dev: 'असाधारण-सव्यभिचारः',
        eng: 'Asādhāraṇa (Too Narrow · Soundness)',
        valid: false,
        inferenceDev: 'शब्दो नित्यः शब्दत्वात्',
        inferenceEng: 'Sound is eternal, because it has soundness (śabdatva).',
        paksa: 'present',
        sapaksa: 'absent',
        vipaksa: 'absent',
        auraMode: 'narrow',
        diagnosis: 'Trapped exclusively inside Pakṣa! Soundness (शब्दत्वम्) resides ONLY in Sound — absent from every Sapakṣa (eternal things like Ākāśa), so no positive vyāpti can be established.'
      },
      {
        id: 'viruddha',
        pill: 'विरुद्धः (Contradictory)',
        dev: 'विरुद्धः हेत्वाभासः',
        eng: 'Viruddha (Contradictory · Produced)',
        valid: false,
        inferenceDev: 'शब्दो नित्यः कृतकत्वात्',
        inferenceEng: 'Sound is eternal, because it is produced (kṛtaka).',
        paksa: 'present',
        sapaksa: 'absent',
        vipaksa: 'breach',
        auraMode: 'viruddha',
        diagnosis: 'Proves the exact opposite! Whatever is produced (कृतक) is non-eternal (like a pot) — so the Hetu avoids Sapakṣa completely and floods Vipakṣa.'
      },
      {
        id: 'satpratipaksa',
        pill: 'सत्प्रतिपक्षः (Deadlock)',
        dev: 'सत्प्रतिपक्षः हेत्वाभासः',
        eng: 'Satpratipakṣa (Counterbalanced)',
        valid: false,
        inferenceDev: 'शब्दो नित्यः श्रावणत्वात् ⚔ शब्दोऽनित्यः कार्यत्वात्',
        inferenceEng: 'Sound is eternal (audible) vs. Sound is non-eternal (a product like a pot).',
        paksa: 'breach',
        sapaksa: 'present',
        vipaksa: 'breach',
        auraMode: 'deadlock',
        diagnosis: 'Epistemic stalemate! An equally strong counter-hetu pulls Pakṣa toward Vipakṣa, cancelling the first inference.'
      },
      {
        id: 'asiddha',
        pill: 'असिद्धः + उपाधिः',
        dev: 'व्याप्यत्वासिद्धः (सोपाधिकः)',
        eng: 'Asiddha + Upādhi (Wet Fuel vs. Iron Ball)',
        valid: false,
        inferenceDev: 'पर्वतो धूमवान् वह्नेः — उपाधिः: आर्द्रैन्धनसंयोगः',
        inferenceEng: 'The hill has smoke, because it has fire — Upādhi: Wet Fuel!',
        paksa: 'present',
        sapaksa: 'present',
        vipaksa: 'breach',
        auraMode: 'upadhi',
        diagnosis: 'Fire does NOT invariably entail smoke! In a red-hot iron ball (अयोगोलकः), Fire is present WITHOUT Smoke (Vipakṣa breach). The hidden condition (उपाधिः) is contact with wet fuel (आर्द्रैन्धनसंयोगः).'
      },
      {
        id: 'badhita',
        pill: 'बाधितः (Sublated)',
        dev: 'बाधितः हेत्वाभासः',
        eng: 'Bādhita (Sublated by Perception)',
        valid: false,
        inferenceDev: 'वह्निरनुष्णो द्रव्यत्वात् (जलादिवत्)',
        inferenceEng: 'Fire is cold, because it is a substance (like water).',
        paksa: 'breach',
        sapaksa: 'present',
        vipaksa: 'absent',
        auraMode: 'badhita',
        diagnosis: 'Overruled at the source! Tactile perception (स्पार्शन-प्रत्यक्षम्) directly proves Fire is hot — a stronger pramāṇa sublates the thesis in Pakṣa itself.'
      }
    ];

    var activeId = 'saddhetu';

    function getCase(id) {
      for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i];
      return CASES[0];
    }

    function regionTag(label, status) {
      var icon = status === 'present' ? '✓ Present' : status === 'breach' ? '✕ Breach!' : '○ Absent';
      return '<span class="nd-region-tag ' + status + '">' + esc(label) + ': ' + icon + '</span>';
    }

    function draw() {
      var c = getCase(activeId);

      var pillsHtml = CASES.map(function (item) {
        return (
          '<button type="button" class="nd-pill' + (item.id === activeId ? ' active' : '') + '" data-case="' + item.id + '">' +
            '<span class="nd-dev" style="color:inherit;font-size:0.84rem;">' + esc(item.pill) + '</span>' +
          '</button>'
        );
      }).join('');

      // 3-region coordinates inside viewBox 0 0 820 304
      // Paksa: x=24..272 (cx=148), Sapaksa: x=286..534 (cx=410), Vipaksa: x=548..796 (cx=672)
      var auraSvg = '';
      if (c.auraMode === 'valid') {
        auraSvg =
          '<rect x="34" y="100" width="490" height="138" rx="22" fill="rgba(52,211,153,0.16)" stroke="var(--ok)" stroke-width="3" class="nd-svg-morph"/>' +
          '<text x="279" y="218" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">हेतु-व्याप्तिः (धूमः) · Pakṣa + Sapakṣa ✓</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="700">Valid Vyāpti: Strictly inside Pakṣa + Sapakṣa · Zero Vipakṣa Breach ✓</text>';
      } else if (c.auraMode === 'broad') {
        auraSvg =
          '<rect x="34" y="100" width="752" height="138" rx="22" fill="rgba(248,113,113,0.14)" stroke="var(--err)" stroke-width="3" class="nd-svg-morph"/>' +
          '<circle cx="672" cy="162" r="44" fill="none" stroke="var(--err)" stroke-width="3" stroke-dasharray="6 4" class="nd-pulse"/>' +
          '<text x="672" y="222" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">BREACH! (प्रमेयत्वम्)</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">VIPAKṢA BREACH! Knowability (प्रमेयत्वम्) exists in the fireless Lake (ह्रदः)</text>';
      } else if (c.auraMode === 'narrow') {
        auraSvg =
          '<rect x="36" y="104" width="224" height="128" rx="20" fill="rgba(251,191,36,0.18)" stroke="var(--warn,#FBBF24)" stroke-width="3" class="nd-svg-morph"/>' +
          '<text x="410" y="182" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">✕ Missing from Sapakṣa!</text>' +
          '<text x="148" y="218" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="11" font-weight="700">Trapped in Pakṣa only</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="12" font-weight="700">असाधारणः · Soundness (शब्दत्वम्) resides ONLY in Pakṣa — absent from Sapakṣa</text>';
      } else if (c.auraMode === 'viruddha') {
        auraSvg =
          '<path d="M 148 114 C 280 50, 540 50, 672 114" fill="none" stroke="var(--err)" stroke-width="3.5" stroke-dasharray="7 5" class="nd-ray-anim"/>' +
          '<rect x="38" y="106" width="220" height="124" rx="18" fill="rgba(248,113,113,0.16)" stroke="var(--err)" stroke-width="2.6"/>' +
          '<rect x="562" y="106" width="220" height="124" rx="18" fill="rgba(248,113,113,0.20)" stroke="var(--err)" stroke-width="3" class="nd-pulse"/>' +
          '<text x="410" y="182" text-anchor="middle" fill="var(--text-muted)" font-size="11.5" font-weight="700">Sapakṣa Skipped ✕</text>' +
          '<text x="672" y="216" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">Proves Opposite (अनित्यत्वम्)!</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">विरुद्धः · Whatever is produced (कृतक) is non-eternal — proves the opposite!</text>';
      } else if (c.auraMode === 'deadlock') {
        auraSvg =
          '<line x1="256" y1="158" x2="375" y2="158" stroke="var(--ok)" stroke-width="3.5" stroke-dasharray="6 4" class="nd-ray-anim"/>' +
          '<line x1="564" y1="158" x2="445" y2="158" stroke="var(--err)" stroke-width="3.5" stroke-dasharray="6 4" class="nd-ray-anim"/>' +
          '<circle cx="410" cy="158" r="24" fill="var(--warn-soft,rgba(245,158,11,0.22))" stroke="var(--warn,#FBBF24)" stroke-width="2.5" class="nd-pulse"/>' +
          '<text x="410" y="164" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="16" font-weight="700">⚔</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="12" font-weight="700">सत्प्रतिपक्षः · Hetu 1 (Eternal) ⚔ Counter-Hetu 2 (Non-Eternal) — Deadlock!</text>';
      } else if (c.auraMode === 'upadhi') {
        auraSvg =
          '<rect x="34" y="100" width="490" height="138" rx="22" fill="rgba(251,191,36,0.12)" stroke="var(--warn,#FBBF24)" stroke-width="2.5" stroke-dasharray="6 4"/>' +
          '<rect x="562" y="116" width="220" height="114" rx="18" fill="rgba(248,113,113,0.18)" stroke="var(--err)" stroke-width="3" class="nd-pulse"/>' +
          '<text x="672" y="150" text-anchor="middle" fill="var(--err)" font-size="14" font-weight="700" font-family="var(--font-dev),serif">अयोगोलकः</text>' +
          '<text x="672" y="170" text-anchor="middle" fill="var(--text-primary)" font-size="10.8" font-weight="700">Red-Hot Iron Ball</text>' +
          '<text x="672" y="190" text-anchor="middle" fill="var(--err)" font-size="10">Fire ✓ · Smoke ✕ (No Wet Fuel!)</text>' +
          '<text x="279" y="220" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="11.5" font-weight="700">उपाधिः: आर्द्रैन्धनसंयोगः (Wet Fuel)</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--warn,#FBBF24)" font-size="12" font-weight="700">व्याप्यत्वासिद्धः · Fire needs Wet Fuel (उपाधिः) to produce Smoke!</text>';
      } else if (c.auraMode === 'badhita') {
        auraSvg =
          '<rect x="36" y="102" width="224" height="130" rx="18" fill="rgba(248,113,113,0.20)" stroke="var(--err)" stroke-width="3" class="nd-pulse"/>' +
          '<text x="148" y="188" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700" font-family="var(--font-dev),serif">प्रत्यक्ष-बाधः ✕</text>' +
          '<text x="148" y="207" text-anchor="middle" fill="var(--err)" font-size="10.5" font-weight="700">Touch proves Fire is HOT!</text>' +
          '<text x="148" y="223" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5">Thesis cancelled in Pakṣa</text>' +
          '<text x="410" y="278" text-anchor="middle" fill="var(--err)" font-size="12" font-weight="700">बाधितः · Tactile perception directly overrules "Fire is cold" inside Pakṣa!</text>';
      }

      container.innerHTML =
        '<div class="nd-root"><div class="nd-card">' +
          '<div class="nd-pills" role="tablist">' + pillsHtml + '</div>' +
          '<div class="nd-stage">' +
            '<svg viewBox="0 0 820 304" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Anumana 3-Region Radar">' +
              '<rect x="10" y="10" width="800" height="284" rx="14" fill="none" stroke="var(--border-glass)"/>' +
              '<text x="410" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">अनुमान-त्रिक्षेत्रम् · 3-REGION INFERENCE RADAR</text>' +

              // Region 1: Paksa
              '<rect x="24" y="48" width="248" height="206" rx="16" fill="var(--glass-surface-recessed)" stroke="var(--border-glass)" stroke-width="1.5"/>' +
              '<text x="148" y="73" text-anchor="middle" fill="var(--text-dev)" font-size="15.5" font-weight="700" font-family="var(--font-dev),serif">पक्षः (पर्वतः)</text>' +
              '<text x="148" y="91" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Pakṣa · Hill (Doubt · सन्दिग्ध)</text>' +
              '<path d="M 118 168 L 148 126 L 178 168 Z" fill="none" stroke="var(--text-muted)" stroke-opacity="0.4" stroke-width="2"/>' +

              // Region 2: Sapaksa
              '<rect x="286" y="48" width="248" height="206" rx="16" fill="rgba(52,211,153,0.05)" stroke="var(--border-glass)" stroke-width="1.5"/>' +
              '<text x="410" y="73" text-anchor="middle" fill="var(--text-dev)" font-size="15.5" font-weight="700" font-family="var(--font-dev),serif">सपक्षः (महानसम्)</text>' +
              '<text x="410" y="91" text-anchor="middle" fill="var(--ok)" font-size="10.5">Sapakṣa · Kitchen (Certain Sādhya)</text>' +
              '<path d="M 410 124 C 422 140, 422 158, 410 166 C 398 158, 398 140, 410 124 Z" fill="none" stroke="var(--ok)" stroke-opacity="0.45" stroke-width="2"/>' +

              // Region 3: Vipaksa
              '<rect x="548" y="48" width="248" height="206" rx="16" fill="rgba(248,113,113,0.05)" stroke="var(--border-glass)" stroke-width="1.5"/>' +
              '<text x="672" y="73" text-anchor="middle" fill="var(--text-dev)" font-size="15.5" font-weight="700" font-family="var(--font-dev),serif">विपक्षः (महाह्रदः)</text>' +
              '<text x="672" y="91" text-anchor="middle" fill="var(--err)" font-size="10.5">Vipakṣa · Lake (Certain Absence)</text>' +
              '<path d="M 642 152 Q 657 142 672 152 T 702 152" fill="none" stroke="var(--err)" stroke-opacity="0.4" stroke-width="2"/>' +

              auraSvg +
            '</svg>' +
          '</div>' +

          '<div class="nd-info-box">' +
            '<div class="nd-info-title">' +
              '<span class="nd-badge ' + (c.valid ? 'ok' : 'err') + '">' + (c.valid ? 'शुद्धहेतुः · Valid' : 'हेत्वाभासः · Fallacy') + '</span>' +
              '<span class="nd-dev">' + esc(c.dev) + '</span>' +
              '<span style="color:var(--text-secondary);font-weight:600;">· ' + esc(c.eng) + '</span>' +
            '</div>' +
            '<div><span class="nd-dev" style="font-size:0.96rem;">' + esc(c.inferenceDev) + '</span> — ' + esc(c.inferenceEng) + '</div>' +
            '<div>' + esc(c.diagnosis) + '</div>' +
            '<div class="nd-region-row">' +
              regionTag('पक्षः (Pakṣa)', c.paksa) +
              regionTag('सपक्षः (Sapakṣa)', c.sapaksa) +
              regionTag('विपक्षः (Vipakṣa)', c.vipaksa) +
            '</div>' +
          '</div>' +
        '</div></div>';

      var btns = container.querySelectorAll('[data-case]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function (e) {
          activeId = e.currentTarget.getAttribute('data-case');
          draw();
        });
      }
    }

    draw();
  }

  /* ==========================================================================
     REGISTER DIAGRAMS 1-4 & METADATA
     ========================================================================== */
  window.NYAYA_DIAGRAMS.ontology = renderOntologyDiagram;
  window.NYAYA_DIAGRAMS.laksana_venn = renderLaksanaVennDiagram;
  window.NYAYA_DIAGRAMS.sannikarsa_ray = renderSannikarsaDiagram;
  window.NYAYA_DIAGRAMS.anumana_radar = renderAnumanaRadarDiagram;

  upsertMeta({
    id: 'ontology',
    num: 1,
    dev: 'सप्तपदार्थाः · नवद्रव्याणि · चतुर्विंशतिगुणाः',
    title: '7 Padārtha → 9 Dravya → 24 Guṇa Interactive Ontology Flow',
    sutraIds: [1, 2, 3, 70],
    prakarana: 'उद्देश-द्रव्य-गुणप्रकरणम्',
    summary: 'Click any of the 9 Dravyas to highlight its exact inhering Guṇas (with live count badge), reverse-trace any Guṇa to its Dravya substrata, and filter by Nitya / Anitya.'
  });

  upsertMeta({
    id: 'laksana_venn',
    num: 2,
    dev: 'लक्षणदोषाः — अतिव्याप्तिः · अव्याप्तिः · असंभवः',
    title: '3 Lakṣaṇa-Doṣas Interactive Venn Simulator',
    sutraIds: [9, 19, 22, 38],
    prakarana: 'लक्षणशास्त्रम् · गुणप्रकरणम्',
    summary: 'Toggle मात्र and गुणो in Rūpa-lakṣaṇa to watch the Venn boundary morph between Śuddha and Ativyāpti, or test the 4 classic Go (Cow) presets.'
  });

  upsertMeta({
    id: 'sannikarsa_ray',
    num: 3,
    dev: 'षड्विधः सन्निकर्षः',
    title: '6 Sannikarṣas Animated Ray-and-Chain Diagram',
    sutraIds: [38, 39],
    prakarana: 'प्रत्यक्षप्रकरणम्',
    summary: 'Explore all 6 sensory contact chains with animated rays — watch Cakṣus transform into Śrotra (= Ākāśa) in stages 4–5 to skip Saṃyoga.'
  });

  upsertMeta({
    id: 'anumana_radar',
    num: 4,
    dev: 'अनुमान-त्रिक्षेत्रम् · पञ्च हेत्वाभासाः',
    title: 'Anumāna & 5 Hetvābhāsas 3-Region Radar',
    sutraIds: [40, 41, 42, 43, 44, 45, 46],
    prakarana: 'अनुमानप्रकरणम्',
    summary: 'Inspect how valid Smoke and each Hetvābhāsa (including Wet Fuel Upādhi vs. Red-Hot Iron Ball) fall across Pakṣa, Sapakṣa, and Vipakṣa.'
  });
})();
