import type { Lang, ModelId } from '../types';

export interface UIStrings {
  role: string;
  newChat: string;
  caseStudies: string;
  personalProjects: string;
  dsProject: { title: string; tag: string };
  quickAccess: string;
  viewCV: string;
  contactEmail: string;
  language: string;
  theme: string;
  light: string;
  dark: string;
  openMenu: string;
  closeMenu: string;
  toggleSidebar: string;
  newSession: string;
  model: string;
  /** Accessibilité : onglets, annonce de fin de réponse, lien d’évitement, titre caché de la conversation */
  openDocs: string;
  answerReady: string;
  /** Propositions quand la question n'est pas claire */
  didYouMean: string;
  skipToContent: string;
  chatHeading: string;
  /** Exemple de question raccourci, pour les petits écrans */
  placeholderShort: string;
  models: Record<ModelId, { name: string; hint: string; desc: string }>;
  heroTitle: string;
  heroSubtitle: string;
  suggestions: { title: string; intentId: string }[];
  placeholders: string[];
  send: string;
  stop: string;
  commands: string;
  slash: { cmd: string; desc: string }[];
  stopped: string;
  thinking: string;
  followUps: string;
  actionCV: string;
  actionEmail: string;
  actionBooking: string;
  bookCall: string;
  close: string;
  cv: {
    title: string;
    tab: string;
    closeTab: string;
    download: string;
    downloadHint: string;
    experience: string;
    skills: string;
    education: string;
    languages: string;
  };
  emailSubject: string;
  skill: { badge: string; caption: string; copy: string; copied: string };
  assistantName: string;
  you: string;
}

