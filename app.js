// ---------------------------------------------------------------
// Kinship Lab — rendering + interaction
// ---------------------------------------------------------------

const SVG_NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('tree');
const tooltip = document.getElementById('tooltip');
const legendEl = document.getElementById('legend');
const blurbEl = document.getElementById('blurb');
const whereEl = document.getElementById('where');
const statEl = document.getElementById('stat');
const tabsEl = document.getElementById('tabs');
const detailEl = document.getElementById('detail');

const R = 14; // shape radius

const GEN_Y = { 2: 80, 1: 235, 0: 400 };
const X = {
  FF: 253, FM: 317, MF: 654, MM: 718,
  FZH: 80, FZ: 145, FB: 250, FBW: 315, F: 463, M: 527, MZ: 675, MZH: 740, MB: 845, MBW: 910,
  FZS: 70, FZD: 155, FBS: 240, FBD: 325, B: 410, EGO: 495, Z: 580, MZS: 665, MZD: 750, MBS: 835, MBD: 920,
};
const BUS_Y = { 2: 165, 1: 330 }; // sibling-line height below each union's generation

const kinById = Object.fromEntries(KIN.map(k => [k.id, k]));
const nodeEls = {}; // id -> {shape, label1, label2, group}
let currentSystem = 'eskimo';
let pinnedDetail = null;

function el(name, attrs, parent) {
  const e = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  (parent || svg).appendChild(e);
  return e;
}

function pos(id) {
  return { x: X[id], y: GEN_Y[kinById[id].gen] };
}

// ---- generated fallback colors (Sudanese etc.) ----
const hueCache = {};
let hueIndex = 0;
function colorFor(term) {
  if (TERM_COLORS[term]) return TERM_COLORS[term];
  if (!hueCache[term]) {
    const hue = (hueIndex++ * 137.508) % 360; // golden-angle spacing
    hueCache[term] = `hsl(${hue.toFixed(0)}, 58%, 40%)`; // deep enough for cream paper
  }
  return hueCache[term];
}

function termFor(id, sysKey) {
  if (id === 'EGO') return 'You';
  return SYSTEMS[sysKey].terms[id];
}

// ---- static skeleton: descent + marriage lines, then nodes ----
function buildSkeleton() {
  const lines = el('g', { class: 'lines' });

  for (const u of UNIONS) {
    const pa = pos(u.a), pb = pos(u.b);
    const [xl, xr] = pa.x < pb.x ? [pa.x, pb.x] : [pb.x, pa.x];
    // marriage: double horizontal line between spouses
    el('line', { x1: xl + R, y1: pa.y - 2.5, x2: xr - R, y2: pa.y - 2.5, class: 'edge' }, lines);
    el('line', { x1: xl + R, y1: pa.y + 2.5, x2: xr - R, y2: pa.y + 2.5, class: 'edge' }, lines);

    // descent: midpoint -> bus -> each child
    const mid = (xl + xr) / 2;
    const busY = BUS_Y[kinById[u.a].gen];
    el('line', { x1: mid, y1: pa.y + 2.5, x2: mid, y2: busY, class: 'edge' }, lines);
    const cxs = u.children.map(c => X[c]);
    const [cl, cr] = [Math.min(...cxs, mid), Math.max(...cxs, mid)];
    el('line', { x1: cl, y1: busY, x2: cr, y2: busY, class: 'edge' }, lines);
    for (const c of u.children) {
      el('line', { x1: X[c], y1: busY, x2: X[c], y2: pos(c).y - R - 12, class: 'edge' }, lines);
    }
  }

  for (const k of KIN) {
    const { x, y } = pos(k.id);
    const g = el('g', { class: 'person', 'data-id': k.id });

    let shape;
    if (k.sex === 'M') {
      shape = el('polygon', {
        points: `${x},${y - R} ${x + R},${y + R * 0.85} ${x - R},${y + R * 0.85}`,
        class: 'shape',
      }, g);
    } else if (k.sex === 'F') {
      shape = el('circle', { cx: x, cy: y, r: R, class: 'shape' }, g);
    } else {
      shape = el('rect', { x: x - R, y: y - R, width: R * 2, height: R * 2, rx: 3, class: 'shape ego' }, g);
      el('rect', { x: x - R - 5, y: y - R - 5, width: R * 2 + 10, height: R * 2 + 10, rx: 6, class: 'ego-ring' }, g);
    }

    // kin code above shape
    el('text', { x, y: y - R - 8, class: 'code', 'text-anchor': 'middle' }, g)
      .textContent = k.id === 'EGO' ? 'EGO' : k.id;

    // term label below (two lines available)
    const label1 = el('text', { x, y: y + R + 16, class: 'term', 'text-anchor': 'middle' }, g);
    const label2 = el('text', { x, y: y + R + 28, class: 'term', 'text-anchor': 'middle' }, g);

    g.addEventListener('mousemove', ev => showTooltip(ev, k.id));
    g.addEventListener('mouseenter', () => highlightTerm(termFor(k.id, currentSystem)));
    g.addEventListener('mouseleave', () => { hideTooltip(); highlightTerm(null); });
    g.addEventListener('click', ev => { ev.stopPropagation(); showDetail(k.id); });

    nodeEls[k.id] = { shape, label1, label2, group: g };
  }
}

