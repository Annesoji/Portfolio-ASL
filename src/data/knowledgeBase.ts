import type { Intent, IntentAnswers, Lang, ModelId } from '../types';
import { careerIntents } from './kbCareer';

/** Mots qui donnent son sens à un lieu : « Marseille » seul ne suffit pas, « poste à Marseille » oui. */
const LIEU = ['work', 'would', 'move', 'bouger', 'travaill', 'poste', 'localis', 'location', 'ville', 'habite', 'base', 'demenag', 'relocat', 'hybrid', 'mobil', 'deplac', 'ou', 'where', 'based', 'live', 'venir', 'sur site', 'on site', 'remote', 'teletravail', 'recherch', 'cherch', 'dispo', 'quand', 'when'];

/**
 * Base de connaissances d’Anne-Sophie Leroy.
 *
 * Syntaxe des réponses : Markdown léger (titres ###, listes, tableaux, **gras**,
 * *italique*, \`code\`) + ==badge d’impact== pour les chiffres clés.
 *
 * Chaque intention fournit 3 tonalités :
 *  - standard : réponse équilibrée
 *  - express  : synthèse en bullet points
 *  - deep     : complément méthodologique ajouté à la réponse standard
 */
export const intents: Intent[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'profile',
    question: {
      fr: "Résume le profil d’Anne-Sophie et ce qui la différencie en 30 secondes",
      en: "Summarise Anne-Sophie’s profile and what sets her apart in 30 seconds",
    },
    chip: { fr: 'Son profil en 30 secondes', en: 'Her profile in 30 seconds' },
    keywords: [
      ['apporte de plus', 8], ['ce qu elle apporte', 7], ['makes her different', 8], ['different', 4],
      ['profil', 4], ['qui est', 4], ['who is', 4], ['present', 3], ['pitch', 4], ['differenci', 4],
      ['valeur ajoutee', 4], ['added value', 4], ['summar', 3], ['resum', 2], ['30 secondes', 4],
      ['30 seconds', 4], ['about her', 4], ['sets her apart', 5], ['pourquoi elle', 4], ['why her', 4],
      ['why hire', 5], ['recrut', 4], ['embauch', 4], ['hire', 4], ['anne sophie', 2],
      ['candidat', 4], ['candidate', 4], ['plutot qu', 5],
    ],
    followUps: ['ai', 'impact', 'background'],
    actions: ['cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ai',
    question: {
      fr: "Comment a-t-elle intégré l’IA, le vibecoding et les AI Skills dans les workflows UX ?",
      en: 'How did she bring AI, vibecoding and AI Skills into UX workflows?',
    },
    chip: { fr: 'IA, vibecoding & AI Skills', en: 'AI, vibecoding & AI Skills' },
    keywords: [
      ['ai skill', 6], ['skill md', 6], ['ia', 4], ['ai', 4], ['travaille t elle avec l ia', 8], ['work with ai', 6], ['vibecod', 6], ['vibe coding', 6], ['claude', 5],
      ['agent', 3], ['prompt', 4], ['workflow', 4], ['automatis', 3], ['automat', 3], ['design ops', 5],
      ['designops', 5], ['intelligence artificielle', 5], ['artificial intelligence', 5], ['llm', 4],
      ['genai', 4], ['industrialis', 4], ['industrializ', 4],
      ['cursor', 5], ['copilot', 5], ['chatgpt', 6], ['midjourney', 4], ['gemini', 4], ['gpt', 5],
    ],
    attachment: 'skill',
    followUps: ['bnp', 'responsibleai', 'designsystem'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'impact',
    question: {
      fr: 'Quel impact a eu son travail, mission par mission ?',
      en: 'What impact has her work had, engagement by engagement?',
    },
    chip: { fr: 'L’impact de son travail', en: 'The impact of her work' },
    keywords: [
      ['impact', 5], ['resultat', 5], ['result', 5], ['chiffre', 5], ['figure', 4], ['kpi', 5], ['metric', 5],
      ['mesur', 4], ['measur', 4], ['performance', 3], ['roi', 4], ['succes', 3], ['success', 3],
      ['achievement', 4], ['reussite', 4], ['numbers', 4], ['retours utilisateurs', 5],
      ['user feedback', 5], ['dette design', 5], ['design debt', 5], ['apport', 3],
      ['valeur du design', 6], ['prouv', 4], ['prove', 4],
      ['combien d utilisateur', 8], ['combien d user', 8], ['combien de user', 8], ['combien de utilisateur', 8], ['nombre d utilisateur', 7], ['nombre d user', 7], ['nombre de user', 7], ['nombre de utilisateur', 7], ['how many users', 8], ['how many user', 8], ['users reached', 6], ['reached', 4],
    ],
    followUps: ['success', 'bnp', 'kering'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'search',
    question: {
      fr: "Quel type de poste et d’équipe recherche-t-elle aujourd’hui ?",
      en: 'What kind of role and team is she looking for today?',
    },
    chip: { fr: 'Le poste qui lui correspond', en: 'The role that fits her' },
    keywords: [
      ['poste', 4], ['recherche t elle', 5], ['cherche', 3], ['looking for', 5], ['role', 3], ['job', 3],
      ['opportunit', 4], ['souhait', 3], ['ideal', 3], ['seeking', 4], ['type d equipe', 4], ['kind of team', 4],
      ['projet professionnel', 5], ['next step', 4], ['motivation', 4], ['ambition', 4], ['position', 3],
      ['lead', 3], ['evoluer', 4], ['evolution', 3], ['growth', 3], ['secteur', 3], ['sector', 3],
      ['startup', 5], ['scale up', 5], ['scaleup', 5], ['recherche active', 6], ['en recherche', 6],
    ],
    followUps: ['whyleave', 'future', 'availability'],
    actions: ['email', 'booking', 'cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'bnp',
    question: {
      fr: "Comment a-t-elle cadré le travail d’une équipe design augmentée par l’IA dans une banque d’investissement ?",
      en: 'How did she frame the work of an AI-augmented design team at an investment bank?',
    },
    chip: { fr: 'Banque · Équipe UX augmentée par l’IA', en: 'Bank · AI-augmented UX team' },
    keywords: [
      ['ux augmentee', 10], ['equipe ux', 8], ['augmentee par l ia', 10], ['ai augmented', 10], ['investment bank', 8],
      ['banque d investissement', 8], ['bnp', 6], ['paribas', 6], ['cib', 5], ['credit', 5], ['banque', 4], ['bank', 4], ['mc2i', 4],
      ['conseil', 3], ['consult', 3], ['charge cognitive', 4], ['cognitive load', 4], ['actuel', 2],
    ],
    attachment: 'skill',
    flow: 'ux',
    anchors: true,
    followUps: ['covenant', 'confidential', 'ai'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'covenant',
    question: {
      fr: "Montre-moi le suivi des clauses de crédit : comment a-t-elle conçu ce suivi assisté par IA pour une banque d’investissement ?",
      en: 'Show me the loan clause monitoring project: how did she design this AI-assisted monitoring for an investment bank?',
    },
    chip: { fr: 'Banque · Clauses de crédit et IA', en: 'Bank · Loan clauses and AI' },
    keywords: [
      ['covenant', 8], ['covenants', 8], ['monitoring', 4], ['clauses de credit', 10], ['clause de credit', 10],
      ['loan clause', 10], ['suivi des clauses', 10], ['clause', 5], ['compliance certificate', 6], ['breach', 5],
      ['waiver', 4], ['matching', 4], ['rapprochement', 4], ['extraction', 4],
      ['workspace ai', 5], ['suivi des engagements', 5], ['ecran', 3], ['screen', 3], ['maquette', 4],
      ['mockup', 4], ['prototype', 3], ['ux case', 5], ['cas ux', 5],
    ],
    attachment: 'covenant',
    flow: 'covenant',
    anchors: true,
    followUps: ['ai', 'designsystem', 'skills'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'kering',
    question: {
      fr: "Parle-moi de l’app Privilege Card du Groupe Kering : comment a-t-elle transformé une carte physique en application utilisée par 40 000 personnes ?",
      en: 'Tell me about the Kering Group Privilege Card app: how did she turn a physical card into an app used by 40,000 people?',
    },
    chip: { fr: 'Kering · Carte de réduction devenue application', en: 'Kering · Discount card turned into an app' },
    keywords: [
      ['kering', 6], ['privilege', 6], ['luxe', 4], ['luxury', 4], ['40k', 5], ['40 000', 5], ['40000', 5],
      ['carte', 3], ['card', 3], ['mobile', 3], ['application mobile', 4], ['mobile app', 4], ['quota', 5],
      ['boutique', 3], ['retail', 3], ['mvp', 6], ['vendeur', 5], ['sales associate', 5], ['scale', 3], ['projet mobile', 7], ['mobile project', 7],
    ],
    followUps: ['grdf', 'bnp', 'impact'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'grdf',
    question: {
      fr: 'Comment a-t-elle mené la refonte éco-conçue et accessible de la plateforme GRDF (Act4Gaz → justdecarb.grdf.fr) ?',
      en: 'How did she lead the eco-designed, accessible redesign of the GRDF platform (Act4Gaz → justdecarb.grdf.fr)?',
    },
    chip: { fr: 'GRDF · Refonte éco-conçue et RGAA', en: 'GRDF · Eco-designed redesign and RGAA' },
    keywords: [
      ['grdf', 6], ['rgaa', 5], ['accessib', 5], ['a11y', 5], ['wcag', 4], ['eco', 3], ['ecoindex', 6],
      ['eco conception', 5], ['eco design', 5], ['ecoconcep', 5], ['justdecarb', 6], ['act4gaz', 6],
      ['rebranding', 4], ['environnement', 4], ['environment', 4], ['sobriete', 4], ['green', 3], ['energie', 3],
      ['energy', 3], ['handicap', 4], ['inclusi', 3],
    ],
    attachment: 'grdf',
    flow: 'grdf',
    anchors: true,
    followUps: ['covenant', 'designsystem', 'impact'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'cdc',
    question: {
      fr: "Quelle a été sa démarche pour refondre un outil métier de gestion de carrière à la Caisse des Dépôts ?",
      en: 'What was her approach to redesigning a career-management business tool at Caisse des Dépôts?',
    },
    chip: { fr: 'Caisse des Dépôts · Outil métier', en: 'Caisse des Dépôts · Business tool' },
    keywords: [
      ['caisse des depots', 6], ['cdc', 5], ['outil metier', 5], ['business tool', 5], ['emaj', 6], ['rh', 4], ['hr', 4], ['carriere', 4], ['career management', 5],
      ['ressources humaines', 5], ['human resources', 5], ['outil interne', 4], ['internal tool', 4],
      ['atelier', 3], ['workshop', 3], ['co creation', 4], ['secteur public', 4], ['public sector', 4],
    ],
    followUps: ['bnp', 'softskills', 'skills'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'background',
    question: {
      fr: "Quel est son parcours, de la mode au Product Design ?",
      en: 'What is her career path, from fashion to Product Design?',
    },
    chip: { fr: 'De la mode au Product Design', en: 'From fashion to Product Design' },
    keywords: [
      ['parcours', 5], ['experience', 4], ['eden park', 6], ['eden', 4], ['mode', 3], ['fashion', 4], ['balmain', 6],
      ['indress', 6], ['broderie', 5], ['embroider', 5], ['creati', 3], ['histoire', 3], ['career', 3],
      ['background', 4], ['avant', 2], ['textile', 4], ['reconversion', 5], ['e commerce', 4], ['ecommerce', 4],
      ['trajectoire', 4], ['journey', 3], ['history', 3], ['work history', 5], ['arts', 3],
      ['avant le design', 6], ['before design', 6],
    ],
    followUps: ['education', 'bnp', 'softskills'],
    actions: ['cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'skills',
    question: {
      fr: 'Quelles sont ses compétences clés ?',
      en: 'What are her key skills?',
    },
    chip: { fr: 'Ses compétences clés', en: 'Her key skills' },
    keywords: [
      ['competence', 5], ['skill', 3], ['expertise', 4], ['savoir faire', 4], ['capabilit', 3], ['force', 3],
      ['strength', 3], ['discovery', 4], ['user research', 5], ['recherche utilisateur', 5], ['ux', 2], ['ui', 2],
      ['methode', 3], ['method', 3], ['process', 3], ['prototyp', 3], ['test utilisateur', 4], ['user test', 4],
      ['hard skills', 5], ['sait elle faire', 4], ['can she do', 4],
      ['points forts', 6], ['best at', 6], ['forte en', 5], ['strengths', 5],
    ],
    followUps: ['stack', 'ai', 'designsystem'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'stack',
    question: {
      fr: 'Quels outils et quelle stack utilise-t-elle au quotidien ?',
      en: 'What tools and stack does she use day to day?',
    },
    chip: { fr: 'Ses outils & sa stack', en: 'Her tools & stack' },
    keywords: [
      ['stack', 6], ['outil', 5], ['tool', 5], ['figma', 5], ['logiciel', 4], ['software', 4], ['storybook', 5],
      ['zeroheight', 5], ['jira', 5], ['confluence', 5], ['html', 4], ['css', 4], ['code', 3], ['midjourney', 5],
      ['gemini', 5], ['firefly', 5], ['adobe', 4], ['photoshop', 5], ['illustrator', 5], ['after effects', 5],
      ['techno', 4], ['developp', 3], ['handoff', 4],
    ],
    followUps: ['ai', 'skills', 'designsystem'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'designsystem',
    question: {
      fr: 'Quelle est son expérience en Design System ?',
      en: 'What is her Design System experience?',
    },
    chip: { fr: 'Son expérience Design System', en: 'Her Design System experience' },
    keywords: [
      ['design system', 7], ['designsystem', 7], ['composant', 4], ['component', 4], ['token', 4], ['gouvernance', 5],
      ['governance', 5], ['bibliotheque', 4], ['library', 4], ['ds', 3], ['dette design', 5], ['design debt', 5],
      ['conformite', 3], ['compliance', 3], ['documentation', 3],
    ],
    attachment: 'ds',
    followUps: ['ai', 'grdf', 'stack'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vitalize',
    question: {
      fr: "Parle-moi de Vitaliz : comment a-t-elle mené une étude UX complète, des personas à l’application ?",
      en: 'Tell me about Vitaliz: how did she run a full UX study, from personas to the app?',
    },
    chip: { fr: 'Vitaliz · Des personas à l’application', en: 'Vitaliz · From personas to the app' },
    keywords: [
      ['sante', 6], ['health', 6], ['application de sante', 8],
      ['vitalize', 9], ['vitaliz', 9], ['bracelet', 7], ['montre connectee', 8], ['smartwatch', 7], ['watch', 6], ['wristband', 7], ['blueprint', 7], ['service blueprint', 8],
      ['charte graphique', 6], ['brand guidelines', 6], ['projet de master', 6], ['master project', 6], ['master 2', 5], ['sport', 4],
      ['interview', 4], ['persona', 3, ['vitaliz', 'sante', 'bracelet', 'montre', 'sport', 'application', 'app', 'master', 'projet de']], ['experience map', 4], ['carte d experience', 6],
    ],
    attachment: 'vitalize',
    anchors: true,
    followUps: ['bloombar', 'rebrand', 'grdf'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'bloombar',
    question: {
      fr: "Parle-moi de Bloom Bar : comment a-t-elle créé l’univers visuel d’un nouveau produit ?",
      en: 'Tell me about Bloom Bar: how did she create the visual world of a new product?',
    },
    chip: { fr: 'Bloom Bar · Direction artistique', en: 'Bloom Bar · Art direction' },
    keywords: [
      ['bloom bar', 9], ['bloombar', 9], ['bloom', 7], ['barre', 5], ['cereale', 5], ['fleur', 5], ['flower', 5],
      ['illustration 3d', 8], ['3d', 6], ['packaging', 7], ['direction artistique', 5], ['art direction', 5], ['illustrator', 4], ['style graphique', 7], ['culture graphique', 7], ['graphic style', 7], ['graphiste', 5],
    ],
    anchors: true,
    followUps: ['vitalize', 'rebrand', 'grdf'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'rebrand',
    question: {
      fr: "Parle-moi du rebranding de McDonald’s : comment a-t-elle repositionné une marque connue pour une autre cible ?",
      en: "Tell me about the McDonald’s rebranding: how did she reposition a well-known brand for a different audience?",
    },
    chip: { fr: 'McDonald’s · Rebranding', en: 'McDonald’s · Rebranding' },
    keywords: [
      ['mcdo', 7], ['mcdonald', 7], ['mc donald', 7], ['rebranding', 6], ['rebrand', 6], ['identite visuelle', 6], ['visual identity', 6],
      ['direction artistique', 6], ['art direction', 6], ['logo', 5], ['branding', 5], ['photoshop', 5], ['illustrator', 5],
      ['montage photo', 5], ['projet perso', 5], ['projet personnel', 5], ['personal project', 5], ['burger', 4],
    ],
    anchors: true,
    followUps: ['vitalize', 'portfoliods', 'grdf'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'portfoliods',
    question: {
      fr: 'Peut-on voir le Design System de ce portfolio ?',
      en: 'Can I see this portfolio’s Design System?',
    },
    chip: { fr: 'Portfolio · Design System automatisé', en: 'Portfolio · AI-automated Design System' },
    keywords: [
      ['montre moi le design system', 10], ['voir le design system', 10], ['show me the design system', 10],
      ['design system du portfolio', 9], ['design system de ce portfolio', 9], ['design system du site', 9],
      ['design system de ce site', 9], ['design system of this portfolio', 9], ['portfolio design system', 9],
      ['design system of this site', 9], ['portfolio s design system', 9], ['lisible par l ia', 7], ['ai readable', 7], ['design system', 3], ['regles de design', 4], ['design rules', 4],
    ],
    attachment: 'ds',
    followUps: ['bnp', 'designsystem', 'ai'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'education',
    question: { fr: 'Quelle est sa formation ?', en: 'What is her educational background?' },
    chip: { fr: 'Sa formation', en: 'Her education' },
    keywords: [
      ['formation', 5], ['diplome', 5], ['etudes', 3], ['master', 5], ['bachelor', 5], ['ecole', 4], ['school', 4],
      ['degree', 5], ['education', 5], ['studied', 4], ['etudie', 4], ['universit', 4], ['manaa', 6],
      ['chardon savard', 6], ['digital school', 6], ['bac', 3], ['cursus', 5], ['academi', 4], ['certif', 7],
      ['pspo', 7], ['numerique responsable', 7], ['responsible digital', 7],
    ],
    followUps: ['background', 'languages', 'skills'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'languages',
    question: { fr: 'Quelles langues parle-t-elle ?', en: 'Which languages does she speak?' },
    chip: { fr: 'Ses langues', en: 'Her languages' },
    keywords: [
      ['langue', 5], ['language', 5], ['anglais', 5], ['english', 5], ['espagnol', 5], ['spanish', 5],
      ['bilingue', 5], ['bilingual', 5], ['parle t elle', 4], ['speak', 4], ['francais', 3], ['french', 3],
      ['international', 3],
    ],
    followUps: ['education', 'availability', 'profile'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'softskills',
    question: {
      fr: 'Quels sont ses soft skills et ses engagements personnels ?',
      en: 'What are her soft skills and personal commitments?',
    },
    chip: { fr: 'Soft skills & engagements', en: 'Soft skills & commitments' },
    keywords: [
      ['soft skill', 7], ['softskill', 7], ['personnalite', 5], ['personality', 5], ['qualite', 4], ['hobb', 5],
      ['loisir', 5], ['passion', 4], ['benevol', 6], ['volunteer', 6], ['piano', 6], ['course a pied', 6],
      ['running', 5], ['engagement', 4], ['valeur', 3], ['values', 4], ['interet', 4], ['interests', 4],
      ['humain', 4], ['human', 3], ['collabor', 4], ['equipe', 3], ['team', 3], ['facilit', 4], ['communic', 4],
      ['caractere', 4], ['sport', 4], ['musique', 4], ['music', 4], ['en dehors', 4], ['outside work', 5],
      ['leadership', 4], ['manag', 3], ['travaille t elle', 3], ['curieu', 5], ['curious', 5],
      ['autodidact', 6], ['self taught', 6], ['adaptab', 5], ['sociable', 5], ['collectif', 4], ['team spirit', 5],
    ],
    followUps: ['search', 'covenant', 'background'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'salary',
    question: { fr: 'Quelles sont ses prétentions salariales ?', en: 'What are her salary expectations?' },
    chip: { fr: 'Rémunération', en: 'Compensation' },
    keywords: [
      ['salair', 6], ['remuner', 6], ['pretention', 6], ['tjm', 6], ['tarif', 5], ['salary', 6], ['compensation', 6],
      ['package', 5], ['pay', 4], ['day rate', 6], ['daily rate', 6], ['rate', 3], ['combien', 3], ['budget', 4],
      ['fourchette', 5], ['k€', 4], ['brut', 4], ['wage', 5], ['how much', 4],
    ],
    followUps: ['search', 'availability', 'profile'],
    actions: ['email'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'availability',
    question: {
      fr: 'Où est-elle basée et quelle est sa disponibilité ?',
      en: 'Where is she based and what is her availability?',
    },
    chip: { fr: 'Localisation & disponibilité', en: 'Location & availability' },
    keywords: [
      ['bouger', 5], ['a nice', 6, LIEU], ['toulon', 5, LIEU], ['aix', 4, LIEU], ['montpellier', 3, LIEU],
      ['dispon', 6], ['availab', 6], ['mobilit', 6], ['remote', 5], ['teletravail', 6], ['preavis', 6],
      ['notice', 5], ['localis', 5], ['location', 4], ['paris', 4, LIEU], ['habite', 4], ['based', 4], ['relocat', 5],
      ['freelance', 5], ['cdi', 5], ['contrat', 4], ['contract', 4], ['quand', 2], ['when can', 4], ['start date', 5],
      ['commencer', 4], ['hybride', 5], ['hybrid', 5], ['demenag', 5], ['deplacement', 4], ['ville', 3], ['where', 2],
      ['ou est', 3], ['full time', 4], ['temps plein', 4], ['paca', 6, LIEU], ['marseille', 5, LIEU],
      ['provence', 5, LIEU], ['sud', 2, LIEU],
      ['temps partiel', 6], ['part time', 6], ['sur site', 5], ['on site', 5], ['jours par semaine', 4], ['days a week', 4],
    ],
    followUps: ['search', 'languages', 'profile'],
    actions: ['email', 'booking'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'contact',
    question: { fr: 'Comment contacter Anne-Sophie ?', en: 'How can I contact Anne-Sophie?' },
    chip: { fr: 'La contacter', en: 'Contact her' },
    keywords: [
      ['contact', 6], ['email', 5], ['mail', 5], ['joindre', 5], ['telephone', 5], ['phone', 5], ['linkedin', 5],
      ['appeler', 5], ['call', 3], ['reach', 4], ['ecrire', 4], ['rendez vous', 5], ['meeting', 4], ['entretien', 4],
      ['interview', 4], ['rencontrer', 5], ['meet', 4], ['numero', 4], ['coordonnees', 6], ['get in touch', 6],
      ['creneau', 5], ['reserver', 4], ['rdv', 5], ['book a call', 6], ['slot', 4],
      ['parler', 5], ['talk to', 5], ['talk with', 5],
    ],
    followUps: ['search', 'profile', 'projects'],
    actions: ['email', 'booking', 'cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'cv',
    question: { fr: 'Puis-je voir son CV ?', en: 'Can I see her CV?' },
    chip: { fr: 'Voir son CV', en: 'See her CV' },
    keywords: [
      ['cv', 6], ['curriculum', 6], ['telecharg', 5], ['download', 5], ['pdf', 5], ['her resume', 5],
      ['resume', 3],
    ],
    followUps: ['profile', 'impact', 'contact'],
    actions: ['cv', 'email'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'projects',
    question: { fr: 'Quels sont ses principaux projets ?', en: 'What are her main projects?' },
    chip: { fr: 'Ses projets', en: 'Her projects' },
    keywords: [
      ['ses projets', 6], ['show me her work', 7],
      ['projet', 3], ['project', 2], ['her projects', 5], ['all projects', 5], ['main projects', 6], ['principaux projets', 6], ['etude de cas', 6], ['etudes de cas', 6], ['case stud', 6], ['portfolio', 5],
      ['realisation', 5], ['mission', 4], ['client', 4], ['travaux', 4], ['her work', 5], ['reference', 4],
      ['regarder en premier', 6], ['commencer par', 5], ['recommand', 4],
    ],
    followUps: ['bnp', 'covenant', 'grdf', 'vitalize'],
  },

  ...careerIntents,

  /* ------------------------------------------------------------------ */
  {
    id: 'greeting',
    question: { fr: 'Bonjour !', en: 'Hello!' },
    keywords: [
      ['bonjour', 3], ['hello', 3], ['salut', 3], ['hi', 3], ['hey', 3], ['coucou', 3], ['bonsoir', 3],
      ['good morning', 3], ['ca va', 3], ['how are you', 3],
    ],
    followUps: ['profile', 'projects', 'ai'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'thanks',
    question: { fr: 'Merci !', en: 'Thank you!' },
    keywords: [
      ['merci', 5], ['thanks', 5], ['thank', 5], ['super', 2], ['parfait', 3], ['perfect', 3], ['great', 2],
      ['au revoir', 4], ['bye', 4],
    ],
    actions: ['email', 'booking', 'cv'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'personal',
    question: { fr: 'Quel âge a-t-elle, est-elle enceinte, a-t-elle des enfants ?', en: 'How old is she, is she pregnant, does she have children?' },
    chip: { fr: 'Questions personnelles', en: 'Personal questions' },
    keywords: [
      ['enceinte', 8], ['grossesse', 8], ['pregnan', 8], ['pregnancy', 8],
      ['age', 6], ['marie', 6], ['married', 6], ['mariee', 6], ['divorc', 6],
      ['a des enfants', 8], ['avoir des enfants', 8], ['has children', 8], ['has kids', 8], ['ses enfants', 8],
      ['sa famille', 6], ['her family', 6],
      ['religion', 8], ['religieu', 8], ['handicap', 8], ['disabilit', 8],
      ['sexe', 8], ['sexual', 8], ['orientation sexuelle', 8],
    ],
    followUps: ['profile', 'projects', 'search'],
  },
  {
    id: 'experience',
    question: { fr: 'Depuis quand travaille-t-elle, et combien d’années d’expérience a-t-elle ?', en: 'How long has she been working, how many years of experience does she have?' },
    chip: { fr: 'Son expérience professionnelle', en: 'Her professional experience' },
    keywords: [
      ['quel age', 8], ['how old', 8], ['depuis quand', 8], ['since when', 8], ['depuis combien', 7], ['annees d experience', 8], ['years of experience', 8], ['how many years', 8], 
      ['how long', 6],
    ],
    followUps: ['profile', 'projects', 'search'],
  },
  {
    id: 'fallback',
    question: { fr: '', en: '' },
    keywords: [],
    followUps: ['profile', 'method', 'projects'],
    actions: ['cv', 'email'],
  },
];

export const intentsById: Record<string, Intent> = Object.fromEntries(intents.map((i) => [i.id, i]));

/** « a+b » : une question qui couvre deux projets. Ses intentions sont fusionnées pour l'affichage. */
export function getIntent(id: string): Intent {
  if (id.includes('+')) return mergeIntents(id.split('+'));
  return intentsById[id] ?? intentsById.fallback;
}

function mergeIntents(ids: string[]): Intent {
  const parts = ids.map((i) => intentsById[i]).filter(Boolean);
  const first = parts[0] ?? intentsById.fallback;
  const actions = [...new Set(parts.flatMap((p) => p.actions ?? []))];
  return {
    ...first,
    id: ids.join('+'),
    flow: parts.find((p) => p.flow)?.flow,
    actions: actions.length ? actions : undefined,
    anchors: parts.some((p) => p.anchors),
    followUps: [...new Set(parts.flatMap((p) => p.followUps ?? []))].filter((f) => !ids.includes(f)),
  };
}

/*
 * Les réponses arrivent après le premier affichage : l’accueil n’a besoin que des questions.
 * loadAnswers() se lance au démarrage ; une question attend sa fin (pendant la « réflexion »).
 */
let answers: Record<string, IntentAnswers> | null = null;
let loading: Promise<void> | null = null;
export function loadAnswers(): Promise<void> {
  loading ??= import('./kbAnswers').then((m) => {
    answers = m.answers;
  });
  return loading;
}

/** Texte de réponse selon la langue et la longueur choisie. Vide tant que les réponses chargent. */
export function getAnswerText(intentId: string, lang: Lang, model: ModelId): string {
  if (intentId.includes('+')) {
    return intentId
      .split('+')
      .map((i) => getAnswerText(i, lang, model))
      .filter(Boolean)
      .join('\n\n---\n\n');
  }
  const set = answers?.[getIntent(intentId).id];
  if (!set) return '';
  const a = set[lang];
  if (model === 'express') return a.express;
  if (model === 'deepdive' && a.deep) return `${a.standard}\n\n${a.deep}`;
  return a.standard;
}