export const ui: Record<Lang, UIStrings> = {
  fr: {
    role: 'Product Designer · AI & Design Ops',
    newChat: 'Nouvelle conversation',
    caseStudies: 'Projets professionnels',
    personalProjects: 'Projets personnels',
    dsProject: { title: 'Portfolio · Design System automatisé avec l’IA', tag: '2026 · Skill IA · Claude Code' },
    quickAccess: 'Accès rapide et contact',
    viewCV: 'Voir et télécharger le CV',
    contactEmail: 'Contacter par email',
    language: 'Langue',
    theme: 'Thème',
    light: 'Light',
    dark: 'Dark',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    toggleSidebar: 'Afficher / masquer la barre latérale',
    newSession: 'Accueil',
    model: 'Niveau de détail',
    openDocs: 'Onglets ouverts',
    answerReady: 'Réponse de l’assistant terminée.',
    didYouMean: 'Vouliez-vous dire ?',
    skipToContent: 'Aller au contenu',
    chatHeading: 'Conversation avec l’assistant d’Anne-Sophie',
    placeholderShort: 'Posez votre question…',
    models: {
      standard: { name: 'Réponse complète', hint: 'Structurée', desc: 'Contexte, rôle, solution et résultats.' },
      express: { name: 'Réponse courte', hint: 'L’essentiel', desc: 'Quelques points et les chiffres clés.' },
      deepdive: { name: 'Réponse détaillée', hint: 'Avec la méthode', desc: 'La réponse complète, plus la méthode de travail.' },
    },
    heroTitle: 'Hello, moi c’est Anne-Sophie Leroy.',
    heroSubtitle:
      'Product Designer depuis 4 ans, je rends simples des produits qui ne le sont pas, et je fais de l’IA une alliée du design. Mon assistant connaît mon parcours : posez-lui vos questions.',
    suggestions: [
      { title: 'Profil et valeur ajoutée', intentId: 'profile' },
      { title: 'Un Design System lisible par l’IA', intentId: 'portfoliods' },
      { title: 'Impact et chiffres clés', intentId: 'impact' },
      { title: 'Recherche actuelle', intentId: 'search' },
    ],
    placeholders: [
      'Posez une question sur Anne-Sophie, ses AI skills, son parcours...',
      'Ex. : « Comment son équipe design travaille-t-elle avec l’IA ? »',
      'Tapez / pour les commandes : /cv, /projets, /skills, /contact, /stack',
    ],
    send: 'Envoyer',
    stop: 'Arrêter la génération',
    commands: 'Commandes',
    slash: [
      { cmd: '/cv', desc: 'Son CV' },
      { cmd: '/projets', desc: 'Lister les projets' },
      { cmd: '/skills', desc: 'Compétences clés' },
      { cmd: '/contact', desc: 'Écrire à Anne-Sophie' },
      { cmd: '/stack', desc: 'Outils et stack' },
      { cmd: '/designsystem', desc: 'Le Design System de ce portfolio' },
    ],
    stopped: 'Génération interrompue',
    thinking: 'Réflexion en cours',
    followUps: 'Pour aller plus loin',
    actionCV: 'Voir le CV',
    actionEmail: 'Envoyer un email',
    actionBooking: 'Prendre rendez-vous',
    bookCall: 'Prendre rendez-vous',
    close: 'Fermer',
    cv: {
      title: 'Curriculum Vitae',
      tab: 'CV',
      closeTab: 'Fermer le CV',
      download: 'Télécharger en PDF',
      downloadHint: 'Si le PDF n’est pas disponible, la fenêtre d’impression s’ouvre : choisissez « Enregistrer au format PDF ».',
      experience: 'Expériences',
      skills: 'Compétences et outils',
      education: 'Formations et certifications',
      languages: 'Langues',
    },
    emailSubject: 'Opportunité Product Designer',
    skill: {
      badge: 'Skill réel',
      caption: 'Le skill qui encadre le design de ce portfolio, conçu et testé par Anne-Sophie avec Claude Code. Fichiers réels du projet.',
      copy: 'Copier',
      copied: 'Copié !',
    },
    assistantName: 'L’assistant d’Anne-Sophie',
    you: 'Vous',
  },
  en: {
    role: 'Product Designer · AI & Design Ops',
    newChat: 'New conversation',
    caseStudies: 'Work projects',
    personalProjects: 'Personal projects',
    dsProject: { title: 'Portfolio · AI-automated Design System', tag: '2026 · AI skill · Claude Code' },
    quickAccess: 'Quick access and contact',
    viewCV: 'View and download the CV',
    contactEmail: 'Contact by email',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleSidebar: 'Show / hide sidebar',
    newSession: 'Home',
    model: 'Level of detail',
    openDocs: 'Open tabs',
    answerReady: 'The assistant’s answer is complete.',
    didYouMean: 'Did you mean?',
    skipToContent: 'Skip to content',
    chatHeading: 'Conversation with Anne-Sophie’s assistant',
    placeholderShort: 'Ask your question…',
    models: {
      standard: { name: 'Full answer', hint: 'Structured', desc: 'Context, role, solution and results.' },
      express: { name: 'Short answer', hint: 'The essentials', desc: 'A few points and the key figures.' },
      deepdive: { name: 'Detailed answer', hint: 'With the method', desc: 'The full answer, plus the working method.' },
    },
    heroTitle: 'Hello, I’m Anne-Sophie Leroy.',
    heroSubtitle:
      'A Product Designer for 4 years, I make complex products simple, and I make AI an ally of design. My assistant knows my background: ask away.',
    suggestions: [
      { title: 'Profile and added value', intentId: 'profile' },
      { title: 'An AI-readable Design System', intentId: 'portfoliods' },
      { title: 'Impact and key figures', intentId: 'impact' },
      { title: 'Current search', intentId: 'search' },
    ],
    placeholders: [
      'Ask about Anne-Sophie, her AI skills, her background...',
      'E.g. “How does her design team work with AI?”',
      'Type / for commands: /cv, /projects, /skills, /contact, /stack',
    ],
    send: 'Send',
    stop: 'Stop generating',
    commands: 'Commands',
    slash: [
      { cmd: '/cv', desc: 'Her CV' },
      { cmd: '/projects', desc: 'List the projects' },
      { cmd: '/skills', desc: 'Key skills' },
      { cmd: '/contact', desc: 'Write to Anne-Sophie' },
      { cmd: '/stack', desc: 'Tools and stack' },
      { cmd: '/designsystem', desc: 'This portfolio’s Design System' },
    ],
    stopped: 'Generation stopped',
    thinking: 'Thinking',
    followUps: 'Go further',
    actionCV: 'View CV',
    actionEmail: 'Send an email',
    actionBooking: 'Book a call',
    bookCall: 'Book a call',
    close: 'Close',
    cv: {
      title: 'Curriculum Vitae',
      tab: 'CV',
      closeTab: 'Close the CV',
      download: 'Download as PDF',
      downloadHint: 'If the PDF is not available, the print dialog opens: choose “Save as PDF”.',
      experience: 'Experience',
      skills: 'Skills and tools',
      education: 'Education and certifications',
      languages: 'Languages',
    },
    emailSubject: 'Product Designer opportunity',
    skill: {
      badge: 'Real skill',
      caption: 'The skill that frames this portfolio’s design, designed and tested by Anne-Sophie with Claude Code. Real project files (in French).',
      copy: 'Copy',
      copied: 'Copied!',
    },
    assistantName: 'Anne-Sophie’s assistant',
    you: 'You',
  },
};
