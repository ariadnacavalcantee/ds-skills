{
const PT = {
  navtry: 'Testar', navinstall: 'Instalar',
  sub1: 'IA adora inventar cor, botão e sombra. Com estas três skills, ela usa', sub2: 'os que você já tem',
  ex1: 'Coleta', ex2: 'Pedido atrasado', before: 'Sem', after: 'Com as skills', tag1: 'sem skills', tag2: 'com skills',
  note: 'Exemplo montado, com um app de lavanderia inventado. Quem contou foi o verificador.',
  h2p: 'Brinque com o botão',
  h2b: 'Três skills', s1: 'Lê seu código e anota o que existe.', s2: 'Monta a tela com essas peças. Se faltar alguma, avisa.', s3: 'Acha o que escapou.',
  m1: 'Azul', m1b: 'o que dá pra apertar', m2: 'Amarelo', m2b: 'pedido atrasado', m3: 'Botão', m3b: 'um azul por tela',
  f2: 'tela de coleta', b1: 'Escolher o horário', b2: 'Ver o preço e confirmar', b3: 'Mandar foto da mancha', b3b: 'não tem',
  h2c: 'Quer testar?', p2c: 'Depois peça pra sua IA: "mapeia meu design system"', copy: 'Copiar', site: 'Portfólio',
};
const EN = {};
document.querySelectorAll('[data-t]').forEach((e) => (EN[e.dataset.t] = e.textContent));

const UI = {
  en: { title: 'Teach AI your design system', pick: 'Example', version: 'Version', skills: 'Skills', copied: 'Copied', select: 'Press Ctrl+C',
    verdict: { before: 'off-system', after: 'off-system' }, ok: 'on-system', off: (n) => `${n} off-system`,
    props: { fill: 'Fill', radius: 'Radius', padding: 'Padding', element: 'Element' }, label: 'Confirm pickup', use: 'use', none: 'not in the palette', key: 'keyboard can’t reach it',
    rules: { 'fake-button': ['Fake button', 'A div with a click. The keyboard can’t reach it.'], 'raw-element': ['Raw HTML', 'There is a component for this.'], 'unknown-token': ['Made-up token', ''], 'unknown-class': ['Made-up variant', ''], 'hardcoded-color': ['Loose color', ''], 'hardcoded-font': ['Outside font', ''], 'hardcoded-shadow': ['Shadow', 'Varal has no shadows.'], 'hardcoded-size': ['Loose size', ''] } },
  pt: { title: 'Ensine seu design system para a IA', pick: 'Exemplo', version: 'Versão', skills: 'Skills', copied: 'Copiado', select: 'Aperte Ctrl+C',
    verdict: { before: 'fora do DS', after: 'fora do DS' }, ok: 'no DS', off: (n) => `${n} fora do DS`,
    props: { fill: 'Cor', radius: 'Cantos', padding: 'Respiro', element: 'Elemento' }, label: 'Confirmar coleta', use: 'use', none: 'fora da paleta', key: 'o teclado não chega nele',
    rules: { 'fake-button': ['Botão falso', 'É uma div com clique. O teclado não chega nela.'], 'raw-element': ['HTML cru', 'Já existe componente pra isso.'], 'unknown-token': ['Token inventado', ''], 'unknown-class': ['Variante inventada', ''], 'hardcoded-color': ['Cor solta', ''], 'hardcoded-font': ['Fonte de fora', ''], 'hardcoded-shadow': ['Sombra', 'A Varal não usa sombra.'], 'hardcoded-size': ['Tamanho solto', ''] } },
};
const NOTES = {
  '01-confirm-pickup': [
    ['.vr-title', 'The title is the question', 'O título já é a pergunta'],
    ['.vr-choices', 'Three times, one tap', 'Três horários, um toque'],
    ['.vr-pay', 'Price next to the button', 'Preço do lado do botão'],
    ['.vr-clothes', 'The fun stays up here', 'A graça fica aqui em cima'],
  ],
  '02-late-order': [
    ['.vr-title', 'Bad news first', 'Notícia ruim primeiro'],
    ['.vr-clothes', 'Yellow sky means late', 'Céu amarelo é atraso'],
    ['.vr-track', 'Where the clothes are', 'Onde a roupa está'],
    ['.vr-actions', 'Two ways out', 'Duas saídas'],
  ],
};
// The screens are in English. In Portuguese, the page swaps their text.
const SCREENS_PT = {
  'Help': 'Ajuda', 'When should we come by tomorrow?': 'Que horas a gente passa amanhã?', '</b>morning': '</b>manhã', '</b>midday': '</b>almoço', '</b>evening': '</b>noite',
  '1 bag': '1 sacola', '2 bags': '2 sacolas', 'Wash and fold': 'Lavar e dobrar', 'Pickup and delivery': 'Coleta e entrega', 'Note for the driver': 'Recado pro motorista', 'pay on delivery': 'paga na entrega', 'Confirm pickup': 'Confirmar coleta',
  'Running late. We’ll be there by 8 pm': 'Atrasou. A gente chega até 20h', 'We said 4 pm, so delivery is on us.': 'Era às 16h, então a entrega é por nossa conta.',
  'Picked up': 'Coletado', 'Washed': 'Lavado', 'Drying': 'Secando', 'On its way': 'A caminho', 'Change the time': 'Mudar horário', 'Talk to us': 'Falar', 'Delivered': 'Entregue',
  '>Today, ': '>Hoje, ', '3 December': '3 de dezembro', '19 November': '19 de novembro',
  'Fast &amp; Easy': 'Rápido e Fácil', 'Schedule Your Pickup': 'Agende Sua Coleta', 'Seamless laundry, reimagined.': 'Lavanderia reinventada para você.', 'Select Time Slot': 'Selecione o Horário', '8:00 AM - 10:00 AM': '08:00 - 10:00', '12:00 PM - 2:00 PM': '12:00 - 14:00', '6:00 PM - 8:00 PM': '18:00 - 20:00',
  'Add a note...': 'Adicione uma nota...', 'Order Summary': 'Resumo do Pedido', '>Address<': '>Endereço<', '>Delivery<': '>Entrega<', '>Submit<': '>Enviar<',
  'Welcome back!': 'Bem-vinda de volta!', 'Total Orders': 'Pedidos', 'Completed': 'Concluído', 'In Progress': 'Em Andamento', 'Order #': 'Pedido #', "Oops! There's a slight delay.": 'Ops! Um pequeno atraso.', 'Processing': 'Processando', 'View Details': 'Ver Detalhes', 'December 3': '3 de dezembro', 'November 19': '19 de novembro',
};
const ORDER = Object.keys(UI.en.rules);
const COLORS = { 'fake-button': '#ff4fae', 'raw-element': '#e0912f', 'unknown-token': '#7a3cf0', 'unknown-class': '#0b6bd3', 'hardcoded-color': '#7a3cf0', 'hardcoded-font': '#0b6bd3', 'hardcoded-shadow': '#1f9e6e', 'hardcoded-size': '#e5484d' };

const $ = (id) => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
// Keeps only the name to use, taken from the checker's suggestion.
const instead = (fix) => [...new Set([...fix.matchAll(/--vr-[\w-]+|vr-[a-z]+--\w+/g)].map((m) => m[0]))].join(' ');
let lang = (navigator.language || '').startsWith('pt') ? 'pt' : 'en';
let ex = '01-confirm-pickup', side = 'before', openRule = null, active = 0;

// ---------- the two screens ----------
const fonts = new URL('examples/varal/fonts/', document.baseURI).href;
const varalCss = (VARAL.tokens + VARAL.components).replaceAll('url("fonts/', `url("${fonts}`);
const MARKS = `<style>
.dsk { position: absolute; z-index: 9; pointer-events: none; border: calc(1px * var(--k)) dashed #ff4fae; }
.dsk.on { border: calc(1.5px * var(--k)) solid #ff4fae; background: rgb(255 79 174 / .07); }
.dsk i { position: absolute; width: calc(8px * var(--k)); height: calc(8px * var(--k)); margin: calc(-4.5px * var(--k)); background: #fff; border: calc(1.5px * var(--k)) solid #ff4fae; }
.dsk-peer { position: absolute; z-index: 10; pointer-events: none; display: flex; transform-origin: 0 0; transform: scale(var(--k)); }
.dsk-peer svg { width: 20px; height: 20px; flex: none; }
.dsk-peer b { margin: 13px 0 0 -3px; padding: 3px 10px; border-radius: 99px; background: #ffe45c; color: #1a141a; font: 600 12px/1.5 "Geist Mono", ui-monospace, monospace; white-space: nowrap; max-width: 260px; overflow: hidden; text-overflow: ellipsis; }
</style>`;
const CURSOR = document.querySelector('.peer svg').outerHTML;

function prepare(name) {
  // Number the tags so a finding's line leads to its element.
  let inBody = false;
  let raw = RESULTS[ex].html[name];
  if (lang === 'pt') for (const [a, b] of Object.entries(SCREENS_PT)) raw = raw.replaceAll(a, b);
  const html = raw.split('\n').map((l, i) => {
    if (/<body/.test(l)) { inBody = true; return l; }
    return inBody ? l.replace(/<([a-z][a-z0-9]*)(?=[\s>])/g, `<$1 data-l="${i + 1}"`) : l;
  }).join('\n').replace(/<script[\s\S]*?<\/script>/g, '');
  return (name === 'after' ? html.replace(/<link rel="stylesheet"[^>]*>/g, '').replace('</head>', `<style>${varalCss}</style></head>`) : html).replace('</head>', MARKS + '</head>');
}

function load() {
  for (const name of ['before', 'after']) {
    const f = $(name);
    f.onload = () => { fit(); panel(); mark(); f.contentDocument?.fonts?.ready.then(mark); };
    f.srcdoc = prepare(name);
  }
}

function fit() {
  for (const f of [$('before'), $('after')]) {
    const w = f.parentElement.clientWidth, h = f.parentElement.clientHeight;
    if (!w) continue;
    Object.assign(f.style, { width: '375px', height: (h * 375) / w + 'px', transform: `scale(${w / 375})` });
    f.contentDocument?.documentElement?.style.setProperty('--k', 375 / w);
  }
}
new ResizeObserver(() => { fit(); mark(); }).observe($('canvas'));

function targets(doc, f) {
  const line = RESULTS[ex].html.before.split('\n')[f.line - 1];
  if (/^\s*</.test(line)) {
    const tag = f.found.match(/^<(\w+)>/)?.[1];
    const all = [...doc.querySelectorAll(`[data-l="${f.line}"]`)];
    return all.filter((e) => (tag ? e.localName === tag : f.rule === 'unknown-class' ? e.classList.contains(f.found) : true)).slice(0, 1);
  }
  for (const m of line.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (m[2].replace(/\s+/g, ' ').includes(f.found)) { try { return [...doc.querySelectorAll(m[1].trim())]; } catch { return []; } }
  }
  return [];
}

function mark() {
  for (const f of [$('before'), $('after')]) f.contentDocument?.querySelectorAll('.dsk, .dsk-peer').forEach((e) => e.remove());
  const doc = $(side).contentDocument;
  if (!doc?.body) return;
  const box = (e, on, label) => {
    const r = e.getBoundingClientRect(), y = doc.defaultView.scrollY;
    if (!r.width) return;
    const whole = e === doc.body, d = doc.createElement('div');
    d.className = 'dsk' + (on ? ' on' : '');
    const pad = whole ? 0 : 4;
    Object.assign(d.style, { left: r.left - pad + 'px', top: r.top + y - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    if (on && !whole) for (const [x, y2] of [[0, 0], [100, 0], [0, 100], [100, 100]]) { const h = doc.createElement('i'); h.style.left = x + '%'; h.style.top = y2 + '%'; d.append(h); }
    if (label) {
      const peer = doc.createElement('div'), b = doc.createElement('b'), k = parseFloat(doc.documentElement.style.getPropertyValue('--k')) || 1;
      peer.className = 'dsk-peer'; peer.innerHTML = CURSOR; b.textContent = label; peer.append(b); doc.body.append(peer);
      const room = doc.documentElement.clientWidth - peer.offsetWidth * k - 8;
      Object.assign(peer.style, { left: Math.max(4, Math.min(r.right - 26 * k, room)) + 'px', top: (whole ? 60 : r.bottom + y - 6 * k) + 'px' });
    }
    doc.body.append(d);
  };
  let first;
  if (side === 'after') {
    const n = NOTES[ex][active];
    [...doc.querySelectorAll(n[0])].forEach((e, i) => { box(e, true, i ? '' : 'Ariadna'); if (!i) first = e; });
  } else if (openRule) {
    const list = RESULTS[ex].before.filter((f) => f.rule === openRule);
    const now = targets(doc, list[active]), seen = new Set(now);
    list.forEach((f) => targets(doc, f).forEach((e) => { if (!seen.has(e)) { seen.add(e); box(e); } }));
    now.forEach((e, i) => box(e, true, i ? '' : name(list[active])));
    first = now[0];
  }
  if (first && first !== doc.body) {
    const r = first.getBoundingClientRect(), win = doc.defaultView;
    if (r.top < 40 || r.bottom > win.innerHeight - 10) win.scrollTo({ top: Math.max(0, r.top + win.scrollY - 90) });
  }
}

// A fake button is easier to recognise by its text than by its tag.
function name(f) {
  if (!/fake|raw/.test(f.rule)) return f.found.replace(/^[\w-]+: (?=#|white|linear)/, '');
  const e = targets($('before').contentDocument, f)[0];
  return e?.textContent.replace('✓', '').trim() || e?.placeholder || f.found;
}

// ---------- the panel ----------
function panel() {
  const t = UI[lang], out = [], found = RESULTS[ex][side];
  $('count').textContent = found.length; $('verdict').textContent = t.verdict[side];
  $('split').replaceChildren(...(side === 'after' ? [] : ORDER.map((rule) => { const i = el('i'); i.style.flex = found.filter((f) => f.rule === rule).length; i.style.background = COLORS[rule]; return i; })));
  const row = (i, parts) => {
    const li = el('li'), b = el('button', undefined, 'item'); b.type = 'button'; b.setAttribute('aria-pressed', i === active); b.append(...parts);
    b.onclick = () => { active = i; panel(); mark(); $('list').querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true }); };
    li.append(b); return li;
  };
  if (side === 'after') {
    const ul = el('ul', undefined, 'body');
    ul.append(...NOTES[ex].map((n, i) => row(i, [el('span', lang === 'pt' ? n[2] : n[1])])));
    out.push(ul);
  } else {
    for (const rule of ORDER) {
      const list = found.filter((f) => f.rule === rule);
      if (!list.length) continue;
      const open = rule === openRule, box = el('div', undefined, 'mod' + (open ? ' open' : '')), b = el('button', undefined, 'mod-head');
      box.style.setProperty('--c', COLORS[rule]);
      b.type = 'button'; b.dataset.rule = rule; b.setAttribute('aria-expanded', open);
      b.append(el('b', list.length), el('span', t.rules[rule][0]));
      b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
      b.onclick = () => { openRule = open ? null : rule; active = 0; panel(); mark(); $('list').querySelector(`[data-rule="${rule}"]`).focus({ preventScroll: true }); };
      box.append(b);
      if (open) {
        const wrap = el('div', undefined, 'body');
        if (t.rules[rule][1]) wrap.append(el('p', t.rules[rule][1]));
        const ul = el('ul');
        ul.append(...list.map((f, i) => {
          const parts = [], color = f.found.match(/#[0-9a-f]{3,8}/i);
          if (rule === 'hardcoded-color' && color) { const s = el('i'); s.style.background = color[0]; parts.push(s); }
          parts.push(el('code', name(f)));
          if (instead(f.fix)) parts.push(el('small', instead(f.fix)));
          return row(i, parts);
        }));
        wrap.append(ul); box.append(wrap);
      }
      out.push(box);
    }
  }
  const at = $('list').scrollTop;
  $('list').replaceChildren(...out);
  $('list').scrollTop = at;
}

function start() {
  active = 0;
  openRule = ORDER.find((r) => RESULTS[ex].before.some((f) => f.rule === r));
  $('list').scrollTop = 0;
  document.querySelectorAll('[data-frame]').forEach((f) => f.classList.toggle('on', f.dataset.frame === side));
}

// The title types itself once. The untyped part keeps its space, so nothing moves.
let typed = matchMedia('(prefers-reduced-motion: reduce)').matches, typing;
function title(text) {
  const done = el('span'), caret = el('span', '_', 'caret'), rest = el('span', undefined, 'rest');
  $('title').setAttribute('aria-label', text);
  $('title').replaceChildren(done, caret, rest);
  clearInterval(typing);
  let i = typed ? text.length : 0;
  const step = () => { done.textContent = text.slice(0, i); rest.textContent = text.slice(i); if (i++ >= text.length) { typed = true; clearInterval(typing); } };
  step();
  if (!typed) typing = setInterval(step, 38);
}

function words() {
  const t = UI[lang];
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = (lang === 'pt' ? PT : EN)[e.dataset.t]));
  document.querySelectorAll('[data-label]').forEach((e) => e.setAttribute('aria-label', t[e.dataset.label]));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  title(t.title);
  for (const s of ['before', 'after']) $(s).title = (lang === 'pt' ? PT : EN)[s];
}
function pressed() {
  document.querySelectorAll('[data-ex]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ex === ex));
  document.querySelectorAll('[data-side]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.side === side));
}
document.querySelectorAll('[data-ex]').forEach((b) => (b.onclick = () => { ex = b.dataset.ex; start(); pressed(); panel(); load(); }));
const show = (s) => { side = s; start(); pressed(); panel(); fit(); mark(); };
document.querySelectorAll('[data-side]').forEach((b) => (b.onclick = () => show(b.dataset.side)));
document.querySelectorAll('[data-frame]').forEach((f) => f.addEventListener('click', () => { if (f.dataset.frame !== side) show(f.dataset.frame); }));
document.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => { lang = b.dataset.lang; words(); load(); panel(); check(); }));

// ---------- the playground: choose a value, the real checker answers ----------
const PROPS = {
  fill: [['--vr-sky', 'background: var(--vr-sky)'], ['--vr-sun', 'background: var(--vr-sun); color: var(--vr-on-sun)'], ['#8b5cf6', 'background: #8b5cf6'], ['#ff4fae', 'background: #ff4fae']],
  radius: [['pill', 'border-radius: var(--vr-radius-pill)'], ['control', 'border-radius: var(--vr-radius-control)'], ['5px', 'border-radius: 5px']],
  padding: [['space-5', 'padding: 0 var(--vr-space-5)'], ['space-6', 'padding: 0 var(--vr-space-6)'], ['51px', 'padding: 0 51px']],
  element: [['Button', 'button'], ['div', 'div']],
};
const chosen = { fill: 2, radius: 0, padding: 0, element: 0 };
const scoped = document.createElement('style');
scoped.textContent = varalCss.replaceAll(':root', '#view');
document.head.append(scoped);

function check(focus) {
  const t = UI[lang], css = ['fill', 'radius', 'padding'].map((p) => PROPS[p][chosen[p]][1]);
  const tag = PROPS.element[chosen.element][1];
  const code = `<${tag} class="vr-button"${tag === 'div' ? ' onclick="confirm()"' : ''}\n  style="${css.join(';\n         ')}">\n  ${t.label}\n</${tag}>`;
  const found = dsCheck(code);
  const wrong = { fill: found.find((f) => f.rule === 'hardcoded-color'), radius: found.find((f) => /radius/.test(f.found)), padding: found.find((f) => /^padding/.test(f.found)), element: found.find((f) => f.rule === 'fake-button') };
  $('mood').textContent = found.length ? t.off(found.length) : t.ok;
  $('target').classList.toggle('off', found.length > 0);
  // Built from the fixed options above, never from typed text.
  const sample = document.createElement(tag === 'div' ? 'div' : 'span');
  sample.className = 'vr-button'; sample.style.cssText = css.join(';'); sample.textContent = t.label;
  $('view').replaceChildren(sample);
  $('props').replaceChildren(...Object.keys(PROPS).map((p) => {
    const g = el('div', undefined, 'prop'), opts = el('div', undefined, 'opts');
    g.setAttribute('role', 'group'); g.setAttribute('aria-label', t.props[p]);
    PROPS[p].forEach(([label], i) => {
      const b = el('button', p === 'fill' ? undefined : label, p === 'fill' ? 'swatch' : 'opt'); b.type = 'button'; b.dataset.id = p + i;
      b.setAttribute('aria-pressed', chosen[p] === i);
      if (p === 'fill') { b.setAttribute('aria-label', label); b.title = label; b.style.background = label.startsWith('--') ? VARAL.tokens.match(new RegExp(label + ': ([^;]+)'))[1] : label; }
      b.onclick = () => { chosen[p] = i; check(p + i); };
      opts.append(b);
    });
    const f = wrong[p], hint = f ? (p === 'element' ? t.key : instead(f.fix) ? `${t.use} ${instead(f.fix)}` : t.none) : '';
    g.append(el('span', t.props[p], 'name'), opts, el('p', hint, 'hint'));
    return g;
  }));
  if (focus) $('props').querySelector(`[data-id="${focus}"]`).focus({ preventScroll: true });
  paint(code, found);
}
function paint(code, found) {
  const out = []; let at = 0;
  for (const f of found) {
    const what = f.found.match(/^<\w+/)?.[0] ?? f.found, from = code.indexOf(what, f.rule === 'fake-button' ? 0 : at);
    if (from < at) continue;
    out.push(code.slice(at, from), el('mark', what)); at = from + what.length;
  }
  $('paint').replaceChildren(...out, code.slice(at));
}

document.querySelectorAll('.copy').forEach((b) => (b.onclick = async () => {
  const code = b.previousElementSibling;
  try { await navigator.clipboard.writeText(code.textContent); b.textContent = UI[lang].copied; }
  catch { getSelection().selectAllChildren(code); b.textContent = UI[lang].select; }
  setTimeout(() => (b.textContent = (lang === 'pt' ? PT : EN).copy), 1800);
}));

// ---------- the three skills ----------
const tabs = [...document.querySelectorAll('[role="tab"]')];
function skill(n, focus) {
  tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; $('p' + i).hidden = i !== n; });
  if (focus) tabs[n].focus();
}
tabs.forEach((b, i) => {
  b.onclick = () => skill(i);
  b.onkeydown = (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); skill((i + d + 3) % 3, true); } };
});

skill(0); start(); words(); pressed(); panel(); load(); check();
}
