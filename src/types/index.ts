export type Lang = 'fr' | 'en';
export type Theme = 'light' | 'dark';
export type ModelId = 'standard' | 'express' | 'deepdive';
export type ActionId = 'cv' | 'email' | 'booking';
export type AttachmentId = 'skill' | 'covenant' | 'ds' | 'grdf' | 'vitalize';

export type Localized<T = string> = Record<Lang, T>;

/** [terme normalisé (sans accent, minuscule), poids] */
/**
 * Mot-clé : [terme, poids]. Un troisième élément, si présent, donne les mots qui doivent aussi figurer
 * dans la question pour que le terme compte (une « association »). Ex. : la ville ne compte que si la
 * question parle de déménagement, de poste ou de lieu de travail : « météo à Marseille » n'est pas une question de disponibilité.
 */
export type Keyword = [string, number] | [string, number, string[]];

export interface AnswerVariants {
  /** Réponse équilibrée (Réponse complète) */
  standard: string;
  /** Synthèse en bullet points (Réponse courte) */
  express: string;
  /** Complément méthodologique ajouté à la réponse standard (Réponse détaillée) */
  deep?: string;
}

export interface Intent {
  id: string;
  /** Question canonique affichée dans la bulle utilisateur */
  question: Localized;
  /** Libellé court pour les chips de relance */
  chip?: Localized;
  keywords: Keyword[];
  /** La réponse est à part, dans src/data/kbAnswers.ts (chargée après le premier affichage) */
  followUps?: string[];
  actions?: ActionId[];
  attachment?: AttachmentId;
  /** Schéma de flow affiché en tête de réponse */
  flow?: 'covenant' | 'ux' | 'grdf';
  /** Longue réponse : affiche une barre d'ancres vers ses sections (titres ###) */
  anchors?: boolean;
}

export interface UserMessage {
  id: string;
  role: 'user';
  /** Texte libre saisi par l'utilisateur */
  text?: string;
  /** Ou question canonique d'une intention (traduisible) */
  questionOf?: string;
}

export interface AssistantMessage {
  id: string;
  role: 'assistant';
  intentId: string;
  model: ModelId;
  /** Nombre de mots affichés si la génération a été stoppée */
  stoppedAt?: number;
  /** Langue de la réponse : celle de la question, si elle diffère de l'interface */
  lang?: Lang;
  /** Autres intentions proposées (« Vouliez-vous dire… ») */
  suggest?: string[];
}

export type Message = UserMessage | AssistantMessage;

export interface Project {
  id: string;
  intentId: string;
  title: Localized;
  tag: Localized;
}

export interface Experience {
  company: string;
  role: Localized;
  period: Localized;
  location: string;
  bullets: Localized<string[]>;
  missions?: {
    client: string;
    period: Localized;
    role: Localized;
    bullets: Localized<string[]>;
  }[];
}

/** Les réponses d’une intention : deux langues, trois longueurs. */
export type IntentAnswers = Localized<AnswerVariants>;
