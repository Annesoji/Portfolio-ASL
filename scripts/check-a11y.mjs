#!/usr/bin/env node
/**
 * Vérifie les contrastes des couleurs du portfolio (WCAG 2.2 AA).
 *
 * La source est la section « Contrastes vérifiés » de la documentation (français et anglais) :
 * un tableau par usage, dont l'en-tête donne le seuil, et une ligne par couple de tokens avec ses rapports.
 * Les couleurs sont lues dans src/index.css, en thème clair et en thème sombre.
 *
 * Le script échoue si :
 *   - un couple passe sous son seuil : 4,5 pour un texte, 3 pour une icône ;
 *   - un rapport affiché dans le tableau n'est plus le vrai : la documentation ne peut pas mentir ;
 *   - un composant associe un texte et un fond absents du tableau : chaque couple utilisé est testé ;
 *   - les tableaux français et anglais ne contiennent plus les mêmes couples.
 *
 * Chaque ligne est reconnue par ses deux tokens, pas par sa position : l'ordre du tableau est libre.
 *
 * Usage : node scripts/check-a11y.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const CSS = 'src/index.css';
const DOCS = [
  { path: '.claude/skills/asl-design-system/references/fondations.md', sep: ',' },
  { path: 'src/data/design-system-en/fondations.md', sep: '.' },
];

// Un fond semi-transparent est mesuré sur le fond de page. Son seuil est vérifié aussi sur une carte,
// et dans la barre latérale s'il y est utilisé.
const PAGE = 'bg';
const GROUNDS = ['bg', 'elevated'];
const SIDEBAR = 'src/components/Sidebar.tsx';
// Exceptions : ces fonds semi-transparents ne sont posés que sur le bloc de code.
const ONLY_ON = { 'code-key-tint': 'code-bg', 'code-line': 'code-bg' };
// Fonds qui ne portent jamais de texte : transparence, voile de fenêtre, survol du bloc de code.
const NO_TEXT = new Set(['transparent', 'white', 'overlay', 'code-hover', 'code-line']);

// ---------- Couleurs ----------

function readTheme(css, selector) {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`${CSS} : bloc ${selector} introuvable`);
  const block = css.slice(start, css.indexOf('}', start));
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, n, v]) => [n, v.trim()]));
}

function parseColor(value) {
  let m = value.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)).concat(1);
  m = value.match(/^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\s*\)$/);
  if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
  throw new Error(`couleur non lue : ${value}`);
}

// Pose une couleur, éventuellement semi-transparente, sur un fond opaque.
const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1];

function luminance([r, g, b]) {
  const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(fg, bg) {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

/** Contraste d'un texte `fg` sur un fond `bg`, ce fond étant posé sur `ground`. */
function contrast(vars, fg, bg, ground) {
  const color = (name) => {
    if (!(name in vars)) throw new Error(`token --${name} absent de ${CSS}`);
    return parseColor(vars[name]);
  };
  const back = over(color(bg), color(ground));
  return ratio(over(color(fg), back), back);
}

// ---------- Tableau de la documentation ----------

const token = (t) => t.replace(/^(text-|bg-|border-)/, '').replace(/^\[var\(--(.+)\)\]$/, '$1').replace(/^--/, '');

/**
 * Lit les tableaux de contrastes. Chaque tableau regroupe un usage, et son en-tête donne le seuil :
 * « Texte courant · seuil 4,5 », « Icônes · seuil 3 », « Décoratif · sans seuil » (en anglais : threshold, no threshold).
 */
