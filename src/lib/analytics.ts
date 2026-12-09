/**
 * Compte les questions restées sans réponse, sans rien enregistrer sur la personne ni sur sa question :
 * seul un compteur part, sous un nom fixe. Sans outil de mesure installé sur le site, rien ne se passe.
 */
type Counter = { count?: (event: { path: string; title: string; event: boolean }) => void };

export function countUnanswered(): void {
  const counter = (window as Window & { goatcounter?: Counter }).goatcounter;
  counter?.count?.({ path: 'question-sans-reponse', title: 'Question sans réponse', event: true });
}
