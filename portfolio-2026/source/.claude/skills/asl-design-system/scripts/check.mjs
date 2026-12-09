#!/usr/bin/env node
/**
 * Vérifie les règles du Design System ASL contrôlables automatiquement, dans les composants (.tsx, .jsx)
 * et dans les feuilles de style (.css) : couleurs, fonds, ombres, majuscules, valeurs inventées.
 *
 *   node .claude/skills/asl-design-system/scripts/check.mjs               → tout src/
 *   node .claude/skills/asl-design-system/scripts/check.mjs src/a.tsx …   → fichiers donnés
 *
 * Sortie : une ligne par écart (fichier:ligne, règle, extrait). Code de retour 1 s'il y a une erreur.
 * Les « à vérifier » ne font pas échouer : ils demandent un regard humain (valeur inventée, grande surface).
 *
 * Pour assumer un écart, écrire sur la même ligne ou la ligne précédente, avec la raison :
 *   // ds-ignore: la raison
 * Sans raison, l'écart reste une erreur.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const STANDARD =
  'red|blue|green|gray|grey|slate|zinc|neutral|stone|amber|yellow|orange|lime|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose|white|black';

/** Espaces de noms de couleur CSS (hsl, oklch…) : une couleur doit venir d'un token. */
const COLOR_FUNCTIONS = /\b(?:hsla?|oklch|oklab|lab|lch|hwb|color)\(/g;

/**
 * Propriétés qui portent une couleur, écrites en style en ligne (style={{ color: 'red' }}) ou en CSS.
 */
const NAMED_COLOR_STYLE = new RegExp(
  `\\b(?:color|backgroundColor|background|borderColor|fill|stroke|outlineColor)\\s*:\\s*['"](?:${STANDARD}|transparent|currentColor)['"]`,
  'g',
);

/**
 * Valeurs inventées : une classe Tailwind avec une valeur entre crochets. Les tailles déjà utilisées
 * par le portfolio sont tolérées ; le reste demande un regard (un jeton existe-t-il ?).
 */
const ARBITRARY = /(?<![\w-])(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|min-w|min-h|max-w|max-h|rounded|top|bottom|left|right|inset|leading|tracking|z|duration|text|basis|grid-cols)-\[[^\]]+\]/g;

