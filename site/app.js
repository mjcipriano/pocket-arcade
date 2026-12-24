const byId = id => document.getElementById(id);
const frame = document.querySelector('iframe');
let games = [];
let limit = 24;
// Favourites and recently played are remembered on this device.
const shelfKey = 'pocket-arcade.menu';
let shelf = {recent:[], favs:[]};
try {
  const saved = JSON.parse(localStorage.getItem(shelfKey));
  if (Array.isArray(saved?.recent)) shelf.recent = saved.recent.filter(id => typeof id === 'string').slice(0,12);
  if (Array.isArray(saved?.favs)) shelf.favs = saved.favs.filter(id => typeof id === 'string');
} catch {}
function keep() { try { localStorage.setItem(shelfKey, JSON.stringify(shelf)); } catch {} }
// Each game may leave a short progress note for its card.
function badge(id) { try { return localStorage.getItem('pocket-arcade.badge.' + id) || ''; } catch { return ''; } }
function rank(g) {
  const fav = shelf.favs.includes(g.id) ? 0 : 1, seen = shelf.recent.indexOf(g.id);
  return [fav, seen < 0 ? 99 : seen];
}
function node(tag, value, className) {
  const el = document.createElement(tag);
  el.textContent = value;
  if (className) el.className = className;
  return el;
}
function renderMenu() {
  const term = byId('search').value.trim().toLowerCase();
  const matches = games.filter(g => [g.title,g.genre,g.description].join(' ').toLowerCase().includes(term))
    .map((g,i) => ({g,i,r:rank(g)})).sort((a,b) => a.r[0]-b.r[0] || a.r[1]-b.r[1] || a.i-b.i).map(x => x.g);
  const cards = matches.slice(0,limit).map(g => {
    const wrap = node('div','','card');
    const link = node('a','','open');
    link.href = '#play/' + g.id;
    const art = node('div',g.mark,'art');
    art.style.setProperty('--ink',g.color);
    art.setAttribute('aria-hidden','true');
    if (g.cover) {
      const cover = new Image();
      cover.alt = '';
      // The mark stays underneath until the picture arrives, and if it never does.
      cover.onerror = () => cover.remove();
      cover.src = './games/' + g.id + '/' + g.cover;
      art.append(cover);
    }
    const info = node('div','','info');
    info.append(node('small',g.genre),node('h2',g.title),node('p',g.description));
    const note = badge(g.id), last = shelf.recent[0] === g.id;
    if (note || last) {
      const chips = node('div','','chips');
      if (last) chips.append(node('span','Last played','chip recent'));
      if (note) chips.append(node('span',note,'chip'));
      info.append(chips);
    }
    link.append(art,info);
    const fav = shelf.favs.includes(g.id);
    const star = node('button',fav ? '★' : '☆','fav');
    star.type = 'button';
    star.setAttribute('aria-pressed',fav);
    star.setAttribute('aria-label',(fav ? 'Remove ' : 'Add ') + g.title + (fav ? ' from' : ' to') + ' favourites');
    star.onclick = () => {
      shelf.favs = fav ? shelf.favs.filter(id => id !== g.id) : [...shelf.favs,g.id];
      keep(); renderMenu();
      document.querySelector('.fav[data-id="' + g.id + '"]')?.focus();
    };
    star.dataset.id = g.id;
    wrap.append(link,star);
    return wrap;
  });
  byId('cards').replaceChildren(...cards);
  byId('tip').hidden = shelf.recent.length > 0 || !!term;
  byId('more').hidden = matches.length <= limit;
  byId('empty').hidden = !!matches.length;
}
function route() {
  const game = games.find(g => location.hash === '#play/' + g.id);
  byId('error').textContent = location.hash && !game ? 'Game unavailable. Choose another below.' : '';
  if (game) { shelf.recent = [game.id,...shelf.recent.filter(id => id !== game.id)].slice(0,12); keep(); }
  else renderMenu();
  byId('library').hidden = !!game;
  byId('player').hidden = !game;
  document.body.classList.toggle('playing', Boolean(game));
  frame.src = game ? './games/' + game.id + '/index.html?launch=' + Date.now() : 'about:blank';
  byId('title').textContent = game?.title || '';
  frame.title = game?.title || 'Active game';
  document.title = game ? game.title + ' · Pocket Arcade' : 'Pocket Arcade';
  window.scrollTo(0,0);
}
byId('search').oninput = () => { limit = 24; renderMenu(); };
byId('more').onclick = () => { limit += 24; renderMenu(); };
try {
  const response = await fetch('./catalog.json?launch=' + Date.now(), {cache:'no-store'});
  if (!response.ok) throw Error();
  games = await response.json();
  renderMenu();
  route();
  window.addEventListener('hashchange',route);
} catch {
  byId('error').textContent = 'Could not load the game library. Refresh to try again.';
}
// Offer installation where the browser supports it.
let installPrompt;
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; byId('install').hidden = false; });
window.addEventListener('appinstalled', () => { byId('install').hidden = true; });
byId('install').onclick = async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice.catch(() => {}); installPrompt = null; byId('install').hidden = true; };
