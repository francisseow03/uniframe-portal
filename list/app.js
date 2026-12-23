import { fitColumns, fillDefaultView, sideOf } from './columns.js?v=r8';
import { PAGES, EXTRA, DOT, TODAY } from './data.js?v=r8';

const PER = 12;
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- icons ---------- */
const svg = (d, s = 18, extra = '') => `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" fill="none" aria-hidden="true"${extra}><path d="${d}" fill="currentColor"/></svg>`;
const I = {
  search: svg('M10.1 3.1H3.1V10.1H7.4C8.89 10.1 10.1 8.89 10.1 7.4V3.1ZM11.1 7.4C11.1 8.24 10.82 9.02 10.35 9.64L13.95 13.25L13.25 13.95L9.64 10.35C9.02 10.82 8.24 11.1 7.4 11.1H2.1V2.1H11.1V7.4Z', 16),
  folder: svg('M5.85 3.71C7.09 3.71 8.12 4.58 8.37 5.74H16.09V14.29H1.91V3.71H5.85ZM3.04 13.16H14.96V6.86H7.31V6.3C7.31 5.49 6.66 4.84 5.85 4.84H3.04V13.16Z'),
  org: svg('M13.1624 6.07498C13.1624 4.39754 11.8023 3.03748 10.1249 3.03748H4.8374V14.9625H8.4374V12.6H9.5624V14.9625H13.1624V6.07498ZM7.91973 8.88748V10.0125H6.48008V8.88748H7.91973ZM11.5197 8.88748V10.0125H10.0801V8.88748H11.5197ZM7.91973 5.73748V6.86248H6.48008V5.73748H7.91973ZM14.2874 16.0875H3.7124V1.91248H10.1249C12.4237 1.91248 14.2874 3.77622 14.2874 6.07498V16.0875Z'),
  cols: svg('M14.5125 3.48755H11.5875V14.466C13.2459 14.1969 14.5125 12.7593 14.5125 11.025V3.48755ZM7.53755 14.5125H10.4625V3.48755H7.53755V14.5125ZM3.48755 14.5125H6.41255V3.48755H3.48755V14.5125ZM15.6375 11.025C15.6375 13.5722 13.5722 15.6375 11.025 15.6375H2.36255V2.36255H15.6375V11.025Z'),
  box: svg('M14.5125 7.53755H11.1375V10.6875H6.86255V7.53755H3.48755V14.5125H11.025C12.9509 14.5125 14.5125 12.9509 14.5125 11.025V7.53755ZM7.98755 9.56255H10.0125V7.53755H7.98755V9.56255ZM3.48755 6.41255H14.5125V3.48755H3.48755V6.41255ZM15.6375 11.025C15.6375 13.5722 13.5722 15.6375 11.025 15.6375H2.36255V2.36255H15.6375V11.025Z'),
  mail: svg('M14.9626 6.27629L9.0001 10.5944L3.0376 6.27629V13.1625H11.9251C13.6025 13.1625 14.9626 11.8025 14.9626 10.125V6.27629ZM3.0376 4.88762L9.0001 9.20569L14.9626 4.88762V4.83752H3.0376V4.88762ZM16.0876 10.125C16.0876 12.4238 14.2239 14.2875 11.9251 14.2875H1.9126V3.71252H16.0876V10.125Z'),
  set: svg('M8.88745 9.87751V11.5879H15.3V12.7129H8.8769C8.77554 13.6734 7.9623 14.4223 6.97495 14.4223H4.38745V12.7129H2.69995V11.5879H4.38745V9.87751H8.88745ZM5.51245 13.2973H6.97495C7.40949 13.2973 7.76245 12.9444 7.76245 12.5098V11.0025H5.51245V13.2973ZM13.6125 3.57751V5.28787H15.3V6.41287H13.6019C13.5005 7.37345 12.6873 8.12234 11.7 8.12234H9.11245V6.41287H2.69995V5.28787H9.11245V3.57751H13.6125ZM10.2375 6.99734H11.7C12.1345 6.99734 12.4875 6.64438 12.4875 6.20984V4.70251H10.2375V6.99734Z'),
  filter: svg('M9.6 11.1V12.1H6.4V11.1H9.6ZM11.6 7.5V8.5H4.4V7.5H11.6ZM13.6 3.9V4.9H2.4V3.9H13.6Z', 16),
  left: svg('M10.35 4.35L6.71 8L10.35 11.65L9.65 12.35L5.29 8L9.65 3.65L10.35 4.35Z', 16),
  right: svg('M10.35 7.65L10.71 8L6.35 12.35L5.65 11.65L9.29 8L5.65 4.35L6.35 3.65L10.35 7.65Z', 16),
  menu: svg('M2 3.25H14V4.75H2ZM2 7.25H14V8.75H2ZM2 11.25H14V12.75H2Z', 16),
  logo: svg('M0 0H11.52V5.76H5.76V26.24H21.76C22.95 26.24 24.09 25.77 24.93 24.93C25.77 24.09 26.24 22.95 26.24 21.76V5.76H20.48V0H32V21.76C32 24.48 30.92 27.08 29 29C27.08 30.92 24.48 32 21.76 32H0V0Z', 32),
};
const arrow = (dir) => `<svg class="arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="${dir > 0 ? 'M3 7.5 6 4.5l3 3' : 'M3 4.5 6 7.5l3-3'}" stroke="currentColor" stroke-width="1.5"/></svg>`;

