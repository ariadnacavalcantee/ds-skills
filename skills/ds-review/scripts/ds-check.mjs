#!/usr/bin/env node
// ds-check: compares UI code with a design system contract (ds.config.json).
// No dependencies. Usage: node ds-check.mjs [--config ds.config.json] [--json] <files or folders...>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const EXTENSIONS = new Set(['.html', '.css', '.scss', '.jsx', '.tsx', '.vue', '.svelte']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);
const NAMED_COLORS = 'white|black|red|green|blue|gray|grey|yellow|orange|purple|pink|navy|teal|silver|gold|crimson|tomato|indigo|violet';
const COLOR_RE = new RegExp(`#[0-9a-f]{3,8}\\b|\\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\\([^)]*\\)|(?<![\\w-])(?:${NAMED_COLORS})(?![\\w-])`, 'gi');
const COLOR_PROP = /^(color|background|background-color|background-image|fill|stroke|outline|outline-color|accent-color|caret-color|text-decoration-color|border(-\w+)*)$/;
const SIZE_PROP = /^(padding|margin)(-\w+)*$|^(gap|row-gap|column-gap|font-size)$|^border(-\w+)*-radius$/;
const TW_PALETTE = /(?<![\w-])(?:bg|text|border|ring|from|via|to|fill|stroke|outline|divide|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}(?:\/\d+)?/g;
const TW_ARBITRARY = /(?<![\w-])-?[a-z][\w-]*-\[(#[0-9a-f]{3,8}|(?:rgb|hsl|oklch)a?\([^\]]*\)|-?[\d.]+(?:px|rem))\]/gi;

// Widths and heights are often legitimate, so only spacing, type and radius classes count as sizes.
const TW_SIZE = /^-?(?:p|m)[trblxyse]?-\[|^(?:gap|gap-x|gap-y|space-x|space-y|text)-\[|^rounded(?:-[a-z]{1,2})?-\[/;

// ---------- colour ----------
const clamp = (n) => Math.min(1, Math.max(0, n));
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

function hsl(h, s, l) {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

/** Returns [r, g, b, alpha] in 0..1, or null when the value is not a colour we can read. */
export function parseColor(input) {
  const v = String(input).trim().toLowerCase();
  if (v === 'white') return [1, 1, 1, 1];
  if (v === 'black') return [0, 0, 0, 1];
  let m = v.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) {
    const h = m[1].length < 6 ? [...m[1]].map((c) => c + c).join('') : m[1];
    const p = h.match(/../g).map((x) => parseInt(x, 16) / 255);
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  m = v.match(/^(rgba?|hsla?|oklch)\(([^)]*)\)$/);
  // shadcn/ui style: bare HSL channels such as "222 47% 11%"
  const bare = v.match(/^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/);
  if (bare) return [...hsl(+bare[1], bare[2] / 100, bare[3] / 100), 1];
  if (!m) return null;
  const parts = m[2].split(/[\s,/]+/).filter(Boolean);
  const num = (s, scale = 1) => (s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s) / scale);
  if (parts.length < 3 || parts.slice(0, 3).some((p) => Number.isNaN(parseFloat(p)))) return null;
  const a = parts[3] === undefined ? 1 : num(parts[3]);
  if (m[1].startsWith('rgb')) return [...parts.slice(0, 3).map((p) => num(p, 255)), a];
  if (m[1].startsWith('hsl')) return [...hsl(parseFloat(parts[0]), num(parts[1], 100), num(parts[2], 100)), a];
  const L = num(parts[0]);
  const C = parts[1].endsWith('%') ? num(parts[1]) * 0.4 : parseFloat(parts[1]);
  const H = (parseFloat(parts[2]) * Math.PI) / 180;
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const mm = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
  ].map((c) => clamp(toGamma(Math.max(0, c)))).concat(a);
}

function oklab([r, g, b]) {
  const [R, G, B] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function contrast(a, b) {
  const lum = (c) => { const [r, g, bl] = c.map(toLinear); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ---------- tokens ----------
const blank = (s) => s.replace(/[^\n]/g, ' ');
const stripCssComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, blank);

/** Reads custom properties, split by theme. A selector or @media mentioning "dark" is the dark theme. */
export function readTokens(css) {
  const themes = { light: {}, dark: {} };
  const stack = [];
  let buffer = '';
  const flush = () => {
    const m = buffer.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]+)$/);
    if (m) themes[stack.some((s) => /dark/i.test(s)) ? 'dark' : 'light'][m[1]] = m[2].trim();
    buffer = '';
  };
  for (const ch of stripCssComments(css)) {
    if (ch === '{') { stack.push(buffer); buffer = ''; }
    else if (ch === '}') { flush(); stack.pop(); }
    else if (ch === ';') flush();
    else buffer += ch;
  }
  return themes;
}

function resolveToken(value, map, depth = 0) {
  if (value === undefined || depth > 12) return undefined;
  const wrapped = value.match(/^(?:hsl|rgb|oklch)\(\s*(var\([^)]*\))\s*\)$/);
  const v = wrapped ? wrapped[1] : value;
  const m = v.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/);
  if (!m) return value;
  return resolveToken(map[m[1]] ?? m[2], map, depth + 1);
}

