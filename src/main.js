import { houseBanners, houseOf, crest, distribute } from './houses.js';
import hatIcon from './hat.svg?raw';
import './styles.css';
import { CALIBRATION_QUESTIONS, RATING_SCALE, VENUES, computeMatch, describeMood } from './data/venues.js';
import { stageManager } from './three/stageManager.js';

const STORAGE_KEY = 'sunday_1800_dima_v1';
const TG_USERNAME = 'antitranq';

function encodeSharePayload(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeSharePayload(str) {
  try {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || !Array.isArray(parsed.s) || typeof parsed.r !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        sliders: state.sliders,
        ratings: state.ratings,
        visited: state.visited,
        comment: state.comment,
      })
    );
  } catch {
    // ignore storage quota errors
  }
}

const saved = loadSavedState();
const urlParams = new URLSearchParams(window.location.search);
const sharedRaw = urlParams.get('res');
const decodedShared = sharedRaw ? decodeSharePayload(sharedRaw) : null;

const state = {
  screen: decodedShared ? 'shared' : 'hero',
  calibIndex: 0,
  sliders: {
    food: saved.sliders?.food ?? 3,
    drinks: saved.sliders?.drinks ?? 3,
    indoor: saved.sliders?.indoor ?? 3,
    lively: saved.sliders?.lively ?? 3,
  },
  filter: 'match',
  ratings: saved.ratings || {},
  visited: saved.visited || {},
  comment: saved.comment || '',
  activeModalId: null,
  modalPreset: 'inside',
  snowOn: true,
  sharedPayload: decodedShared,
};

const appEl = document.getElementById('app');
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function attachTilt(cardEl) {
  if (!cardEl) return;
  const sheen = cardEl.querySelector('.glass-sheen');
  let rect = null;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let touchId = null;

  const updateTilt = (clientX, clientY, maxTilt = 7.5) => {
    if (reducedMotion.matches) return;
    if (!rect) rect = cardEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
    const rx = (0.5 - y) * maxTilt * 2;
    const ry = (x - 0.5) * maxTilt * 2;
    cardEl.classList.remove('is-resting');
    cardEl.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (sheen) {
      sheen.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      sheen.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    }
  };

  const resetTilt = () => {
    rect = null;
    touchId = null;
    cardEl.classList.remove('is-touching');
    cardEl.classList.add('is-resting');
    cardEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  cardEl.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.pointerType === 'mouse' || reducedMotion.matches) return;
    if (e.target.closest('input, textarea, select, summary')) return;
    touchId = e.pointerId;
    rect = cardEl.getBoundingClientRect();
    cardEl.classList.add('is-touching');
    updateTilt(e.clientX, e.clientY, 4);
  });
  cardEl.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') updateTilt(e.clientX, e.clientY);
    else if (e.pointerId === touchId) updateTilt(e.clientX, e.clientY, 4);
  });
  for (const event of ['pointerup', 'pointercancel', 'pointerleave']) {
    cardEl.addEventListener(event, (e) => {
      if (e.pointerId === touchId || (event === 'pointerleave' && e.pointerType === 'mouse')) resetTilt();
    });
  }
}