/* ---------- state ---------- */
const START = { tab: 0, tile: -1, q: '', sort: null, page: 1, status: [], party: [], who: '', long: false, group: '', rec: null };
let S = { p: 'quotes', ...structuredClone(START) };
// ?numbers=right in the link opens the older version with numbers on the right.
const NUMBER = ['quantity', 'money', 'percent', 'days'];
const TEST0 = { side: new URLSearchParams(location.search).get('numbers') === 'right' ? 'right' : 'left', count: 0, names: 'normal', numbers: 'normal', state: 'filled', width: 0, gaps: false, open: true };
let T = { ...TEST0 };
const COLS = {}; // columns picked by hand, for each page, until saved
let popup = '', partyQ = '', menuOpen = false, flash = null, last = null, shownKeys = [];
const P = () => PAGES[S.p];

const saved = {
  key: (p) => `uf-list-view-${p}`,
  get(p) { try { return JSON.parse(localStorage.getItem(this.key(p))); } catch { return null; } },
  set(p, v) { try { v ? localStorage.setItem(this.key(p), JSON.stringify(v)) : localStorage.removeItem(this.key(p)); } catch { /* private window */ } },
};

function toHash() {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(S)) {
    if (k === 'p' || k === 'rec' || JSON.stringify(v) === JSON.stringify(START[k])) continue;
    u.set(k, k === 'sort' ? `${v[0]}.${v[1]}` : Array.isArray(v) ? v.join('|') : v);
  }
  const s = u.toString();
  return `#${S.p}${S.rec !== null ? `/${encodeURIComponent(S.rec)}` : ''}${s ? `?${s}` : ''}`;
}
function fromHash() {
  const [path, qs = ''] = location.hash.slice(1).split('?');
  const [p, rec] = path.split('/');
  const u = new URLSearchParams(qs), n = { p: PAGES[p] ? p : 'quotes', ...structuredClone(START) }, pg = PAGES[n.p];
  const whole = (k, min, max) => { const x = parseInt(u.get(k), 10); return x >= min && x <= max ? x : START[k]; };
  n.tab = whole('tab', 0, (pg.tabs?.length ?? 1) - 1);
  n.tile = whole('tile', -1, (pg.tiles?.length ?? 0) - 1);
  n.page = whole('page', 1, 9999);
  n.q = u.get('q') ?? ''; n.who = u.get('who') ?? ''; n.long = u.get('long') === 'true';
  if (['status', pg.party ?? 'customer'].includes(u.get('group'))) n.group = u.get('group');
  for (const k of ['status', 'party']) if (u.get(k)) n[k] = u.get(k).split('|');
  const m = (u.get('sort') ?? '').match(/^(\w+)\.(-?1)$/);
  if (m && [...pg.cols, ...EXTRA].some((c) => c.key === m[1])) n.sort = [m[1], +m[2]];
  if (rec && pg.rows[+rec]) n.rec = +rec;
  S = n;
}
function go(change, { replace = false, keepPage = false } = {}) {
  Object.assign(S, change);
  if (!keepPage && !('page' in change) && !('rec' in change)) S.page = 1;
  const h = toHash();
  if (h !== location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', h);
  render();
}

/* ---------- values ---------- */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (n) => { const d = new Date(TODAY); d.setDate(d.getDate() + n); return `${d.getDate()} ${MON[d.getMonth()]}`; };
const money = (n) => (n < 0 ? '−' : '') + '€' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const big = () => (T.numbers === 'huge' ? 1000 : 1);
const LONG = ' with a very long name that keeps going, building C';
function text(col, r) {
  const v = r[col.key];
  if (v === null || v === undefined || v === '') return '—';
  switch (col.kind) {
    case 'money': return money(v * big());
    case 'percent': return `${v}%`;
    case 'days': return v === 1 ? '1 day' : `${v} days`;
    case 'date': return day(v);
    case 'week': return `Week ${v}`;
    case 'progress': return `${v[0]} of ${v[1]}`;
    case 'quantity': return `${(v[0] * big()).toLocaleString('en-US')} ${v[1]}`.trim();
    case 'name': return T.names === 'long' ? v + LONG : v;
    default: return String(v);
  }
}
function cellHtml(col, r) {
  const t = text(col, r);
  if (col.kind === 'status' && t !== '—') return `<span class="status"><i class="${DOT[t] ?? 'grey'}"></i>${esc(t)}</span>`;
  if (col.kind === 'action' && t !== '—') return `<button class="link" data-do="action">${esc(t)}</button>`;
  if (col.kind === 'quantity' && t !== '—') { const [n, u] = t.split(' '); return u ? `${n}<span class="unit">${esc(u)}</span>` : n; }
  return esc(t);
}
const sortVal = (col, r) => { const v = r[col.key]; return Array.isArray(v) ? (col.kind === 'progress' ? v[0] / v[1] : v[0]) : v; };

/* ---------- rows ---------- */
const party = () => P().party ?? 'customer';
const allCols = () => { const own = P().cols, act = own.filter((c) => c.kind === 'action'); return [...own.filter((c) => c.kind !== 'action'), ...EXTRA, ...act]; };
const inTab = (r, i) => { const p = P(); return !p.tabs || (p.tabTest ? p.tabTest[i](r) : r.tab === i); };
const tabRows = () => P().rows.filter((r) => inTab(r, S.tab) && (S.tile < 0 || P().tiles[S.tile][1](r)));
// First click on a head: numbers show the highest first. Margin on Quotes shows the lowest first.
const firstDir = (key) => {
  const c = [...P().cols, ...EXTRA].find((x) => x.key === key);
  return c && NUMBER.includes(c.kind) && !(S.p === 'quotes' && c.label === 'Margin') ? -1 : 1;
};
const activeSort = () => S.sort ?? P().sort;
function rowsNow() {
  const p = P(), q = S.q.trim().toLowerCase(), cols = p.cols;
  let rows = tabRows();
  if (q) rows = rows.filter((r) => cols.some((c) => text(c, r).toLowerCase().includes(q)));
  if (S.status.length) rows = rows.filter((r) => S.status.includes(r.status));
  if (S.party.length) rows = rows.filter((r) => S.party.includes(r[party()]));
  if (S.who) rows = rows.filter((r) => r[p.who] === S.who);
  if (S.long) rows = rows.filter((r) => r[p.long] > 7);
  const [k, dir] = activeSort(), col = allCols().find((c) => c.key === k);
  const cmp = (a, b) => {
    const x = sortVal(col, a), y = sortVal(col, b);
    if (x === null || y === null || x === undefined || y === undefined) return (x === null || x === undefined ? 1 : 0) - (y === null || y === undefined ? 1 : 0);
    return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'en', { numeric: true })) * dir;
  };
  rows = [...rows].sort(cmp);
  if (S.group) rows.sort((a, b) => String(a[S.group]).localeCompare(String(b[S.group])));
  return rows;
}
const filterCount = () => S.status.length + S.party.length + (S.who ? 1 : 0) + (S.long ? 1 : 0);

