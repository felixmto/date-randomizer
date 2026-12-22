import {
  SHEET_CONFIG,
  SHEET_DATE_IDEAS,
  SURPRISE_DATE_IDEAS,
} from './data/date-ideas.js';

const STORAGE_KEYS = {
  prefs: 'date_randomizer_prefs_v3',
  aiHistory: 'date_randomizer_ai_history_v3',
  localDoneIds: 'date_randomizer_local_done_v3',
};

const THEME_COLORS = {
  daytime: '#6ca5cf',
  both: '#d58c64',
  nighttime: '#132135',
};

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

const WEBHOOK_URL = (SHEET_CONFIG.defaultWebhookUrl || '').trim();

// ============================================================================
// State
// ============================================================================
const state = {
  where: 'sf', // 'sf' | 'bay-area'
  time: 'daytime', // 'daytime' | 'nighttime' | 'both'
  sheetIdeas: SHEET_DATE_IDEAS.map((item, idx) => ({
    ...item,
    sheetRow: item.sheetRow || idx + 9,
  })),
  sheetLoaded: SHEET_DATE_IDEAS.length > 0,
  localDoneIds: loadJSON(STORAGE_KEYS.localDoneIds, {}),
  aiHistoryTitles: loadJSON(STORAGE_KEYS.aiHistory, []),
  currentIdea: null,
  currentCommitted: false,
  currentCommitMessage: '',
  isDrawing: false,
  isCommitting: false,
  recentSheetIds: [],
  recentSurpriseIds: [],
};

const savedPrefs = loadJSON(STORAGE_KEYS.prefs, null);
if (savedPrefs) {
  if (savedPrefs.where === 'sf' || savedPrefs.where === 'bay-area') {
    state.where = savedPrefs.where;
  }
  if (['daytime', 'nighttime', 'both'].includes(savedPrefs.time)) {
    state.time = savedPrefs.time;
  }
}

// ============================================================================
// DOM Elements
// ============================================================================
const el = {
  html: document.documentElement,
  themeMeta: document.getElementById('theme-color-meta'),
  whereInputs: document.querySelectorAll('input[name="where"]'),
  timeInputs: document.querySelectorAll('input[name="time"]'),
  randomizeBtn: document.getElementById('randomize-btn'),
  surpriseBtn: document.getElementById('surprise-btn'),
  welcomeCard: document.getElementById('welcome-card'),
  resultCard: document.getElementById('result-card'),
  cardStamp: document.getElementById('card-stamp'),
  cardSerial: document.getElementById('card-serial'),
  cardTitle: document.getElementById('card-title'),
  cardChips: document.getElementById('card-chips'),
  cardLocationBlock: document.getElementById('card-location-block'),
  cardLocation: document.getElementById('card-location'),
  cardMapsLink: document.getElementById('card-maps-link'),
  cardNotesBlock: document.getElementById('card-notes-block'),
  cardNotes: document.getElementById('card-notes'),
  cardActions: document.getElementById('card-actions'),
  toast: document.getElementById('toast'),
  canvas: document.getElementById('atmosphere-canvas'),
};

// ============================================================================
// Storage & Filtering Helpers
// ============================================================================
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

function savePrefs() {
  saveJSON(STORAGE_KEYS.prefs, {
    where: state.where,
    time: state.time,
  });
}

function isIdeaDone(idea) {
  return Boolean(idea.done || state.localDoneIds[idea.id]);
}

function normalizeWhere(where) {
  const val = (where || '').toLowerCase();
  return val.includes('san francisco') || val === 'sf' ? 'sf' : 'bay-area';
}

function normalizeTime(timeOfDay) {
  const val = (timeOfDay || 'either').toLowerCase();
  if (val.includes('day')) return 'daytime';
  if (val.includes('even') || val.includes('night')) return 'nighttime';
  return 'either';
}