// ---------------------------------------------------------------------------
// Ambient falling snow behind UI
// ---------------------------------------------------------------------------
function initBackgroundSnow() {
  const canvas = document.getElementById('snow-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const flakes = Array.from({ length: 52 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.4 + Math.random() * 2.6,
    vy: 16 + Math.random() * 24,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.45,
  }));

  let last = performance.now();
  const loop = (now) => {
    requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.06);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.x += Math.sin(now * 0.001 + f.phase) * 10 * dt;
      if (f.y > h + 8) {
        f.y = -8;
        f.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 240, 224, ${f.alpha * 0.72})`;
      ctx.fill();
    }
  };
  requestAnimationFrame(loop);
}

// ---------------------------------------------------------------------------
// Sorted & Filtered Venue Helpers
// ---------------------------------------------------------------------------
function getSortedVenues(sliders = state.sliders, ratings = state.ratings, filter = state.filter) {
  const withMatch = VENUES.map((v) => ({ ...v, match: computeMatch(sliders, v) }));
  if (filter === 'house') {
    const [winner] = distribution(sliders);
    return withMatch.filter(v => winner.rooms.includes(v.id)).sort((a,b) => b.match - a.match);
  }
  if (filter === 'rated') {
    return withMatch
      .filter((v) => ratings[v.id] != null)
      .sort((a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0) || b.match - a.match);
  }
  if (filter === 'all') {
    return withMatch;
  }
  return [...withMatch].sort((a, b) => b.match - a.match);
}

function getTopVenues(ratings = state.ratings, sliders = state.sliders) {
  return VENUES.map((v) => ({
    ...v,
    rating: ratings[v.id] ?? 0,
    match: computeMatch(sliders, v),
  }))
    .filter((v) => v.rating > 0)
    .sort((a, b) => b.rating - a.rating || b.match - a.match)
    .slice(0, 3);
}

function buildShareUrl(ratings = state.ratings, sliders = state.sliders, visited = state.visited, comment = state.comment) {
  const payload = {
    v: 1,
    s: [sliders.food, sliders.drinks, sliders.indoor, sliders.lively],
    r: ratings,
    vis: Object.keys(visited).filter((k) => visited[k]),
    c: comment.trim(),
  };
  const base = window.location.origin + window.location.pathname;
  return `${base}?res=${encodeSharePayload(payload)}`;
}

// ---------------------------------------------------------------------------
// Render Functions
// ---------------------------------------------------------------------------
function render() {
  stageManager.clearGallery();
  stageManager.setHeroCanvas(null);
  stageManager.setResultCanvas(null, null);

  if (state.screen === 'hero') {
    renderHero();
  } else if (state.screen === 'calib') {
    renderCalib();
  } else if (state.screen === 'sorting') {
    renderSorting();
  } else if (state.screen === 'gallery') {
    renderGallery();
  } else if (state.screen === 'result') {
    renderResult(false);
  } else if (state.screen === 'shared') {
    renderResult(true);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderHero() {
  const ratedCount = Object.keys(state.ratings).length;
  appEl.innerHTML = `
    <main class="screen">
      <h1 class="hero-kicker">Дима × Антон</h1>
      <div class="tilt-stage hero-stage">
        <section class="glass-card" id="hero-card">
          <div class="glass-sheen"></div>
          <div class="hero-visual">
            <canvas id="hero-3d-canvas"></canvas>
            ${houseBanners()}
            <div class="hero-chip-row">
              <span class="mono-pill">СПБ · ВС 20 ДЕК · 18:00</span>
            </div>
          </div>
          <div class="hero-body">
            <h2 class="hero-title">Распределение <em>на свидание</em></h2>
            <p class="hero-copy">
              Обычно я распределяю по факультетам. Но Антон попросил об одной услуге.
            </p>
            <div class="hero-promise hat-note">${hatIcon}
              Четыре вопроса. В голову лезть не буду.
            </div>
            <button class="btn btn-primary" id="start-btn">Пройти распределение →</button>
            ${
              ratedCount > 0
                ? `<button class="btn btn-glass" id="resume-btn" style="width:100%;margin-top:10px;">Вернуться к комнатам (${ratedCount} из 12 оценено)</button>`
                : ''
            }
          </div>
        </section>
      </div>
    </main>
  `;

  attachTilt(document.getElementById('hero-card'));
  const heroCanvas = document.getElementById('hero-3d-canvas');
  stageManager.setHeroCanvas(heroCanvas);

  document.getElementById('start-btn').addEventListener('click', () => {
    state.screen = 'calib';
    state.calibIndex = 0;
    render();
  });

  document.getElementById('resume-btn')?.addEventListener('click', () => {
    state.screen = 'gallery';
    render();
  });
}

function renderCalib() {
  const q = CALIBRATION_QUESTIONS[state.calibIndex];
  const val = state.sliders[q.id];
  const isLast = state.calibIndex === CALIBRATION_QUESTIONS.length - 1;

  appEl.innerHTML = `
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card calib-card" id="calib-card">
          <div class="glass-sheen"></div>
          <div class="calib-top">
            <span class="step-caption">${q.stepLabel.split(" · ").map(esc).join("<br>")}</span>
            ${houseBanners(state.calibIndex)}
          </div>

          <h2 class="calib-question">${q.title}</h2>

          <div class="slider-wrap">
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value="${val}"
              class="range-input"
              id="calib-range"
              aria-label="${q.title}"
            />
            <div class="slider-ends">
              <span>${q.leftLabel}</span>
              <span style="text-align:right">${q.rightLabel}</span>
            </div>
            <div class="stops-row">
              ${q.stops
                .map(
                  (st) => `
                  <button type="button" class="stop-pill ${st.value === val ? 'is-active' : ''}" data-stop="${st.value}">
                    ${st.label}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="calib-reaction hat-note" id="calib-reaction">${hatIcon}<span aria-live="polite">${q.reactions[val]}</span></div>

          <div class="calib-actions">
            <button type="button" class="btn btn-glass" id="calib-back">←</button>
            <button type="button" class="btn btn-primary" id="calib-next">
              ${isLast ? 'Узнать факультет →' : 'Дальше →'}
            </button>
          </div>
        </section>
      </div>
    </main>
  `;

  attachTilt(document.getElementById('calib-card'));

  const rangeEl = document.getElementById('calib-range');
  const reactionEl = document.getElementById('calib-reaction');
  const stopBtns = Array.from(document.querySelectorAll('.stop-pill'));

  const applyVal = (nextVal) => {
    const clamped = Math.max(1, Math.min(5, Number(nextVal)));
    state.sliders[q.id] = clamped;
    saveState(state);
    rangeEl.value = String(clamped);
    reactionEl.lastElementChild.textContent = q.reactions[clamped];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const hat = reactionEl.querySelector('.hat-icon');
      hat.getAnimations({ subtree: true }).forEach(animation => {
        if (!animation.animationName) animation.cancel();
      });
      const speak = (part, poses) => part.animate(
        poses.map(transform => ({ transform })), { duration: 1150, easing: 'ease-in-out' }
      );
      speak(hat, ['none', 'rotate(6deg)', 'rotate(-3deg)', 'none']);
      speak(hat.querySelector('.hat-brow'), ['none', 'translateY(-5px) rotate(-5deg)', 'none', 'translateY(-2px)', 'none']);
      const syllables = [0, 6, 1, 4, 0, 7, 1, 3, 0];
      speak(hat.querySelector('.hat-mouth'), syllables.map(y => `scaleY(${1 + y / 9})`));
      speak(hat.querySelector('.hat-jaw'), syllables.map(y => `translateY(${y}px)`));
    }
    for (const btn of stopBtns) {
      btn.classList.toggle('is-active', Number(btn.dataset.stop) === clamped);
    }
  };

  rangeEl.addEventListener('input', (e) => applyVal(e.target.value));
  for (const btn of stopBtns) {
    btn.addEventListener('click', () => applyVal(btn.dataset.stop));
  }

  document.getElementById('calib-back').addEventListener('click', () => {
    if (state.calibIndex === 0) {
      state.screen = 'hero';
    } else {
      state.calibIndex -= 1;
    }
    render();
  });

  document.getElementById('calib-next').addEventListener('click', () => {
    if (isLast) {
      state.screen = 'sorting';
    } else {
      state.calibIndex += 1;
    }
    render();
  });
}

