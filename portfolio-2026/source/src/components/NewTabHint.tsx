/**
 * Annonce aux lecteurs d'écran qu'un lien s'ouvre dans un nouvel onglet.
 * Invisible à l'écran. La langue suit celle de la page (mise à jour par useLang).
 */
export default function NewTabHint() {
  const en = typeof document !== 'undefined' && document.documentElement.lang === 'en';
  return <span className="sr-only">{en ? ' (opens in a new tab)' : ' (nouvel onglet)'}</span>;
}