const toPx = (v) => {
  const m = String(v).trim().match(/^(-?[\d.]+)(px|rem)$/);
  return m ? Math.abs(parseFloat(m[1]) * (m[2] === 'rem' ? 16 : 1)) : null;
};

function sizeGroup(prop) {
  if (prop.includes('radius')) return /radius|round|corner/;
  if (prop === 'font-size') return /text|font-?size|\bfs\b|type/;
  return /space|spacing|gap|inset/;
}

function nearestSize(literal, prop, ds) {
  const px = toPx(literal);
  const group = sizeGroup(prop);
  const options = Object.keys(ds.themes.light)
    .filter((n) => group.test(n))
    .map((n) => ({ n, px: toPx(resolveToken(ds.themes.light[n], ds.themes.light)) }))
    .filter((o) => o.px !== null)
    .sort((a, b) => Math.abs(a.px - px) - Math.abs(b.px - px));
  if (!options.length) return 'no matching size token exists: report it as a gap';
  return options[0].px === px ? `use var(${options[0].n})` : `closest is var(${options[0].n}) (${options[0].px}px)`;
}

function nearestColor(literal, ds) {
  const c = parseColor(literal);
  if (!c) return 'use a colour token';
  const lab = oklab(c);
  const options = Object.keys(ds.themes.light)
    .map((n) => ({ n, c: parseColor(resolveToken(ds.themes.light[n], ds.themes.light)) }))
    .filter((o) => o.c)
    .map((o) => ({ n: o.n, d: Math.hypot(...oklab(o.c).map((x, i) => x - lab[i])) }))
    .sort((a, b) => a.d - b.d);
  if (!options.length) return 'use a colour token';
  if (options[0].d < 0.005) return `same value as var(${options[0].n}), but check the role`;
  if (options[0].d > 0.15) return 'nothing in the palette is close: choose a token by its role';
  return `closest is var(${options[0].n}), but choose by role`;
}

function nearestName(name, names) {
  const distance = (a, b) => {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const t = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = t;
      }
    }
    return row[b.length];
  };
  const best = [...names].map((n) => [n, distance(name, n)]).sort((a, b) => a[1] - b[1])[0];
  return best && best[1] <= Math.max(3, name.length / 3) ? `did you mean ${best[0]}?` : 'it does not exist in the design system';
}

