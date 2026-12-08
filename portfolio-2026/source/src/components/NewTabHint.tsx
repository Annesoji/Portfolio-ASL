import { useUILang } from '../lib/a11y';

/**
 * Annonce aux lecteurs d'écran qu'un lien s'ouvre dans un nouvel onglet.
 * Invisible à l'écran. La langue suit celle de l'interface.
 */
export default function NewTabHint() {
  const en = useUILang() === 'en';
  return <span className="sr-only">{en ? ' (opens in a new tab)' : ' (nouvel onglet)'}</span>;
}