function matchesCriteria(idea, { includeDone = false } = {}) {
  const ideaWhere = normalizeWhere(idea.where);
  if (state.where === 'sf' && ideaWhere !== 'sf') {
    return false;
  }

  const ideaTime = normalizeTime(idea.timeOfDay);
  if (state.time === 'daytime' && ideaTime === 'nighttime') {
    return false;
  }
  if (state.time === 'nighttime' && ideaTime === 'daytime') {
    return false;
  }

  if (!includeDone && idea.source === 'sheet' && isIdeaDone(idea)) {
    return false;
  }

  return true;
}

function getMatchingSheetIdeas() {
  return state.sheetIdeas.filter((idea) => matchesCriteria(idea));
}

function getMatchingSurpriseIdeas() {
  return SURPRISE_DATE_IDEAS.filter((idea) =>
    matchesCriteria(idea, { includeDone: true })
  );
}

function pickWithoutImmediateRepeat(pool, recentList, preferBayAreaMix = false) {
  if (pool.length === 0) return null;

  let candidates = pool.filter((item) => !recentList.includes(item.id));
  if (candidates.length === 0) {
    recentList.length = 0;
    candidates =
      pool.length > 1 && state.currentIdea
        ? pool.filter((item) => item.id !== state.currentIdea.id)
        : pool;
  }

  if (preferBayAreaMix && state.where === 'bay-area') {
    const outerBay = candidates.filter(
      (item) => normalizeWhere(item.where) === 'bay-area'
    );
    const sfOnly = candidates.filter(
      (item) => normalizeWhere(item.where) === 'sf'
    );
    if (outerBay.length > 0 && sfOnly.length > 0 && Math.random() < 0.65) {
      candidates = outerBay;
    }
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  recentList.push(chosen.id);
  const maxHistory = Math.max(1, Math.min(pool.length - 1, 8));
  if (recentList.length > maxHistory) {
    recentList.shift();
  }
  return chosen;
}

// ============================================================================
// Google Apps Script Backend (Sheet Read, Sheet Write, Hidden Gemini AI)
// ============================================================================
async function syncFromSheetBackend() {
  if (WEBHOOK_URL) {
    try {
      const resp = await fetch(WEBHOOK_URL);
      if (resp.ok) {
        const text = await resp.text();
        if (!text.trim().startsWith('<')) {
          const data = JSON.parse(text);
          if (data.ok && Array.isArray(data.ideas) && data.ideas.length > 0) {
            state.sheetIdeas = data.ideas;
            state.sheetLoaded = true;
            return;
          }
        }
      }
    } catch {
      // Fall through to local server check
    }
  }

  try {
    const resp = await fetch('/api/ideas');
    if (resp.ok) {
      const data = await resp.json();
      if (data.ok && Array.isArray(data.ideas) && data.ideas.length > 0) {
        state.sheetIdeas = data.ideas;
        state.sheetLoaded = true;
      }
    }
  } catch {
    // Use bundled snapshot
  }
}

async function commitIdeaToGoogleSheet(idea) {
  if (state.isCommitting || state.currentCommitted) return;

  state.isCommitting = true;
  renderCardActions(idea);

  const payload = {
    action: 'complete',
    source: idea.source === 'surprise' ? 'surprise' : 'sheet',
    sheetRow: idea.sheetRow || null,
    title: idea.title,
    where: idea.where || (state.where === 'sf' ? 'San Francisco' : 'Bay Area'),
    seasonal: idea.seasonal || 'No',
    timeOfDay: idea.timeOfDay || 'Either',
    location: idea.location || '',
    notes: idea.notes || '',
  };

  try {
    let data = null;
    let webhookErr = null;

    if (WEBHOOK_URL) {
      try {
        const resp = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const text = await resp.text();
        if (text.trim().startsWith('<')) {
          throw new Error('Apps Script requires public deployment');
        }
        data = JSON.parse(text);
        if (!data.ok) throw new Error(data.error || 'Sheet update failed');
      } catch (err) {
        webhookErr = err;
      }
    }

    if (!data) {
      try {
        const resp = await fetch('/api/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        data = await resp.json();
        if (!data.ok) throw new Error(data.error || 'Sheet update failed');
      } catch (localErr) {
        throw webhookErr || localErr;
      }
    }

    if (Array.isArray(data.ideas) && data.ideas.length > 0) {
      state.sheetIdeas = data.ideas;
    } else if (idea.source === 'sheet') {
      idea.done = true;
    }

    state.currentCommitted = true;
    state.currentCommitMessage =
      payload.source === 'surprise'
        ? 'Added to your Google Sheet & marked done!'
        : 'Marked as done on your Google Sheet!';

    showToast(state.currentCommitMessage);
  } catch (err) {
    if (idea.source === 'sheet') {
      state.localDoneIds[idea.id] = true;
      saveJSON(STORAGE_KEYS.localDoneIds, state.localDoneIds);
    }
    showToast(`Could not update Sheet: ${err.message}`);
  } finally {
    state.isCommitting = false;
    renderPostcard(idea, { animate: false, keepCommitState: true });
  }
}

async function fetchSurpriseViaBackend() {
  if (!WEBHOOK_URL) {
    throw new Error('No backend URL configured');
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 28000);

  try {
    const resp = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      signal: controller.signal,
      body: JSON.stringify({
        action: 'surprise',
        where: state.where,
        time: state.time,
        recentTitles: state.aiHistoryTitles.slice(-18),
      }),
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    if (text.trim().startsWith('<')) {
      throw new Error('Apps Script returned HTML instead of JSON');
    }

    const data = JSON.parse(text);
    if (!data.ok || !data.idea) {
      throw new Error(data.error || 'Could not generate AI idea');
    }

    const idea = data.idea;
    state.aiHistoryTitles.push(idea.title);
    if (state.aiHistoryTitles.length > 30) {
      state.aiHistoryTitles = state.aiHistoryTitles.slice(-30);
    }
    saveJSON(STORAGE_KEYS.aiHistory, state.aiHistoryTitles);
    return idea;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function generateLiveAiSurprise() {
  if (state.isDrawing || state.isCommitting) return;

  state.isDrawing = true;
  state.currentCommitted = false;
  state.currentCommitMessage = '';
  el.surpriseBtn.disabled = true;
  el.welcomeCard.hidden = true;
  el.resultCard.hidden = false;
  el.resultCard.classList.remove(
    'is-revealed',
    'is-shuffling',
    'postcard--committed'
  );
  el.resultCard.classList.add('postcard--surprise', 'postcard--thinking');

  const existingBanner = el.resultCard.querySelector('.commit-banner');
  if (existingBanner) existingBanner.remove();

  const whispers = [
    'Consulting the Bay fog…',
    'Asking the sea lion oracle…',
    'Finding a hidden local gem…',
    'Sketching a fresh date card…',
  ];
  let wIdx = 0;

  el.cardStamp.textContent = '✨ Thinking…';
  el.cardStamp.classList.add('stamp--surprise');
  el.cardSerial.textContent = 'New Idea';
  el.cardTitle.textContent = whispers[0];
  el.cardChips.innerHTML = '';
  el.cardLocationBlock.hidden = true;
  el.cardNotesBlock.hidden = false;
  el.cardNotes.textContent =
    state.where === 'sf'
      ? `Dreaming up a fresh San Francisco ${state.time === 'both' ? 'day or night' : state.time} date…`
      : `Dreaming up a fresh Bay Area ${state.time === 'both' ? 'day or night' : state.time} date…`;
  el.cardActions.innerHTML = '';

  const whisperTimer = window.setInterval(() => {
    wIdx = (wIdx + 1) % whispers.length;
    el.cardTitle.textContent = whispers[wIdx];
  }, 900);

  try {
    const idea = await fetchSurpriseViaBackend();
    window.clearInterval(whisperTimer);
    el.resultCard.classList.remove('postcard--thinking');
    state.isDrawing = false;
    el.surpriseBtn.disabled = false;
    renderPostcard(idea, { animate: true });
  } catch {
    // Seamless offline curated fallback if network or Gemini hiccups
    window.clearInterval(whisperTimer);
    el.resultCard.classList.remove('postcard--thinking');
    state.isDrawing = false;
    el.surpriseBtn.disabled = false;
    drawCuratedBackup();
  }
}

// ============================================================================
// UI Rendering
// ============================================================================
function applyAtmosphere() {
  el.html.dataset.time = state.time;
  if (el.themeMeta) {
    el.themeMeta.setAttribute('content', THEME_COLORS[state.time] || '#6ca5cf');
  }
  particleEngine.setMode(state.time);
}

function syncControlsFromState() {
  el.whereInputs.forEach((input) => {
    input.checked = input.value === state.where;
  });
  el.timeInputs.forEach((input) => {
    input.checked = input.value === state.time;
  });
}

function buildMapsUrl(idea) {
  const queryParts = [];
  if (idea.location && idea.location.toLowerCase() !== 'home') {
    queryParts.push(idea.location);
  } else {
    queryParts.push(idea.title);
  }
  if (
    !queryParts[0].toLowerCase().includes('san francisco') &&
    !queryParts[0].toLowerCase().includes('san jose') &&
    !queryParts[0].toLowerCase().includes(', ca')
  ) {
    queryParts.push(
      idea.where === 'San Francisco' ? 'San Francisco, CA' : 'Bay Area, CA'
    );
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    queryParts.join(' ')
  )}`;
}

function formatTimeLabel(timeOfDay) {
  const norm = normalizeTime(timeOfDay);
  if (norm === 'daytime') return '☀️ Daytime';
  if (norm === 'nighttime') return '🌙 Nighttime';
  return '🌤️ Day or Night';
}

function renderCardActions(idea) {
  el.cardActions.innerHTML = '';

  const isSurprise = idea.source === 'surprise';
  const commitBtn = document.createElement('button');
  commitBtn.type = 'button';
  commitBtn.className = `btn btn--commit${
    state.currentCommitted ? ' is-committed' : ''
  }`;

  if (state.isCommitting) {
    commitBtn.disabled = true;
    commitBtn.textContent = isSurprise
      ? 'Adding to Sheet…'
      : 'Updating Sheet…';
  } else if (state.currentCommitted) {
    commitBtn.disabled = true;
    commitBtn.textContent = isSurprise
      ? '✓ Added & Marked Done!'
      : '✓ Marked Done!';
  } else {
    commitBtn.textContent = "Let's Do This!";
    commitBtn.addEventListener('click', () => commitIdeaToGoogleSheet(idea));
  }

  const anotherBtn = document.createElement('button');
  anotherBtn.type = 'button';
  anotherBtn.className = 'btn btn--pick-another';
  anotherBtn.textContent = 'Pick Another';
  anotherBtn.disabled = state.isCommitting;
  anotherBtn.addEventListener('click', () => {
    if (isSurprise) {
      generateLiveAiSurprise();
    } else {
      drawFromSheet();
    }
  });

  el.cardActions.append(commitBtn, anotherBtn);
}

function renderPostcard(idea, { animate = true, keepCommitState = false } = {}) {
  state.currentIdea = idea;
  if (!keepCommitState) {
    state.currentCommitted = false;
    state.currentCommitMessage = '';
  }

  el.welcomeCard.hidden = true;
  el.resultCard.hidden = false;

  const isSurprise = idea.source === 'surprise';
  el.resultCard.classList.toggle('postcard--surprise', isSurprise);
  el.resultCard.classList.toggle('postcard--committed', state.currentCommitted);
  el.resultCard.classList.remove('postcard--thinking');

  if (isSurprise) {
    el.cardStamp.textContent = idea.vibe
      ? `✨ Surprise · ${idea.vibe}`
      : '✨ Surprise Idea';
    el.cardSerial.textContent = 'New Idea';
  } else {
    el.cardStamp.textContent = '✦ From Your List';
    el.cardSerial.textContent = 'Mystery Pick';
  }
  el.cardStamp.classList.toggle('stamp--surprise', isSurprise);

  el.cardTitle.textContent = idea.title;

  const existingBanner = el.resultCard.querySelector('.commit-banner');
  if (existingBanner) existingBanner.remove();
  if (state.currentCommitted && state.currentCommitMessage) {
    const banner = document.createElement('p');
    banner.className = 'commit-banner';
    banner.textContent = `✓ ${state.currentCommitMessage}`;
    el.cardTitle.insertAdjacentElement('afterend', banner);
  }

  el.cardChips.innerHTML = '';
  const chips = [
    {
      text: idea.where === 'San Francisco' ? '📍 San Francisco' : '🌉 Bay Area',
      cls: 'chip--where',
    },
    {
      text: formatTimeLabel(idea.timeOfDay),
      cls: 'chip--time',
    },
  ];

  if (idea.seasonal && idea.seasonal.toLowerCase() !== 'no') {
    chips.push({
      text: `🎄 ${idea.seasonal.replace(/^Yes\s*-\s*/i, '') || 'Seasonal'}`,
      cls: 'chip--seasonal',
    });
  }

  for (const c of chips) {
    const span = document.createElement('span');
    span.className = `chip ${c.cls}`.trim();
    span.textContent = c.text;
    el.cardChips.appendChild(span);
  }

  if (idea.location) {
    el.cardLocationBlock.hidden = false;
    el.cardLocation.textContent = idea.location;
    const isHome = idea.location.trim().toLowerCase().startsWith('home');
    el.cardMapsLink.hidden = isHome;
    if (!isHome) {
      el.cardMapsLink.href = buildMapsUrl(idea);
    }
  } else {
    el.cardLocationBlock.hidden = true;
  }

  if (idea.notes) {
    el.cardNotesBlock.hidden = false;
    el.cardNotes.textContent = idea.notes;
  } else {
    el.cardNotesBlock.hidden = true;
  }

  renderCardActions(idea);

  if (animate) {
    el.resultCard.classList.remove('is-revealed');
    void el.resultCard.offsetWidth;
    el.resultCard.classList.add('is-revealed');
  }
}

// ============================================================================
// Randomizer Draws
// ============================================================================
async function drawFromSheet() {
  if (state.isDrawing || state.isCommitting) return;

  if (!state.sheetLoaded) {
    el.randomizeBtn.disabled = true;
    try {
      await initialSyncPromise;
      if (!state.sheetLoaded) {
        await syncFromSheetBackend();
      }
    } finally {
      el.randomizeBtn.disabled = false;
    }
  }

  if (!state.sheetLoaded && state.sheetIdeas.length === 0) {
    showToast('Could not load your Google Sheet right now — try again in a moment.');
    return;
  }

  const pool = getMatchingSheetIdeas();
  if (pool.length === 0) {
    showToast(
      'You’ve done all matching ideas on your list — try Surprise Me!'
    );
    return;
  }

  const chosen = pickWithoutImmediateRepeat(pool, state.recentSheetIds, false);
  if (!chosen) return;
  animateMysteryReveal(chosen, '🍃 Picking a Mystery Date…', false);
}

function drawCuratedBackup() {
  if (state.isDrawing || state.isCommitting) return;
  const pool = getMatchingSurpriseIdeas();
  const chosen = pickWithoutImmediateRepeat(pool, state.recentSurpriseIds, true);
  if (!chosen) return;
  animateMysteryReveal(chosen, '✨ Conjuring a Surprise…', true);
}

function animateMysteryReveal(chosen, label, isSurprise) {
  if (prefersReducedMotion.matches) {
    renderPostcard(chosen, { animate: true });
    return;
  }

  state.isDrawing = true;
  state.currentCommitted = false;
  state.currentCommitMessage = '';
  el.welcomeCard.hidden = true;
  el.resultCard.hidden = false;
  el.resultCard.classList.remove(
    'is-revealed',
    'postcard--thinking',
    'postcard--committed'
  );
  el.resultCard.classList.add('is-shuffling');

  const existingBanner = el.resultCard.querySelector('.commit-banner');
  if (existingBanner) existingBanner.remove();

  el.cardStamp.textContent = label;
  el.cardStamp.classList.toggle('stamp--surprise', isSurprise);
  el.cardSerial.textContent = 'Shuffling…';
  el.cardTitle.textContent = 'Shuffling the deck…';
  el.cardChips.innerHTML = '';
  el.cardLocationBlock.hidden = true;
  el.cardNotesBlock.hidden = true;
  el.cardActions.innerHTML = '';

  window.setTimeout(() => {
    el.resultCard.classList.remove('is-shuffling');
    state.isDrawing = false;
    renderPostcard(chosen, { animate: true });
  }, 380);
}

// ============================================================================
// Toast
// ============================================================================
let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.toast.hidden = true;
  }, 3200);
}

// ============================================================================
// Subtle Ghibli Atmospheric Particles
// ============================================================================
function createParticleEngine(canvas) {
  const ctx = canvas.getContext('2d');
  let mode = 'daytime';
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticles() {
    const count = width < 600 ? 18 : 30;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.4,
      vx: (Math.random() - 0.35) * 0.32,
      vy: -(0.12 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.02,
    }));
  }

  function draw() {
    if (prefersReducedMotion.matches) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.phase += p.speed;
      p.x += p.vx + Math.sin(p.phase) * 0.25;
      p.y += p.vy;

      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      }
      if (p.x > width + 12) p.x = -12;
      if (p.x < -12) p.x = width + 12;

      const pulse = 0.45 + 0.55 * Math.sin(p.phase * 1.4);

      if (mode === 'nighttime') {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.5);
        grad.addColorStop(0, `rgba(255, 226, 138, ${0.88 * pulse})`);
        grad.addColorStop(0.4, `rgba(246, 184, 82, ${0.35 * pulse})`);
        grad.addColorStop(1, 'rgba(246, 184, 82, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'both') {
        ctx.fillStyle = `rgba(255, 240, 200, ${0.62 * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255, 253, 245, ${0.65 * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    window.requestAnimationFrame(draw);
  }

  resize();
  spawnParticles();
  window.addEventListener('resize', () => {
    resize();
    spawnParticles();
  });

  if (!prefersReducedMotion.matches) {
    window.requestAnimationFrame(draw);
  }

  return {
    setMode(nextMode) {
      mode = nextMode;
    },
  };
}

const particleEngine = createParticleEngine(el.canvas);

// ============================================================================
// Event Wiring
// ============================================================================
el.whereInputs.forEach((input) => {
  input.addEventListener('change', () => {
    state.where = input.value;
    savePrefs();
  });
});

el.timeInputs.forEach((input) => {
  input.addEventListener('change', () => {
    state.time = input.value;
    savePrefs();
    applyAtmosphere();
  });
});

el.randomizeBtn.addEventListener('click', () => drawFromSheet());
el.surpriseBtn.addEventListener('click', () => generateLiveAiSurprise());

document.addEventListener('keydown', (event) => {
  if (event.target.matches('input, textarea, select')) return;
  if (event.key.toLowerCase() === 'r' && !event.metaKey && !event.ctrlKey) {
    drawFromSheet();
  }
});

// ============================================================================
// Boot
// ============================================================================
syncControlsFromState();
applyAtmosphere();
const initialSyncPromise = syncFromSheetBackend();
