import { createContext, useContext, useEffect, useState } from 'react';
import type { Lang } from '../types';

/**
 * Langue de l'interface, accessible aux petits composants (mention « nouvel onglet », tableaux)
 * sans la faire descendre de props en props. Lue au rendu : elle change en même temps que le reste.
 */
export const LangContext = createContext<Lang>('fr');
export const useUILang = () => useContext(LangContext);

/** Vrai tant que la requête média correspond (taille d'écran, préférence de mouvement). */
export function useMedia(query: string) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Défilement doux, sauf si la personne a demandé à réduire les animations. */
export const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

/**
 * Rend un élément inerte (ni focus, ni clic, ni lecteur d'écran) tant que `on` est vrai.
 * React 18 ne connaît pas encore l'attribut `inert` : on le pose directement sur le nœud.
 */
export function setInert(el: Element | null | undefined, on: boolean) {
  if (!el) return;
  if (on) el.setAttribute('inert', '');
  else el.removeAttribute('inert');
}
