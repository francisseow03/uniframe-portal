// Column rules for every Uniframe list. Rules: Figma page 25, "Column rules".
export const RULE = { side: 16, minGap: 24, maxGap: 80, fewGap: 200, nameMax: 240, nameMin: 120 };

// Would you add it up, or ask which is bigger? Yes = right. No = left.
export const KINDS = {
  id: 'left', name: 'left', text: 'left', date: 'left', week: 'left',
  status: 'left', progress: 'left', person: 'left', action: 'left',
  quantity: 'right', money: 'right', percent: 'right', days: 'right',
};
// The last column always sits right, so the table ends on a straight edge.
// i: column number from 0. n: number of columns. One column stays left.
export const sideOf = (kind, i = 0, n = 1) => (n > 1 && i === n - 1 ? 'right' : KINDS[kind] ?? 'left');

// columns: [{ kind, width }], width = longest value or head, in px.
// inner: table width minus borders and 16 px on both sides.
export function fitColumns(columns, inner) {
  const n = columns.length;
  const w = columns.map((c) => (c.kind === 'name' ? Math.min(c.width, RULE.nameMax) : c.width));
  const sum = () => w.reduce((a, b) => a + b, 0);
  const gaps = Math.max(n - 1, 1);
  const need = () => sum() + RULE.minGap * (n - 1) - inner;

  // Too many: cut the longest name first, never under 120 px.
  let cut = false;
  while (need() > 0) {
    const names = w.map((x, i) => i).filter((i) => columns[i].kind === 'name' && w[i] > RULE.nameMin);
    if (!names.length) break;
    const i = names.reduce((a, b) => (w[b] > w[a] ? b : a));
    w[i] = Math.max(RULE.nameMin, w[i] - Math.min(1, need()));
    cut = true;
  }
  const scroll = need() > 0;

  // Room left: show cut names in full before the gaps grow past 80 px.
  columns.forEach((c, i) => {
    if (c.kind !== 'name' || n < 2) return;
    const room = inner - sum() - RULE.maxGap * gaps;
    if (room > 0) w[i] += Math.min(room, c.width - w[i]);
  });

  let gap = n < 2 ? 0 : scroll ? RULE.minGap : (inner - sum()) / gaps;
  let state = scroll ? 'scroll' : cut ? 'cut' : gap > RULE.maxGap ? 'few' : 'fits';
  // Very few: the gap stops at 200 px and the table gets narrower.
  if (gap > RULE.fewGap) { gap = RULE.fewGap; state = 'narrow'; }
  const width = state === 'narrow' ? sum() + gap * gaps + 2 * RULE.side : null;
  return { widths: w, gap, state, width };
}

// Default view only: gaps over 80 px? Add the next column from the View menu.
// Never do this to a view the user saved.
export function fillDefaultView(shown, spare, inner) {
  const cols = [...shown], rest = [...spare];
  while (rest.length && fitColumns(cols, inner).gap > RULE.maxGap) {
    if (fitColumns([...cols, rest[0]], inner).gap < RULE.minGap) break;
    cols.push(rest.shift());
  }
  return cols;
}

// Measure, then set the widths. Run on load, on resize and when the columns change.
export function layoutTable(table) {
  const rows = [...table.querySelectorAll('.row')];
  if (!rows.length) return null;
  const heads = [...rows[0].children];
  table.style.maxWidth = '';
  table.classList.add('measure');
  const columns = heads.map((h, i) => ({
    kind: h.dataset.kind,
    width: Math.ceil(Math.max(...rows.map((r) => r.children[i].getBoundingClientRect().width))),
  }));
  table.classList.remove('measure');
  const fit = fitColumns(columns, table.clientWidth - 2 * RULE.side);
  heads.forEach((h, i) => table.style.setProperty(`--c${i}`, `${fit.widths[i]}px`));
  rows.forEach((r) => [...r.children].forEach((c, i) => {
    c.style.setProperty('--col', `var(--c${i})`);
    c.classList.toggle('amount', sideOf(heads[i].dataset.kind, i, heads.length) === 'right');
    if (c.scrollWidth > c.clientWidth) c.title = c.textContent; else c.removeAttribute('title');
  }));
  if (fit.width) table.style.maxWidth = `${fit.width + 2}px`; // 2 = borders
  table.classList.toggle('scrolls', fit.state === 'scroll');
  return fit;
}