function distribution(sliders) {
  return distribute(VENUES, v => computeMatch(sliders, v));
}

function renderSorting() {
  const ranked = distribution(state.sliders);
  const winner = ranked[0];
  appEl.innerHTML = `
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card sorting-card" style="--house:${winner.color}">
          <div class="glass-sheen"></div>
          <div class="sorting-art">
            <div class="thinking">${hatIcon}<em>Хм-м-м…</em></div>
            ${crest(winner)}
          </div>
          <div class="reveal">
            <h1>${winner.name}!</h1>
            <p class="house-line">${winner.line}</p>
            <div class="house-scores">
              ${ranked.map(h => `<div class="house-score" style="--house:${h.color}">
                ${crest(h)}<span>${h.name}</span><i><b style="width:${h.percent}%"></b></i>
                <span>${h.percent}%</span></div>`).join('')}
            </div>
            <button type="button" class="btn btn-primary" id="see-rooms">Смотреть все 12 мест →</button>
            <button type="button" class="house-only" id="see-house">Только мой факультет · 3 места</button>
          </div>
        </section>
      </div>
    </main>`;
  const card = appEl.querySelector('.sorting-card');
  attachTilt(card);
  for (const [id, filter] of [['see-rooms','match'], ['see-house','house']]) {
    document.getElementById(id).onclick = () => {
      state.filter = filter;
      state.screen = 'gallery';
      render();
    };
  }
}

