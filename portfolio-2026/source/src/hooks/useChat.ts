import { useCallback, useEffect, useRef, useState } from 'react';
import { getAnswerText, loadAnswers } from '../data/knowledgeBase';
import { prefersReducedMotion } from '../lib/a11y';
import { matchIntent, splitWords } from '../lib/matcher';
import type { Lang, Message, ModelId } from '../types';

const THINKING_MS = 450;
const TICK_MS = 30;
const WORDS_PER_TICK = 2;

export interface StreamState {
  id: string;
  /** Nombre de mots déjà affichés (0 = phase de « réflexion ») */
  count: number;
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
    (user: { text?: string; questionOf?: string }, intentId: string) => {
      clearTimer();
      const uid = `m${++seq.current}`;
      const aid = `m${++seq.current}`;
      setMessages((prev) => [
        ...prev,
        { id: uid, role: 'user', ...user },
        { id: aid, role: 'assistant', intentId, model },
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
        const total = splitWords(getAnswerText(intentId, langRef.current, model)).length;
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

  /** Question libre : passe par le moteur de correspondance. Renvoie l'intention trouvée. */
  const askText = useCallback(
    (text: string) => {
      const intentId = matchIntent(text);
      respond({ text }, intentId);
      return intentId;
    },
    [respond],
  );

  /** Question prédéfinie (prompt suggéré, étude de cas, relance). */
  const askIntent = useCallback((intentId: string) => respond({ questionOf: intentId }, intentId), [respond]);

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
  }, []);

  return { messages, stream, isStreaming: stream !== null, askText, askIntent, stop, reset };
}