// ---------- contract ----------
/** Builds the contract from text, so it also works without a file system. */
export function buildContract(config, tokensCss, sheetsCss) {
  const themes = readTokens(tokensCss);
  if (!Object.keys(themes.light).length) throw new Error('No custom properties found in the token files');
  const classes = new Set([...stripCssComments(sheetsCss).matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((m) => m[1]));
  return { config, themes, classes, components: config.components ?? [] };
}

export function loadContract(configPath) {
  const file = path.resolve(configPath);
  const base = path.dirname(file);
  const config = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!config.tokens?.length) throw new Error('ds.config.json needs "tokens": a list of CSS files');
  const read = (list) => (list ?? []).map((f) => fs.readFileSync(path.resolve(base, f), 'utf8')).join('\n');
  const own = [...config.tokens, ...(config.stylesheets ?? []), ...(config.ignore ?? [])].map((f) => path.resolve(base, f));
  return { ...buildContract(config, read(config.tokens), read(config.stylesheets)), own };
}

export function checkContrast(ds) {
  const findings = [];
  const hasDark = Object.keys(ds.themes.dark).length > 0;
  for (const theme of hasDark ? ['light', 'dark'] : ['light']) {
    const map = theme === 'dark' ? { ...ds.themes.light, ...ds.themes.dark } : ds.themes.light;
    for (const { text, on, min = 4.5 } of ds.config.contrast ?? []) {
      const [a, b] = [text, on].map((n) => parseColor(resolveToken(map[n], map) ?? ''));
      const where = { file: 'design system', line: 0, rule: 'contrast' };
      if (!a || !b || a[3] < 1 || b[3] < 1) {
        findings.push({ ...where, rule: 'contrast-unknown', found: `${text} on ${on} (${theme})`, fix: 'missing token, unreadable value or transparency: check this pair by hand' });
        continue;
      }
      const ratio = contrast(a.slice(0, 3), b.slice(0, 3));
      if (ratio < min) findings.push({ ...where, found: `${text} on ${on} (${theme}) is ${ratio.toFixed(2)}:1`, fix: `needs ${min}:1` });
    }
  }
  return findings;
}

// ---------- source scanning ----------
/** Finds opening tags, respecting quotes and JSX braces so `() => x` does not end the tag. */
function* openTags(src) {
  const re = /<([A-Za-z][\w.-]*)/g;
  let m;
  while ((m = re.exec(src))) {
    let i = re.lastIndex, quote = null, depth = 0;
    for (; i < src.length; i++) {
      const c = src[i];
      if (quote) { if (c === quote) quote = null; }
      else if (c === '"' || c === "'" || c === '`') quote = c;
      else if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === '>' && depth <= 0) break;
    }
    yield { tag: m[1], attrs: src.slice(re.lastIndex, i), at: m.index, attrsAt: re.lastIndex };
    if (/^(script|style)$/i.test(m[1])) {
      const end = src.toLowerCase().indexOf(`</${m[1].toLowerCase()}`, i);
      re.lastIndex = end < 0 ? src.length : end;
    } else re.lastIndex = m.index + m[0].length;
  }
}

const attr = (attrs, name) => {
  const m = attrs.match(new RegExp(`(?<![\\w-])${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{([^}]*)\\})`, 'i'));
  return m ? m[1] ?? m[2] ?? m[3] : undefined;
};

const VAR_CALL = /var\([^()]*(?:\([^()]*\)[^()]*)*\)/g;

