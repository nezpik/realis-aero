#!/usr/bin/env node
// The pages under docs/ are short routes into realis-aero.md. This holds them to what they say:
//   1. Structure: every page has a title, a one-line description repeated as its lead, and the spec's version; the
//      Previous/Next links form one chain through every page; llms.txt is generated from the pages and is current.
//   2. Links: every relative link and every #anchor in the pages, the spec, the changelog, AGENTS.md and the README resolves,
//      and no link points at an anchor that is ambiguous (a heading title used twice).
//   3. Names: the colour names, component tokens, and slot and layer utilities a page lists exist in the preset and in the token file, and each
//      utility is generated and uses the token its row names.
//   3b. Examples: each Tailwind example on a component page (and each state in its tables) is rendered with the preset alone and compared,
//      element by element, with the specimen's own element in light, dark and outdoor.
//   4. Troubleshooting: every symptom on that page is reproduced with the real Tailwind CLI and in Chromium.
// Usage: node tools/check-docs.mjs            check
//        node tools/check-docs.mjs --write    rewrite llms.txt from the pages, then check

import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdtempSync, mkdirSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));
const WRITE = process.argv.includes('--write');
let failed = 0, passed = 0;
const check = (ok, name, detail = '') => { if (ok) passed++; else { failed++; console.log(`FAIL ${name}${detail ? `: ${detail}` : ''}`); } };
const read = p => readFileSync(join(root, p), 'utf8');
const rel = p => relative(root, p).split(sep).join('/');

