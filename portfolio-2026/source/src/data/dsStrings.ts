import type { Localized } from '../types';

/**
 * Libellés de la page Design System, séparés de ses contenus : l'application les affiche
 * (onglet, carte « Voir le Design System ») sans charger la page elle-même.
 */
export const dsStrings: Localized<{
  title: string;
  subtitle: string;
  pages: string;
  previous: string;
  next: string;
  source: string;
  openTitle: string;
  openText: string;
  open: string;
  link: string;
}> = {
  fr: {
    title: 'Design System',
    subtitle: 'Les règles et les composants de ce portfolio',
    pages: 'Pages',
    previous: 'Précédent',
    next: 'Suivant',
    source: 'Cette page affiche le fichier que l’agent IA lit',
    openTitle: 'Le Design System de ce portfolio',
    openText: 'Fondations, styles et composants : la page lit directement les fichiers du skill.',
    open: 'Voir le Design System',
    link: 'Design System',
  },
  en: {
    title: 'Design System',
    subtitle: 'The rules and components of this portfolio',
    pages: 'Pages',
    previous: 'Previous',
    next: 'Next',
    source: 'This page displays the file the AI agent reads',
    openTitle: 'This portfolio’s Design System',
    openText: 'Foundations, styles and components: the page reads the skill files directly.',
    open: 'View the Design System',
    link: 'Design System',
  },
};
