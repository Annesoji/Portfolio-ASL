/**
 * Vérifie le contenu du portfolio : ce que voit un recruteur quand il pose une question.
 *
 * Trois contrôles :
 *   1. Les formulations : chaque question de scripts/kb/questions.txt mène à la bonne réponse.
 *   2. Les suggestions : chaque suggestion, relance, projet et exemple de saisie a une réponse,
 *      non vide, dans les deux langues et les trois longueurs ; la question affichée mène à sa propre réponse.
 *   3. Le rendu : pas d'illustration inconnue, de gras ou de surlignage mal fermé, de tableau bancal,
 *      ni de ponctuation mal espacée (français et anglais, réponses et textes de l'interface).
 *
 * Usage : npm run check:kb, qui le lance avec Vite (scripts/kb/run.mjs) et échoue si un contrôle trouve un problème.
 */
import { readFileSync } from 'node:fs';
import { intents, intentsById, getAnswerText, loadAnswers } from '../../src/data/knowledgeBase';
import { matchIntent, normalize } from '../../src/lib/matcher';
import { ui } from '../../src/data/i18n';
import { projects, personalProjects } from '../../src/data/profile';
import { dsStrings, getDsPages } from '../../src/data/designSystem';

const LANGS = ['fr', 'en'] as const;
const MODELS = ['standard', 'express', 'deepdive'] as const;
const answer = (id: string, lang: (typeof LANGS)[number], model: (typeof MODELS)[number]) =>
  getAnswerText(id, lang, model as never);

await loadAnswers();

let failed = false;
function report(title: string, problems: string[], ok: string) {
  if (problems.length) {
    failed = true;
    console.log(`✗ ${title}`);
    for (const p of problems) console.log(`  - ${p}`);
  } else console.log(`✓ ${ok}`);
}

// 1. Les formulations
const cases = readFileSync('scripts/kb/questions.txt', 'utf8')
  .split('\n')
  .filter((l) => l.trim() && !l.startsWith('#'));
const wrongRoutes: string[] = [];
for (const line of cases) {
  const [expected, question] = line.split('|');
  const got = matchIntent(question);
  if (!expected.split(',').includes(got)) wrongRoutes.push(`« ${question} » → ${got} au lieu de ${expected}`);
}
report(
  `Formulations : ${wrongRoutes.length} sur ${cases.length} mènent à la mauvaise réponse`,
  wrongRoutes,
  `Formulations : ${cases.length} sur ${cases.length} mènent à la bonne réponse`,
);