/* ---------- pieces ---------- */
const NAV = [['projects'], ['Sales', 'requests', 'quotes', 'orders', 'delivery', 'invoices'], ['Purchasing', 'porders', 'prequests', 'deliveries']];
function menuHtml() {
  const item = (k, sub) => `<button class="nav${sub ? ' sub' : ''}${k === S.p ? ' on' : ''}" data-nav="${k}" id="nav-${k}"${k === S.p ? ' aria-current="page"' : ''}>${sub ? '' : I[PAGES[k].icon]}<span>${PAGES[k].title}</span><i class="${PAGES[k].flag}"></i></button>`;
  const other = (icon, label) => `<button class="nav" data-do="outside" data-label="${label}">${I[icon]}<span>${label}</span></button>`;
  return `<nav class="menu" aria-label="Menu"><div class="logo">${I.logo}<b>Uniframe<br>Systems</b></div>
    <button class="find" data-do="find">${I.search}<span>Search</span></button>
    ${NAV.map((g) => (g.length === 1 ? item(g[0]) : `<h2>${g[0]}</h2>${g.slice(1).map((k) => item(k, true)).join('')}`)).join('')}
    <div class="sp"></div>${other('org', 'Customers & suppliers')}${other('cols', 'Catalogue')}${other('box', 'Stock')}${other('mail', 'Inbox')}
    <div class="fill"></div><p><b class="flag Test">Test</b>Feedback welcome</p><p><b class="flag Build">Build</b>Not everything works yet</p>${other('set', 'Settings')}</nav>`;
}
function topHtml(blank) {
  const p = P();
  if (T.state === 'empty' || !p.rows.length) return '';
  if (p.tabs) return `<div class="tabs" role="tablist" aria-label="${p.title}">${p.tabs.map((t, i) => `<button role="tab" id="tab-${i}" data-tab="${i}" aria-selected="${i === S.tab}">${t}${blank ? '' : ` ${p.rows.filter((r) => inTab(r, i)).length}`}</button>`).join('')}</div>`;
  if (p.tiles) return `<div class="tiles">${p.tiles.map(([label, f, sum, red], i) => { const rs = p.rows.filter(f); const v = sum ? money(rs.reduce((a, r) => a + (r[sum] ?? 0), 0) * big()) : rs.length; return `<button class="tile" id="tile-${i}" data-tile="${i}" aria-pressed="${i === S.tile}"><span>${label}</span><b class="${red && rs.length ? 'red' : ''}">${blank ? '<i class="bar"></i>' : v}</b></button>`; }).join('')}</div>`;
  return '';
}
function toolHtml() {
  const n = filterCount();
  const chips = [...S.status.map((v) => ['status', v, `Status: ${v}`]), ...S.party.map((v) => ['party', v, `${party() === 'supplier' ? 'Supplier' : 'Customer'}: ${v}`]), ...(S.who ? [['who', '', `Person: ${S.who}`]] : []), ...(S.long ? [['long', '', 'Waiting longer than 7 days']] : [])];
  return `<div class="toolwrap"><div class="tool"><label class="search">${I.search}<input id="q" type="search" value="${esc(S.q)}" placeholder="Search ${P().many}..." aria-label="Search ${P().many}" autocomplete="off"></label>
    <div class="btns"><button class="btn${n ? ' has' : ''}${popup === 'filter' ? ' open' : ''}" id="bfilter" data-pop="filter" aria-expanded="${popup === 'filter'}">${I.filter}Filter${n ? ` (${n})` : ''}</button><button class="btn${popup === 'view' ? ' open' : ''}" id="bview" data-pop="view" aria-expanded="${popup === 'view'}">${I.cols}View</button></div></div>
    <div id="pop"></div>
    ${chips.length ? `<div class="chips">${chips.map(([k, v, l]) => `<button class="chip" data-chip="${k}" data-v="${esc(v)}" aria-label="Remove ${esc(l)}">${esc(l)}<span aria-hidden="true">×</span></button>`).join('')}<button class="link" data-do="clearfilters">Clear filters</button></div>` : ''}</div>`;
}
const check = (id, on, label, attrs, count = '') => `<label class="check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} ${attrs}><span>${esc(label)}</span>${count === '' ? '' : `<em>${count}</em>`}</label>`;
const options = (list, v) => list.map(([k, l]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(l)}</option>`).join('');
const tally = (rows, k) => { const m = new Map(); rows.forEach((r) => m.set(r[k], (m.get(r[k]) ?? 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]); };
function popHtml() {
  const p = P();
  if (popup === 'filter') {
    const rows = tabRows(), st = tally(rows, 'status'), pt = tally(rows, party()), word = party() === 'supplier' ? 'supplier' : 'customer';
    S.status.forEach((s) => st.some((x) => x[0] === s) || st.push([s, 0]));
    S.party.forEach((s) => pt.some((x) => x[0] === s) || pt.push([s, 0]));
    const f = partyQ.trim().toLowerCase(), on = pt.filter((x) => S.party.includes(x[0])), off = pt.filter((x) => !S.party.includes(x[0]) && x[0].toLowerCase().includes(f));
    const list = f ? off : off.slice(0, 3), more = off.length - list.length;
    return `<div class="pop filter" role="dialog" aria-label="Filter"><header><h3>Filter</h3><button class="link" data-do="clearfilters">Clear all</button></header>
      <section><h4>Status</h4>${st.map(([s, n], i) => check(`fs${i}`, S.status.includes(s), s, `data-f="status" value="${esc(s)}"`, n)).join('')}</section>
      <section><h4>${word === 'supplier' ? 'Supplier' : 'Customer'}</h4>${on.map(([s, n]) => check(`fp-${esc(s)}`, true, s, `data-f="party" value="${esc(s)}"`, n)).join('')}
      <label class="search in">${I.search}<input id="pq" type="search" value="${esc(partyQ)}" placeholder="Search ${pt.length} ${word}s" aria-label="Search ${word}s"></label>
      ${list.map(([s, n]) => check(`fp-${esc(s)}`, false, s, `data-f="party" value="${esc(s)}"`, n)).join('')}
      ${more > 0 ? `<small>${more} more ${word}${more > 1 ? 's' : ''}. Type to search all of them.</small>` : f && !off.length ? `<small>No ${word} with "${esc(partyQ)}"</small>` : ''}</section>
      ${p.who ? `<section><h4>${p.cols.find((c) => c.key === p.who).label}</h4><select id="who" data-f="who">${options([['', 'Everyone'], ...tally(rows, p.who).map(([k]) => [k, k]).sort()], S.who)}</select></section>` : ''}
      ${p.long ? `<section>${check('long', S.long, 'Only waiting longer than 7 days', 'data-f="long"')}</section>` : ''}
      <footer><button class="btn main" data-do="closepop">Show ${rowsNow().length} ${rowsNow().length === 1 ? p.one : p.many}</button></footer></div>`;
  }
  if (popup === 'view') {
    const list = allCols().filter((c) => p.cols.includes(c) || shownKeys.includes(c.key)), [k, d] = activeSort();
    return `<div class="pop view" role="dialog" aria-label="View"><header><h3>View</h3><button class="link" data-do="restore">Restore default</button></header>
      <section><h4>Columns</h4>${list.map((c) => check(`vc-${c.key}`, shownKeys.includes(c.key), c.label, `data-col="${c.key}" ${shownKeys.length === 1 && shownKeys[0] === c.key ? 'disabled' : ''}`)).join('')}</section>
      <section><h4>Group by</h4><select id="group">${options([['', "Don't group"], ['status', p.cols.find((c) => c.key === 'status').label], [party(), party() === 'supplier' ? 'Supplier' : 'Customer']], S.group)}</select>
      <h4>Sort by</h4><select id="sort">${options(list.flatMap((c) => [[`${c.key}.1`, `${c.label}, up`], [`${c.key}.-1`, `${c.label}, down`]]), `${k}.${d}`)}</select></section>
      <footer><button class="btn main" data-do="save">Save as my view</button></footer></div>`;
  }
  return '';
}
function footHtml(n) {
  const pages = Math.max(1, Math.ceil(n / PER)), p = P();
  const tab = p.tabs && !p.tabTest ? `${p.tabs[S.tab].toLowerCase()} ` : '';
  if (!n) return '';
  const word = n === 1 ? p.one : p.many;
  if (pages === 1) return `<div class="foot"><span aria-live="polite">${n} ${tab}${word}</span></div>`;
  const near = [...new Set([1, S.page - 1, S.page, S.page + 1, pages].filter((x) => x >= 1 && x <= pages))];
  if (pages <= 5) near.splice(0, near.length, ...Array.from({ length: pages }, (_, i) => i + 1));
  let prev = 0;
  const btn = near.map((x) => { const dots = x - prev > 1 ? '<span class="dots">…</span>' : ''; prev = x; return `${dots}<button class="pg" id="pg-${x}" data-page="${x}" aria-label="Page ${x}"${x === S.page ? ' aria-current="page"' : ''}>${x}</button>`; }).join('');
  return `<div class="foot"><span aria-live="polite">${(S.page - 1) * PER + 1}–${Math.min(n, S.page * PER)} of ${n} ${tab}${word}</span><div class="pages"><button class="pg" id="pg-prev" data-page="${S.page - 1}" aria-label="Previous page"${S.page === 1 ? ' disabled' : ''}>${I.left}</button>${btn}<button class="pg" id="pg-next" data-page="${S.page + 1}" aria-label="Next page"${S.page === pages ? ' disabled' : ''}>${I.right}</button></div></div>`;
}

/* ---------- table ---------- */
function measure(cols, rows) {
  const box = document.createElement('div');
  box.className = 'table measure';
  box.innerHTML = cols.map((c) => `<div><span class="cell h">${esc(c.label)}</span>${rows.map((r) => `<span class="cell${c.strong ? ' strong' : ''}">${cellHtml(c, r)}</span>`).join('')}</div>`).join('');
  $('#list').append(box);
  const w = [...box.children].map((d) => Math.ceil(Math.max(...[...d.children].map((s) => s.getBoundingClientRect().width))));
  box.remove();
  return cols.map((c, i) => ({ ...c, width: w[i] }));
}
function chooseCols(all, inner) {
  const own = P().cols.map((c) => c.key), by = (keys) => all.filter((c) => keys.includes(c.key));
  if (T.count) {
    const act = all.filter((c) => c.kind === 'action').map((c) => c.key);
    const order = [...P().cols.filter((c) => !c.off).map((c) => c.key), ...P().cols.filter((c) => c.off).map((c) => c.key), ...EXTRA.map((c) => c.key)];
    if (act.length && T.count < order.indexOf(act[0]) + 1) order.splice(order.indexOf(act[0]), 1);
    return by(order.slice(0, T.count));
  }
  if (COLS[S.p]) return by(COLS[S.p]);
  const mine = saved.get(S.p);
  if (mine?.cols) return by(mine.cols.filter((k) => own.includes(k) || EXTRA.some((e) => e.key === k)));
  const off = P().cols.filter((c) => c.off).map((c) => c.key), start = P().cols.filter((c) => !c.off).map((c) => c.key);
  return by(fillDefaultView(by(start), off.map((k) => all.find((c) => c.key === k)), inner).map((c) => c.key));
}
function drawTable(keepScroll) {
  const list = $('#list'); if (!list) return;
  const p = P(), rows = rowsNow(), pages = Math.max(1, Math.ceil(rows.length / PER));
  if (S.page > pages) { S.page = pages; history.replaceState(null, '', toHash()); }
  const now = rows.slice((S.page - 1) * PER, S.page * PER);
  const sx = keepScroll ? $('.table', list)?.scrollLeft ?? 0 : 0;
  list.innerHTML = '';
  $('#footer').innerHTML = '';
  const width = list.clientWidth, inner = width - 34;
  const cols = chooseCols(measure(allCols(), now), inner);
  shownKeys = cols.map((c) => c.key);
  const fit = fitColumns(cols, inner);
  last = { fit, n: cols.length, inner };
  const state = T.state === 'filled' && !p.rows.length ? 'empty' : T.state;
  if (state === 'empty') { list.innerHTML = `<div class="table"><div class="msg"><b>No ${p.many} yet</b><span>${p.add ? `Press ${p.add.slice(2)} to make the first one.` : 'They show up here after you order something.'}</span></div></div>`; return; }

  const [sk, sd] = activeSort();
  const cls = (c) => `cell${sideOf(c.kind) === 'right' || (T.side === 'right' && NUMBER.includes(c.kind)) ? ' amount' : ''}${c.strong ? ' strong' : ''}`;
  const st = (i) => `style="flex-basis:${fit.widths[i]}px"`;
  const head = `<div class="row head" role="row">${cols.map((c, i) => `<div class="${cls(c)}" ${st(i)} role="columnheader" aria-sort="${c.key === sk ? (sd > 0 ? 'ascending' : 'descending') : 'none'}"><button data-sort="${c.key}" id="h-${c.key}">${esc(c.label)}${c.key === sk ? arrow(sd) : ''}</button></div>`).join('')}</div>`;
  const line = (r) => { const id = p.rows.indexOf(r); return `<div class="row${flash === r ? ' flash' : ''}" role="row" tabindex="0" id="r-${id}" data-row="${id}">${cols.map((c, i) => `<div class="${cls(c)}" ${st(i)} role="cell">${cellHtml(c, r)}</div>`).join('')}</div>`; };
  let body = '', msg = '';
  if (state === 'loading') body = Array.from({ length: PER }, () => `<div class="row load">${cols.map((c, i) => `<div class="cell" ${st(i)}><i class="bar"></i></div>`).join('')}</div>`).join('');
  else if (state === 'error') msg = `<div class="msg"><b>The ${p.many} could not be loaded</b><span>Nothing is lost. Check your internet and try again.</span><button class="btn" data-do="retry">Try again</button></div>`;
  else if (!rows.length) {
    const q = S.q.trim(), f = filterCount();
    msg = `<div class="msg"><b>No ${p.many} ${q ? `with "${esc(q)}"` : 'here'}</b><span>${q ? 'Try another word' : 'Nothing matches'}${f ? ', or clear the filters' : ''}.</span>${q ? '<button class="btn" data-do="clearsearch">Clear search</button>' : f ? '<button class="btn" data-do="clearfilters">Clear filters</button>' : ''}</div>`;
  } else {
    let g = null;
    for (const r of now) {
      if (S.group && r[S.group] !== g) { g = r[S.group]; body += `<div class="group" role="row"><span role="cell"><b>${esc(g)}</b> ${rows.filter((x) => x[S.group] === g).length}</span></div>`; }
      body += line(r);
    }
  }
  let strips = '';
  if (T.gaps && !msg) { let x = 16; strips = cols.slice(1).map((_, i) => { x += fit.widths[i]; const s = `<i class="strip" style="left:${x}px;width:${fit.gap}px"><em>${Math.round(fit.gap)}</em></i>`; x += fit.gap; return s; }).join(''); }
  list.innerHTML = `<div class="table${fit.state === 'scroll' ? ' scrolls' : ''}" role="table" aria-label="${p.title}"${state === 'loading' ? ' aria-busy="true"' : ''} style="${fit.width ? `max-width:${fit.width + 2}px` : ''}"><div class="inner" style="--gap:${Math.floor(fit.gap)}px">${head}${body}${strips}</div>${msg}</div>`;
  const tb = $('.table', list); tb.scrollLeft = sx;
  tb.querySelectorAll('.row:not(.head):not(.load) .cell').forEach((c) => { if (c.scrollWidth > c.clientWidth + 1) c.dataset.full = c.textContent; });
  if (state === 'filled') $('#footer').innerHTML = footHtml(rows.length);
}

/* ---------- record ---------- */
function recordHtml() {
  const p = P(), r = p.rows[S.rec];
  return `<button class="link back" data-do="back">Back to ${p.many}</button><div class="title"><h1 tabindex="-1">${esc(text(p.cols.find((c) => c.key === 'id'), r))}</h1></div>
    <dl class="rec">${p.cols.filter((c) => c.kind !== 'action').map((c) => `<div><dt>${c.label}</dt><dd>${c.kind === 'status' ? cellHtml(c, r) : esc(text(c, r))}</dd></div>`).join('')}</dl>
    <p class="note">This is not the detail page design. It is here to test opening a row and going back.</p>`;
}

/* ---------- test bar ---------- */
const LABEL = { fits: 'everything fits', few: 'few columns, wider gaps', narrow: 'very few, table narrower', cut: 'long names cut', scroll: 'table scrolls sideways' };
function testHtml() {
  if (!T.open) return `<button class="show" data-do="testbar">Show test bar</button>`;
  const seg = (k, list) => `<select id="t-${k}" data-t="${k}">${options(list, String(T[k]))}</select>`;
  return `<label>Columns<input type="range" id="t-count" min="1" max="16" value="${T.count || last?.n || 8}"><output>${last?.n ?? ''}</output></label>
    <label>Screen${seg('width', [['0', 'My screen'], ['1440', '1440'], ['1280', '1280'], ['1024', '1024'], ['768', '768'], ['375', '375 phone']])}</label>
    <label>Names${seg('names', [['normal', 'Normal'], ['long', 'Very long']])}</label>
    <label>Numbers${seg('numbers', [['normal', 'Normal'], ['huge', 'Very big']])}</label>
    <label>Align numbers${seg('side', [['left', 'Left'], ['right', 'Right']])}</label>
    <label>State${seg('state', [['filled', 'Filled'], ['loading', 'Loading'], ['empty', 'Nothing yet'], ['error', 'Could not load']])}</label>
    <label class="tick"><input type="checkbox" id="t-gaps" ${T.gaps ? 'checked' : ''}>Show gaps</label>
    <span class="res">${last && T.state !== 'empty' ? (last.n === 1 ? '1 column' : `Gap ${Math.round(last.fit.gap)} px, ${LABEL[last.fit.state]}`) : ''}</span>
    <button data-do="reset">Reset</button><button data-do="testbar">Hide</button>`;
}
const drawTest = () => { const a = document.activeElement?.id; $('#test').innerHTML = testHtml(); if (a?.startsWith('t-')) document.getElementById(a)?.focus(); };

/* ---------- render ---------- */
let drawn = 0, shownPage = '';
function render() {
  const a = document.activeElement, id = a?.id, sel = a?.tagName === 'INPUT' && a.type === 'search' ? [a.selectionStart, a.selectionEnd] : null;
  const popTop = $('.pop')?.scrollTop ?? 0, mainTop = $('.main')?.scrollTop ?? 0, side = $('.table')?.scrollLeft ?? 0, same = shownPage === S.p;
  const p = P(), frame = $('#frame');
  document.title = `${p.title} | List page test`;
  frame.style.width = T.width ? `${T.width}px` : '';
  frame.classList.toggle('sized', !!T.width);
  const blank = T.state === 'loading' || T.state === 'error';
  frame.innerHTML = `<div class="page${menuOpen ? ' menuopen' : ''}">${menuHtml()}<div class="scrim" data-do="menu"></div>
    <div class="col"><div class="bar-top"><button class="btn sq" id="bmenu" data-do="menu" aria-label="Menu" aria-expanded="${menuOpen}">${I.menu}</button><div class="logo">${I.logo}<b>Uniframe<br>Systems</b></div></div>
    <main class="main">${S.rec !== null ? recordHtml() : `<div class="title"><h1 tabindex="-1">${p.title}</h1><b class="flag ${p.flag}">${p.flag}</b><span class="fill"></span>${p.add ? `<button class="btn main add" id="add" data-do="add">${p.add}</button>` : ''}</div>
    <div class="body">${topHtml(blank)}${T.state === 'empty' ? '' : toolHtml()}<div id="list"></div><div id="footer"></div></div>`}</main></div></div>`;
  if (S.rec === null) { drawTable(); if (same && $('.table')) $('.table').scrollLeft = side; }
  shownPage = S.p;
  if ($('#pop')) { $('#pop').innerHTML = popHtml(); const q = $('.pop'); if (q) { fitPop(q); q.scrollTop = popTop; } }
  $('.main').scrollTop = mainTop;
  drawn = frame.clientWidth;
  drawTest();
  if (id && !id.startsWith('t-')) { const n = document.getElementById(id); n?.focus({ preventScroll: true }); if (sel && n?.setSelectionRange) n.setSelectionRange(...sel); }
}
function fitPop(q) { q.style.maxHeight = ''; const m = $('.main').getBoundingClientRect(), b = q.getBoundingClientRect(); q.style.maxHeight = `${Math.max(240, m.bottom - b.top - 12)}px`; }

let undo = null, tt = 0;
function toast(msg, back) {
  undo = back ?? null; clearTimeout(tt);
  $('#toast').innerHTML = `<div>${esc(msg)}${back ? '<button data-do="undo">Undo</button>' : ''}</div>`;
  tt = setTimeout(() => { $('#toast').innerHTML = ''; undo = null; }, back ? 10000 : 4000);
}
const closePop = (focus = true) => { const b = popup; popup = ''; partyQ = ''; render(); if (focus && b) $(`#b${b}`)?.focus(); };
const open = (id) => { popup = ''; go({ rec: +id }); $('.main').scrollTop = 0; $('h1').focus(); };
function setCols(keys) { T.count = 0; COLS[S.p] = keys; }

const DO = {
  outside: (b) => toast(`${b.dataset.label} is not a part of this test`),
  find: () => { menuOpen = false; render(); $('#q')?.focus(); },
  menu: () => { menuOpen = !menuOpen; popup = ''; render(); (menuOpen ? $('.menu .nav.on') : $('#bmenu'))?.focus(); },
  back: () => { const id = S.rec; go({ rec: null }, { keepPage: true }); $(`#r-${id}`)?.focus(); },
  clearfilters: () => { partyQ = ''; go({ status: [], party: [], who: '', long: false }); },
  clearsearch: () => { go({ q: '' }); $('#q').focus(); },
  closepop: () => closePop(),
  retry: () => { T.state = 'filled'; render(); },
  restore: () => { T.count = 0; delete COLS[S.p]; saved.set(S.p, null); go({ sort: null, group: '' }); toast('Default view is back'); },
  save: () => { const n = { cols: [...shownKeys], sort: S.sort, group: S.group }; saved.set(S.p, n); T.count = 0; delete COLS[S.p]; closePop(); toast('Saved as your view in this browser'); },
  undo: () => { const u = undo; $('#toast').innerHTML = ''; undo = null; u?.(); },
  testbar: () => { T.open = !T.open; drawTest(); },
  reset: () => { T = { ...TEST0 }; for (const k in COLS) delete COLS[k]; for (const k in PAGES) saved.set(k, null); popup = ''; menuOpen = false; go(structuredClone(START)); toast('Everything is back to the start'); },
  add: () => {
    const p = P(), pageKey = S.p, ids = p.rows.map((r) => /^(.*?)(\d+)$/.exec(r.id)).filter(Boolean), base = p.rows[0], r = {};
    for (const c of [...p.cols, ...EXTRA]) r[c.key] = c.kind === 'progress' ? [0, 1] : null;
    if (S.p === 'invoices') r.id = `Draft ${1 + Math.max(0, ...p.rows.filter((x) => /^Draft/.test(x.id)).map((x) => +x.id.slice(6)))}`;
    else if (S.p === 'prequests') r.id = 'New item';
    else r.id = ids[0][1] + String(Math.max(...ids.map((m) => +m[2])) + 1).padStart(ids[0][2].length, '0');
    Object.assign(r, { tab: 0, [party()]: base[party()], project: base.project, status: { projects: 'Quote', requests: 'To confirm', delivery: 'No week yet', prequests: 'New', porders: 'On the way' }[S.p] ?? 'Draft' });
    if (r.action === null) r.action = { projects: 'Finish quote', prequests: 'Approve' }[S.p] ?? null;
    if (S.p === 'requests') r.received = 0;
    if (S.p === 'orders') r.ordered = 0;
    p.rows.push(r); flash = r; T.state = 'filled'; // push keeps every row link the same
    Object.assign(S, structuredClone(START));
    go({ page: Math.floor(rowsNow().indexOf(r) / PER) + 1 });
    $(`#r-${p.rows.indexOf(r)}`)?.scrollIntoView({ block: 'nearest' });
    toast(`${r.id} added to the list`, () => { p.rows.splice(p.rows.indexOf(r), 1); flash = null; if (S.p === pageKey) go({ rec: null }, { keepPage: true }); });
  },
};
function rowAction(id) {
  const r = P().rows[id], old = { ...r }, a = r.action;
  if (a === 'Approve') Object.assign(r, { status: 'Approved', action: 'Make order' });
  else if (a === 'Receive') Object.assign(r, { status: 'Received', received: [r.received[1], r.received[1]], action: null });
  else return toast(`${a} is not a part of this test`);
  render(); toast(a === 'Approve' ? `${r.id} approved` : `${r.id} received`, () => { Object.assign(r, old); render(); });
}

/* ---------- events ---------- */
let downAt = null;
document.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'), d = b?.dataset;
  if (popup && !e.target.closest('.pop') && !d?.pop && !e.target.closest('#test, #toast')) { popup = ''; partyQ = ''; if (!b) return render(); }
  if (b) {
    if (d.do === 'action') return rowAction(+b.closest('.row').dataset.row);
    if (d.do) return DO[d.do](b);
    if (d.pop) { if (popup === d.pop) return closePop(); popup = d.pop; partyQ = ''; render(); return $('.pop input, .pop button')?.focus({ preventScroll: true }); }
    if (d.nav) { menuOpen = false; flash = null; const v = saved.get(d.nav); T.count = 0; S = { p: d.nav, ...structuredClone(START) }; go({ sort: v?.sort ?? null, group: v?.group ?? '' }); $('.main').scrollTop = 0; return; }
    if (d.tab) return go({ tab: +d.tab });
    if (d.tile) return go({ tile: S.tile === +d.tile ? -1 : +d.tile });
    if (d.page) return go({ page: +d.page });
    if (d.sort) { const [k, dir] = activeSort(); return go({ sort: [d.sort, k === d.sort ? -dir : firstDir(d.sort)] }); }
    if (d.chip) return go(d.chip === 'who' ? { who: '' } : d.chip === 'long' ? { long: false } : { [d.chip]: S[d.chip].filter((x) => x !== d.v) });
    return;
  }
  const row = e.target.closest('.row[data-row]');
  const moved = downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5; // selecting text or dragging
  if (row && !moved) open(row.dataset.row);
});
let typing = 0;
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'q') { S.q = t.value; clearTimeout(typing); typing = setTimeout(() => go({ q: S.q }, { replace: true }), 300); }
  if (t.id === 'pq') { partyQ = t.value; render(); }
  if (t.id === 't-count') { T.count = +t.value; delete COLS[S.p]; if (S.rec === null) { drawTable(); if (popup === 'view') $('#pop').innerHTML = popHtml(); } $('#test output').textContent = last.n; $('#test .res').textContent = last.n === 1 ? '1 column' : `Gap ${Math.round(last.fit.gap)} px, ${LABEL[last.fit.state]}`; }
});
document.addEventListener('change', (e) => {
  const t = e.target, f = t.dataset.f;
  if (f === 'status' || f === 'party') return go({ [f]: t.checked ? [...S[f], t.value] : S[f].filter((x) => x !== t.value) });
  if (f === 'who') return go({ who: t.value });
  if (f === 'long') return go({ long: t.checked });
  if (t.dataset.col) { const k = t.dataset.col; setCols(t.checked ? [...shownKeys, k] : shownKeys.filter((x) => x !== k)); return render(); }
  if (t.id === 'group') return go({ group: t.value });
  if (t.id === 'sort') { const [k, d] = t.value.split('.'); return go({ sort: [k, +d] }); }
  if (t.dataset.t) { T[t.dataset.t] = t.dataset.t === 'width' ? +t.value : t.value; if (t.dataset.t === 'width') menuOpen = false; popup = ''; return render(); }
  if (t.id === 't-gaps') { T.gaps = t.checked; return render(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (popup) { e.preventDefault(); return closePop(); } if (menuOpen) return DO.menu(); if (e.target.id === 'q' && S.q) { clearTimeout(typing); return go({ q: '' }, { replace: true }); } }
  const row = e.target.closest?.('.row[data-row]');
  if (row && e.target === row) {
    if (e.key === 'Enter') { e.preventDefault(); return open(row.dataset.row); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); let n = row; do n = e.key === 'ArrowDown' ? n.nextElementSibling : n.previousElementSibling; while (n && !n.dataset.row); n?.focus(); }
  }
});
// full name of a cut cell, on hover and on focus
const tip = $('#tip');
function showTip(c) { if (!c?.dataset.full) { tip.hidden = true; return; } tip.textContent = c.dataset.full; tip.hidden = false; const b = c.getBoundingClientRect(), w = tip.offsetWidth; tip.style.left = `${Math.max(8, Math.min(b.left, innerWidth - w - 8))}px`; tip.style.top = `${b.bottom + tip.offsetHeight + 6 > innerHeight ? b.top - tip.offsetHeight - 2 : b.bottom - 6}px`; }
document.addEventListener('mouseover', (e) => showTip(e.target.closest?.('.cell')));
document.addEventListener('focusin', (e) => showTip(e.target.matches?.('.row[data-row]:focus-visible') ? $('[data-full]', e.target) : null));
document.addEventListener('scroll', () => { tip.hidden = true; }, true);
addEventListener('popstate', () => { clearTimeout(typing); fromHash(); popup = ''; menuOpen = false; render(); });
new ResizeObserver(() => { if ($('#frame').clientWidth !== drawn) { drawn = $('#frame').clientWidth; if (S.rec === null) { drawTable(true); const q = $('.pop'); if (q) fitPop(q); drawTest(); } } }).observe($('#frame'));

fromHash();
if (!location.hash) { const v = saved.get(S.p); if (v) { S.sort = v.sort; S.group = v.group; } history.replaceState(null, '', toHash()); }
render();
document.fonts?.load('14px "Instrument Sans"').then(() => document.fonts.ready).then(render);
window.__list = { get S() { return S; }, get T() { return T; }, get last() { return last; }, PAGES };
