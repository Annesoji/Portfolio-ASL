import type { Intent } from '../types';

/** Mots qui disent que la question s'adresse à l'assistant (« tu », « ta »…). */
export const TOI = ['tu', 'toi', 'ton', 'ta', 'tes', 'es tu', 'you', 'your', 'are you', 'te', 'as tu'];


/**
 * Questions d’entretien : méthode, collaboration, séniorité, échec, vision,
 * fabrication du portfolio, projet dont elle est la plus fière.
 */
export const careerIntents: Intent[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'method',
    question: {
      fr: 'Quelle est sa méthode de travail, de la recherche à la livraison ?',
      en: 'What is her way of working, from research to delivery?',
    },
    chip: { fr: 'Sa méthode de travail', en: 'Her way of working' },
    keywords: [
      ['comment travaille t elle', 8], ['ux research', 7], ['research', 4], ['un projet avec elle', 8], ['se passe un projet', 8],
      ['methode', 6], ['methodo', 6], ['method', 5], ['process', 4], ['demarche', 5], ['etape', 4], ['steps', 3],
      ['design thinking', 7], ['recherche utilisateur', 6], ['user research', 6], ['interview', 5], ['entretien', 4],
      ['benchmark', 6], ['atelier', 5], ['workshop', 5], ['prototyp', 4], ['test utilisateur', 6],
      ['tests utilisateurs', 6], ['user test', 6], ['usability', 5], ['specification', 4], ['recette', 5],
      ['discovery', 4], ['v0', 5], ['agile', 6], ['scrum', 7], ['sprint', 6], ['pspo', 4], ['design process', 7], ['way of working', 6], ['facon de travailler', 6],
      ['persona', 4], ['wirefram', 5], ['maquett', 4], ['zoning', 4],
      ['discovery', 5],
    ],
    followUps: ['collab', 'proudest', 'ai'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'collab',
    question: {
      fr: 'Comment travaille-t-elle avec les PO, les développeurs et les utilisateurs ?',
      en: 'How does she work with POs, developers and users?',
    },
    chip: { fr: 'Sa collaboration avec l’équipe', en: 'How she works with the team' },
    keywords: [
      ['avec les dev', 6], ['en equipe', 6], ['bien en equipe', 8], ['team player', 8],
      ['collabor', 5], ['developpeur', 6], ['developer', 6], ['devs', 5], ['dev', 3], ['handoff', 6], ['po', 4],
      ['product owner', 6], ['product manager', 6], ['pm', 3], ['cadrage', 6], ['cadrer', 4], ['framing', 5],
      ['desaccord', 6], ['disagree', 6], ['conflit', 5], ['conflict', 5], ['contrainte', 5], ['constraint', 5],
      ['prioris', 5], ['prioritiz', 5], ['stakeholder', 6], ['parties prenantes', 6], ['metier', 3],
      ['work with', 3], ['travaille avec', 4], ['defend', 6], ['convaincre', 5], ['convince', 5],
      ['justifi', 5], ['argument', 5], ['pushback', 6], ['equipe produit', 5], ['product team', 5],
      ['onboard', 5],
    ],
    followUps: ['method', 'seniority', 'bnp'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'seniority',
    question: {
      fr: 'Quelle est sa séniorité, et est-elle prête pour un rôle de lead ?',
      en: 'How senior is she, and is she ready for a lead role?',
    },
    chip: { fr: 'Séniorité et leadership', en: 'Seniority and leadership' },
    keywords: [
      ['product design', 12, ['annee', 'years', 'combien', 'depuis', 'how many', 'experience']], ['senior', 7], ['junior', 7], ['seniorit', 7], ['ans d experience', 7],
      ['years of experience', 7], ['niveau', 3], ['level', 3], ['lead', 5], ['leadership', 7], ['manag', 8],
      ['encadr', 6], ['team lead', 7], ['consultante', 4], ['how long', 3], ['combien d annees', 5],
    ],
    followUps: ['future', 'proudest', 'collab'],
    actions: ['cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'failure',
    question: {
      fr: 'Parle-moi d’un échec et de ce qu’elle en a appris',
      en: 'Tell me about a failure and what she learned from it',
    },
    chip: { fr: 'Un échec et ses leçons', en: 'A failure and its lessons' },
    keywords: [
      ['echec', 8], ['echoue', 7], ['failure', 8], ['fail', 6], ['mistake', 6], ['erreur', 4], ['appris', 4],
      ['learned', 4], ['lesson', 5], ['lecon', 5], ['regret', 5], ['went wrong', 6], ['difficult', 3],
      ['mal tourne', 8], ['mal tournee', 8], ['mal passe', 6],
    ],
    followUps: ['method', 'vision', 'softskills'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'weaknesses',
    question: {
      fr: 'Quels sont ses axes d’amélioration ?',
      en: 'What areas is she working to improve?',
    },
    chip: { fr: 'Ses axes d’amélioration', en: 'Her areas for growth' },
    keywords: [
      ['point faible', 8], ['points faibles', 8], ['faiblesse', 8], ['weakness', 8], ['axe d amelioration', 8],
      ['axes d amelioration', 8], ['ameliorer', 4], ['improve', 4], ['defaut', 6], ['flaw', 6], ['progresser', 5],
      ['work on', 3], ['areas for growth', 8], ['growth areas', 8],
    ],
    followUps: ['failure', 'collab', 'seniority'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vision',
    question: {
      fr: 'Quelle est sa vision du design ?',
      en: 'What is her view of design?',
    },
    chip: { fr: 'Sa vision du design', en: 'Her view of design' },
    keywords: [
      ['aime t elle le design', 9], ['aime le design', 8], ['love design', 7], ['loves design', 7],
      ['vision', 7], ['view of design', 8], ['philosophi', 6], ['pourquoi le design', 7], ['pourquoi le product design', 8],
      ['why design', 7], ['why product design', 8], ['inspiration', 6], ['inspire', 5], ['bon design', 6],
      ['good design', 6], ['design pour elle', 6], ['what design means', 6], ['aime dans', 4], ['loves about', 5],
    ],
    followUps: ['method', 'grdf', 'profile'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'portfoliobuild',
    question: {
      fr: 'Comment ce portfolio a-t-il été fait ?',
      en: 'How was this portfolio built?',
    },
    chip: { fr: 'Comment ce portfolio est fait', en: 'How this portfolio is built' },
    keywords: [
      ['chatgpt', 8, TOI], ['tu es une ia', 12], ['es tu une ia', 12], ['est ce une ia', 12], ['are you an ai', 12],
      ['are you a bot', 12], ['parle a une ia', 11], ['talking to an ai', 11], ['gpt', 6, TOI], ['tu es', 4], ['are you', 4], ['robot', 5], ['bot', 5], ['ia qui repond', 8],
      ['ce portfolio', 7], ['this portfolio', 5], ['ce site', 5], ['this site', 5], ['code ce', 5], ['coded', 4],
      ['construit', 3], ['built', 4], ['react', 6], ['technolog', 4], ['comment marche', 5], ['how does this', 4],
      ['how it works', 4], ['fonctionne', 3], ['vraie ia', 6], ['real ai', 6], ['chatbot', 5], ['assistant', 3],
      ['qui a code', 6], ['who built', 6], ['who made', 6],
      ['qui me repond', 8], ['qui repond', 8],
    ],
    followUps: ['portfoliods', 'ai', 'stack'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'proudest',
    question: {
      fr: 'De quel projet est-elle la plus fière ?',
      en: 'Which project is she proudest of?',
    },
    chip: { fr: 'Le projet dont elle est fière', en: 'The project she is proudest of' },
    keywords: [
      ['fiere', 8], ['fier', 6], ['proud', 8], ['prefere', 7], ['favori', 7], ['favourite', 5], ['favorite', 5],
      ['meilleur projet', 7], ['best project', 7], ['plus reussi', 9], ['most successful', 9], ['hackathon', 7],
      ['workspace', 6], ['marquant', 6], ['memorable', 5],
    ],
    followUps: ['bnp', 'collab', 'impact'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'whyleave',
    question: {
      fr: 'Pourquoi veut-elle quitter le conseil ?',
      en: 'Why does she want to leave consulting?',
    },
    chip: { fr: 'Pourquoi quitter le conseil', en: 'Why leave consulting' },
    keywords: [
      ['partir', 6], ['partir de', 8],
      ['quitter', 7], ['quitte', 6], ['leave', 5], ['leaving', 6], ['pourquoi partir', 8], ['why leave', 8], ['conseil', 4],
      ['consulting', 5], ['de passage', 6], ['changer de poste', 6], ['change jobs', 5], ['cabinet', 4],
    ],
    followUps: ['search', 'future', 'environment'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'future',
    question: {
      fr: 'Où se voit-elle dans 3 à 5 ans ?',
      en: 'Where does she see herself in 3 to 5 years?',
    },
    chip: { fr: 'Dans 3 à 5 ans', en: 'In 3 to 5 years' },
    keywords: [
      ['objectif', 6], ['objectifs de carriere', 10], ['career goal', 10], ['plus tard', 7],
      ['dans 5 ans', 9], ['dans 3 ans', 9], ['3 a 5 ans', 9], ['5 ans', 4], ['5 years', 7], ['five years', 7], ['futur', 5],
      ['avenir', 6], ['long terme', 6], ['long term', 6], ['se voit', 6], ['see herself', 7], ['plan de carriere', 7],
      ['career plan', 7],
    ],
    followUps: ['seniority', 'environment', 'search'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'environment',
    question: {
      fr: 'Dans quel environnement donne-t-elle le meilleur d’elle-même ?',
      en: 'In what environment does she do her best work?',
    },
    chip: { fr: 'Son environnement idéal', en: 'Her ideal environment' },
    keywords: [
      ['attend elle', 7], ['expect from', 8], ['motive', 6], ['motivates', 6],
      ['environnement', 7], ['environment', 7], ['culture d entreprise', 8], ['company culture', 8], ['culture', 3], ['donne le meilleur', 8], ['at her best', 8], ['best work', 7],
      ['type de manager', 11], ['kind of manager', 11], ['bienveillan', 6], ['ambiance', 6], ['atmosphere', 5],
    ],
    followUps: ['whyleave', 'future', 'softskills'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'veille',
    question: {
      fr: 'Comment fait-elle sa veille design et IA ?',
      en: 'How does she keep up with design and AI?',
    },
    chip: { fr: 'Sa veille design et IA', en: 'How she keeps up' },
    keywords: [
      ['informee', 7], ['se tient informee', 9], ['stay current', 8], ['keep current', 8],
      ['veille', 8], ['newsletter', 7], ['se tenir a jour', 8], ['a jour', 4], ['up to date', 7], ['keep up', 6],
      ['tendance', 5], ['trend', 5], ['actualite', 5], ['side project', 7], ['se former', 5],
      ['podcast', 6],
    ],
    followUps: ['portfoliobuild', 'ai', 'softskills'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'success',
    question: {
      fr: 'Comment mesure-t-elle le succès d’un design ?',
      en: 'How does she measure the success of a design?',
    },
    chip: { fr: 'Mesurer le succès d’un design', en: 'Measuring design success' },
    keywords: [
      ['mesure le succes', 10], ['mesurer le succes', 10], ['measure success', 10], ['measure the success', 10],
      ['indicateur', 6], ['indicator', 6], ['adoption', 6], ['conversion', 6], ['satisfaction', 6], ['taux d engagement', 7],
      ['engagement rate', 7], ['fluidite', 6], ['how does she measure', 8], ['comment mesure', 10], ['design fonctionne', 9], ['design works', 9], ['kpi', 6], ['pour un design', 4], ['succes d un design', 8],
    ],
    followUps: ['impact', 'method', 'failure'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'responsibleai',
    question: {
      fr: 'Comment utilise-t-elle l’IA de façon responsable ?',
      en: 'How does she use AI responsibly?',
    },
    chip: { fr: 'Une IA responsable', en: 'Using AI responsibly' },
    keywords: [
      ['ia responsable', 10], ['responsible ai', 10], ['facon responsable', 9], ['responsibly', 9], ['ethique', 7], ['ethic', 7],
      ['sobriete', 7], ['frugal', 6], ['donnees fictives', 7], ['fictional data', 7], ['confidentialite des donnees', 9],
      ['data privacy', 9], ['rgpd', 6], ['gdpr', 6], ['risque', 4], ['risk', 4], ['biais', 7], ['bias', 7], ['stereotyp', 7],
    ],
    followUps: ['ai', 'education', 'portfoliobuild'],
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'confidential',
    question: {
      fr: 'Peut-elle présenter ses projets confidentiels en entretien ?',
      en: 'Can she present her confidential projects in an interview?',
    },
    chip: { fr: 'Ses projets confidentiels', en: 'Her confidential projects' },
    keywords: [
      ['pas montres', 8], ['projets clients', 9], ['client projects', 9], ['client work', 8], ['ne sont pas montres', 9], ['real work', 8], ['vrais projets', 8], ['vrai travail', 7],
      ['confidenti', 7], ['nda', 7], ['accord de confidentialite', 10], ['non disclosure', 9], ['montrer ses projets', 8],
      ['presenter ses projets', 8], ['show her projects', 8], ['present her projects', 8], ['en entretien', 5],
      ['in an interview', 5], ['sous nda', 9], ['under nda', 9],
    ],
    followUps: ['bnp', 'proudest', 'contact'],
    actions: ['email'],
  },
];