function readTable({ path }) {
  const lines = readFileSync(path, 'utf8').split('\n');
  const rows = [];
  let min;
  lines.forEach((line, i) => {
    const isHeader = line.startsWith('|') && /^\|[\s|:-]+\|\s*$/.test(lines[i + 1] ?? '');
    if (isHeader) {
      const head = line.split('|')[1].trim();
      const m = head.match(/(?:seuil|threshold)\s+(\d+(?:[.,]\d+)?)/i);
      min = m ? Number(m[1].replace(',', '.')) : /sans seuil|no threshold/i.test(head) ? null : undefined;
      return;
    }
    if (!/^\|.*`.*\|\s*\d+[.,]\d\s*\|\s*\d+[.,]\d\s*\|\s*$/.test(line)) return;
    const [label, light, dark] = line.split('|').slice(1, -1).map((c) => c.trim());
    const tokens = [...label.matchAll(/`([^`]+)`/g)].map((m) => token(m[1]));
    if (tokens.length !== 2) throw new Error(`${path} : couple illisible « ${label} »`);
    if (min === undefined) throw new Error(`${path} : l'en-tête du tableau de « ${label} » ne donne pas de seuil`);
    rows.push({ label, fg: tokens[0], bg: tokens[1], min, shown: [light, dark] });
  });
  return rows;
}

// ---------- Couples utilisés dans les composants ----------

function usedPairs() {
  const pairs = new Map();
  const files = readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.tsx'));
  for (const file of files) {
    const lines = readFileSync(join('src', file), 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (line.includes('ds-ignore')) return;
      for (const [, cls] of line.matchAll(/["'`]([^"'`]*\b(?:text|bg)-[^"'`]*)["'`]/g)) {
        // Seules les chaînes faites de classes comptent, pas un libellé qui cite un token.
        if (!cls.trim().split(/\s+/).every((c) => /^[\w:!\-\[\]().\/%#]+$/.test(c))) continue;
        const found = { text: {}, bg: {} };
        for (const [, state, kind, name] of cls.matchAll(/(?<![\w:-])((?:hover|group-hover):)?(text|bg)-((?:\[var\(--[\w-]+\)\])|[a-z][\w-]*)/g)) {
          const t = token(name);
          if (kind === 'text' && !/^(xs|sm|base|lg|xl|\d|left|center|right|balance|pretty|wrap|nowrap|ellipsis|clip)/.test(t)) {
            found.text[state ? 'hover' : 'rest'] = t;
          }
          if (kind === 'bg' && !/^(none|clip|cover|contain|center|fixed|no-repeat)/.test(t)) found.bg[state ? 'hover' : 'rest'] = t;
        }
        for (const state of ['rest', 'hover']) {
          const bg = found.bg[state];
          const fg = found.text[state] ?? found.text.rest;
          if (bg && fg && !NO_TEXT.has(bg)) pairs.set(`${fg}|${bg}`, `${file}:${i + 1}`);
        }
      }
    });
  }
  return pairs;
}

// ---------- Contrôles ----------

const css = readFileSync(CSS, 'utf8');
const light = readTheme(css, ':root');
const dark = { ...light, ...readTheme(css, ":root[data-theme='dark']") };
const themes = [
  ['clair', light],
  ['sombre', dark],
];
const problems = [];
const tables = DOCS.map((doc) => ({ doc, rows: readTable(doc) }));
const inSidebar = new Set([...readFileSync(SIDEBAR, 'utf8').matchAll(/\bbg-((?:\[var\(--[\w-]+\)\])|[a-z][\w-]*)/g)].map((m) => token(m[1])));

// 1. Les deux langues listent les mêmes couples, avec le même usage (l'ordre des lignes est libre).
const keys = tables.map(({ rows }) => rows.map((r) => `${r.fg}|${r.bg}|${r.min}`).sort().join('\n'));
if (keys[0] !== keys[1]) problems.push(`les tableaux français et anglais ne listent plus les mêmes couples`);

// 2. Les seuils, puis les chiffres affichés.
for (const { doc, rows } of tables) {
  for (const row of rows) {
    themes.forEach(([theme, vars], t) => {
      const grounds = ONLY_ON[row.bg] ? [ONLY_ON[row.bg]] : inSidebar.has(row.bg) ? [...GROUNDS, 'sidebar'] : GROUNDS;
      const shownRatio = contrast(vars, row.fg, row.bg, grounds.includes(PAGE) ? PAGE : grounds[0]);
      if (doc === DOCS[0] && row.min !== null) {
        const worst = Math.min(...grounds.map((g) => contrast(vars, row.fg, row.bg, g)));
        if (worst < row.min) problems.push(`« ${row.label} », thème ${theme} : ${worst.toFixed(2)} sous le seuil de ${row.min}`);
      }
      const expected = (Math.round(shownRatio * 10) / 10).toFixed(1).replace('.', doc.sep);
      if (row.shown[t] !== expected) {
        problems.push(`${doc.path} : « ${row.label} », thème ${theme} affiche ${row.shown[t]} au lieu de ${expected}`);
      }
    });
  }
}

// 3. Chaque couple utilisé dans un composant est dans le tableau.
const documented = new Set(tables[0].rows.map((r) => `${r.fg}|${r.bg}`));
for (const [pair, where] of usedPairs()) {
  if (!documented.has(pair)) {
    const [fg, bg] = pair.split('|');
    problems.push(`${where} : le couple --${fg} sur --${bg} n'est pas dans le tableau des contrastes`);
  }
}

if (problems.length) {
  for (const p of problems) console.log(`✗ ${p}`);
  process.exit(1);
}
console.log(`✓ Contrastes AA respectés dans les deux thèmes, documentation exacte, tous les couples utilisés testés (${tables[0].rows.length} couples).`);
