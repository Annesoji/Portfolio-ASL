import { intents } from '../data/knowledgeBase';
import type { Lang } from '../types';

/** Minuscule, sans accents ni ponctuation. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\bj['’]ai\b/g, ' ') // évite le faux positif « j'ai » → « ai »
    .replace(/[^a-z0-9€]+/g, ' ')
    .trim();
}

/** Abréviations et variantes ramenées au mot du corpus, avant la comparaison. */
const SYNONYMS: Record<string, string> = {
  dispo: 'disponible',
  dispos: 'disponible',
  taf: 'travail',
  boulot: 'travail',
  gdrf: 'grdf',
};

/**
 * Mots qui ne relèvent d'aucune question sur Anne-Sophie : météo, blagues, heure, sport.
 * Une question qui en contient une reçoit la réponse de repli, sans chercher d'intention.
 */
/** Lieux qui, seuls dans une question courte, désignent la disponibilité. */
const PLACES = ['marseille', 'paca', 'provence', 'aix', 'toulon', 'montpellier', 'paris', 'a nice', 'sud'];

const NOISE = ['meteo', 'weather', 'blague', 'joke', 'horoscope', 'football', 'quel temps fait', 'quel temps il fait', 'quelle heure', 'what time'];

/** Distance d'édition de Damerau-Levenshtein (une transposition compte pour une faute). */
function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/**
 * Mots courants qui ressemblent à un terme sans être une faute : « fait » ↔ « fail », « ville » ↔ « veille ».
 * Ils ne correspondent qu'exactement, jamais à une faute de frappe.
 */
const EXACT_ONLY = new Set(['fait', 'fais', 'faire', 'ville', 'veille', 'mode', 'vie', 'lien', 'plan', 'point', 'pour', 'avec', 'dans', 'sont', 'tout', 'mais', 'bien', 'plus', 'etre', 'avant', 'apres', 'mieux', 'dire', 'faites', 'fait', 'fair', 'work', 'with', 'what', 'that', 'this', 'than']);

/** Un mot de la question correspond-il à un terme (exact, racine ou faute de frappe) ? */
function tokenMatches(token: string, term: string): boolean {
  if (token === term) return true;
  if (term.length >= 4 && token.startsWith(term)) return true; // racine : « recrut » ↔ « recrutement »
  if (term.length >= 5 && token.length >= 5 && !EXACT_ONLY.has(token) && Math.abs(token.length - term.length) <= 1) {
    return editDistance(token, term) <= 1; // une faute de frappe ou une transposition : « sytem », « grdf »
  }
  return false;
}

/** Le terme est-il présent dans la question ? Un terme de plusieurs mots tolère une faute par mot. */
function termMatches(term: string, padded: string, tokens: string[]): boolean {
  if (term.includes(' ')) {
    if (padded.includes(` ${term}`)) return true;
    const words = term.split(' ');
    return words.length > 1 && words.every((w) => tokens.some((t) => tokenMatches(t, w)));
  }
  return tokens.some((t) => tokenMatches(t, term));
}

/** Remplace les abréviations mot à mot, sur le texte déjà normalisé. */
function applySynonyms(text: string): string {
  return text
    .split(' ')
    .map((w) => SYNONYMS[w] ?? w)
    .join(' ');
}

const SLASH: Record<string, string> = {
  '/cv': 'cv',
  '/projets': 'projects',
  '/projects': 'projects',
  '/projet': 'projects',
  '/skills': 'skills',
  '/competences': 'skills',
  '/contact': 'contact',
  '/stack': 'stack',
  '/designsystem': 'portfoliods',
  '/design-system': 'portfoliods',
  '/ds': 'portfoliods',
};

export function matchSlashCommand(input: string): string | null {
  const cmd = input.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\s+/)[0];
  return cmd.startsWith('/') ? (SLASH[cmd] ?? 'fallback') : null;
}

const THRESHOLD = 3;

export interface Ranked {
  id: string;
  score: number;
  /** Nombre de termes distincts reconnus : départage deux intentions de même score */
  hits: number;
}

/**
 * Classe les intentions par score. Le départage est déterministe : à score égal, l'intention qui
 * reconnaît le plus de termes distincts passe devant, puis l'ordre du corpus.
 */
