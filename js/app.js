/* =========================================================================
   Main Application Controller:
   View Navigation, Quiz Flow, Dossier Rendering, Modal, URL & Clipboard
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});
  const { AXES, LIKERT_OPTIONS, QUESTIONS, COLORS, CHARACTERS } = BQC.DATA;
  const { renderSigilSvg } = BQC.SIGILS;
  const {
    computeUserVector,
    evaluateVector,
    generateDemoVector,
    parseScoresParam
  } = BQC.SCORING;
  const { renderRadarChart, hideRadarTooltip } = BQC.RADAR;

  // =========================================================================
  // Application State
  // =========================================================================
  let currentQuestionIndex = 0;
  let lastRenderedQuestionIndex = -1;
  let answers = new Array(QUESTIONS.length).fill(null);
  let currentUserVector = [50, 50, 50, 50, 50, 50];
  let currentResult = null;
  let radarOverlayMode = 'ideal'; // 'ideal' | 'character'
  let autoAdvanceTimer = null;
  let toastTimer = null;

  // =========================================================================
  // Timer & URL Helpers
  // =========================================================================
  function clearAutoAdvance() {
    if (autoAdvanceTimer !== null) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  }

  function syncScoresToUrl(vector) {
    try {
      if (window.history && window.history.replaceState) {
        const basePath = window.location.pathname;
        window.history.replaceState({}, document.title, `${basePath}?s=${vector.join(',')}`);
      }
    } catch (e) {
      // Ignore history API restrictions on file:// origins
    }
  }

  function clearScoresFromUrl() {
    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (e) {
      // Ignore history API restrictions on file:// origins
    }
  }

  function isModalOpen() {
    const modal = document.getElementById('colors-modal');
    return modal ? !modal.classList.contains('hidden') : false;
  }

  // =========================================================================
  // View Navigation
  // =========================================================================
  function showView(viewName) {
    clearAutoAdvance();
    hideRadarTooltip();

    ['landing', 'quiz', 'result'].forEach(v => {
      const el = document.getElementById(`view-${v}`);
      if (!el) return;
      if (v === viewName) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // Quiz Flow
  // =========================================================================
  function startQuiz() {
    clearAutoAdvance();
    currentQuestionIndex = 0;
    lastRenderedQuestionIndex = -1;
    answers = new Array(QUESTIONS.length).fill(null);
    clearScoresFromUrl();
    renderQuestion();
    showView('quiz');
  }

  function renderQuestion() {
    const q = QUESTIONS[currentQuestionIndex];
    const total = QUESTIONS.length;
    const answeredCount = answers.filter(a => a !== null).length;
    const pct = Math.round((answeredCount / total) * 100);

    document.getElementById('quiz-progress-label').textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
    document.getElementById('quiz-percent-label').textContent = `${pct}% Complete`;
    document.getElementById('quiz-progress-bar').style.width = `${pct}%`;

    const questionEl = document.getElementById('quiz-question-text');
    questionEl.textContent = `"${q.text}"`;
    if (lastRenderedQuestionIndex !== currentQuestionIndex) {
      questionEl.classList.remove('animate-question-in');
      void questionEl.offsetWidth;
      questionEl.classList.add('animate-question-in');
      lastRenderedQuestionIndex = currentQuestionIndex;
    }

    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    LIKERT_OPTIONS.forEach(opt => {
      const isSelected = answers[currentQuestionIndex] === opt.value;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.addEventListener('click', () => selectAnswer(opt.value));
      btn.className = `w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-150 ${
        isSelected
          ? 'border-societygold bg-societygold/15 text-white shadow-md shadow-societygold/10'
          : 'border-slateborder bg-obsidian/60 text-slate-300 hover:border-slate-500 hover:bg-obsidian hover:text-white'
      }`;
      btn.innerHTML = `
        <div class="flex items-center gap-3.5">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold ${
            isSelected
              ? 'border-societygold bg-societygold text-obsidian'
              : 'border-slateborder bg-slatecard text-slate-400'
          }">${opt.key}</span>
          <span class="text-sm font-medium sm:text-base">${opt.label}</span>
        </div>
        ${isSelected ? '<span class="text-xs font-bold text-societygold">Selected</span>' : ''}
      `;
      optionsContainer.appendChild(btn);
    });

    document.getElementById('btn-prev').disabled = currentQuestionIndex === 0;
    const nextBtn = document.getElementById('btn-next');
    nextBtn.disabled = answers[currentQuestionIndex] === null;
    nextBtn.textContent = currentQuestionIndex === total - 1 ? 'Reveal My Color →' : 'Next →';
  }

  function selectAnswer(value) {
    clearAutoAdvance();

    const targetIndex = currentQuestionIndex;
    answers[targetIndex] = value;
    renderQuestion();

    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
      if (!quizVisible || currentQuestionIndex !== targetIndex) return;

      if (currentQuestionIndex < QUESTIONS.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 180);
  }

  function prevQuestion() {
    clearAutoAdvance();
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuestion();
    }
  }

  function nextQuestion() {
    clearAutoAdvance();
    if (answers[currentQuestionIndex] === null) return;
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    clearAutoAdvance();
    const userVector = computeUserVector(answers, QUESTIONS, AXES.length);
    evaluateAndRenderResult(userVector, true);
  }

  function runQuickDemo() {
    clearAutoAdvance();
    const demoVector = generateDemoVector(COLORS);
    evaluateAndRenderResult(demoVector, true);
  }

  // =========================================================================
  // Evaluation & Result Dossier Rendering
  // =========================================================================
  function evaluateAndRenderResult(userVector, shouldSyncUrl = true) {
    currentUserVector = userVector;
    currentResult = evaluateVector(userVector, COLORS, CHARACTERS);
    radarOverlayMode = 'ideal';

    if (shouldSyncUrl) {
      syncScoresToUrl(userVector);
    }

    renderResultDossier();
    showView('result');
  }

  function renderResultDossier() {
    const { primary, top4Colors, closestChar } = currentResult;
    const c = primary.color;

    // Dynamic Card Border & Glow
    const card = document.getElementById('dossier-card');
    card.style.borderColor = c.colorHex;
    card.style.boxShadow = `0 20px 50px -12px ${c.glowRgba}`;

    document.getElementById('dossier-accent-bar').style.background =
      `linear-gradient(90deg, transparent, ${c.colorHex}, transparent)`;

    // Custom Color Sigil Emblem
    const sigilWrap = document.getElementById('dossier-sigil-wrap');
    sigilWrap.style.borderColor = c.colorHex;
    sigilWrap.style.color = c.textHex;
    sigilWrap.style.boxShadow = `0 0 24px ${c.glowRgba}`;
    renderSigilSvg('dossier-sigil-svg', c);

    // Header Texts
    const colorNameEl = document.getElementById('dossier-color-name');
    colorNameEl.textContent = c.name;
    colorNameEl.style.color = c.textHex;

    const matchBadge = document.getElementById('dossier-match-badge');
    matchBadge.textContent = `${primary.affinity}% Match`;
    matchBadge.style.backgroundColor = c.glowRgba;
    matchBadge.style.color = c.textHex;
    matchBadge.style.border = `1px solid ${c.colorHex}`;

    document.getElementById('dossier-archetype').textContent = c.archetype;
    document.getElementById('dossier-role-pill').textContent = `Society Role: ${c.role}`;
    document.getElementById('dossier-description').textContent = c.description;

    // Legend Swatch
    document.getElementById('legend-user-swatch').style.backgroundColor = c.textHex;

    // Radar Chart & Overlay Toggle
    updateOverlayToggleUI();
    renderCurrentRadar();

    // RPG Stat Bars
    const statsContainer = document.getElementById('rpg-stats-container');
    statsContainer.innerHTML = '';
    AXES.forEach((axis, idx) => {
      const val = currentUserVector[idx];
      const row = document.createElement('div');
      row.innerHTML = `
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="font-semibold text-slate-200">${axis.name}</span>
          <span class="font-mono font-bold" style="color: ${c.textHex}">${val} / 100</span>
        </div>
        <div class="h-2 w-full overflow-hidden rounded-full bg-obsidian border border-slateborder/60">
          <div class="h-full rounded-full transition-all duration-700" style="width: ${val}%; background-color: ${c.textHex};"></div>
        </div>
      `;
      statsContainer.appendChild(row);
    });

    // Closest Character Match
    const ch = closestChar.character;
    const chColor = COLORS.find(col => col.id === ch.colorId) || c;
    document.getElementById('char-match-pct').textContent = `${closestChar.affinity}% Match`;
    document.getElementById('char-match-name').textContent = ch.name;

    const chBadge = document.getElementById('char-match-color-badge');
    chBadge.textContent = `${chColor.name} • ${chColor.archetype}`;
    chBadge.style.color = chColor.textHex;
    chBadge.style.borderColor = chColor.colorHex;
    chBadge.style.backgroundColor = chColor.glowRgba;
    document.getElementById('char-match-blurb').textContent = ch.blurb;

    // Top 4 Color Affinities
    const affContainer = document.getElementById('affinity-bars-container');
    affContainer.innerHTML = '';
    top4Colors.forEach(item => {
      const row = document.createElement('div');
      row.innerHTML = `
        <div class="flex items-center justify-between text-xs mb-1">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full" style="background-color: ${item.color.textHex}"></span>
            <span class="font-medium text-slate-200">${item.color.name}</span>
            <span class="text-[11px] text-slate-500 hidden sm:inline">— ${item.color.archetype}</span>
          </div>
          <span class="font-mono font-semibold text-slate-300">${item.affinity}%</span>
        </div>
        <div class="h-1.5 w-full overflow-hidden rounded-full bg-slatecard">
          <div class="h-full rounded-full" style="width: ${item.affinity}%; background-color: ${item.color.textHex}; opacity: 0.85;"></div>
        </div>
      `;
      affContainer.appendChild(row);
    });

    // Notable Characters of This Color
    document.getElementById('notable-chars-title').textContent = `Notable ${c.name}s & Society Archetype`;
    const notableGrid = document.getElementById('notable-chars-grid');
    notableGrid.innerHTML = '';
    c.notableCharacters.forEach(nc => {
      const cardEl = document.createElement('div');
      cardEl.className = 'space-card rounded-lg border border-slateborder/80 bg-slatecard/80 p-3.5';
      cardEl.innerHTML = `
        <p class="font-cinzel text-xs font-bold" style="color: ${c.textHex}">${nc.name}</p>
        <p class="mt-1 text-xs leading-relaxed text-slate-300">${nc.note}</p>
      `;
      notableGrid.appendChild(cardEl);
    });
  }

  function setRadarOverlay(mode) {
    if (!currentResult) return;
    radarOverlayMode = mode;
    updateOverlayToggleUI();
    renderCurrentRadar();
  }

  function updateOverlayToggleUI() {
    const btnIdeal = document.getElementById('toggle-ideal');
    const btnChar = document.getElementById('toggle-char');
    const activeClasses = 'bg-slatecard text-white shadow-sm border border-slateborder';
    const inactiveClasses = 'text-slate-400 hover:text-slate-200 border border-transparent';

    btnIdeal.className = `rounded-lg px-3 py-1.5 font-medium transition ${
      radarOverlayMode === 'ideal' ? activeClasses : inactiveClasses
    }`;
    btnIdeal.setAttribute('aria-pressed', radarOverlayMode === 'ideal' ? 'true' : 'false');

    btnChar.className = `rounded-lg px-3 py-1.5 font-medium transition ${
      radarOverlayMode === 'character' ? activeClasses : inactiveClasses
    }`;
    btnChar.setAttribute('aria-pressed', radarOverlayMode === 'character' ? 'true' : 'false');

    const legendLabel = document.getElementById('legend-overlay-label');
    if (radarOverlayMode === 'ideal') {
      legendLabel.textContent = `${currentResult.primary.color.name} Ideal`;
    } else {
      legendLabel.textContent = currentResult.closestChar.character.name.split(' ')[0];
    }
  }

  function renderCurrentRadar() {
    if (!currentResult) return;
    const c = currentResult.primary.color;
    const targetVector = radarOverlayMode === 'ideal'
      ? c.idealVector
      : currentResult.closestChar.character.vector;
    const targetName = radarOverlayMode === 'ideal'
      ? `${c.name} Ideal`
      : currentResult.closestChar.character.name.split(' ')[0];

    renderRadarChart({
      svgEl: document.getElementById('radar-svg'),
      userVector: currentUserVector,
      targetVector,
      targetName,
      colorObj: c,
      axes: AXES
    });
  }

  // =========================================================================
  // Clipboard & Toast Notifications
  // =========================================================================
  function fallbackCopyText(text) {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(tempInput);
    return ok;
  }

  function copyShareLink() {
    const scoresParam = currentUserVector.join(',');
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    const shareUrl = `${baseUrl}?s=${scoresParam}`;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => showToast('Shareable dossier link copied to clipboard!'))
        .catch(() => {
          const ok = fallbackCopyText(shareUrl);
          showToast(ok ? 'Shareable dossier link copied to clipboard!' : 'Could not copy link automatically.');
        });
    } else {
      const ok = fallbackCopyText(shareUrl);
      showToast(ok ? 'Shareable dossier link copied to clipboard!' : 'Could not copy link automatically.');
    }
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    if (toastTimer !== null) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }

    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4');
      toast.classList.remove('opacity-100', 'translate-y-0');
      toastTimer = null;
    }, 2800);
  }

  // =========================================================================
  // Explore All 14 Colors Modal
  // =========================================================================
  function openColorsModal(selectedId) {
    const defaultId = selectedId || (currentResult ? currentResult.primary.color.id : 'gold');
    const modal = document.getElementById('colors-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderModalColorList(defaultId);
    renderModalColorDetail(defaultId);
  }

  function closeColorsModal() {
    const modal = document.getElementById('colors-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function renderModalColorList(activeId) {
    const list = document.getElementById('modal-color-list');
    list.innerHTML = '';
    const assignedId = currentResult ? currentResult.primary.color.id : null;

    COLORS.forEach(c => {
      const isActive = c.id === activeId;
      const isUserColor = c.id === assignedId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.addEventListener('click', () => {
        renderModalColorList(c.id);
        renderModalColorDetail(c.id);
      });
      btn.className = `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
        isActive
          ? 'bg-slatecard text-white border border-societygold/50'
          : 'text-slate-400 hover:bg-slatecard/60 hover:text-slate-200 border border-transparent'
      }`;
      btn.innerHTML = `
        <span class="flex items-center gap-2.5 min-w-0">
          <span class="h-3 w-3 shrink-0 rounded-full border border-white/20" style="background-color: ${c.textHex}"></span>
          <span class="truncate">${c.name}</span>
        </span>
        ${
          isUserColor
            ? '<span class="shrink-0 rounded-full border border-societygold/50 bg-societygold/15 px-1.5 py-0.5 text-[10px] font-semibold text-societygold">Yours</span>'
            : ''
        }
      `;
      list.appendChild(btn);
    });
  }

  function renderModalColorDetail(colorId) {
    const c = COLORS.find(col => col.id === colorId) || COLORS[0];
    const pane = document.getElementById('modal-color-detail');
    const isUserColor = currentResult && currentResult.primary.color.id === c.id;

    const statsHtml = AXES.map((axis, idx) => `
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300">${axis.name}</span>
          <span class="font-mono font-semibold" style="color: ${c.textHex}">${c.idealVector[idx]}</span>
        </div>
        <div class="h-1.5 w-full rounded-full bg-obsidian">
          <div class="h-full rounded-full" style="width: ${c.idealVector[idx]}%; background-color: ${c.textHex}"></div>
        </div>
      </div>
    `).join('');

    const charsHtml = c.notableCharacters
      .map(nc => `
        <div class="rounded-lg border border-slateborder bg-obsidian/70 p-3">
          <p class="font-cinzel text-xs font-bold" style="color: ${c.textHex}">${nc.name}</p>
          <p class="mt-1 text-xs text-slate-300">${nc.note}</p>
        </div>
      `)
      .join('');

    pane.innerHTML = `
      <div class="flex items-center gap-4">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border bg-obsidian/90"
             style="border-color: ${c.colorHex}; box-shadow: 0 0 18px ${c.glowRgba}">
          <svg id="modal-detail-sigil" class="sigil-svg h-9 w-9" viewBox="0 0 64 64" fill="none" aria-hidden="true"></svg>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="font-cinzel text-2xl font-bold" style="color: ${c.textHex}">${c.name}</h3>
            ${
              isUserColor
                ? '<span class="rounded-full border border-societygold/50 bg-societygold/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-societygold">Your Assigned Color</span>'
                : ''
            }
          </div>
          <p class="text-xs font-medium text-slate-300">${c.archetype} • ${c.role}</p>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-slate-300">${c.description}</p>

      <h4 class="font-cinzel mt-6 mb-3 text-xs font-bold tracking-widest text-slate-400 uppercase">Ideal 6-Axis Stat Profile</h4>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">${statsHtml}</div>

      <h4 class="font-cinzel mt-6 mb-3 text-xs font-bold tracking-widest text-slate-400 uppercase">Notable Characters &amp; Archetype</h4>
      <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">${charsHtml}</div>
    `;

    renderSigilSvg('modal-detail-sigil', c);
  }

  // =========================================================================
  // Event Wiring & Initialization
  // =========================================================================
  function bindEvents() {
    document.getElementById('btn-home').addEventListener('click', () => showView('landing'));
    document.getElementById('btn-header-colors').addEventListener('click', () => openColorsModal());
    document.getElementById('btn-start-quiz').addEventListener('click', startQuiz);
    document.getElementById('btn-quick-demo').addEventListener('click', runQuickDemo);

    document.getElementById('btn-prev').addEventListener('click', prevQuestion);
    document.getElementById('btn-next').addEventListener('click', nextQuestion);

    document.getElementById('toggle-ideal').addEventListener('click', () => setRadarOverlay('ideal'));
    document.getElementById('toggle-char').addEventListener('click', () => setRadarOverlay('character'));

    document.getElementById('btn-copy-link').addEventListener('click', copyShareLink);
    document.getElementById('btn-explore-colors').addEventListener('click', () => openColorsModal());
    document.getElementById('btn-retake').addEventListener('click', startQuiz);

    document.getElementById('btn-close-modal').addEventListener('click', closeColorsModal);
    document.getElementById('colors-modal').addEventListener('click', (e) => {
      if (e.target.id === 'colors-modal') closeColorsModal();
    });

    // Global keyboard shortcuts (Escape for modal; 1-5 & arrows for quiz)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isModalOpen()) {
        e.preventDefault();
        closeColorsModal();
        return;
      }

      if (isModalOpen()) return;

      const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
      if (!quizVisible) return;

      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        selectAnswer(Number.parseInt(e.key, 10));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevQuestion();
      } else if (e.key === 'ArrowRight' && answers[currentQuestionIndex] !== null) {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    bindEvents();

    const parsedScores = parseScoresParam(window.location.search, AXES.length);
    if (parsedScores) {
      evaluateAndRenderResult(parsedScores, false);
      return;
    }

    showView('landing');
  });

  // Expose public API for debugging or external extensions
  BQC.APP = {
    showView,
    startQuiz,
    runQuickDemo,
    openColorsModal,
    closeColorsModal,
    copyShareLink
  };
})(window);