function wrapTerm(term) {
  // strip parenthetical for the node label; full term lives in tooltip/legend
  const short = term.replace(/\s*[—(].*$/, '').trim();
  if (short.length <= 13) return [short, ''];
  const words = short.split(' ');
  let l1 = '', l2 = '';
  for (const w of words) {
    if (!l2 && (l1 + ' ' + w).trim().length <= 13) l1 = (l1 + ' ' + w).trim();
    else l2 = (l2 + ' ' + w).trim();
  }
  return [l1, l2];
}

// ---- system switching ----
function setSystem(key) {
  currentSystem = key;
  const sys = SYSTEMS[key];

  for (const btn of tabsEl.children) {
    btn.classList.toggle('active', btn.dataset.key === key);
  }

  for (const k of KIN) {
    const term = termFor(k.id, key);
    const c = colorFor(term);
    const n = nodeEls[k.id];
    n.shape.style.fill = c;
    n.shape.style.opacity = term === AFFINAL ? 0.45 : 1;
    const [l1, l2] = k.id === 'EGO' ? ['YOU', ''] : wrapTerm(term === AFFINAL ? '—' : term);
    n.label1.textContent = l1;
    n.label2.textContent = l2;
    n.label1.style.fill = c;
    n.label2.style.fill = c;
    n.group.dataset.term = term;
  }

  blurbEl.innerHTML = `<span class="sysname">${sys.name}</span><span class="syssub">${sys.subtitle}</span>${sys.blurb}`;
  whereEl.textContent = '📍 ' + sys.where;
  buildLegend(key);

  const terms = new Set(KIN.filter(k => k.id !== 'EGO').map(k => sys.terms[k.id]).filter(t => t !== AFFINAL));
  statEl.textContent = `${terms.size} distinct terms for ${KIN.length - 1} relatives`;

  if (pinnedDetail) showDetail(pinnedDetail);
}

function buildLegend(key) {
  const sys = SYSTEMS[key];
  const groups = new Map(); // term -> [ids]
  for (const k of KIN) {
    if (k.id === 'EGO') continue;
    const t = sys.terms[k.id];
    if (!groups.has(t)) groups.set(t, []);
    groups.get(t).push(k.id);
  }
  legendEl.innerHTML = '';
  for (const [term, ids] of groups) {
    const row = document.createElement('div');
    row.className = 'lrow' + (term === AFFINAL ? ' muted' : '');
    row.innerHTML =
      `<span class="dot" style="background:${colorFor(term)}"></span>` +
      `<span class="lterm">${term}</span>` +
      `<span class="lids">${ids.join(' · ')}</span>`;
    row.addEventListener('mouseenter', () => highlightTerm(term));
    row.addEventListener('mouseleave', () => highlightTerm(null));
    legendEl.appendChild(row);
  }
}

function highlightTerm(term) {
  for (const k of KIN) {
    const match = term === null || termFor(k.id, currentSystem) === term || k.id === 'EGO';
    nodeEls[k.id].group.classList.toggle('dim', !match);
  }
}

// ---- tooltip ----
function showTooltip(ev, id) {
  const k = kinById[id];
  const sys = SYSTEMS[currentSystem];
  const term = termFor(id, currentSystem);
  const note = id === 'EGO'
    ? 'Every label on this chart is computed from your position.'
    : (sys.notes && sys.notes[term]) || '';
  tooltip.innerHTML =
    `<div class="tt-gloss">${k.gloss}</div>` +
    `<div class="tt-term" style="color:${colorFor(term)}">${id === 'EGO' ? 'Ego' : term}</div>` +
    (note ? `<div class="tt-note">${note}</div>` : '');
  tooltip.style.opacity = 1;
  const pad = 14;
  let tx = ev.clientX + pad, ty = ev.clientY + pad;
  const r = tooltip.getBoundingClientRect();
  if (tx + r.width > innerWidth - 8) tx = ev.clientX - r.width - pad;
  if (ty + r.height > innerHeight - 8) ty = ev.clientY - r.height - pad;
  tooltip.style.left = tx + 'px';
  tooltip.style.top = ty + 'px';
}
function hideTooltip() { tooltip.style.opacity = 0; }

// ---- detail card: one relative across all systems ----
function showDetail(id) {
  pinnedDetail = id;
  const k = kinById[id];
  let rows = '';
  for (const key of SYSTEM_ORDER) {
    const term = termFor(id, key);
    const active = key === currentSystem ? ' class="now"' : '';
    rows += `<tr${active}><td>${SYSTEMS[key].name}</td>` +
      `<td style="color:${colorFor(term)}">${id === 'EGO' ? 'Ego' : term}</td></tr>`;
  }
  detailEl.innerHTML =
    `<button class="close" id="detailClose">✕</button>` +
    `<div class="d-code">${id}</div>` +
    `<div class="d-gloss">${k.gloss}</div>` +
    `<table>${rows}</table>`;
  detailEl.classList.add('open');
  document.getElementById('detailClose').addEventListener('click', ev => {
    ev.stopPropagation();
    closeDetail();
  });
}
function closeDetail() {
  pinnedDetail = null;
  detailEl.classList.remove('open');
}
document.addEventListener('click', closeDetail);
detailEl.addEventListener('click', ev => ev.stopPropagation());

// ---- tabs ----
for (const key of SYSTEM_ORDER) {
  const b = document.createElement('button');
  b.dataset.key = key;
  b.textContent = SYSTEMS[key].name;
  b.addEventListener('click', () => setSystem(key));
  tabsEl.appendChild(b);
}

buildSkeleton();
setSystem('eskimo');