// 2. Les suggestions
const suggestionProblems: string[] = [];
const shown = new Set<string>();
for (const lang of LANGS) {
  const t = ui[lang] as unknown as { suggestions: { intentId: string; title: string }[]; placeholders: string[] };
  for (const s of t.suggestions) {
    shown.add(s.intentId);
    if (!intentsById[s.intentId]) suggestionProblems.push(`suggestion sans réponse : ${s.title}`);
  }
  for (const p of t.placeholders) {
    if (!/[«“"]/.test(p)) continue;
    const q = p.replace(/^.*?[«“"]\s*|\s*[»”"].*$/g, '');
    if (matchIntent(q) === 'fallback') suggestionProblems.push(`exemple de saisie sans réponse : ${q}`);
  }
}
for (const p of [...projects, ...personalProjects]) {
  shown.add(p.intentId);
  if (!intentsById[p.intentId]) suggestionProblems.push(`projet sans réponse : ${p.id}`);
}
for (const i of intents) {
  for (const f of i.followUps ?? []) {
    shown.add(f);
    if (!intentsById[f]) suggestionProblems.push(`${i.id} propose une relance inconnue : ${f}`);
    else if (!intentsById[f].chip) suggestionProblems.push(`${f} n'a pas de libellé de relance`);
  }
}
for (const id of shown) {
  const intent = intentsById[id];
  if (!intent) continue;
  for (const lang of LANGS) {
    for (const m of MODELS) {
      if ((answer(id, lang, m) ?? '').length < 40) suggestionProblems.push(`${id} : réponse ${lang} ${m} vide`);
    }
    const q = intent.question[lang];
    const got = matchIntent(q);
    if (got !== id) suggestionProblems.push(`la question affichée « ${q} » mène à ${got} au lieu de ${id}`);
  }
}
report(
  'Suggestions : des réponses manquent ou ne correspondent pas',
  suggestionProblems,
  `Suggestions : ${shown.size} réponses proposées, toutes complètes`,
);

// 3. Le rendu

/**
 * La ponctuation suit la langue.
 * Français : une espace insécable avant « : ; ? ! » et « », jamais une espace normale (la ligne pourrait se couper avant).
 * Anglais : aucune espace avant « : ; ? ! ».
 */
function punctuation(text: string, lang: (typeof LANGS)[number]): string | null {
  // Apostrophe typographique (’) dans les deux langues, jamais l'apostrophe droite entre deux lettres
  const straight = text.match(/.{0,20}[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ].{0,10}/);
  if (straight) return `apostrophe droite au lieu de ’ : « ${straight[0].trim()} »`;
  if (lang === 'fr') {
    const bad = text.match(/.{0,30} [:;?!»](?=\s|$)/);
    return bad ? `espace normale avant la ponctuation : « ${bad[0].trim()} »` : null;
  }
  const bad = text.match(/.{0,30}\S[  ][:;?!](?=\s|$)/);
  return bad ? `espace avant la ponctuation anglaise : « ${bad[0].trim()} »` : null;
}
const chat = readFileSync('src/components/ChatMessage.tsx', 'utf8');
const embedBlock = chat.slice(chat.indexOf('embeds={{'), chat.indexOf('}}', chat.indexOf('embeds={{')));
const embeds = new Set([...embedBlock.matchAll(/^\s*'?([a-z0-9-]+)'?:/gm)].map((m) => m[1]));
const renderProblems: string[] = [];
for (const i of intents) {
  for (const lang of LANGS) {
    for (const m of MODELS) {
      const text = answer(i.id, lang, m) ?? '';
      const where = `${i.id} ${lang} ${m}`;
      for (const [, key] of text.matchAll(/^\[\[([a-z0-9-]+)\]\]$/gm)) {
        if (!embeds.has(key)) renderProblems.push(`${where} : illustration inconnue [[${key}]]`);
      }
      const prose = text.replace(/`[^`]*`/g, 'code');
      for (const line of prose.split('\n')) {
        if ((line.match(/\*\*/g) ?? []).length % 2) renderProblems.push(`${where} : gras mal fermé : ${line.slice(0, 70)}`);
        if ((line.match(/==/g) ?? []).length % 2) renderProblems.push(`${where} : surlignage mal fermé : ${line.slice(0, 70)}`);
      }
      const rows = text.split('\n').filter((l) => /^\|.*\|$/.test(l.trim()));
      const cols = rows[0]?.split('|').length;
      for (const r of rows) if (r.split('|').length !== cols) renderProblems.push(`${where} : tableau bancal : ${r.slice(0, 60)}`);
      const bad = punctuation(prose.replace(/\|/g, ''), lang);
      if (bad) renderProblems.push(`${where} : ${bad}`);
    }
  }
}

// Les textes de l'interface suivent les mêmes règles que les réponses.
function walk(value: unknown, path: string, lang: (typeof LANGS)[number]) {
  if (typeof value === 'string') {
    const bad = punctuation(value, lang);
    if (bad) renderProblems.push(`interface ${lang} ${path} : ${bad}`);
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, lang);
  }
}
for (const lang of LANGS) {
  walk(ui[lang], '', lang);
  walk(dsStrings[lang], 'designSystem', lang);
  // La page Design System, telle qu'elle est affichée (le code n'est pas concerné).
  for (const page of getDsPages(lang)) {
    const texts = [page.title, page.lead ?? '', ...page.sections.flatMap((x) => [x.title ?? '', x.body])];
    const bad = punctuation(texts.join('\n').replace(/```[\s\S]*?```|`[^`\n]*`/g, 'code').replace(/\|/g, ''), lang);
    if (bad) renderProblems.push(`page Design System ${lang} « ${page.title} » : ${bad}`);
  }
}
// Les textes écrits directement dans les composants et les études de cas : aucune espace normale
// devant « : ; ? ! » ni après « (en français c'est une insécable, en anglais aucune espace).
const SOURCES = [
  'src/components/CaseVisuals.tsx',
  'src/components/RepoMap.tsx',
  'src/components/FlowBoard.tsx',
  'src/components/DesignSystem.tsx',
  'src/components/CVPage.tsx',
  'src/data/covenantFlow.ts',
  'src/data/grdfFlow.ts',
  'src/data/uxFlow.ts',
  'src/data/vitalize.ts',
  'src/data/profile.ts',
];
const LITERAL = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
for (const file of SOURCES) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, n) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
      for (const m of line.matchAll(LITERAL)) {
        const v = m[1] ?? m[2] ?? '';
        const bad = v.match(/.{0,25} [:;?!»](?=\s|$)|«[ ]|[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/);
        if (bad) renderProblems.push(`${file}:${n + 1} : ponctuation à corriger : « ${bad[0].trim()} »`);
      }
    });
}

// Un mot-clé qui ne survit pas à la normalisation de la question ne correspondra jamais
// (ex. une apostrophe typographique : « carte d’experience » ne pouvait pas marcher).
const keywordProblems: string[] = [];
let keywordCount = 0;
for (const i of intents) {
  for (const [term] of i.keywords) {
    keywordCount += 1;
    if (normalize(term) !== term) keywordProblems.push(`${i.id} : « ${term} » ne correspondra jamais`);
  }
}
report('Mots-clés : des termes ne peuvent jamais correspondre', keywordProblems, `Mots-clés : ${keywordCount} termes, tous reconnaissables`);

report(
  'Rendu : des réponses risquent de mal s’afficher',
  renderProblems,
  `Rendu : ${intents.length} réponses, l’interface et la page Design System, aucun problème d’affichage`,
);


/** Lu par scripts/kb/run.mjs : 1 si un contrôle a trouvé un problème. */
export const exitCode = failed ? 1 : 0;