function renderRatingButtons(venueId, currentRating) {
  return RATING_SCALE.map(
    (r) => `
      <button
        type="button"
        class="rate-btn ${currentRating === r.value ? 'is-selected' : ''}"
        data-rate-venue="${venueId}"
        data-rate-val="${r.value}"
        aria-pressed="${currentRating === r.value ? 'true' : 'false'}"
      >
        <span class="rate-emoji">${r.emoji}</span>
        <span class="rate-text">${r.label}</span>
      </button>`
  ).join('');
}

function renderGallery() {
  const [winner] = distribution(state.sliders);
  const venues = getSortedVenues();
  const ratedCount = Object.keys(state.ratings).length;

  appEl.innerHTML = `
    <div class="screen screen-top">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="topbar-title">Дима × Антон</span>
          <span class="mono-pill">Вс 18:00</span>
        </div>
        <div class="topbar-controls">
          <div class="filter-group" role="tablist">
            <button type="button" class="filter-btn ${state.filter === 'match' ? 'is-active' : ''}" data-filter="match">По совпадению</button>
            <button type="button" class="filter-btn ${state.filter === 'all' ? 'is-active' : ''}" data-filter="all">Все 12</button>
            <button type="button" class="filter-btn ${state.filter === 'rated' ? 'is-active' : ''}" data-filter="rated">Оценённые (<span id="rated-count-tab">${ratedCount}</span>)</button>
          </div>
          <span class="mono-pill" id="rated-counter">Оценено: ${ratedCount} / 12</span>
          <button type="button" class="btn btn-primary btn-sm btn-pill" id="go-result-btn" style="width:auto;" ${ratedCount === 0 ? 'disabled' : ''}>
            К итогам →
          </button>
        </div>
      </header>

      <section class="gallery-intro">
        <button type="button" class="house-summary" id="show-house" style="--house:${winner.color}">
          ${crest(winner)}<span><strong>${winner.name} · ${winner.percent}%</strong>${winner.theme}</span>
        </button>
        <div class="house-actions">
          <button type="button" class="btn btn-glass btn-sm" data-filter="${state.filter === 'house' ? 'match' : 'house'}">${state.filter === 'house' ? 'Все по совпадению' : 'Мой факультет · 3'}</button>
          <button type="button" class="btn btn-glass btn-sm" id="edit-calib-btn">Изменить ответы</button>
        </div>
      </section>

      <section class="rooms-grid" id="rooms-grid">
        ${
          venues.length === 0
            ? `<div class="glass-card" style="padding:24px;grid-column:1/-1;max-width:none;text-align:center;">
                 Пока нет оценённых комнат. Переключись на «По совпадению» и оцени хотя бы пару вариантов.
               </div>`
            : venues
                .map((v) => {
                  const r = state.ratings[v.id];
                  const rLabel = RATING_SCALE.find((x) => x.value === r)?.label;
                  return `
                  <article class="room-card ${r ? 'is-rated' : ''}" data-card-id="${v.id}">
                    <button type="button" class="room-stage-btn" style="--room-bg:${v.palette}" data-open-room="${v.id}">
                      <canvas class="room-canvas" id="room-canvas-${v.id}"></canvas>
                      <span class="room-house">${crest(houseOf(v))}</span>
                      <span class="room-match-badge">${v.match}% мэтч</span>
                      <span class="room-zoom-pill">Зайти внутрь 🔍</span>
                    </button>
                    <div class="room-meta">
                      <div class="room-head">
                        <h3 class="room-name">${v.name}</h3>
                        <span class="room-cat">${v.category}</span>
                      </div>
                      <div class="room-subline">
                        <span>${v.metro}</span>
                        <span>·</span>
                        <span>${v.price}</span>
                        <span>·</span>
                        <span>${v.hours}</span>
                      </div>
                      <p class="room-desc">${v.shortNote}</p>
                    </div>
                    <div class="rating-box">
                      <div class="rating-header">
                        <span>Как тебе формат?</span>
                        <strong id="rate-status-${v.id}">${rLabel ? `${r} / 5 · ${rLabel}` : 'Не оценено'}</strong>
                      </div>
                      <div class="rating-scale" data-scale-for="${v.id}">
                        ${renderRatingButtons(v.id, r)}
                      </div>
                    </div>
                  </article>`;
                })
                .join('')
        }
      </section>
    </div>
  `;

  // Bind 3D canvases
  for (const v of venues) {
    const c = document.getElementById(`room-canvas-${v.id}`);
    if (c) stageManager.registerCardCanvas(v.id, c);
  }

  document.getElementById('show-house').onclick = () => {
    state.screen = 'sorting';
    render();
  };
  // Filters & Topbar actions
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      render();
    });
  });

  document.getElementById('edit-calib-btn').addEventListener('click', () => {
    state.screen = 'calib';
    state.calibIndex = 0;
    render();
  });

  document.getElementById('go-result-btn').addEventListener('click', () => {
    state.screen = 'result';
    render();
  });

  // Open room modal
  document.querySelectorAll('[data-open-room]').forEach((btn) => {
    btn.addEventListener('click', () => openRoomModal(btn.dataset.openRoom));
  });

  // Rating scale clicks (in-place DOM update so WebGL canvases don't flicker)
  document.getElementById('rooms-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rate-venue]');
    if (!btn) return;
    const vid = btn.dataset.rateVenue;
    const val = Number(btn.dataset.rateVal);
    applyVenueRating(vid, val);
  });
}