export function rankIntents(input: string): Ranked[] {
  const raw = normalize(input);
  if (!raw) return [];
  if (NOISE.some((n) => raw.includes(n))) return [];

  const text = applySynonyms(raw);
  const padded = ` ${text} `;
  const tokens = text.split(' ');

  const ranked: Ranked[] = [];
  for (const intent of intents) {
    let score = 0;
    let hits = 0;
    for (const kw of intent.keywords) {
      const [term, weight, needs] = kw;
      // Une ville seule (« Marseille ? ») répond à la disponibilité : sa question est assez courte pour être claire
      const bareCity = PLACES.includes(term) && tokens.length <= 2;
      if (needs && !bareCity && !needs.some((n) => termMatches(normalize(n), padded, tokens))) continue;
      if (termMatches(term, padded, tokens)) {
        score += weight;
        hits += 1;
      }
    }
    if (score > 0) ranked.push({ id: intent.id, score, hits });
  }
  return ranked
    .map((r, index) => ({ r, index }))
    .sort((a, b) => b.r.score - a.r.score || b.r.hits - a.r.hits || a.index - b.index)
    .map(({ r }) => r);
}

/**
 * Moteur de correspondance : l'intention la mieux notée, ou le fallback si rien n'atteint le seuil.
 */
export function matchIntent(input: string): string {
  const slash = matchSlashCommand(input);
  if (slash) return slash;
  const top = rankIntents(input)[0];
  return top && top.score >= THRESHOLD ? top.id : 'fallback';
}

/**
 * Intentions à proposer quand la question n'est pas claire : les plus proches, hors fallback,
 * avec au moins un score honorable.
 */
export function suggestIntents(input: string, exclude: string[] = [], max = 3): string[] {
  return rankIntents(input)
    .filter((r) => r.score >= 2 && !exclude.includes(r.id))
    .slice(0, max)
    .map((r) => r.id);
}

/** Langue d'une question, d'après ses mots les plus courants. null si on ne peut pas trancher. */
const FR_WORDS = new Set(['elle', 'est', 'quel', 'quelle', 'quels', 'comment', 'pourquoi', 'ou', 'quand', 'parle', 'moi', 'des', 'les', 'une', 'et', 'avec', 'sur', 'pour', 'dans', 'qui', 'quoi', 'combien', 'a', 't', 'ses', 'son', 'sa', 'il', 'ce', 'cette', 'du', 'au', 'aux']);
const EN_WORDS = new Set(['the', 'she', 'her', 'is', 'does', 'what', 'how', 'who', 'why', 'where', 'when', 'can', 'would', 'could', 'tell', 'about', 'and', 'with', 'of', 'to', 'for', 'work', 'worked', 'has', 'have', 'did', 'which', 'are', 'you', 'your']);
export function detectLang(input: string): Lang | null {
  const words = normalize(input).split(' ');
  const fr = words.filter((w) => FR_WORDS.has(w)).length;
  const en = words.filter((w) => EN_WORDS.has(w)).length;
  if (en >= 2 && en > fr) return 'en';
  if (fr >= 1 && fr > en) return 'fr';
  return null;
}

/**
 * Questions courtes qui relancent le sujet précédent (« et les résultats ? », « et l'équipe ? »).
 * Elles n'héritent du sujet que si la question ne reconnaît rien de précis.
 */
const FOLLOW_UP = ['resultat', 'result', 'equipe', 'team', 'duree', 'duration', 'chiffre', 'figure', 'outil', 'tool', 'exemple', 'example', 'contexte', 'context', 'role', 'et pour', 'et sur', 'et avec', 'and her', 'and their', 'what about', 'et son', 'et sa', 'et ses'];
export function isFollowUp(input: string): boolean {
  const text = normalize(input);
  if (text.split(' ').length > 5) return false;
  return FOLLOW_UP.some((f) => ` ${text} `.includes(` ${f}`));
}

/** Découpe un texte en « mots » (avec leurs espaces) pour le streaming. */
export function splitWords(text: string): string[] {
  return text.match(/\S+\s*/g) ?? [];
}
