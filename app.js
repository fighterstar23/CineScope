(() => {
'use strict';
const M = window.MOVIES, TREND = window.TRENDING, POOL = window.CAST_POOL;
const $ = (s, e = document) => e.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => M.find(m => m.id === +id);

// ---------- watchlist (localStorage) ----------
const KEY = 'cinescope.watchlist';
let wl = [];
try { wl = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { wl = []; }
if (!Array.isArray(wl)) wl = [];
const saveWl = () => { try { localStorage.setItem(KEY, JSON.stringify(wl)); } catch (e) {} };
const has = id => wl.includes(id);

// ---------- generated posters (used as the fallback for any poster URL) ----------
const HUE = { Action: 8, Adventure: 30, Animation: 190, Comedy: 45, Crime: 350, Drama: 265, Family: 160, Fantasy: 285, Horror: 0, Mystery: 220, Romance: 330, 'Sci-Fi': 200, Thriller: 240 };
const hue = m => HUE[m.g[0]];
const cache = {};
function gen(m) {
  if (cache[m.id]) return cache[m.id];
  const h = hue(m), h2 = HUE[m.g[1] || m.g[0]], lines = [];
  let cur = '';
  m.t.split(' ').forEach(w => { if (cur && (cur + ' ' + w).length > 11) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  lines.push(cur);
  const fs = lines.some(l => l.length > 10) ? 30 : 38, lh = fs + 6;
  const txt = lines.map((l, i) => `<text x='26' y='${392 - (lines.length - 1 - i) * lh}' font-family='Georgia,serif' font-weight='700' font-size='${fs}' fill='#f6f1e8'>${esc(l)}</text>`).join('');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 450'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h} 55% 30%)'/><stop offset='1' stop-color='hsl(${h2} 60% 8%)'/></linearGradient><linearGradient id='f' x1='0' y1='0' x2='0' y2='1'><stop offset='.35' stop-opacity='0'/><stop offset='1' stop-opacity='.8'/></linearGradient></defs><rect width='300' height='450' fill='url(#g)'/><circle cx='210' cy='140' r='80' fill='hsl(${h} 80% 60%)' opacity='.3'/><circle cx='210' cy='140' r='42' fill='hsl(${h} 90% 75%)' opacity='.45'/><rect width='300' height='450' fill='url(#f)'/>${txt}<text x='26' y='424' font-family='Arial,sans-serif' font-size='14' fill='#e8b04b'>${m.y}</text></svg>`;
  return (cache[m.id] = 'data:image/svg+xml,' + encodeURIComponent(svg));
}
const img = m => `<img src="${esc(m.p || gen(m))}" data-id="${m.id}" alt="Poster for ${esc(m.t)}" loading="lazy">`;
document.addEventListener('error', e => {
  const t = e.target;
  if (t.tagName === 'IMG' && t.dataset.id) { const u = gen(byId(t.dataset.id)); if (t.src !== u) t.src = u; }
}, true);

// ---------- components ----------
const dur = n => Math.floor(n / 60) + 'h ' + (n % 60) + 'm';
const castOf = m => [0, 1, 2, 3].map(i => POOL[(m.id * 5 + i * 7) % POOL.length]);
const rating = m => `<span class="rt">★ ${m.r.toFixed(1)}<i>Demo</i></span>`;
const wbtn = m => `<button class="wb${has(m.id) ? ' on' : ''}" data-wl="${m.id}" aria-pressed="${has(m.id)}" aria-label="${has(m.id) ? 'Remove ' : 'Add '}${esc(m.t)} ${has(m.id) ? 'from' : 'to'} watchlist">${has(m.id) ? '✓' : '+'}</button>`;
const card = m => `<article class="card"><a class="pl" href="#/movie/${m.id}">${img(m)}${rating(m)}</a>${wbtn(m)}<h3><a href="#/movie/${m.id}">${esc(m.t)}</a></h3><p><span>${m.y}</span><span>${esc(m.g.join(', '))}</span></p></article>`;
const skeleton = n => Array(n).fill('<div class="sk"></div>').join('');

// ---------- views ----------
function vHome() {
  const top = [...M].sort((a, b) => b.r - a.r), f = top[0];
  const counts = {};
  M.forEach(m => m.g.forEach(g => counts[g] = (counts[g] || 0) + 1));
  const gs = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return `<div class="hero" style="--h:${hue(f)}"><div><h1>${esc(f.t)}</h1>
    <div class="meta"><span>${f.y}</span><span>${dur(f.m)}</span><span>${esc(f.g.join(', '))}</span><span>★ ${f.r.toFixed(1)} demo rating</span></div>
    <p class="syn">${esc(f.s)}</p>
    <div class="row"><a class="btn gold" href="#/movie/${f.id}">View details</a><button class="btn" data-wlt="${f.id}">${has(f.id) ? 'Remove from watchlist' : 'Add to watchlist'}</button></div></div>
    <a class="pl" href="#/movie/${f.id}">${img(f)}</a></div>
  <section><h2>Featured this month</h2><div class="picks">${top.slice(1, 4).map(card).join('')}</div></section>
  <section><h2>Trending now</h2><div class="strip">${TREND.map(id => card(byId(id))).join('')}</div></section>
  <section><h2>Popular genres</h2><div class="genres">${gs.map(([g, n]) => `<a class="gt" style="--h:${HUE[g]}" href="#/explore/${encodeURIComponent(g)}"><b>${g}</b><span>${n} titles</span></a>`).join('')}</div></section>`;
}
const st = { q: '', g: 'All', s: 'rating' };
function vExplore() {
  const gs = [...new Set(M.flatMap(m => m.g))].sort();
  return `<h1>Explore</h1><p class="mute">Search the catalogue, filter by genre and sort your way.</p>
  <div class="ctl"><input id="q" type="search" placeholder="Search by title" aria-label="Search by title" value="${esc(st.q)}">
  <select id="g" aria-label="Genre"><option>All</option>${gs.map(g => `<option${st.g === g ? ' selected' : ''}>${g}</option>`).join('')}</select>
  <select id="s" aria-label="Sort by">${[['rating', 'Highest rated'], ['newest', 'Newest first'], ['oldest', 'Oldest first'], ['title', 'Title A to Z']].map(([v, l]) => `<option value="${v}"${st.s === v ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
  <p class="cnt" id="cnt" aria-live="polite">Loading titles…</p><div class="grid" id="grid">${skeleton(10)}</div>`;
}
function fill() {
  const q = st.q.trim().toLowerCase();
  const L = M.filter(m => (st.g === 'All' || m.g.includes(st.g)) && m.t.toLowerCase().includes(q));
  const S = { rating: (a, b) => b.r - a.r, newest: (a, b) => b.y - a.y, oldest: (a, b) => a.y - b.y, title: (a, b) => a.t.localeCompare(b.t) };
  L.sort(S[st.s]);
  $('#cnt').textContent = `${L.length} ${L.length === 1 ? 'title' : 'titles'}`;
  $('#grid').innerHTML = L.length ? L.map(card).join('') : `<div class="empty"><h3>No results${st.q.trim() ? ' for “' + esc(st.q.trim()) + '”' : ''}</h3><p>Check the spelling or try a different genre.</p><button class="btn gold" data-act="reset">Clear search and filters</button></div>`;
}
function vMovie(id) {
  const m = byId(id);
  if (!m) return `<div class="empty"><h3>Movie not found</h3><p>This title is not in the catalogue.</p><a class="btn gold" href="#/explore">Back to Explore</a></div>`;
  document.title = m.t + ' – CineScope';
  const rel = M.filter(x => x.id !== m.id && x.g.some(g => m.g.includes(g))).slice(0, 5);
  return `<a class="back" href="#/explore">← Back to Explore</a>
  <div class="det"><div class="pl">${img(m)}${rating(m)}</div><div><h1>${esc(m.t)}</h1>
  <div class="meta"><span>${m.y}</span><span>${dur(m.m)}</span></div><div class="tags">${m.g.map(g => `<a class="tag" href="#/explore/${encodeURIComponent(g)}">${g}</a>`).join('')}</div>
  <p class="syn">${esc(m.s)}</p><h3>Cast</h3><div class="cast">${castOf(m).map(c => `<span>${c}</span>`).join('')}</div>
  <button class="btn gold" data-wlt="${m.id}">${has(m.id) ? 'Remove from watchlist' : 'Add to watchlist'}</button>
  <p class="note" style="margin-top:18px">The rating, cast and synopsis for this title are fictional demo data.</p></div></div>
  <section><h2>More like this</h2><div class="strip">${rel.map(card).join('')}</div></section>`;
}
function vWatch() {
  const L = wl.map(byId).filter(Boolean);
  return `<div class="row" style="justify-content:space-between;margin-bottom:24px"><div><h1>Your watchlist</h1><p class="mute">${L.length} saved ${L.length === 1 ? 'title' : 'titles'}</p></div>${L.length ? '<button class="btn" data-act="clearwl">Clear watchlist</button>' : ''}</div>
  <div class="grid">${L.length ? L.map(card).join('') : '<div class="empty"><h3>Your watchlist is empty</h3><p>Tap the + on any poster to save it for later.</p><a class="btn gold" href="#/explore">Explore movies</a></div>'}</div>`;
}

// ---------- router ----------
let last = '', timer;
function render() {
  const [p, arg] = (location.hash.slice(2) || '').split('/');
  const route = p || 'home';
  clearTimeout(timer);
  const V = { home: vHome, explore: vExplore, watchlist: vWatch, movie: () => vMovie(arg) };
  document.title = 'CineScope – Discover your next movie';
  if (route === 'explore' && arg && last !== location.hash) st.g = decodeURIComponent(arg);
  $('#app').innerHTML = (V[route] || vHome)();
  if (route === 'explore') {
    if (last !== location.hash) timer = setTimeout(fill, 450); else fill();
  }
  if (route === 'watchlist') document.title = 'Watchlist – CineScope';
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.r === route));
  $('#wc').textContent = wl.length;
  if (last !== location.hash) window.scrollTo(0, 0);
  last = location.hash;
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2000); }
function toggle(id) {
  id = +id; const m = byId(id);
  if (has(id)) { wl = wl.filter(x => x !== id); toast('Removed from watchlist'); } else { wl.push(id); toast('Added to watchlist'); }
  saveWl();
  if (location.hash.startsWith('#/watchlist')) { render(); return; }
  $('#wc').textContent = wl.length;
  document.querySelectorAll(`[data-wl="${id}"]`).forEach(b => {
    const on = has(id); b.classList.toggle('on', on); b.textContent = on ? '✓' : '+'; b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + m.t + (on ? ' from' : ' to') + ' watchlist');
  });
  document.querySelectorAll(`[data-wlt="${id}"]`).forEach(b => b.textContent = has(id) ? 'Remove from watchlist' : 'Add to watchlist');
}

// ---------- events ----------
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wl],[data-wlt],[data-act]');
  if (!b) return;
  if (b.dataset.wl) toggle(b.dataset.wl);
  else if (b.dataset.wlt) toggle(b.dataset.wlt);
  else if (b.dataset.act === 'reset') { st.q = ''; st.g = 'All'; st.s = 'rating'; render(); }
  else if (b.dataset.act === 'clearwl') { if (confirm('Remove every title from your watchlist?')) { wl = []; saveWl(); render(); toast('Watchlist cleared'); } }
});
document.addEventListener('input', e => { if (e.target.id === 'q') { st.q = e.target.value; fill(); } });
document.addEventListener('change', e => {
  if (e.target.id === 'g') { st.g = e.target.value; fill(); }
  if (e.target.id === 's') { st.s = e.target.value; fill(); }
});
window.addEventListener('hashchange', render);
setTimeout(render, 300);
})();