function applyVenueRating(venueId, val) {
  state.ratings[venueId] = val;
  saveState(state);

  const label = RATING_SCALE.find((r) => r.value === val)?.label ?? '';
  const ratedCount = Object.keys(state.ratings).length;

  // Update card if present
  const card = document.querySelector(`[data-card-id="${venueId}"]`);
  if (card) {
    card.classList.add('is-rated');
    const st = document.getElementById(`rate-status-${venueId}`);
    if (st) st.textContent = `${val} / 5 · ${label}`;
    card.querySelectorAll('.rate-btn').forEach((b) => {
      const sel = Number(b.dataset.rateVal) === val;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
  }

  // Update modal scale if open
  const modalScale = document.getElementById('modal-rating-scale');
  if (modalScale && state.activeModalId === venueId) {
    const mst = document.getElementById('modal-rate-status');
    if (mst) mst.textContent = `${val} / 5 · ${label}`;
    modalScale.querySelectorAll('.rate-btn').forEach((b) => {
      const sel = Number(b.dataset.rateVal) === val;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
  }

  const counterEl = document.getElementById('rated-counter');
  if (counterEl) counterEl.textContent = `Оценено: ${ratedCount} / 12`;
  const tabCountEl = document.getElementById('rated-count-tab');
  if (tabCountEl) tabCountEl.textContent = String(ratedCount);
  const goBtn = document.getElementById('go-result-btn');
  if (goBtn) goBtn.disabled = ratedCount === 0;
}

// ---------------------------------------------------------------------------
// Zoomed-In Room Modal
// ---------------------------------------------------------------------------
function openRoomModal(venueId) {
  const sorted = getSortedVenues(state.sliders, state.ratings, state.filter === 'rated' ? 'match' : state.filter);
  const venue = sorted.find((v) => v.id === venueId) || VENUES.find((v) => v.id === venueId);
  if (!venue) return;

  state.activeModalId = venue.id;
  state.modalPreset = 'inside';

  const existing = document.getElementById('room-modal');
  if (existing) existing.remove();

  const matchPct = computeMatch(state.sliders, venue);
  const r = state.ratings[venue.id];
  const rLabel = RATING_SCALE.find((x) => x.value === r)?.label;
  const isVisited = Boolean(state.visited[venue.id]);

  const modal = document.createElement('div');
  modal.id = 'room-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true" aria-label="${venue.name}">
      <div class="modal-stage-col" style="--room-bg:${venue.palette}">
        <div id="modal-3d-mount"></div>
        <div class="modal-hud-top">
          <span class="mono-pill">${matchPct}% совпадение</span>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Закрыть">✕</button>
        </div>
        <div class="modal-hud-bottom">
          <div class="hud-chip-group">
            <button type="button" class="hud-btn is-active" data-preset="inside">Внутри</button>
            <button type="button" class="hud-btn" data-preset="table">За столиком</button>
            <button type="button" class="hud-btn" data-preset="overview">Снаружи</button>
          </div>
          <button type="button" class="hud-btn ${state.snowOn ? 'is-active' : ''}" id="modal-snow-btn">❄️ Снег</button>
        </div>
      </div>

      <div class="modal-info-col">
        <div>
          <span class="mono-pill" style="margin-bottom:8px;">${venue.category}</span>
          <h2 class="modal-title">${venue.name}</h2>
        </div>

        <div class="modal-tags">
          ${venue.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
        </div>

        <div class="modal-facts">
          <div><strong>Адрес:</strong> ${venue.address} (${venue.metro})</div>
          <div><strong>Воскресенье:</strong> ${venue.hours} · <strong>Чек:</strong> ${venue.price}</div>
          <div><a href="${venue.mapUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:500;">Открыть на Яндекс Картах ↗</a></div>
        </div>

        <p class="modal-inside-note">${venue.insideHint}</p>

        <div class="modal-visited-row">
          <button type="button" class="visited-toggle ${isVisited ? 'is-on' : ''}" id="modal-visited-btn">
            ${isVisited ? '✓ Уже был здесь' : '+ Я уже был здесь'}
          </button>
          <span style="font-size:11.5px;color:var(--muted);">Крути комнату или тапни внутрь</span>
        </div>

        <div class="rating-box">
          <div class="rating-header">
            <span>Твоя оценка места</span>
            <strong id="modal-rate-status">${rLabel ? `${r} / 5 · ${rLabel}` : 'Выбери от 1 до 5'}</strong>
          </div>
          <div class="rating-scale" id="modal-rating-scale">
            ${renderRatingButtons(venue.id, r)}
          </div>
        </div>

        <div class="modal-footer-nav">
          <button type="button" class="btn btn-glass btn-sm" id="modal-prev-btn">← Пред.</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-btn" style="width:auto;">Следующая комната →</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  stageManager.openModal(venue.id, document.getElementById('modal-3d-mount'));

  const closeModal = () => {
    stageManager.closeModal();
    state.activeModalId = null;
    modal.remove();
    window.removeEventListener('keydown', onKey);
  };

  const onKey = (e) => {
    if (e.key === 'Escape') closeModal();
  };
  window.addEventListener('keydown', onKey);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);

  modal.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modalPreset = btn.dataset.preset;
      stageManager.setModalPreset(btn.dataset.preset);
      modal.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  document.getElementById('modal-snow-btn').addEventListener('click', (e) => {
    state.snowOn = !state.snowOn;
    stageManager.setSnowVisible(state.snowOn);
    e.currentTarget.classList.toggle('is-active', state.snowOn);
  });

  document.getElementById('modal-visited-btn').addEventListener('click', (e) => {
    state.visited[venue.id] = !state.visited[venue.id];
    saveState(state);
    const on = Boolean(state.visited[venue.id]);
    e.currentTarget.classList.toggle('is-on', on);
    e.currentTarget.textContent = on ? '✓ Уже был здесь' : '+ Я уже был здесь';
  });

  document.getElementById('modal-rating-scale').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rate-venue]');
    if (!btn) return;
    applyVenueRating(venue.id, Number(btn.dataset.rateVal));
  });

  const idx = sorted.findIndex((v) => v.id === venue.id);
  document.getElementById('modal-prev-btn').addEventListener('click', () => {
    const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
    stageManager.closeModal();
    openRoomModal(prev.id);
  });
  document.getElementById('modal-next-btn').addEventListener('click', () => {
    const next = sorted[(idx + 1) % sorted.length];
    stageManager.closeModal();
    openRoomModal(next.id);
  });
}

// ---------------------------------------------------------------------------
// Screen 4 — Final Result & Shared Link Viewer (?res=...)
// ---------------------------------------------------------------------------
function renderResult(isSharedView) {
  const sliders = isSharedView
    ? {
        food: state.sharedPayload.s[0] ?? 3,
        drinks: state.sharedPayload.s[1] ?? 3,
        indoor: state.sharedPayload.s[2] ?? 3,
        lively: state.sharedPayload.s[3] ?? 3,
      }
    : state.sliders;
  const ratings = isSharedView ? state.sharedPayload.r : state.ratings;
  const visitedMap = isSharedView
    ? Object.fromEntries((state.sharedPayload.vis || []).map((id) => [id, true]))
    : state.visited;
  const comment = isSharedView ? state.sharedPayload.c || '' : state.comment;

  const [winner] = distribution(sliders);
  const top3 = getTopVenues(ratings, sliders);
  const topOne = top3[0] || VENUES[0];
  const traits = describeMood(sliders);

  const allRated = VENUES.map((v) => ({
    ...v,
    rating: ratings[v.id] ?? 0,
    match: computeMatch(sliders, v),
  }))
    .filter((v) => v.rating > 0)
    .sort((a, b) => b.rating - a.rating || b.match - a.match);

  const shareUrl = buildShareUrl(ratings, sliders, visitedMap, comment);

  const tgSummaryLines = [
    `Шляпа всё решила. Мой факультет — ${winner.name}! Вот куда я бы пошёл с тобой в воскресенье в 18:00 👇`,
    ...top3.map((v, i) => `${i + 1}. ${v.name} · ${v.rating}/5`),
    comment ? `Комментарий: ${comment}` : null,
    `Полные ответы: ${shareUrl}`,
  ].filter(Boolean);
  const tgLink = `https://t.me/${TG_USERNAME}?text=${encodeURIComponent(tgSummaryLines.join('\n'))}`;

  appEl.innerHTML = `
    <main class="screen screen-top" style="padding-top:24px;">
      <div class="tilt-stage">
        <section class="glass-card result-card" id="result-card">
          <div class="glass-sheen"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
            <span class="mono-pill">${isSharedView ? 'РЕЗУЛЬТАТ РАСПРЕДЕЛЕНИЯ' : 'ВЕРДИКТ ШЛЯПЫ'}</span>
            <span class="mono-pill">ВС 20 ДЕК · 18:00</span>
          </div>

          <h2 class="hero-title" style="margin-bottom:8px;">
            ${isSharedView ? `Выбор Димы: <em>${topOne.name}</em>` : `Мой выбор — <em>${topOne.name}</em>`}
          </h2>
          <p class="hero-copy" style="margin-bottom:14px;">
            ${
              isSharedView
                ? 'Антон, я свою часть сделала. Дальше вы вдвоём.'
                : 'Теперь сообщи Антону. Он почему-то думает, что я сама ему напишу.'
            }
          </p>

          <div class="house-summary result-house" style="--house:${winner.color}">${crest(winner)}<strong>${winner.name} · ${winner.percent}%</strong></div>
          <div class="result-preview-stage" style="--room-bg:${topOne.palette}">
            <canvas id="result-3d-canvas"></canvas>
            <span class="room-match-badge">Лидер · ${topOne.rating}/5</span>
          </div>

          <div class="modal-tags" style="margin-bottom:10px;">
            ${traits.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
          </div>

          <div class="top3-list">
            ${top3
              .map((v, i) => {
                const rObj = RATING_SCALE.find((x) => x.value === v.rating);
                const visBadge = visitedMap[v.id] ? ' · уже был' : '';
                return `
                <div class="top3-item">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span class="top3-rank">${i + 1}</span>
                    <div>
                      <div style="font-weight:600;font-size:15px;">${v.name}</div>
                      <div style="font-size:12px;color:var(--muted);">${v.metro} · ${v.price}${visBadge}</div>
                    </div>
                  </div>
                  <span class="mono-pill">${rObj?.emoji ?? ''} ${v.rating}/5</span>
                </div>`;
              })
              .join('')}
          </div>

          ${
            isSharedView
              ? `${
                  comment
                    ? `<div class="hero-promise hat-note" style="margin-bottom:14px;"><strong>Комментарий:</strong> ${esc(comment)}</div>`
                    : ''
                }
                <details open style="margin-bottom:18px;">
                  <summary style="cursor:pointer;font-weight:600;font-size:13.5px;">Все оценённые места (${allRated.length})</summary>
                  <div class="all-ratings-grid">
                    ${allRated
                      .map((v) => {
                        const rObj = RATING_SCALE.find((x) => x.value === v.rating);
                        return `<div class="all-rating-row">
                          <span>${v.name}${visitedMap[v.id] ? ' (уже был)' : ''}</span>
                          <span class="mono-pill">${rObj?.emoji ?? ''} ${v.rating}/5</span>
                        </div>`;
                      })
                      .join('')}
                  </div>
                </details>
                <div class="result-actions">
                  <button type="button" class="btn btn-primary" id="retake-from-shared">Открыть комнаты и пройти заново</button>
                </div>`
              : `<label style="display:block;font-size:12.5px;font-weight:500;margin-bottom:6px;color:var(--ink-2);">
                  Комментарий Антону (необязательно)
                </label>
                <textarea class="comment-input" id="result-comment" placeholder="Например: хочу именно на Петроградку, или без сладкого...">${esc(comment)}</textarea>
                <div class="result-actions">
                  <a class="btn btn-primary" id="tg-share-btn" href="${tgLink}" target="_blank" rel="noopener">
                    Отправить результат Антону в Telegram ↗
                  </a>
                  <button type="button" class="btn btn-glass" id="copy-link-btn">Скопировать ссылку с ответами</button>
                  <button type="button" class="btn btn-glass btn-sm" id="back-to-rooms">← Вернуться к комнатам</button>
                </div>`
          }
        </section>
      </div>
    </main>
  `;

  attachTilt(document.getElementById('result-card'));
  const resCanvas = document.getElementById('result-3d-canvas');
  stageManager.setResultCanvas(resCanvas, topOne.id);

  if (isSharedView) {
    document.getElementById('retake-from-shared').addEventListener('click', () => {
      window.history.replaceState({}, '', window.location.pathname);
      state.sharedPayload = null;
      state.screen = 'hero';
      render();
    });
    return;
  }

  const commentEl = document.getElementById('result-comment');
  const tgBtn = document.getElementById('tg-share-btn');
  commentEl.addEventListener('input', () => {
    state.comment = commentEl.value;
    saveState(state);
    const updatedUrl = buildShareUrl();
    const lines = [
      `Шляпа всё решила. Мой факультет — ${winner.name}! Вот куда я бы пошёл с тобой в воскресенье в 18:00 👇`,
      ...top3.map((v, i) => `${i + 1}. ${v.name} · ${v.rating}/5`),
      state.comment.trim() ? `Комментарий: ${state.comment.trim()}` : null,
      `Полные ответы: ${updatedUrl}`,
    ].filter(Boolean);
    tgBtn.href = `https://t.me/${TG_USERNAME}?text=${encodeURIComponent(lines.join('\n'))}`;
  });

  document.getElementById('copy-link-btn').addEventListener('click', async () => {
    const link = buildShareUrl();
    try {
      await navigator.clipboard.writeText(link);
      showToast('Ссылка с ответами скопирована');
    } catch {
      window.prompt('Скопируй ссылку:', link);
    }
  });

  document.getElementById('back-to-rooms').addEventListener('click', () => {
    state.screen = 'gallery';
    render();
  });
}

// Boot
initBackgroundSnow();
render();
