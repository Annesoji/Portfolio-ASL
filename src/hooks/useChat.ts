import { useCallback, useEffect, useRef, useState } from 'react';
import { getAnswerText, loadAnswers } from '../data/knowledgeBase';
import { prefersReducedMotion } from '../lib/a11y';
import { detectLang, isFollowUp, matchIntent, normalize, rankIntents, splitWords } from '../lib/matcher';
import { countUnanswered } from '../lib/analytics';
import type { Lang, Message, ModelId } from '../types';

/** Les projets clients : deux d'entre eux nommés dans une même question reçoivent une réponse commune. */
const CLIENT_INTENTS = ['bnp', 'kering', 'grdf'];
const isClientPair = (a: string, b: string) => CLIENT_INTENTS.includes(a) && CLIENT_INTENTS.includes(b) && a !== b;

const THINKING_MS = 450;
const TICK_MS = 30;
const WORDS_PER_TICK = 2;

export interface StreamState {
  id: string;
  /** Nombre de mots déjà affichés (0 = phase de « réflexion ») */
  count: number;
}

interface Extra {
  /** Langue de la réponse : celle de la question si elle est claire */
  lang?: Lang;
  /** Autres intentions proposées sous la réponse */
  suggest?: string[];
}

/**
 * État de la conversation + streaming mot-par-mot.
 * Les messages ne stockent que des références d'intention : le texte est
 * résolu au rendu, ce qui permet de traduire instantanément toute la conversation.
 * Si la personne a demandé à réduire les animations, la réponse s'affiche d'un coup.
 */
export function useChat(lang: Lang, model: ModelId) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [stream, setStreamState] = useState<StreamState | null>(null);
  // Copie synchrone du streaming : les minuteurs la lisent sans passer par un updater
  const streamRef = useRef<StreamState | null>(null);
  const timer = useRef<number>();
  const seq = useRef(0);
  const langRef = useRef(lang);
  langRef.current = lang;
  // Dernière intention répondue : sert aux relances courtes (« et les résultats ? »)
  const lastIntent = useRef<string | null>(null);

  const setStream = (s: StreamState | null) => {
    streamRef.current = s;
    setStreamState(s);
  };

  const clearTimer = () => {
    window.clearTimeout(timer.current);
    window.clearInterval(timer.current);
  };

  useEffect(() => clearTimer, []);

  const respond = useCallback(
    (user: { text?: string; questionOf?: string }, intentId: string, extra: Extra = {}) => {
      clearTimer();
      const uid = `m${++seq.current}`;
      const aid = `m${++seq.current}`;
      const answerLang: Lang = extra.lang ?? langRef.current;
      setMessages((prev) => [
        ...prev,
        { id: uid, role: 'user', ...user },
        { id: aid, role: 'assistant', intentId, model, lang: answerLang, suggest: extra.suggest },
      ]);
      setStream({ id: aid, count: 0 });
      // Les réponses sont en général déjà chargées ; sinon, la « réflexion » dure le temps qu’elles arrivent
      const ready = loadAnswers();
      timer.current = window.setTimeout(async () => {
        await ready;
        if (streamRef.current?.id !== aid) return;
        if (prefersReducedMotion()) {
          setStream(null);
          return;
        }
        // Longueur calculée une fois par réponse, pas à chaque mot
        const total = splitWords(getAnswerText(intentId, answerLang, model)).length;
        timer.current = window.setInterval(() => {
          const s = streamRef.current;
          if (!s || s.id !== aid) return;
          const next = s.count + WORDS_PER_TICK;
          if (next >= total) {
            clearTimer();
            setStream(null);
          } else {
            setStream({ id: aid, count: next });
          }
        }, TICK_MS);
      }, THINKING_MS);
    },
    [model],
  );

  /** Question libre : moteur de correspondance, langue de la question, relances et suggestions. */
  const askText = useCallback(
    (text: string) => {
      const questionLang = detectLang(text) ?? undefined;
      let intentId = matchIntent(text);
      let suggest: string[] = [];
      const ranked = rankIntents(text);

      if (lastIntent.current === 'impact' && ranked[0] && CLIENT_INTENTS.includes(ranked[0].id) && normalize(text).split(' ').length <= 5) {
        // « et chez BNP ? » après une question de chiffres : le chiffre de ce client, pas toute son histoire
        intentId = 'impact';
      } else if (intentId === 'fallback' && lastIntent.current && isFollowUp(text)) {
        // Relance courte sans sujet précis : on reste sur le sujet précédent
        intentId = lastIntent.current;
      } else if (intentId === 'fallback') {
        suggest = ranked.filter((r) => r.score >= 2).slice(0, 3).map((r) => r.id);
        countUnanswered();
      } else if (ranked[1] && isClientPair(ranked[0].id, ranked[1].id) && ranked[1].score >= 3) {
        // Deux clients nommés (« Kering et GRDF ») : la réponse couvre les deux, dans l'ordre de la question
        intentId = `${ranked[0].id}+${ranked[1].id}`;
      } else if (ranked[1] && ranked[1].score >= 3 && ranked[0].score - ranked[1].score <= 2) {
        // Deux sujets à égalité : la réponse la plus probable, et l'autre en proposition
        suggest = [ranked[1].id];
      }

      if (intentId !== 'fallback') lastIntent.current = intentId;
      respond({ text }, intentId, { lang: questionLang, suggest });
      return intentId;
    },
    [respond],
  );

  /** Question prédéfinie (prompt suggéré, étude de cas, relance). */
  const askIntent = useCallback(
    (intentId: string) => {
      if (intentId !== 'fallback') lastIntent.current = intentId;
      respond({ questionOf: intentId }, intentId);
    },
    [respond],
  );

  const stop = useCallback(() => {
    clearTimer();
    const s = streamRef.current;
    if (s) {
      setMessages((prev) => prev.map((m) => (m.id === s.id && m.role === 'assistant' ? { ...m, stoppedAt: s.count } : m)));
    }
    setStream(null);
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setStream(null);
    setMessages([]);
    lastIntent.current = null;
  }, []);

  return { messages, stream, isStreaming: stream !== null, askText, askIntent, stop, reset };
}
