/* bridge-activity/js/app.js
   Shared state management, nav highlighting, toast, progress.
   All mission progress is persisted to localStorage.
*/

// ── STATE ─────────────────────────────────────────────────────
const STATE_KEY = 'bridge_activity_v1';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STATE_KEY)) || defaultState();
  } catch(e) { return defaultState(); }
}
function saveState(s) {
  localStorage.setItem(STATE_KEY, JSON.stringify(s));
}
function defaultState() {
  return {
    missions: [false, false, false, false],  // completed flags
    chosenBridge: null,
    pickedMaterials: [],
    plan: { name:'', type:'', inspo:'', cx:'', cy:'', cz:'', decomp:[] },
    quizScore: 0,
    quizAnswered: 0,
    quizAnswers: []   // array of {qi, oi, correct}
  };
}

const state = loadState();

// ── NAV ───────────────────────────────────────────────────────
function buildNav() {
  const pages = [
    { href:'index.html',    label:'Hub',        num:'⌂' },
    { href:'mission1.html', label:'Bridge Types',num:'1' },
    { href:'mission2.html', label:'Materials',   num:'2' },
    { href:'mission3.html', label:'Design Plan', num:'3' },
    { href:'mission4.html', label:'Quiz',        num:'4' },
  ];
  const nav = document.getElementById('nav-links');
  if (!nav) return;
  const current = location.pathname.split('/').pop() || 'index.html';
  nav.innerHTML = pages.map((p, i) => {
    const done = i > 0 && state.missions[i-1];
    const active = current === p.href || (current === '' && p.href === 'index.html');
    return `<a href="${p.href}" class="nav-link${active?' active':''}${done?' done':''}">
      <span class="nav-badge">${done ? '✓' : p.num}</span>${p.label}
    </a>`;
  }).join('');
}

// ── PROGRESS ──────────────────────────────────────────────────
function updateGlobalProgress() {
  const done = state.missions.filter(Boolean).length;
  const bar  = document.getElementById('progress-fill');
  const cnt  = document.getElementById('progress-count');
  if (bar) bar.style.width = (done / 4 * 100) + '%';
  if (cnt) cnt.textContent = done + ' / 4 missions complete';
}

// ── MISSION COMPLETE ──────────────────────────────────────────
function completeMission(index, nextHref) {
  state.missions[index] = true;
  saveState(state);
  updateGlobalProgress();
  buildNav();

  const banner = document.getElementById('mission-complete');
  if (banner) {
    banner.classList.add('show');
    banner.querySelector('.mc-next')?.setAttribute('href', nextHref || 'index.html');
    banner.scrollIntoView({ behavior:'smooth', block:'center' });
  }
  showToast('Mission ' + (index+1) + ' complete! 🎉');
}

// ── TOAST ──────────────────────────────────────────────────────
function showToast(msg, duration) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id='toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), duration || 2800);
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  updateGlobalProgress();
});