// ---------------------------------------------------------------- the pages
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []; });
const spec = read('realis-aero.md');
const version = (spec.match(/^# Realis Aero Design System v([\d.]+)/m) || [])[1];
check(!!version, 'the spec states its version');

const pages = walk(join(root, 'docs')).map(file => {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (m) for (const l of m[1].split('\n')) { const k = l.match(/^(\w+): "(.*)"$/); if (k) fm[k[1]] = k[2]; }
  return { file, path: rel(file), dir: dirname(rel(file)).split('/').pop(), src, body: m ? src.slice(m[0].length) : src, fm, hasFm: !!m };
});
check(pages.length > 0, 'there are pages under docs/');

for (const p of pages) {
  const at = `${p.path}:`;
  check(p.hasFm && p.fm.title && p.fm.description && p.fm.version, `${at} frontmatter has title, description and version`);
  const d = p.fm.description || '';
  check(d.length >= 40 && d.length <= 160 && /[.]$/.test(d), `${at} description is one sentence of 40 to 160 characters`, `${d.length} characters`);
  check(p.fm.version === version, `${at} version is the spec's (${version})`, p.fm.version);
  const h1 = p.body.split('\n').filter(l => /^# /.test(l));
  check(h1.length === 1 && h1[0] === `# ${p.fm.title}`, `${at} has exactly one H1, equal to the title`, h1.join(' | '));
  const lead = (p.body.split(/^# .*$/m)[1] || '').trim().split('\n\n')[0];
  check(lead === d, `${at} the lead paragraph is the description`, lead.slice(0, 60));
  check(/\n> Index of all pages for agents: \[llms\.txt\]\((\.\.\/)+llms\.txt\)\n/.test('\n' + p.body), `${at} points agents to llms.txt`);
}

// Previous/Next: one chain through every page, each link's text the target's title.
const byPath = new Map(pages.map(p => [p.path, p]));
const navOf = (p, which) => { const m = p.body.match(new RegExp(`^${which}: \\[([^\\]]+)\\]\\(([^)]+)\\)$`, 'm')); return m && { text: m[1], target: rel(resolve(dirname(p.file), m[2])) }; };
const starts = pages.filter(p => !navOf(p, 'Previous'));
check(starts.length === 1, 'exactly one page has no Previous link', starts.map(p => p.path).join(', '));
const chain = [];
for (let p = starts[0], seen = new Set(); p && !seen.has(p.path); ) {
  seen.add(p.path); chain.push(p);
  const n = navOf(p, 'Next');
  if (!n) break;
  const q = byPath.get(n.target);
  check(!!q && q.fm.title === n.text, `${p.path}: Next is a page, named by its title`, JSON.stringify(n));
  const back = q && navOf(q, 'Previous');
  check(!!back && back.target === p.path && back.text === p.fm.title, `${q ? q.path : n.target}: Previous points back to ${p.path}`);
  p = q;
}
check(chain.length === pages.length, 'the Previous/Next chain reaches every page once', `${chain.length} of ${pages.length}`);

// llms.txt is generated from the chain.
const GROUPS = { 'get-started': 'Get started', foundations: 'Foundations', components: 'Components' };
const REFERENCE = [
  ['Specification', 'realis-aero.md', 'The full document: principles, tokens, materials, states, components, implementation and verification.'],
  ['Changelog', 'CHANGELOG.md', 'What changed in each version, and the defects the checks found.'],
  ['Token file', 'tokens/realis-aero.tokens.css', 'The source of truth for every value: three tiers, light, dark and outdoor, three densities.'],
  ['Agent guide', 'AGENTS.md', 'Rules for changing this repository, and the template for a component page.'],
];
let llms = `# Realis Aero\n\n> A design system for interfaces that show how a real system is doing: tokens, a spec, a specimen and checks. Every page below is plain Markdown, and every link is relative to this file. The whole spec is one file, realis-aero.md.\n`;
for (const [dir, title] of Object.entries(GROUPS)) {
  const inGroup = chain.filter(p => p.dir === dir);
  if (inGroup.length) llms += `\n## ${title}\n${inGroup.map(p => `- [${p.fm.title}](${p.path}): ${p.fm.description}`).join('\n')}\n`;
}
check(chain.every(p => GROUPS[p.dir]), 'every page sits in a known group folder', chain.filter(p => !GROUPS[p.dir]).map(p => p.path).join(', '));
llms += `\n## Reference\n${REFERENCE.map(([t, f, d]) => `- [${t}](${f}): ${d}`).join('\n')}\n`;
if (WRITE) writeFileSync(join(root, 'llms.txt'), llms);
check(existsSync(join(root, 'llms.txt')) && read('llms.txt') === llms, 'llms.txt is what the pages generate (run npm run build:docs)');

// ---------------------------------------------------------------- links
const slug = s => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').toLowerCase().replace(/<[^>]+>/g, '').replace(/&amp;/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');
const outsideFences = src => { let f = false; return src.split('\n').map(l => (/^```/.test(l) ? (f = !f, '') : f ? '' : l)).join('\n'); };
const anchorCache = new Map();
const anchorsOf = file => {
  if (anchorCache.has(file)) return anchorCache.get(file);
  const src = readFileSync(file, 'utf8'), counts = new Map();
  if (file.endsWith('.html')) { for (const m of src.matchAll(/\bid="([^"]+)"/g)) counts.set(m[1], 1); }
  else for (const l of outsideFences(src).split('\n')) { const m = l.match(/^#{1,6} (.*)$/); if (m) counts.set(slug(m[1]), (counts.get(slug(m[1])) || 0) + 1); }
  anchorCache.set(file, counts); return counts;
};
let links = 0;
for (const file of [...pages.map(p => p.file), ...['realis-aero.md', 'CHANGELOG.md', 'AGENTS.md', 'README.md', 'llms.txt'].map(f => join(root, f)).filter(existsSync)]) {
  const text = file.endsWith('llms.txt') ? readFileSync(file, 'utf8') : outsideFences(readFileSync(file, 'utf8')).replace(/`[^`\n]*`/g, '');
  for (const m of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = m[1];
    if (/^(https?:|mailto:)/.test(href)) continue;
    links++;
    const [path, anchor] = href.split('#');
    const target = path ? resolve(dirname(file), path) : file;
    const name = `${rel(file)} -> ${href}`;
    if (!existsSync(target)) { check(false, `${name}: the file exists`); continue; }
    if (!anchor) { check(true, name); continue; }
    if (!/\.(md|html)$/.test(target)) { check(false, `${name}: an anchor into a file that has none`); continue; }
    const n = anchorsOf(target).get(anchor) || 0;
    check(n === 1, `${name}: the anchor names exactly one heading or id`, n === 0 ? 'no such heading' : `${n} headings share it`);
  }
}

// ---------------------------------------------------------------- names a page lists
const preset = require(join(root, 'tokens/dist/tailwind.preset.cjs'));
const flat = {};
const flatten = (prefix, v) => { if (typeof v === 'string') flat[prefix] = v; else for (const [k, x] of Object.entries(v)) flatten(k === 'DEFAULT' ? prefix : `${prefix}-${k}`, x); };
for (const [g, v] of Object.entries(preset.theme.colors)) flatten(g, v);
const tokenCss = read('tokens/realis-aero.tokens.css');
const declared = v => new RegExp(`^\\s*${v.replace(/[-]/g, '\\-')}:`, 'm').test(tokenCss);
const color = byPath.get('docs/foundations/color.md');
if (color) {
  const rows = [...color.body.matchAll(/^\| [^|]+ \| `([a-z-]+)` \| `(--[a-z-]+)` \|$/gm)];
  check(rows.length >= 15, 'color: the name table is there', String(rows.length));
  for (const [, name, v] of rows) check(flat[name] === `var(${v})` && declared(v), `color: ${name} is ${v} in the preset, and the token file declares it`, `${flat[name]}`);
}
// Every page that lists component tokens: each row must point at the semantic token the token file gives it.
const sectionsOf = body => Object.fromEntries(body.split(/^## /m).slice(1).map(x => [x.slice(0, x.indexOf('\n')).trim(), x.slice(x.indexOf('\n') + 1)]));
const tableRows = (text, header) => { const lines = text.split('\n'); const i = lines.findIndex(l => l.startsWith(header)); const rows = []; if (i < 0) return rows; for (let j = i + 2; j < lines.length && lines[j].startsWith('|'); j++) rows.push(lines[j].split('|').slice(1, -1).map(c => c.trim())); return rows; };
const ticks = cell => [...cell.matchAll(/`([^`]+)`/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean);
const COMPONENTS = ['button', 'card', 'dialog', 'field', 'metric'].map(n => byPath.get(`docs/components/${n}.md`)).filter(Boolean);
const TOKEN_COUNT = { button: 7, card: 2, field: 3 };
for (const pg of COMPONENTS) {
  const name = pg.path.split('/').pop().replace('.md', '');
  const rows = tableRows(pg.body, '| Component token |').map(r => [ticks(r[0])[0], ticks(r[1])[0]]);
  check(rows.length === (TOKEN_COUNT[name] ?? 0), `${name}: the component tokens it lists`, `${rows.length}`);
  for (const [c, sem] of rows) check(new RegExp(`^\\s*${c}:\\s*var\\(${sem}\\);`, 'm').test(tokenCss), `${name}: ${c} points at ${sem} in the token file`);
}
const bare = Object.entries(preset.theme.colors).filter(([, v]) => v && typeof v === 'object' && 'DEFAULT' in v).map(([k]) => k).sort().join(' ');
check(bare === 'rail surface', 'troubleshooting: only surface and rail have a bare name', bare);

// ---------------------------------------------------------------- troubleshooting, reproduced
const { chromium } = require('playwright');
const dir = mkdtempSync(join(tmpdir(), 'realis-aero-docs-'));
for (const d of ['src', 'out']) mkdirSync(join(dir, d));
cpSync(join(root, 'tokens/realis-aero.tokens.css'), join(dir, 'realis/tokens/realis-aero.tokens.css'), { recursive: true });
cpSync(join(root, 'fonts'), join(dir, 'realis/fonts'), { recursive: true });
writeFileSync(join(dir, 'tailwind.config.cjs'), `module.exports = { presets: [require(${JSON.stringify(join(root, 'tokens/dist/tailwind.preset.cjs'))})], content: ['./src/*.html'] };\n`);
const MARKUP = `<div id="ok" class="bg-surface text-ink-primary h-control font-sans">ok</div>
<div id="bare" class="text-ink">bare</div>
<div id="white" class="bg-white">white</div>
<div id="gray" class="text-gray-500 bg-blue-500">gray</div>
<div id="alpha" class="bg-surface/50 bg-action-primary/20">alpha</div>
<div id="btn" class="inline-flex h-control items-center rounded-pill bg-action-primary px-pad text-ink-on-action hover:bg-action-primary-hover">Apply</div>
<div id="panel" data-theme="dark"><div id="inner" class="bg-surface">inner</div><div id="rootonly" style="background: var(--probe-root)">r</div><div id="everywhere" style="background: var(--probe-all)">a</div></div>
<div id="light-probe" data-theme="light" style="background: var(--color-surface)">l</div>
<div id="dark-probe" data-theme="dark" style="background: var(--color-surface)">d</div>
<div id="on-action-probe" style="color: var(--color-text-on-action)">x</div><div id="action-probe" style="background: var(--color-action-primary)">x</div>
<style>:root { --probe-root: var(--color-surface); } :root, [data-theme] { --probe-all: var(--color-surface); }</style>`;
writeFileSync(join(dir, 'src/index.html'), MARKUP);

// What the component pages say they use: the slot tables and the layer table, and the examples they show.
const UTIL = [], LAYER_UTILS = [];
for (const pg of COMPONENTS) {
  for (const [, tok, util] of tableRows(pg.body, '| Slot |')) for (const cls of ticks(util)) { UTIL.push({ page: pg.path, token: ticks(tok)[0], cls }); check(declared(ticks(tok)[0]), `${pg.path}: ${ticks(tok)[0]} is declared in the token file`); }
  for (const [, , util] of tableRows(pg.body, '| Layer |')) LAYER_UTILS.push(...ticks(util).map(cls => ({ page: pg.path, cls })));
}
const blocks = (pg, heading) => [...(sectionsOf(pg.body)[heading] || '').matchAll(/```html\n([\s\S]*?)```/g)].map(m => m[1].trim());
const editTag = (html, needle, remove, add) => { let done = false; return html.replace(/class="([^"]*)"/g, (all, c) => { if (done || !c.includes(needle)) return all; done = true; const rm = new Set(remove); return `class="${[...c.split(/\s+/).filter(x => x && !rm.has(x)), ...add].join(' ')}"`; }); };
const EX = [];
const metric = byPath.get('docs/components/metric.md'), field = byPath.get('docs/components/field.md'), card = byPath.get('docs/components/card.md'), dialog = byPath.get('docs/components/dialog.md');
if (metric) {
  const [live] = blocks(metric, 'In Tailwind');
  const roles = [[':scope', ':scope'], [':scope > :nth-child(1)', '.state-label'], [':scope > :nth-child(1) svg', '.mark'], [':scope > :nth-child(2)', '.metric__name'], [':scope > :nth-child(3)', '.metric__value'], [':scope > :nth-child(3) > span', '.metric__unit'], [':scope > :nth-child(4)', '.metric__meta']];
  const rows = tableRows(sectionsOf(metric.body)['In Tailwind'], '| State |');
  check(rows.length === 8 && !!live, 'metric: eight states and an example', String(rows.length));
  for (const [state, fam, rm, add, val] of rows) {
    let h = live.replaceAll('state-live-', `state-${ticks(fam)[0]}-`);
    h = editTag(h, 'rounded-lg', ticks(rm), ticks(add)); h = editTag(h, 'text-metric-md', [], ticks(val));
    EX.push({ id: `metric-${state.toLowerCase()}`, html: h, file: 'index.html', root: `.metric[data-state="${state.toLowerCase()}"]`, roles, min: 6 });
  }
}
if (field) {
  const [rest] = blocks(field, 'In Tailwind');
  const roles = [[':scope', ':scope'], [':scope > label', '.field__label'], [':scope > div', '.field__control', 'h'], [':scope > div > input', 'input', 'h'], [':scope > div > span', '.field__unit'], [':scope > span', '.field__message'], [':scope > span > svg', '.field__message .mark']];
  const rows = tableRows(sectionsOf(field.body)['In Tailwind'], '| State |');
  check(rows.length === 5 && !!rest, 'field: five states and an example', String(rows.length));
  for (const [state, crm, cadd, iadd, mcol, mark] of rows) {
    let h = editTag(rest, 'min-h-control', ticks(crm), ticks(cadd)); h = editTag(h, 'flex-1', [], ticks(iadd)); h = editTag(h, 'text-caption', ['text-ink-muted'], ticks(mcol));
    const m = ticks(mark)[0];
    if (m) h = h.replace(/(<span class="[^"]*text-caption[^"]*"[^>]*>)([^<]*)(<\/span>)/, `$1<svg class="size-4 flex-none text-state-${m}-mark" aria-hidden="true"><use href="#m-${m}"/></svg><span>$2</span>$3`);
    EX.push({ id: `field-${state.toLowerCase()}`, html: h, file: 'index.html', root: `.field[data-state="${state.toLowerCase().replace('-', '')}"]`, roles, min: 6, focus: state === 'Rest' });
  }
}
if (card) EX.push({ id: 'card', html: blocks(card, 'In Tailwind')[0], file: 'index.html', root: '.ladder > .card', min: 5, roles: [[':scope', ':scope'], [':scope > div', '.card__body'], [':scope > div > span', '.card__body > .caption'], [':scope > div > div', '.inset'], [':scope > div > div > span', '.inset .caption']] });
if (dialog) EX.push({ id: 'dialog', html: blocks(dialog, 'In Tailwind')[0], file: 'sheet.html', root: '#confirm-bd', min: 4, roles: [[':scope', ':scope'], [':scope > div', '#confirm', 'w'], ['h2', 'h2'], ['p', 'p']], reveal: '#confirm-bd' });
writeFileSync(join(dir, 'src/examples.html'), `<body class="bg-canvas text-ink-primary tabular-nums">\n${EX.map(e => e.html).join('\n')}\n${[...UTIL, ...LAYER_UTILS].map(u => `<i class="${u.cls}"></i>`).join('')}`);
const ENTRIES = {
  full: '@import "./realis/tokens/realis-aero.tokens.css";\n@import "./realis/fonts/realis-aero.fonts.css";\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n',
  tokensonly: '@import "./realis/tokens/realis-aero.tokens.css";\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n',
  none: '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n',
};
const cli = require.resolve('tailwindcss/lib/cli.js');
const css = {};
let cliOutput = '';
for (const [name, text] of Object.entries(ENTRIES)) {
  writeFileSync(join(dir, `${name}.css`), text);
  const run = spawnSync(process.execPath, [cli, '-c', join(dir, 'tailwind.config.cjs'), '-i', join(dir, `${name}.css`), '-o', join(dir, `out/${name}.css`)], { cwd: dir, encoding: 'utf8' });
  cliOutput += (run.stdout || '') + (run.stderr || '');
  check(run.status === 0, `the Tailwind CLI builds ${name}.css`, run.stderr);
  css[name] = readFileSync(join(dir, `out/${name}.css`), 'utf8');
}
const has = (c, cls) => new RegExp(`\\.${cls.replace(/[/]/g, '\\\\/')}\\s*[{,:]`).test(c);
const T = (cond, name, detail) => check(cond, `troubleshooting: ${name}`, detail);
T(!/warn|error|unknown|not found/i.test(cliOutput), 'the build says nothing about the unknown classes', cliOutput.trim().slice(0, 200));
T(!['bg-white', 'text-gray-500', 'bg-blue-500'].some(c => has(css.full, c)), 'bg-white, text-gray-500 and bg-blue-500 generate no CSS');
T(!['bg-surface/50', 'bg-action-primary/20'].some(c => has(css.full, c)), 'bg-surface/50 and bg-action-primary/20 generate no CSS');
T(!has(css.full, 'text-ink') && has(css.full, 'text-ink-primary'), 'text-ink generates no CSS, and text-ink-primary does');

const browser = await chromium.launch();
let n = 0;
async function open({ css: entry = 'full', attrs = '', scheme = 'light', link = false }) {
  const ctx = await browser.newContext({ colorScheme: scheme });
  const page = await ctx.newPage();
  const failedRequests = [], consoleMessages = [];
  page.on('console', m => consoleMessages.push(`${m.type()}: ${m.text()}`));
  page.on('response', r => { if (r.status() >= 400) failedRequests.push(r.status()); });
  page.on('requestfailed', () => failedRequests.push('failed'));
  const file = join(dir, `out/page-${n++}.html`);
  writeFileSync(file, `<!doctype html><html ${attrs}><head><link rel="stylesheet" href="${entry}.css">${link ? '<link rel="stylesheet" href="../realis/fonts/realis-aero.fonts.css">' : ''}</head><body>${MARKUP}</body></html>`);
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(async () => { document.getElementById('ok').textContent += ''; await document.fonts.ready; });
  await page.waitForTimeout(150);
  return { page, ctx, failedRequests, consoleMessages };
}
const style = (page, id, prop) => page.evaluate(([id, prop]) => getComputedStyle(document.getElementById(id))[prop], [id, prop]);
const faces = page => page.evaluate(() => [...document.fonts].filter(f => f.family === 'Source Sans 3').map(f => f.status));

{ // the theme, and the pieces that do not apply
  const { page, ctx, consoleMessages } = await open({ attrs: 'data-theme="light"' });
  const lightSurface = await style(page, 'light-probe', 'backgroundColor'), darkSurface = await style(page, 'dark-probe', 'backgroundColor');
  T(lightSurface !== darkSurface && lightSurface !== 'rgba(0, 0, 0, 0)', 'light and dark surfaces are two different, real colours', `${lightSurface} | ${darkSurface}`);
  T(await style(page, 'white', 'backgroundColor') === 'rgba(0, 0, 0, 0)' && await style(page, 'alpha', 'backgroundColor') === 'rgba(0, 0, 0, 0)', 'bg-white and a bg-surface/50 element are left transparent');
  T(await style(page, 'bare', 'color') !== await style(page, 'ok', 'color'), 'text-ink leaves the text a different colour from text-ink-primary', await style(page, 'bare', 'color'));
  T(await style(page, 'ok', 'backgroundColor') === lightSurface, 'bg-surface is the light surface under data-theme="light"');
  const btn = await page.evaluate(() => { const c = id => getComputedStyle(document.getElementById(id)); return { bg: c('btn').backgroundColor, want: c('action-probe').backgroundColor, h: c('btn').height, fg: c('btn').color, wantFg: c('on-action-probe').color, r: c('btn').borderRadius }; });
  T(btn.bg === btn.want && btn.fg === btn.wantFg && btn.h === '36px' && parseFloat(btn.r) > 100, 'the Tailwind primary button on the Button page is the action colour, 36px tall, with its on-action label and a pill radius', JSON.stringify(btn));
  T(await style(page, 'inner', 'backgroundColor') === darkSurface, 'a data-theme="dark" panel inside a light page is dark');
  T(await style(page, 'rootonly', 'backgroundColor') === lightSurface && await style(page, 'everywhere', 'backgroundColor') === darkSurface, 'a derived token declared on :root alone keeps the root theme in a themed panel; on :root, [data-theme] it follows the panel');
  T(!(await faces(page)).includes('loaded') && (await faces(page)).includes('error') && consoleMessages.some(m => /^error/.test(m)), 'with the fonts stylesheet @import-ed through the CLI, the face ends in error and the browser logs the failed request', JSON.stringify([await faces(page), consoleMessages]));
  await ctx.close();
}
{ const { page, ctx, consoleMessages } = await open({ css: 'none' });
  T(consoleMessages.length === 0, 'with no token file the console stays empty', consoleMessages.join(' | '));
  T(await style(page, 'ok', 'backgroundColor') === 'rgba(0, 0, 0, 0)' && await style(page, 'ok', 'height') !== '36px', 'with no token file, bg-surface is transparent and h-control has no height', await style(page, 'ok', 'height')); await ctx.close(); }
{ const { page, ctx, consoleMessages } = await open({ css: 'tokensonly' });
  T((await faces(page)).length === 0 && consoleMessages.length === 0, 'with no fonts stylesheet, no Source Sans 3 face is declared and the console stays empty', consoleMessages.join(' | ')); await ctx.close();
  const l = await open({ css: 'tokensonly', link: true });
  T((await faces(l.page)).includes('loaded') && l.failedRequests.length === 0, 'linking the fonts stylesheet on its own loads the face, with no failed request', JSON.stringify([await faces(l.page), l.failedRequests])); await l.ctx.close(); }
{ const lightSurface = await (async () => { const { page, ctx } = await open({ attrs: 'data-theme="light"' }); const v = await style(page, 'light-probe', 'backgroundColor'); await ctx.close(); return v; })();
  const a = await open({ scheme: 'dark' }); const sysDark = await style(a.page, 'ok', 'backgroundColor'); await a.ctx.close();
  const b = await open({ scheme: 'dark', attrs: 'data-theme="light"' }); const pinned = await style(b.page, 'ok', 'backgroundColor'); await b.ctx.close();
  T(sysDark !== lightSurface && pinned === lightSurface, 'with no data-theme a dark system gets dark; data-theme="light" pins light on a dark system', JSON.stringify([sysDark, pinned, lightSurface])); }
for (const [d, h] of [['comfortable', '36px'], ['compact', '28px'], ['touch', '44px']]) {
  const { page, ctx } = await open({ attrs: `data-density="${d}"` });
  T(await style(page, 'ok', 'height') === h, `data-density="${d}" makes h-control ${h}`, await style(page, 'ok', 'height')); await ctx.close();
}
{ const { page, ctx } = await open({}); T(await style(page, 'ok', 'height') === '36px', 'with no data-density, h-control is 36px', await style(page, 'ok', 'height')); await ctx.close(); }

// The slot tables and layer table: every utility is generated and points at the token its row names.
const esc = c => c.replace(/[^\w-]/g, '\\$&');
const rule = cls => [...css.full.matchAll(new RegExp(`\\.${esc(cls)}(?:::before)?\\s*\\{([^}]*)\\}`, 'g'))].map(m => m[1]).join(' ') || undefined;
for (const u of UTIL) { const r = rule(u.cls); check(!!r && r.includes(`var(${u.token})`), `${u.page}: ${u.cls} is generated and uses ${u.token}`, r ? r.trim().slice(0, 120) : 'no rule'); }
for (const u of LAYER_UTILS) check(!!rule(u.cls), `${u.page}: ${u.cls} is generated`);

// Each example is rendered with the preset alone and compared with the specimen's own element, in every theme.
const PROPS = ['display', 'backgroundColor', 'color', 'borderTopWidth', 'borderTopStyle', 'borderTopColor', 'borderInlineStartWidth', 'borderInlineStartStyle', 'borderInlineStartColor', 'borderTopLeftRadius', 'boxShadow', 'paddingTop', 'paddingInlineStart', 'paddingInlineEnd', 'rowGap', 'columnGap', 'maxWidth', 'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'fontStyle', 'fontVariantNumeric', 'textDecorationLine'];
const readRoles = (page, rootSel, wrapper, roles, side) => page.evaluate(([rootSel, wrapper, roles, side, PROPS]) => {
  const root = wrapper ? document.querySelector(`[data-ex="${wrapper}"]`).firstElementChild : document.querySelector(rootSel);
  return roles.map(r => {
    const sel = r[side], e = sel === ':scope' ? root : root && root.querySelector(sel);
    if (!e) return null;
    const c = getComputedStyle(e), b = e.getBoundingClientRect(), o = {};
    for (const p of PROPS) o[p] = c[p];
    const h = getComputedStyle(e, '::before'); o.holder = h.content === 'none' || h.position !== 'absolute' ? 'none' : [h.borderInlineStartWidth, h.borderInlineStartStyle, h.borderInlineStartColor, h.borderBlockEndWidth, h.borderBlockEndColor, h.borderTopWidth, h.borderEndStartRadius, h.insetInlineStart, h.insetBlockEnd, h.width, h.height].join(' ');
    if (r[2] && r[2].includes('h')) o.height = Math.round(b.height * 100) / 100;
    if (r[2] && r[2].includes('w')) o.width = Math.round(b.width * 100) / 100;
    return o;
  });
}, [rootSel, wrapper, roles, side, PROPS]);
const norm = (o, p) => { let v = o[p]; if (/^border(Top|InlineStart)(Style|Color)$/.test(p) && o[p.replace(/(Style|Color)$/, 'Width')] === '0px') return '(no border)'; if (p === 'boxShadow') v = v.split(/, (?=rgba?\()/).filter(x => !/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px$/.test(x)).join(', ') || 'none'; return v; };
const harness = join(dir, 'out');
for (const theme of ['light', 'dark', 'outdoor']) {
  const file = join(harness, `examples-${theme}.html`);
  writeFileSync(file, `<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8"><link rel="stylesheet" href="full.css"><link rel="stylesheet" href="../realis/fonts/realis-aero.fonts.css"><style>body{padding:16px;display:grid;gap:12px;width:480px}</style></head><body class="bg-canvas text-ink-primary tabular-nums">${EX.map(e => `<div data-ex="${e.id}">${e.html}</div>`).join('')}</body></html>`);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const mine = await ctx.newPage(); await mine.goto(pathToFileURL(file).href); await mine.evaluate(() => document.fonts.ready);
  const specimens = {};
  for (const f of new Set(EX.map(e => e.file))) { const pg = await ctx.newPage(); await pg.goto(`${pathToFileURL(join(root, 'specimen', f)).href}?theme=${theme}`); await pg.evaluate(() => { for (const h of document.querySelectorAll('#confirm-bd')) h.hidden = false; return document.fonts.ready; }); specimens[f] = pg; }
  for (const e of EX) {
    const a = await readRoles(specimens[e.file], e.root, null, e.roles, 1), c = await readRoles(mine, null, e.id, e.roles, 0);
    const diffs = []; let compared = 0;
    e.roles.forEach((r, i) => { if (!a[i]) { if (c[i]) diffs.push(`${r[0]}: the example has an element the specimen lacks`); return; } if (!c[i]) return diffs.push(`${r[0]}: the example has no such element`); compared++; for (const p of [...PROPS, 'holder', 'height', 'width']) if (a[i][p] !== undefined && norm(a[i], p) !== norm(c[i], p)) diffs.push(`${r[1]} ${p}: specimen ${norm(a[i], p)}, example ${norm(c[i], p)}`); });
    check(diffs.length === 0 && compared >= e.min, `${e.id} on its page is computed the same as the specimen (${theme}): ${compared} elements`, diffs.slice(0, 4).join(' | ') || `only ${compared} compared`);
    if (e.focus) {
      const ring = (pg, sel) => pg.evaluate(sel => { document.querySelector(sel).focus({ focusVisible: true }); const c = getComputedStyle(document.querySelector(sel).parentElement); return [c.outlineStyle, c.outlineWidth, c.outlineColor, c.outlineOffset].join(' '); }, sel);
      const ra = await ring(specimens[e.file], `${e.root} input`), rm = await ring(mine, `[data-ex="${e.id}"] input`);
      check(ra === rm && ra.startsWith('solid 2px'), `${e.id}: the focus ring is the specimen's (${theme})`, `${ra} | ${rm}`);
    }
  }
  await ctx.close();
}
await browser.close();

console.log(failed ? `\n${failed} docs check(s) failed, ${passed} passed.` : `\nAll ${passed} docs checks passed (${pages.length} pages, ${links} links).`);
process.exit(failed ? 1 : 0);
