import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run, checkSource, loadContract, contrast, parseColor, readTokens } from '../skills/ds-review/scripts/ds-check.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const varal = loadContract(at('examples/varal/ds.config.json'));
const rules = (src, file = 'x.html') => checkSource(src, file, varal).map((f) => f.rule);

test('examples: "after" is clean and "before" is not', () => {
  const cfg = at('examples/varal/ds.config.json');
  for (const ex of ['01-confirm-pickup', '02-late-order']) {
    assert.deepEqual(run(cfg, [at('examples', ex, 'after.html')]).findings, []);
    assert.ok(run(cfg, [at('examples', ex, 'before.html')]).findings.length > 20);
  }
});

test('contrast matches WCAG reference values', () => {
  const ratio = (a, b) => contrast(parseColor(a).slice(0, 3), parseColor(b).slice(0, 3));
  assert.equal(ratio('#000', '#fff').toFixed(2), '21.00');
  assert.equal(ratio('#777', '#fff').toFixed(2), '4.48');
});

test('reads hex, rgb, hsl, oklch and bare HSL channels as the same colour', () => {
  for (const v of ['#ff0000', 'rgb(255 0 0)', 'hsl(0, 100%, 50%)', '0 100% 50%', 'oklch(0.628 0.2577 29.23)']) {
    parseColor(v).slice(0, 3).forEach((c, i) => assert.ok(Math.abs(c - [1, 0, 0][i]) < 0.01, v));
  }
});

test('themes: selectors and media queries mentioning dark', () => {
  const t = readTokens(':root{--a:1}[data-theme="dark"]{--a:2}@media (prefers-color-scheme: dark){:root{--b:3}}');
  assert.deepEqual(t, { light: { '--a': '1' }, dark: { '--a': '2', '--b': '3' } });
});

test('literals: flagged in declarations, allowed for 0, 1px and tokens', () => {
  assert.deepEqual(rules('.a{padding:13px}', 'a.css'), ['hardcoded-size']);
  assert.deepEqual(rules('.a{padding:0 1px;margin:var(--vr-space-2) auto;width:300px}', 'a.css'), []);
  assert.deepEqual(rules('.a{box-shadow:0 2px 4px #000}.b{box-shadow:none}', 'a.css'), ['hardcoded-shadow']);
  assert.deepEqual(rules('.a:hover{color:currentColor;border-color:transparent}', 'a.css'), []);
  assert.deepEqual(rules('/* color: #fff */ .a{color:inherit}', 'a.css'), []);
});

test('smuggling a colour through a local variable is still a literal', () => {
  assert.deepEqual(rules('.a{--mine:#123456;color:var(--mine)}', 'a.css'), ['hardcoded-color']);
});

test('invented names get a suggestion', () => {
  const [f] = checkSource('<b style="color:var(--vr-inc)" >x</b>', 'x.html', varal);
  assert.equal(f.rule, 'unknown-token');
  assert.match(f.fix, /--vr-ink/);
  assert.deepEqual(rules('<i class="vr-buton"></i>'), ['unknown-class']);
});

test('raw elements: component classes satisfy the rule, typed inputs are specific', () => {
  assert.deepEqual(rules('<button class="vr-button">x</button><input type="radio" class="vr-choice-input"><input type="hidden">'), []);
  assert.deepEqual(rules('<input type="radio" class="vr-input">'), ['raw-element']);
});

test('text and scripts are not mistaken for styles', () => {
  assert.deepEqual(rules('<p>Paint it red: #fff, padding: 20px</p><script>const a = "<button>"; const color = "#fff";</script>'), []);
});

test('React, Tailwind, ignore comments, ignored folders and unreadable contrast', () => {
  const dir = at('tests/fixtures/react');
  const { findings, files } = run(path.join(dir, 'ds.config.json'), [dir]);
  assert.equal(files, 1);
  const got = findings.map((f) => `${f.line} ${f.rule}`).sort();
  assert.deepEqual(got, [
    '0 contrast', '0 contrast', '0 contrast-unknown', '0 contrast-unknown',
    '3 hardcoded-color', '3 hardcoded-size',
    '4 hardcoded-color', '4 hardcoded-size', '4 raw-element',
    '5 fake-button', '8 unknown-token', '9 hardcoded-size',
  ].sort());
});