/** Chaque contrôle : règle du skill, niveau, motif, message. */
const CHECKS = [
  { rule: 1, level: 'erreur', re: /#[0-9a-fA-F]{3,8}\b/g, msg: 'couleur écrite en dur (hex) : utiliser un token', context: /(?<=["'`(\[:,=\s])#[0-9a-fA-F]{3,8}\b/g },
  { rule: 1, level: 'erreur', re: /\brgba?\(/g, msg: 'couleur écrite en dur (rgb) : utiliser un token' },
  { rule: 1, level: 'erreur', re: COLOR_FUNCTIONS, msg: 'couleur écrite en dur (hsl, oklch…) : utiliser un token' },
  { rule: 1, level: 'erreur', re: NAMED_COLOR_STYLE, msg: 'couleur nommée en style en ligne : utiliser un token' },
  {
    rule: 1,
    level: 'erreur',
    re: new RegExp(`\\b(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|placeholder)-(?:${STANDARD})(?:-\\d{2,3})?(?:\\/\\d+)?\\b`, 'g'),
    msg: 'couleur Tailwind standard : utiliser un token',
  },
  { rule: 1, level: 'erreur', re: /\bdark:/g, msg: 'préfixe dark: — le thème passe par les tokens' },
  { rule: 2, level: 'erreur', re: /\b(?:bg-gradient-to-[a-z]+|bg-\[(?:linear|radial|conic)-gradient)|(?:linear|radial|conic)-gradient\(/g, msg: 'dégradé : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /\bbg-\[url\(|backgroundImage|background-image:\s*url\(/g, msg: 'texture ou image de fond : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /(?<!backdrop-)\bblur-(?:2xl|3xl|\[)/g, msg: 'halo flou décoratif : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /\bbackdrop-(?:blur|filter)\b|backdrop-filter\s*:/g, msg: 'effet de verre (flou d’arrière-plan) : les fonds sont unis' },
  {
    rule: 2,
    level: 'à vérifier',
    re: /\b(?:w-full|w-screen|inset-x-0)\b[^"'`]*\bbg-(?:accent|olive|vermillion)\b(?!-)|\bbg-(?:accent|olive|vermillion)\b(?!-)[^"'`]*\b(?:w-full|w-screen|inset-x-0)\b/g,
    msg: 'grande surface colorée ? Un bouton pleine largeur est permis, pas un bandeau ou une carte',
  },
  { rule: 3, level: 'erreur', re: /\b(?:drop-)?shadow-(?!signature\b|none\b)[\w[\]().,%#/-]+/g, msg: 'ombre floue : le relief passe par un calque plein (card-window, socle des boutons, shadow-signature)' },
  // le mot « shadow » seul n'est une classe que dans un attribut de classes, pas dans un texte
  { rule: 3, level: 'erreur', onlyIn: /class(?:Name)?=|cls:/, re: /(?<![\w-])shadow(?![\w-])/g, msg: 'ombre floue : le relief passe par un calque plein (card-window, socle des boutons, shadow-signature)' },
  { rule: 3, level: 'erreur', re: /box-shadow\s*:\s*[^;}]*?-?\d+(?:\.\d+)?px\s+-?\d+(?:\.\d+)?px\s+(?!0(?:px)?\b)\d+(?:\.\d+)?px/g, msg: 'ombre floue (rayon non nul) : le relief passe par un calque plein' },
  { rule: 3, level: 'erreur', re: /drop-shadow\(/g, msg: 'ombre floue (drop-shadow) : le relief passe par un calque plein' },
  { rule: 'typo', level: 'erreur', onlyIn: /class(?:Name)?=|cls:|`|textTransform|text-transform/, re: /(?<![\w-])uppercase(?![\w-])/g, msg: 'texte tout en majuscules : casse normale partout (fondations.md)' },
  { rule: 3, level: 'à vérifier', re: /\bshadow-signature\b/g, msg: 'socle plein : réservé à ce qui se clique (boutons, zone de saisie, relances)' },
  { rule: 'valeur', level: 'à vérifier', re: ARBITRARY, msg: 'valeur inventée entre crochets : un jeton existe-t-il ? (sinon, la valeur demande une décision)' },
];

const SCANNED = /\.(tsx|jsx|css)$/;

function listFiles(target) {
  const st = statSync(target);
  if (st.isFile()) return [target];
  return readdirSync(target).flatMap((name) => {
    if (name === 'node_modules' || name.startsWith('.')) return [];
    const p = join(target, name);
    return statSync(p).isDirectory() ? listFiles(p) : SCANNED.test(name) ? [p] : [];
  });
}

/**
 * Le code qui compte : sans commentaires, et sans les adresses et identifiants (href, src, id, to),
 * où « #faded » n'est pas une couleur.
 */
function codeOf(line, isCss) {
  // Dans une feuille de style, une couleur n'est écrite en dur que dans la définition d'un token (--nom: valeur)
  if (isCss && /^\s*--[\w-]+\s*:/.test(line)) return '';
  let code = isCss ? line.replace(/\/\*.*?\*\//g, '') : line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '').replace(/^\s*\*.*$/, '');
  code = code.replace(/\b(?:href|src|id|to)=(?:"[^"]*"|'[^']*'|\{[^}]*\})/g, '');
  return code;
}

const targets = process.argv.slice(2);
const files = (targets.length ? targets : ['src']).flatMap(listFiles);
const findings = [];
const ignores = [];

for (const file of files) {
  const isCss = file.endsWith('.css');
  const original = readFileSync(file, 'utf8').split('\n');
  // Les commentaires sur plusieurs lignes ne sont pas du code : on les vide, en gardant les retours à la ligne
  const stripped = readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .split('\n');
  original.forEach((line, i) => {
    const marker = /ds-ignore:\s*(.*)$/.exec(line) ?? (i > 0 ? /ds-ignore:\s*(.*)$/.exec(original[i - 1]) : null);
    const reason = marker ? marker[1].replace(/\*\/.*$/, '').trim() : null;
    const code = codeOf(stripped[i], isCss);
    for (const c of CHECKS) {
      if (c.onlyIn && !c.onlyIn.test(code)) continue;
      const pattern = c.context ?? c.re;
      for (const m of code.matchAll(pattern)) {
        const finding = { file: relative(process.cwd(), file), line: i + 1, ...c, hit: m[0].slice(0, 60) };
        if (reason) {
          if (reason.length > 0) ignores.push({ ...finding, reason });
          // un ds-ignore sans raison ne masque rien
          if (reason.length > 0) continue;
        }
        findings.push(finding);
      }
    }
    if (marker && !reason) findings.push({ file: relative(process.cwd(), file), line: i + 1, rule: 'ignore', level: 'erreur', msg: 'ds-ignore sans raison : écrire la raison après « ds-ignore: »', hit: 'ds-ignore:' });
  });
}

const errors = findings.filter((f) => f.level === 'erreur');
const reviews = findings.filter((f) => f.level === 'à vérifier');

for (const f of [...errors, ...reviews]) {
  console.log(`${f.level === 'erreur' ? '✗' : '?'} ${f.file}:${f.line}  règle ${f.rule}  ${f.msg}  →  ${f.hit}`);
}
for (const f of ignores) console.log(`  ↷ ${f.file}:${f.line}  assumé : ${f.reason}`);
console.log(`\n${files.length} fichier(s) · ${errors.length} erreur(s) · ${reviews.length} à vérifier · ${ignores.length} écart(s) assumé(s) (ds-ignore)`);
process.exit(errors.length ? 1 : 0);