export function checkSource(src, file, ds) {
  const findings = [];
  const ext = path.extname(file);
  const lines = src.split('\n');
  const lineAt = (i) => src.slice(0, i).split('\n').length;
  const add = (at, rule, found, fix) => {
    const line = lineAt(at);
    if (/ds-check-ignore/.test(lines[line - 1]) || /ds-check-ignore-next/.test(lines[line - 2] ?? '')) return;
    findings.push({ file, line, rule, found: found.trim().replace(/\s+/g, ' ').slice(0, 90), fix });
  };

  const isCss = ext === '.css' || ext === '.scss';
  let code = stripCssComments(src);
  if (!isCss) code = code.replace(/<!--[\s\S]*?-->/g, blank);

  const localVars = new Set([...code.matchAll(/(--[\w-]+)['"]?\s*:/g)].map((m) => m[1]));

  const checkDeclaration = (prop, value, at) => {
    const bare = value.replace(VAR_CALL, '');
    if (prop === 'box-shadow') {
      if (bare.trim() && !/^\s*(none|inherit|initial|unset)\s*(!important)?\s*$/.test(bare)) add(at, 'hardcoded-shadow', `${prop}: ${value}`, 'use a shadow token, or no shadow if the system has none');
      return;
    }
    if (COLOR_PROP.test(prop) || prop.startsWith('--')) {
      const colors = [...bare.replace(/url\([^)]*\)/g, '').matchAll(COLOR_RE)].map((m) => m[0]);
      if (colors.length) add(at, 'hardcoded-color', `${prop}: ${value}`, nearestColor(colors[0], ds));
    }
    if (SIZE_PROP.test(prop)) {
      const sizes = [...new Set([...bare.matchAll(/-?[\d.]+(?:px|rem)\b/g)].map((m) => m[0]).filter((s) => toPx(s) > 1))];
      if (sizes.length) add(at, 'hardcoded-size', `${prop}: ${value}`, sizes.map((s) => `${s}: ${nearestSize(s, prop, ds)}`).join('; '));
    }
    if (prop === 'font-family' && bare.trim() && !/^\s*(inherit|initial|unset)\s*$/.test(bare) && !/var\(/.test(value)) {
      add(at, 'hardcoded-font', `${prop}: ${value}`, 'use a font token');
    }
  };

  const checkCss = (css, offset) => {
    for (const m of css.matchAll(/(?<![\w-])(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]+)/g)) {
      if (css[m.index + m[0].length] === '{') continue; // selector such as a:hover
      checkDeclaration(m[1], m[2].trim(), offset + m.index);
    }
  };

  if (isCss) checkCss(code, 0);
  else {
    for (const m of code.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      // @font-face describes files, not design decisions
      const css = m[1].replace(/@font-face\s*\{[^}]*\}/g, blank);
      checkCss(css, m.index + m[0].indexOf('>') + 1);
    }
    for (const { tag, attrs, at, attrsAt } of openTags(code)) {
      const inline = attrs.match(/(?<![\w-])style\s*=\s*"([^"]*)"/);
      if (inline) checkCss(inline[1], attrsAt + inline.index + inline[0].indexOf('"') + 1);
      const jsx = attrs.match(/(?<![\w-])style\s*=\s*\{\{([\s\S]*?)\}\}/);
      if (jsx) {
        for (const d of jsx[1].matchAll(/['"]?([\w-]+)['"]?\s*:\s*(?:(['"`])(.*?)\2|(-?[\d.]+))/g)) {
          const prop = d[1].startsWith('--') ? d[1] : d[1].replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
          checkDeclaration(prop, d[3] ?? `${d[4]}px`, attrsAt + jsx.index + jsx[0].indexOf(d[0]));
        }
      }
      for (const name of ['fill', 'stroke']) {
        const v = attr(attrs, name);
        if (v && parseColor(v)) add(at, 'hardcoded-color', `${name}="${v}"`, nearestColor(v, ds));
      }

      const className = attr(attrs, 'class(?:Name)?') ?? '';
      const classes = className.split(/[\s"'`{},()?:]+/).filter(Boolean);
      for (const m of className.matchAll(TW_ARBITRARY)) {
        const isColor = parseColor(m[1]);
        if (!isColor && !TW_SIZE.test(m[0])) continue;
        add(at, isColor ? 'hardcoded-color' : 'hardcoded-size', m[0], isColor ? nearestColor(m[1], ds) : 'use a step from the scale');
      }
      if (ds.config.tailwindPalette !== 'allow') {
        for (const m of className.matchAll(TW_PALETTE)) add(at, 'hardcoded-color', m[0], 'use a semantic colour class from the design system');
      }
      const prefix = ds.config.classPrefix;
      if (prefix && ds.classes.size) {
        for (const c of classes) {
          if (c.startsWith(prefix) && !ds.classes.has(c)) add(at, 'unknown-class', c, nearestName(c, ds.classes));
        }
      }

      const type = attr(attrs, 'type');
      const matches = ds.components.filter((c) => [].concat(c.replaces ?? []).some((r) => {
        const s = r.match(/^([a-z0-9]+)(?:\[type=["']?([\w-]+)["']?\])?$/);
        return s && s[1] === tag && (!s[2] || s[2] === type);
      }));
      const specific = matches.filter((c) => [].concat(c.replaces).some((r) => r.includes(`[type=`)));
      const candidates = specific.length ? specific : matches;
      const satisfied = candidates.some((c) => (c.class && classes.includes(c.class)) || (c.alsoAccept ?? []).some((name) => attrs.includes(name)));
      if (candidates.length && !satisfied && type !== 'hidden') {
        add(at, 'raw-element', `<${tag}>`, `use ${candidates.map((c) => c.name + (c.class ? ` (.${c.class})` : c.import ? ` from ${c.import}` : '')).join(' or ')}`);
      }
      if (/^(div|span|li|p)$/.test(tag) && /(?<![\w-])(?:on:?click|@click|v-on:click)\s*=/i.test(attrs)) {
        const button = ds.components.find((c) => [].concat(c.replaces ?? []).includes('button'));
        add(at, 'fake-button', `<${tag}> with a click handler`, `keyboard users cannot reach it: use ${button?.name ?? 'a button'}`);
      }
    }
  }

  for (const m of code.matchAll(/var\(\s*(--[\w-]+)/g)) {
    const known = m[1] in ds.themes.light || m[1] in ds.themes.dark || localVars.has(m[1]);
    const external = (ds.config.allowVars ?? []).some((p) => m[1].startsWith(p));
    if (!known && !external) add(m.index, 'unknown-token', m[1], nearestName(m[1], Object.keys(ds.themes.light)));
  }
  return findings.sort((a, b) => a.line - b.line);
}

export function collectFiles(targets, ds) {
  const out = [];
  const ignored = (f) => ds.own.some((o) => f === o || f.startsWith(o + path.sep));
  const walk = (p) => {
    const full = path.resolve(p);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (SKIP_DIRS.has(path.basename(full)) || ignored(full)) return;
      for (const f of fs.readdirSync(full).sort()) walk(path.join(full, f));
    } else if (EXTENSIONS.has(path.extname(full)) && !ignored(full)) out.push(full);
  };
  targets.forEach(walk);
  return [...new Set(out)];
}

export function run(configPath, targets) {
  const ds = loadContract(configPath);
  const files = collectFiles(targets, ds);
  if (!files.length) throw new Error('No UI files found in: ' + targets.join(', '));
  const findings = files.flatMap((f) => checkSource(fs.readFileSync(f, 'utf8'), path.relative(process.cwd(), f), ds));
  return { system: ds.config.name ?? 'design system', files: files.length, findings: [...checkContrast(ds), ...findings] };
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const c = args.indexOf('--config');
  const config = c >= 0 ? args[c + 1] : 'ds.config.json';
  const targets = args.filter((a, i) => !a.startsWith('--') && (c < 0 || i !== c + 1));
  if (!targets.length || args.includes('--help')) {
    console.log('Usage: node ds-check.mjs [--config ds.config.json] [--json] <files or folders...>');
    process.exit(args.includes('--help') ? 0 : 2);
  }
  let result;
  try { result = run(config, targets); } catch (e) { console.error(`ds-check: ${e.message}`); process.exit(2); }
  if (json) console.log(JSON.stringify(result, null, 2));
  else {
    let last;
    for (const f of result.findings) {
      if (f.file !== last) console.log(`\n${(last = f.file)}`);
      console.log(`  ${String(f.line || '-').padStart(4)}  ${f.rule.padEnd(17)} ${f.found}\n        ${f.fix}`);
    }
    const n = result.findings.length;
    console.log(`\n${n ? `${n} finding${n > 1 ? 's' : ''}` : 'No findings'} in ${result.files} file${result.files > 1 ? 's' : ''}, checked against ${result.system}.`);
  }
  process.exitCode = result.findings.length ? 1 : 0;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main();
