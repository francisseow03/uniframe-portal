/* Mail to quote in 4 clicks. Example data only. Clicks: 1 Open request, 2 Yes make quote, 3 Preview quote, 4 Send. */
const $ = id => document.getElementById(id);
const eur = n => '€ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const LINES = [
  { item: 'Aluminium frame door 900 × 2100, anthracite', qty: 2, unit: 'pcs', price: 685, from: '“2 aluminium frame doors, 900 × 2100, anthracite”', l: 1 },
  { item: 'Glass rubber', qty: 25, unit: 'm', price: 0, from: '“25 metres of glass rubber”', l: 2 },
  { item: 'Door stopper', qty: 4, unit: 'pcs', price: 0, from: '“4 door stoppers”', l: 3 },
  { item: 'Delivery to site, Amsterdam', qty: 1, unit: '', price: 95, from: '“delivery to the site in Amsterdam”', l: 4 },
];
let lines = JSON.parse(JSON.stringify(LINES)), editing = false, undoTimer = null;

function show(screen, step) {
  document.querySelectorAll('.screen').forEach(s => s.hidden = s.id !== 's-' + screen);
  document.querySelectorAll('.steps li').forEach(li => {
    const n = +li.dataset.s;
    li.className = !step ? 'done' : n < step ? 'done' : n === step ? 'now' : '';
  });
  window.scrollTo(0, 0);
}
const total = () => lines.reduce((s, l) => s + l.qty * l.price, 0);
const missing = () => lines.filter(l => !(l.price > 0));

function renderLines() {
  const tb = $('lines').querySelector('tbody');
  tb.innerHTML = lines.map((l, i) => {
    const miss = editing && !(l.price > 0);
    const price = editing
      ? `<input class="price" inputmode="decimal" data-i="${i}" aria-label="Price for ${l.item}" value="${l.price > 0 ? l.price.toFixed(2).replace('.', ',') : ''}" placeholder="€">`
      : (l.price > 0 ? eur(l.price) : '<span class="meta">no price</span>');
    return `<tr class="${miss ? 'missing' : ''}" data-l="${l.l}"><td>${l.item}<span class="from">from mail: ${l.from}</span></td>
      <td class="num">${l.qty}${l.unit ? ' ' + l.unit : ''}</td><td class="num">${price}</td><td class="num">${eur(l.qty * l.price)}</td></tr>`;
  }).join('');
  $('total').textContent = eur(total());
  tb.querySelectorAll('tr').forEach(tr => {
    const m = document.querySelector(`mark[data-l="${tr.dataset.l}"]`);
    tr.onmouseenter = () => m && m.classList.add('hot');
    tr.onmouseleave = () => m && m.classList.remove('hot');
  });
  tb.querySelectorAll('.price').forEach(inp => inp.oninput = onPrice);
  updateCheck();
}

function onPrice(e) {
  const i = +e.target.dataset.i;
  const v = parseFloat(e.target.value.replace(/\./g, '').replace(',', '.'));
  lines[i].price = isNaN(v) ? 0 : v;
  const tr = e.target.closest('tr');
  tr.classList.toggle('missing', !(lines[i].price > 0));
  tr.lastElementChild.textContent = eur(lines[i].qty * lines[i].price);
  $('total').textContent = eur(total());
  updateCheck();
  const s = $('saved'); s.textContent = 'Saving…'; s.classList.remove('on');
  clearTimeout(onPrice.t); onPrice.t = setTimeout(() => { s.textContent = 'Saved'; s.classList.add('on'); }, 500);
}

function updateCheck() {
  if (!editing) return;
  const m = missing().length;
  $('preview').disabled = m > 0;
  $('check').classList.toggle('ok', m === 0);
  $('checkq').textContent = m ? (m === 1 ? '1 price missing' : m + ' prices missing') : 'All prices filled in';
  $('checkm').textContent = m ? 'Fill in the red prices. Press Tab to go to the next one.' : 'Total ' + eur(total()) + ' excl. VAT. Check the lines against the mail, then preview.';
}

function renderDoc() {
  $('doclines').querySelector('tbody').innerHTML = lines.map(l =>
    `<tr><td>${l.item}</td><td class="num">${l.qty}${l.unit ? ' ' + l.unit : ''}</td><td class="num">${eur(l.price)}</td><td class="num">${eur(l.qty * l.price)}</td></tr>`).join('');
  const t = total();
  $('dt1').textContent = eur(t); $('dt2').textContent = eur(t * 0.21); $('dt3').textContent = eur(t * 1.21);
  $('sendtotal').textContent = eur(t * 1.21) + ' incl. VAT';
}

function toast(msg, onUndo, secs) {
  const el = $('toast'); el.hidden = false;
  let left = secs;
  const tick = () => { $('toastmsg').textContent = msg + (secs ? ` · undo within ${left} s` : ''); };
  tick(); clearInterval(undoTimer);
  $('undo').hidden = !onUndo;
  $('undo').onclick = () => { clearInterval(undoTimer); el.hidden = true; onUndo(); };
  if (secs) undoTimer = setInterval(() => { left--; if (left <= 0) { clearInterval(undoTimer); el.hidden = true; } else tick(); }, 1000);
  else setTimeout(() => el.hidden = true, 3000);
}

function reset() {
  lines = JSON.parse(JSON.stringify(LINES)); editing = false;
  $('decide').hidden = false; $('check').hidden = true;
  $('linesnote').textContent = 'Each line shows the words it came from.';
  $('saved').textContent = ''; $('saved').classList.remove('on');
  $('navcount').hidden = false;
  clearInterval(undoTimer); $('toast').hidden = true; $('testbar').hidden = true;
  renderLines(); show('today', 1);
  if (window.__walk) __walk.reset();
}

// Click 1
$('open').onclick = () => show('request', 2);
// Click 2: the decision; lines become editable in place, cursor in the first missing price
$('make').onclick = () => {
  editing = true; $('decide').hidden = true; $('check').hidden = false;
  $('linesnote').textContent = 'Draft quote O2612-002. Changes save by themselves.';
  renderLines(); show('request', 3);
  $('saved').textContent = 'Saved'; $('saved').classList.add('on');
  const first = document.querySelector('tr.missing .price'); if (first) first.focus();
};
$('notquote').onclick = () => toast('Moved to Inbox · Other mail (not part of this prototype)', null, 0);
// Click 3
$('preview').onclick = () => { renderDoc(); show('preview', 4); };
$('back1').onclick = () => show('today', 1);
$('back2').onclick = () => show('request', 3);
// Click 4
$('send').onclick = () => {
  const t = eur(total() * 1.21);
  $('donetotal').textContent = t; $('sentat').textContent = 'today ' + new Date().toTimeString().slice(0, 5);
  $('navcount').hidden = true;
  show('done', 0);
  toast('Quote sent to Testbouw BV', () => { $('navcount').hidden = false; show('preview', 4); }, 10);
  if (/test/.test(location.search) && window.__walk) {
    const r = __walk.report(); const tb = $('testbar'); tb.hidden = false;
    tb.textContent = `Walk: ${r.clicks} clicks · ${r.travel_px} px · ${r.keys} keys · est. pointing ${r.est_pointing_s} s`;
  }
};
$('restart').onclick = reset;
document.querySelector('[data-go=today]').onclick = e => { e.preventDefault(); };
reset();
