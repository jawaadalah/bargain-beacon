// Bargain Beacon — wiring: hash routing and the toolbar. The page never
// reloads; a route change re-renders from data.js.

import { renderHome, renderDetail, renderCategory } from './render.js';

const root = document.getElementById('app');

function readState() {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  return {
    q: params.get('q') || '',
    category: params.get('cat') || '',
    store: params.get('store') || '',
    minPct: params.get('min') ? Number(params.get('min')) : 0,
    sort: params.get('sort') || 'best',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category) params.set('cat', state.category);
  if (state.store) params.set('store', state.store);
  if (state.minPct) params.set('min', String(state.minPct));
  if (state.sort && state.sort !== 'best') params.set('sort', state.sort);
  const qs = params.toString();
  location.hash = '#/' + (qs ? '?' + qs : '');
}

function route() {
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  const state = readState();
  if (path.startsWith('#/deal/')) {
    renderDetail(root, decodeURIComponent(path.slice(7)));
  } else if (path.startsWith('#/cat/')) {
    renderCategory(root, decodeURIComponent(path.slice(6)), state);
  } else {
    renderHome(root, state);
  }
  bindToolbar(state);
  window.scrollTo(0, 0);
}

function bindToolbar(state) {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minPct = document.getElementById('minPct');
  const sort = document.getElementById('sort');
  if (!q) return;
  let timer = 0;
  q.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => writeState({ ...readState(), q: q.value }), 250);
  });
  category.addEventListener('change', () => writeState({ ...readState(), category: category.value }));
  store.addEventListener('change', () => writeState({ ...readState(), store: store.value }));
  minPct.addEventListener('change', () => writeState({ ...readState(), minPct: Number(minPct.value) }));
  sort.addEventListener('change', () => writeState({ ...readState(), sort: sort.value }));
}

window.addEventListener('hashchange', route);
route();
