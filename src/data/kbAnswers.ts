import type { IntentAnswers } from '../types';

/**
 * Les réponses de l’assistant, séparées des questions et des mots-clés : ce fichier ne se charge
 * qu’après le premier affichage (voir loadAnswers dans knowledgeBase.ts), l’accueil reste léger.
 * Une entrée par intention, dans les deux langues et les trois longueurs.
 */
export const answers: Record<string, IntentAnswers> = {
  'profile': {
      fr: {
        standard: `**Anne-Sophie Leroy** est Product Designer — UX/UI, Design Ops & AI Workflows, basée à Paris.

### Ce qui la différencie
- **Un double profil, technique et créatif** : une maîtrise pointue de l’UX et de l’UI, et des compétences de graphiste pour l’illustration et la création quand le projet le demande. Un héritage des arts visuels et de la mode (Balmain, Indress), conjugué à une forte expertise Design System, *AI Skills* et *vibecoding*.
- **Six secteurs** : mode, retail, luxe, banque, énergie et secteur public.
- **Des produits complexes rendus lisibles** : chaîne de crédit grandes entreprises dans une banque d’investissement, application Privilege Card du Groupe Kering, plateforme justdecarb.grdf.fr.
- **L’industrialisation du design** : elle a cadré, avec son équipe, un Design System lisible par l’IA, et prototype en haute fidélité avec Claude Code pour accélérer le delivery.

### Sa façon de travailler
- **Curieuse et autodidacte** : passée des arts visuels et de la mode à l’UX, puis aux workflows IA, elle a appris seule Claude Code et les skills. Ce qu’elle aime : apprendre et relever de nouveaux défis.
- **Sens du collectif** : elle fait travailler ensemble métiers, développeurs et équipes IA, en atelier comme au quotidien.
- **Adaptable** : elle prend vite ses repères dans un nouveau métier et un nouveau contexte.

### En chiffres
| Mission | Résultat |
|---|---|
| Banque d’investissement | ==5 modules sur 17== optimisés par l’IA · ==~7 000 utilisateurs== |
| Groupe Kering | ==40 000 utilisateurs== actifs |
| GRDF | ==EcoIndex de F à C== + conformité RGAA |
| Eden Park | ==+20 % de ventes e-commerce== en 1 an |`,
        express: `- **Product Designer** UX/UI, Design Ops & AI Workflows — Paris, chez mc2i depuis janvier 2024.
- **Aujourd’hui** : une banque d’investissement, équipes IA et UX — ==5 modules sur 17== optimisés par l’IA, ==~7 000 utilisateurs==.
- **Avant** : Groupe Kering (==40 000 utilisateurs==), GRDF (==EcoIndex de F à C== + RGAA).
- **Sa signature** : le design augmenté par l’IA (*AI Skills*, *vibecoding* avec Claude Code), porté par un œil créatif issu de la mode.
- **Six secteurs** : mode, retail, luxe, banque, énergie et secteur public.
- **Sa façon de travailler** : curieuse et autodidacte, sens du collectif, adaptable.`,
        deep: `### Lecture Design Lead
- **Positionnement** : à la jonction entre conception produit et outillage des équipes — elle ne livre pas seulement des écrans, elle fait évoluer la façon dont l’équipe les produit.
- **Levier 1 — Cadre** : avec l’équipe, des principes pour qu’un Design System soit exploitable par des agents IA.
- **Levier 2 — Vitesse** : prototypes haute fidélité fonctionnels en *vibecoding* (Claude Code), cohérents avec le Design System, et specs UX/UI générées en \`.md\`.
- **Levier 3 — Process** : co-construction de processus transverses entre les pôles Technique, IA, UX et Produit.`,
      },
      en: {
        standard: `**Anne-Sophie Leroy** is a Product Designer — UX/UI, Design Ops & AI Workflows, based in Paris.

### What sets her apart
- **A dual profile, technical and creative**: in-depth UX and UI expertise, plus graphic design skills for illustration and creative work when the project calls for it. A heritage from visual arts and fashion (Balmain, Indress), combined with strong expertise in Design Systems, *AI Skills* and *vibecoding*.
- **Six sectors**: fashion, retail, luxury, banking, energy and the public sector.
- **Complex products made readable**: the large-corporate credit chain at an investment bank, Kering Group’s Privilege Card app, the justdecarb.grdf.fr platform.
- **Industrialising design**: with her team she framed an AI-readable Design System, and builds high-fidelity prototypes with Claude Code to speed up delivery.

### How she works
- **Curious and self-taught**: from visual arts and fashion to UX, then to AI workflows, she taught herself Claude Code and skills. What she enjoys: learning and taking on new challenges.
- **Team spirit**: she gets business teams, developers and AI teams working together, in workshops and day to day.
- **Adaptable**: she quickly finds her bearings in a new business and a new context.

### In figures
| Engagement | Result |
|---|---|
| Investment bank | ==5 of 17 modules== optimised with AI · ==~7,000 users== |
| Kering Group | ==40,000 active users== |
| GRDF | ==EcoIndex from F to C== + RGAA compliance |
| Eden Park | ==+20% e-commerce sales== in one year |`,
        express: `- **Product Designer** UX/UI, Design Ops & AI Workflows — Paris, at mc2i since January 2024.
- **Today**: an investment bank, AI and UX teams — ==5 of 17 modules== optimised with AI, ==~7,000 users==.
- **Before**: Kering Group (==40,000 users==), GRDF (==EcoIndex from F to C== + RGAA).
- **Her signature**: AI-augmented design (*AI Skills*, *vibecoding* with Claude Code), driven by a creative eye trained in fashion.
- **Six sectors**: fashion, retail, luxury, banking, energy and the public sector.
- **How she works**: curious and self-taught, team spirit, adaptable.`,
        deep: `### Design Lead reading
- **Positioning**: at the junction of product design and team tooling — she doesn’t only ship screens, she improves how the team produces them.
- **Lever 1 — Framework**: with the team, principles that make a Design System usable by AI agents.
- **Lever 2 — Speed**: functional high-fidelity prototypes through *vibecoding* (Claude Code), consistent with the Design System, plus UX/UI specs generated in \`.md\`.
- **Lever 3 — Process**: co-building cross-team processes between the Tech, AI, UX and Product teams.`,
      },
    },
  'ai': {
      fr: {
        standard: `Dans une **banque d’investissement**, Anne-Sophie travaille dans une cellule design « AI First ». L’IA y est un outil de production du design, pas seulement un sujet de produit.

### 1. Un cadre d’équipe
Avec son équipe, elle a développé puis formalisé une nouvelle façon de travailler : un flow où l’IA génère plusieurs solutions et où le designer juge, et un Design System rendu lisible par la machine.

### 2. Le *vibecoding* au quotidien
- Prototypes haute fidélité **fonctionnels** avec Claude Code, en s’appuyant sur les *AI Skills* du Design System, qu’elle crée pour l’équipe.
- Spécifications UX/UI structurées en \`.md\`.

### 3. Un skill conçu par elle
Pour maîtriser la mécanique, elle a conçu et testé, avec Claude Code, un skill sur le Design System de ce portfolio. En voici le fichier réel.

### Résultat
==5 modules sur 17== déjà simplifiés grâce à l’IA et déployés auprès d’environ ==7 000 utilisateurs==, avec des retours positifs des utilisateurs cibles. Les composants sont unifiés, la navigation est homogène d’un module à l’autre, et le delivery s’accélère.`,
        express: `- **Cadre d’équipe** : un flow où l’IA génère et le designer juge, développé avec son équipe dans une banque d’investissement.
- **Vibecoding** : prototypes haute fidélité fonctionnels avec Claude Code et les *AI Skills* du Design System, specs en \`.md\`.
- **Skill** : un skill conçu et testé par elle, avec Claude Code, sur le Design System de ce portfolio.
- **Impact** : ==5 modules sur 17== simplifiés grâce à l’IA, ==~7 000 utilisateurs==, composants et navigation unifiés.`,
        deep: `### Le dispositif (vue Design Lead)
| Brique | Rôle dans le workflow |
|---|---|
| Bibliothèque de composants | Source de vérité de l’interface |
| AI Skills du Design System | Règles rendues exploitables par un agent IA |
| Vibecoding (Claude Code) | Prototype fonctionnel haute fidélité, aligné sur le Design System |
| Specs \`.md\` | Handoff structuré, lisible par les développeurs comme par les agents |

**Pourquoi ça fonctionne** : un skill n’est utile que si les règles sont explicites. Formaliser un Design System pour une IA oblige à lever les ambiguïtés — ce qui profite aussi aux designers.`,
      },
      en: {
        standard: `At an **investment bank**, Anne-Sophie works in an “AI First” design unit. AI there is a design production tool, not just a product topic.

### 1. A team framework
With her team, she developed then formalised a new way of working: a flow where the AI generates several solutions and the designer judges, and a Design System made machine-readable.

### 2. *Vibecoding* day to day
- **Functional** high-fidelity prototypes with Claude Code, relying on the Design System *AI Skills* she creates for the team.
- Structured UX/UI specifications in \`.md\`.

### 3. A skill she designed
To master the mechanics, she designed and tested, with Claude Code, a skill on this portfolio’s Design System. Here is the real file.

### Outcome
==5 of 17 modules== already simplified with AI and rolled out to around ==7,000 users==, with positive feedback from target users. Components are unified, navigation is consistent from one module to the next, and delivery is faster.`,
        express: `- **Team framework**: a flow where the AI generates and the designer judges, developed with her team at an investment bank.
- **Vibecoding**: functional high-fidelity prototypes with Claude Code and the Design System *AI Skills*, specs in \`.md\`.
- **Skill**: a skill she designed and tested, with Claude Code, on this portfolio’s Design System.
- **Impact**: ==5 of 17 modules== simplified with AI, ==~7,000 users==, unified components and navigation.`,
        deep: `### The system (Design Lead view)
| Building block | Role in the workflow |
|---|---|
| Component library | Source of truth for the interface |
| Design System AI Skills | Rules made usable by an AI agent |
| Vibecoding (Claude Code) | Functional high-fidelity prototype aligned with the Design System |
| \`.md\` specs | Structured handoff, readable by developers and agents alike |

**Why it works**: a skill is only useful if the rules are explicit. Formalising a Design System for an AI forces ambiguities out — which also benefits designers.`,
      },
    },
  'impact': {
      fr: {
        standard: `Voici ce que le travail d’Anne-Sophie a changé, mission par mission.

| Mission | Périmètre | Ce que son travail a changé |
|---|---|---|
| **Banque d’investissement** · chaîne de crédit · 2024 – aujourd’hui | 17 modules, ~7 000 utilisateurs | ==5 modules== simplifiés grâce à l’IA |
| **Groupe Kering** · Privilege Card · 2022 – 2023 | ==40 000 utilisateurs== actifs | Quotas d’achat et restrictions de vente fiabilisés |
| **GRDF** · justdecarb.grdf.fr · 2024 | Plateforme grand public | ==EcoIndex de F à C== et conformité ==RGAA== |
| **Eden Park** · e-commerce · 2021 – 2022 | Site e-commerce | Contribution à ==+20 % de ventes== en un an |

### Dans une banque d’investissement
- **5 modules sur 17 simplifiés grâce à l’IA** : l’IA prend en charge les tâches chronophages, allège la charge cognitive et limite les erreurs de données. Les retours des utilisateurs cibles sont positifs.
- **Une dette design réduite** : des composants unifiés et une navigation homogène, plus intuitive d’un module à l’autre.
- **Une équipe qui travaille autrement** : des process co-construits entre les pôles Technique, IA, UX et Produit, des prototypes haute fidélité en *vibecoding* et des specs en \`.md\`.

### Chez Eden Park
- **Une contribution à +20 % de ventes en un an**, avec l’équipe e-commerce : refonte éditoriale du site, stratégie e-marketing, migration de Magento vers Shopify et suivi des tickets de maintenance.

### Chez Kering et GRDF
- **Kering** : la gestion des quotas d’achat et des restrictions de vente devient fiable en boutique.
- **GRDF** : un Design System dédié, sobre et accessible.`,
        express: `- **Banque d’investissement** : ==5 modules sur 17== simplifiés grâce à l’IA, moins de tâches chronophages et d’erreurs, retours utilisateurs positifs.
- **Groupe Kering** : quotas d’achat fiabilisés sur une app de ==40 000 utilisateurs==.
- **GRDF** : ==EcoIndex de F à C== et conformité RGAA.
- **Eden Park** : contribution à ==+20 % de ventes e-commerce== en un an.`,
        deep: `### Comment ces résultats ont été obtenus
- **Banque d’investissement** : l’impact vient du couple Design System + AI Skills mis en place par l’équipe — moins d’écarts à corriger, des prototypes fonctionnels plus tôt dans le cycle.
- **Kering** : recherche utilisateurs, cartographies de parcours complexes et tests itératifs avant chaque évolution de l’app.
- **GRDF** : les audits UX et RGAA en amont ont cadré un Design System sobre, pensé mobile-first — la performance environnementale est une conséquence du design, pas un correctif.`,
      },
      en: {
        standard: `Here is what Anne-Sophie’s work changed, engagement by engagement.

| Engagement | Scope | What her work changed |
|---|---|---|
| **Investment bank** · credit chain · 2024 – present | 17 modules, ~7,000 users | ==5 modules== simplified with AI |
| **Kering Group** · Privilege Card · 2022 – 2023 | ==40,000 active users== | Reliable purchase quotas and sales restrictions |
| **GRDF** · justdecarb.grdf.fr · 2024 | Public-facing platform | ==EcoIndex from F to C== and ==RGAA== compliance |
| **Eden Park** · e-commerce · 2021 – 2022 | E-commerce site | Contribution to ==+20% sales== in one year |

### At an investment bank
- **5 of 17 modules simplified with AI**: AI takes over time-consuming tasks, lightens the cognitive load and limits data errors. Feedback from target users is positive.
- **Less design debt**: unified components and consistent navigation, more intuitive from one module to the next.
- **A team that works differently**: processes co-built between the Tech, AI, UX and Product teams, high-fidelity prototypes through *vibecoding* and specs in \`.md\`.

### At Eden Park
- **A contribution to +20% sales in one year**, with the e-commerce team: editorial redesign of the site, e-marketing strategy, migration from Magento to Shopify and follow-up of maintenance tickets.

### At Kering and GRDF
- **Kering**: purchase-quota management and in-store sales restrictions become reliable.
- **GRDF**: a dedicated, lean and accessible Design System.`,
        express: `- **Investment bank**: ==5 of 17 modules== simplified with AI, fewer time-consuming tasks and errors, positive user feedback.
- **Kering Group**: reliable purchase quotas on an app with ==40,000 users==.
- **GRDF**: ==EcoIndex from F to C== and RGAA compliance.
- **Eden Park**: contribution to ==+20% e-commerce sales== in one year.`,
        deep: `### How these results were achieved
- **Investment bank**: the impact comes from the Design System + AI Skills pairing set up by the team — fewer deviations to fix, functional prototypes earlier in the cycle.
- **Kering**: user research, complex journey mapping and iterative testing before each evolution of the app.
- **GRDF**: upfront UX and RGAA audits framed a lean, mobile-first Design System — environmental performance is a consequence of the design, not a patch.`,
      },
    },
  'search': {
      fr: {
        standard: `Anne-Sophie recherche un poste de **Product Designer en CDI**, avec la perspective d’évoluer vers un rôle de **lead design**.

### Ce qu’elle recherche
- **Poste** : Product Designer, en CDI.
- **Lieu** : région PACA, de préférence Marseille, en hybride.
- **Évolution** : à terme, la possibilité de prendre un rôle de lead design.
- **Secteur** : ouverte à tous les secteurs. Après plusieurs missions dans la banque, elle a envie de découvrir de nouveaux domaines.

### Ce qu’elle apporte
- **Un regard créatif**, formé aux arts visuels et à la mode.
- **Une solide maîtrise de l’UX/UI**, de la recherche utilisateur au Design System.
- **Une longueur d’avance technique sur l’IA** : skills, *vibecoding* avec Claude Code, prototypes fonctionnels.

Adaptable, elle est ouverte à échanger sur toute opportunité. Le plus simple est de lui écrire : elle vous répond directement.`,
        express: `- **Poste** : Product Designer en CDI, avec la perspective d’évoluer vers le lead design.
- **Lieu** : région PACA, de préférence Marseille, en hybride.
- **Secteur** : ouverte à tous, avec l’envie de découvrir de nouveaux domaines après la banque.
- **Ses atouts** : un regard créatif, une solide maîtrise de l’UX/UI, une longueur d’avance sur l’IA.`,
      },
      en: {
        standard: `Anne-Sophie is looking for a **permanent Product Designer role**, with the prospect of growing into a **design lead** role.

### What she is looking for
- **Role**: Product Designer, permanent contract (CDI).
- **Location**: the PACA region (south-east France), preferably Marseille, hybrid.
- **Growth**: in time, the opportunity to take on a design lead role.
- **Sector**: open to all sectors. After several engagements in banking, she is keen to discover new fields.

### What she brings
- **A creative eye**, trained in visual arts and fashion.
- **Solid UX/UI expertise**, from user research to Design Systems.
- **A technical head start on AI**: skills, *vibecoding* with Claude Code, functional prototypes.

Adaptable, she is open to discussing any opportunity. The simplest way is to write to her: she replies directly.`,
        express: `- **Role**: permanent Product Designer, with the prospect of growing into design lead.
- **Location**: the PACA region, preferably Marseille, hybrid.
- **Sector**: open to all, keen to discover new fields after banking.
- **Strengths**: a creative eye, solid UX/UI expertise, a head start on AI.`,
      },
    },
  'bnp': {
      fr: {
        standard: `### Contexte
Cellule design « AI First » dans une **banque d’investissement**, sur la refonte de la chaîne de crédit pour grandes entreprises.

Les skills et les documents produits en mission sont confidentiels. Les schémas de cette page illustrent le cadre sans reprendre les documents réels.

[[bnp-figures]]

### Problématique
Le métier se déplace : l’IA génère, le designer juge. Quand un écran se produit en quelques minutes, trois questions se posent : comment garantir qu’il respecte le Design System, comment faire travailler toute l’équipe de la même façon, et comment éviter que le savoir se perde d’une personne à l’autre.

### Son rôle
Elle a développé ce nouveau cadre de travail avec son équipe, puis l’a formalisé pour qu’il puisse être transmis. Elle crée des skills pour standardiser et accélérer le travail des équipes, assure la gouvernance des composants UI pour l’IA, et prototype au quotidien en s’appuyant sur eux.

### La solution
Un cadre de travail commun, de la recherche à la livraison. Il tient en quatre volets, détaillés ci-dessous : un Design System lisible par l’IA, une connaissance organisée, des rôles et des relais clairs, et un skill testé.

[[flow]]

### Design System AI-ready
Sans garde-fou, la vitesse de génération produit de la divergence.

[[ds-principles]]

### Connaissance
Le dépôt UX devient la mémoire de l’équipe, lisible par l’IA comme par les développeurs.

[[repo-map]]

### Collaboration
Un assistant par rôle, chargé du même cadre.

[[team-roles]]

[[relay]]

### En pratique
Comme les skills de mission ne peuvent pas être montrés, elle a conçu, avec Claude Code, un skill pour le Design System de ce portfolio : les règles qu’un agent IA lit avant de créer ou de modifier un écran.

Elle l’a ensuite testé : la même demande confiée à deux agents, l’un avec le skill, l’autre sans.

[[skill-test]]

### Corriger la règle, pas le résultat
Le skill n’a pas été juste du premier coup. À chaque test, elle a regardé les écrans produits, repéré ce qui n’allait pas, et corrigé la règle plutôt que de retoucher l’écran.

[[skill-lessons]]

C’est le même principe que dans l’équipe : l’IA produit, le designer juge, et ce jugement devient une règle que l’IA appliquera la fois suivante.

Le fichier ci-dessous est le vrai : c’est aussi lui que la page Design System affiche.`,
        express: `- **Contexte** : cellule design « AI First » dans une banque d’investissement, refonte de la chaîne de crédit — ==5 modules sur 17==, ==~7 000 utilisateurs==.
- **Problématique** : quand l’IA produit un écran en quelques minutes, garantir la cohérence avec le Design System, une même façon de travailler et un savoir qui ne se perd pas.
- **Son rôle** : développer avec son équipe un nouveau cadre de travail, puis le formaliser ; créer des skills et gouverner les composants UI pour l’IA.
- **Solution** : un cadre commun (flow design, Design System AI-ready, connaissance, relais) où l’IA génère plusieurs solutions et le designer juge et décide.
- **En pratique** : les skills de mission étant confidentiels, un skill conçu et testé par elle, avec Claude Code, sur le Design System de ce portfolio.`,
        deep: `### Design Lead
- **Le Design System change de nature** : ce n’est plus seulement une bibliothèque de composants, c’est le contexte que l’agent charge avant de générer.
- **Un prompt robuste tient en trois clés** : des cas d’usage explicites (succès, erreur, états limites), les règles de gestion, et une auto-vérification exigée de l’IA.
- **Definition of done d’un changement d’interface** : tokens réutilisés, build et tests verts, aucune donnée réelle, sur une branche.
- **Le design versionné comme du code** : changement mineur ou rupture, contrôle automatique avant validation, IA confinée à une zone ciblée.
- **Garde-fous** : aucune donnée réelle, uniquement des données fictives.
- **Vigilance** : un bon premier jet donne une illusion de facilité.`,
      },
      en: {
        standard: `### Context
“AI First” design unit at an **investment bank**, on the redesign of the credit chain for large corporates.

The skills and documents produced on the engagement are confidential. The diagrams on this page illustrate the framework without reproducing the real documents.

[[bnp-figures]]

### The problem
The job is shifting: the AI generates, the designer judges. When a screen is produced in minutes, three questions arise: how to guarantee it follows the Design System, how to get the whole team working the same way, and how to keep knowledge from being lost from one person to the next.

### Her role
She developed this new working framework with her team, then formalised it so it could be passed on. She creates skills to standardise and speed up the teams' work, governs the UI components for AI, and prototypes with them day to day.

### The solution
A shared working framework, from research to delivery. It has four parts, detailed below: an AI-readable Design System, organised knowledge, clear roles and handoffs, and a tested skill.

[[flow]]

### AI-ready Design System
Without guardrails, generation speed produces divergence.

[[ds-principles]]

### Knowledge
The UX repository becomes the team’s memory, readable by the AI as well as by developers.

[[repo-map]]

### Collaboration
One assistant per role, loaded with the same framework.

[[team-roles]]

[[relay]]

### In practice
As the engagement’s skills cannot be shown, she designed, with Claude Code, a skill for this portfolio’s Design System: the rules an AI agent reads before creating or changing a screen.

She then tested it: the same request given to two agents, one with the skill, one without.

[[skill-test]]

### Fix the rule, not the result
The skill was not right the first time. After each test she looked at the screens produced, spotted what was wrong, and fixed the rule rather than touching up the screen.

[[skill-lessons]]

It is the same principle as in the team: the AI produces, the designer judges, and that judgement becomes a rule the AI will apply next time.

The file below is the real one: it is also the one the Design System page displays.`,
        express: `- **Context**: “AI First” design unit at an investment bank, credit-chain redesign — ==5 of 17 modules==, ==~7,000 users==.
- **Problem**: when the AI produces a screen in minutes, guaranteeing consistency with the Design System, one way of working, and knowledge that is not lost.
- **Her role**: developing a new working framework with her team, then formalising it; creating skills and governing the UI components for AI.
- **Solution**: a shared framework (design flow, AI-ready Design System, knowledge, handoffs) where the AI generates several solutions and the designer judges and decides.
- **In practice**: as the engagement’s skills are confidential, a skill she designed and tested, with Claude Code, on this portfolio’s Design System.`,
        deep: `### Design Lead
- **The Design System changes nature**: no longer just a component library, it is the context the agent loads before generating.
- **A robust prompt has three keys**: explicit use cases (success, error, edge states), the business rules, and a self-check required from the AI.
- **Definition of done for a UI change**: tokens reused, clean build and green tests, no real data, on a branch.
- **Design versioned like code**: minor change or breaking change, automatic check before validation, AI confined to a targeted area.
- **Guardrails**: no real data, mock data only.
- **Watch out**: a good first draft creates an illusion of ease.`,
      },
    },
  'covenant': {
      fr: {
        standard: `### Contexte
Dans une **banque d’investissement**, le métier Trade Finance contrôle ses covenants, certificat après certificat. Un projet d’un mois, en binôme avec un développeur.

*Un covenant est un engagement inscrit dans un contrat de crédit, comme un ratio financier à respecter, que la banque vérifie à chaque période.*

### Problématique
Ce contrôle se faisait à la main, dans un outil séparé du reste du système, en passant d’un module à l’autre. Les irritants : des relances répétées pour obtenir les pièces, un délai entre la réception et la saisie, des erreurs de saisie, des calculs refaits par l’analyste.

L’enjeu : réintégrer ce contrôle dans l’outil central, en le **repensant avec l’IA** plutôt qu’en le transposant à l’identique.

### Son rôle
Product Designer du projet. Elle a mené les ateliers métiers, cartographié les parcours, puis conçu et prototypé la solution avec Claude Code, jusqu’à la première livraison.

### La solution
Un seul parcours guidé : l’IA lit le certificat reçu et pré-remplit, l’analyste vérifie chaque valeur et valide.

[[flow]]

### Démarche
1. **Ateliers métiers** : recueil du besoin et de la solution existante.
2. **Parcours métier** : embranchements, dépendances, opportunités d’amélioration.
3. **Parcours utilisateur** : fonctionnalités actuelles et souhaitées.
4. **Prototype** : itéré avec Claude Code, en s’appuyant sur l'*AI Skill* du Design System pour rester conforme aux composants.
5. **Livraison** : contrôles, puis première itération versée au dépôt central.

### Gains
- **Des données fiables** dans l’outil, pour le back-office comme pour le monitoring.
- **Moins de tâches chronophages** : l’IA lit le certificat et pré-remplit, l’analyste ne ressaisit plus.
- **Moins de charge cognitive** : un seul parcours guidé, sans jongler entre le document et deux modules.
- **Fini les allers-retours** entre le module Contrat et le module Covenant.
- **Un certificat traité en une fois**, pour tous ses covenants.
- **Chaque valeur tracée** jusqu’à sa page d’origine.

### Partis pris
- **L’IA propose, l’analyste dispose** : contrat comme covenant, chaque correspondance s’accepte ou se corrige.
- **L’IA est toujours identifiable** : une couleur et une icône dédiées, distinctes des statuts.
- **Chaque valeur est vérifiable** : le document s’ouvre à la page d’où elle vient.
- **Une file pilotée par statut** : sept compteurs disent où en est chaque soumission.

### Cas gérés
| Situation | Réponse du design |
|---|---|
| Certificat manquant dans l’email | Statut *To check*, suite bloquée tant qu’il n’est pas ajouté |
| Pièce jointe illisible | Statut *Error*, aucune donnée extraite |
| Plusieurs contrats possibles | Chacun s’accepte séparément, covenants groupés par contrat |
| Aucun contrat ou covenant trouvé | Sélection ou suivi manuel — pas une erreur |
| IA occupée ou en échec | File d’attente, puis relance ou retour aux documents |
| Valeur différente de celle en base | Alerte avant remplacement |
| Covenant déjà suivi | Signalé comme doublon possible |
| Contrat changé en cours de route | Avertissement : l’extraction est perdue, puis relancée |
| Covenants non validés | Envoi au calendrier bloqué |

### Pilotage
Une fois les valeurs validées, le suivi continue dans le même outil.
- **Vue d’ensemble** : cinq blocs de compteurs, de la validation aux covenants extraits.
- **Statuts de suivi** : *Breached*, *Overdue*, *Upcoming*, *Early warning*, *Waived*.
- **Calendrier par covenant** : seuil, valeur et document justificatif pour chaque période ; les lignes mises à jour par l’IA sont marquées.
- **Traçabilité** : piste d’audit, archivage, amendement ou waiver.
- **Tous types de covenants** : financiers, non financiers et ESG.

### Contrainte technique
Le dépôt manuel passe par l’écran de gestion documentaire existant : liste de documents, fenêtre de dépôt, puis métadonnées à renseigner. Cette contrainte technique n’était pas modifiable dans le cadre du projet ; elle ajoute trois gestes avant que l’IA ne démarre.

Le design la rend lisible : un message indique quel document est attendu, et la suite reste bloquée tant qu’il manque.

### Résultat
- ==17 écrans== navigables, prototypés avec Claude.
- Première itération livrée dans le dépôt central.
- Approche réutilisée sur d’autres objets métiers.
- **Piste suivante** : afficher un indice de confiance de l’IA pour chaque correspondance proposée.`,
        express: `- **Contexte** : contrôle des covenants (les engagements inscrits dans les contrats de crédit) de Trade Finance, dans une banque d’investissement.
- **Problématique** : un contrôle manuel, dans un outil séparé, avec relances, délais et erreurs de saisie.
- **Son rôle** : Product Designer, en binôme avec un développeur — ateliers, parcours, prototype avec Claude Code.
- **Solution** : l’IA lit et propose, l’analyste valide chaque valeur face à sa source ; certificat manquant, correspondances multiples, échec de l’IA et doublons sont traités.
- **Résultat** : ==17 écrans==, première itération livrée, approche réutilisée.`,
        deep: `### Design Lead
- **Deux entrées, un seul parcours** : email ou dépôt manuel aboutissent au même stepper.
- **Maître-détail** : covenants extraits à gauche, donnée extraite et covenant du contrat côte à côte à droite.
- **Les états d’erreur font partie du design** : chaque étape asynchrone a son attente, son échec et sa sortie manuelle.
- **Du cas au pattern** : extraction IA, soumission par email et tags de statut repris tels quels sur un autre module.`,
      },
      en: {
        standard: `### Context
At an **investment bank**, the Trade Finance business checks its covenants, certificate after certificate. A one-month project, paired with one developer.

*A covenant is a commitment written into a loan agreement, such as a financial ratio to respect, that the bank checks every period.*

### The problem
That control was done by hand, in a tool separate from the rest of the system, moving from one module to another. The pain points: repeated reminders to obtain the documents, a delay between receipt and entry, entry errors, calculations redone by the analyst.

The goal: bring that control back into the central tool by **rethinking it with AI** rather than porting it as it was.

### Her role
Product Designer on the project. She ran the business workshops, mapped the journeys, then designed and prototyped the solution with Claude Code, through to the first delivery.

### The solution
A single guided journey: the AI reads the certificate received and pre-fills, the analyst checks each value and validates.

[[flow]]

### Approach
1. **Business workshops**: gathering the need and the existing solution.
2. **Business journey**: branches, dependencies, improvement opportunities.
3. **User journey**: current and desired features.
4. **Prototype**: iterated with Claude Code, relying on the Design System *AI Skill* to stay compliant with the components.
5. **Delivery**: checks, then a first iteration pushed to the central repository.

### Gains
- **Reliable data** in the tool, for the back office as well as for monitoring.
- **Fewer time-consuming tasks**: the AI reads the certificate and pre-fills, the analyst no longer re-types.
- **Less cognitive load**: one guided journey, no more juggling between the document and two modules.
- **No more back-and-forth** between the Contract module and the Covenant module.
- **One certificate handled in one pass**, for all its covenants.
- **Every value traced** back to its source page.

### Principles
- **The AI suggests, the analyst decides**: contract or covenant, every match can be accepted or corrected.
- **AI is always identifiable**: a dedicated colour and icon, distinct from statuses.
- **Every value is verifiable**: the document opens at the page it comes from.
- **A queue driven by status**: seven counters show where every submission stands.

### Cases handled
| Situation | Design response |
|---|---|
| Certificate missing from the email | *To check* status, next step blocked until it is added |
| Unreadable attachment | *Error* status, no data extracted |
| Several possible contracts | Each is accepted separately, covenants grouped by contract |
| No contract or covenant found | Manual selection or monitoring — not an error |
| AI busy or failing | Queue, then retry or back to the documents |
| Value differs from the stored one | Warning before replacing |
| Covenant already monitored | Flagged as a possible duplicate |
| Contract changed along the way | Warning: the extraction is lost, then re-run |
| Covenants not validated | Push to the calendar blocked |

### Steering
Once the values are validated, monitoring continues in the same tool.
- **Overview**: five blocks of counters, from validation to extracted covenants.
- **Monitoring statuses**: *Breached*, *Overdue*, *Upcoming*, *Early warning*, *Waived*.
- **Calendar per covenant**: threshold, value and supporting document for each period; rows updated by the AI are flagged.
- **Traceability**: audit trail, archiving, amendment or waiver.
- **All covenant types**: financial, non-financial and ESG.

### Technical constraint
Manual upload goes through the existing document-management screen: documents list, upload dialog, then metadata to fill in. This technical constraint could not be changed within the project; it adds three steps before the AI starts.

The design makes it readable: a message states which document is expected, and the next step stays blocked while it is missing.

### Outcome
- ==17 navigable screens==, prototyped with Claude.
- First iteration delivered to the central repository.
- Approach reused on other business objects.
- **Next path**: show an AI confidence score for each suggested match.`,
        express: `- **Context**: Trade Finance covenant control (the commitments written into loan agreements) at an investment bank.
- **Problem**: a manual control, in a separate tool, with reminders, delays and entry errors.
- **Her role**: Product Designer, paired with one developer — workshops, journeys, prototype with Claude Code.
- **Solution**: the AI reads and suggests, the analyst validates each value against its source; missing certificate, multiple matches, AI failure and duplicates are handled.
- **Outcome**: ==17 screens==, first iteration delivered, approach reused.`,
        deep: `### Design Lead
- **Two entry points, one journey**: email or manual upload lead to the same stepper.
- **Master-detail**: extracted covenants on the left, extracted data and the contract’s covenant side by side on the right.
- **Error states are part of the design**: every asynchronous step has its wait, its failure and its manual way out.
- **From case to pattern**: AI extraction, email submission and status tags reused as-is on another module.`,
      },
    },
  'kering': {
      fr: {
        standard: `### Contexte
De septembre 2022 à décembre 2023, Anne-Sophie est Product Designer au sein du **Groupe Kering**. Le projet : **numériser une carte de réduction physique** en une application mobile évolutive, la *Privilege Card*. Elle l’accompagne **du MVP jusqu’à 40 000 utilisateurs actifs**.

L’application sert trois profils aux besoins très différents : les clients, les vendeurs en boutique et les administrateurs.

### Démarche
- **Comprendre** — recherche utilisateurs, ateliers, audits et cartographies UX de parcours complexes.
- **Concevoir** — conception UI et composants de Design System pensés pour évoluer avec l’application.
- **Valider** — tests utilisateurs itératifs avant chaque évolution, en lien étroit avec les PO et les développeurs.

### Impact
- ==40 000 utilisateurs== actifs sur l’application.
- **Fiabilisation** de la gestion des quotas d’achat et du respect des restrictions de vente en boutique.`,
        express: `- **Projet** : carte de réduction physique → application mobile *Privilege Card*, du MVP à 40 000 utilisateurs (sept. 2022 – déc. 2023).
- **Utilisateurs** : clients, vendeurs en boutique et administrateurs.
- **Démarche** : recherche utilisateurs, ateliers, cartographies UX, composants de Design System, tests itératifs.
- **Impact** : ==40 000 utilisateurs== actifs.
- **Métier** : quotas d’achat et restrictions de vente en boutique fiabilisés.`,
        deep: `### Zoom méthodologie
- **Parcours complexes** : la carte physique portait des règles implicites (quotas, restrictions de vente). Les cartographies UX ont servi à les rendre explicites avant de les traduire en interface.
- **Design System évolutif** : des composants conçus pour absorber de nouvelles fonctionnalités sans redessiner l’application.
- **Boucles courtes** : les tests utilisateurs itératifs ont guidé chaque arbitrage de conception.`,
      },
      en: {
        standard: `### Context
From September 2022 to December 2023, Anne-Sophie was a Product Designer at **Kering Group**. The project: **digitising a physical discount card** into a scalable mobile app, the *Privilege Card*. She took it **from the MVP to 40,000 active users**.

The app serves three profiles with very different needs: customers, in-store sales associates and administrators.

### Approach
- **Understand** — user research, workshops, UX audits and mapping of complex journeys.
- **Design** — UI design and Design System components built to evolve with the app.
- **Validate** — iterative user testing before each release, working closely with POs and developers.

### Impact
- ==40,000 active users== on the app.
- **More reliable** purchase-quota management and in-store sales restrictions.`,
        express: `- **Project**: physical discount card → *Privilege Card* mobile app, from MVP to 40,000 users (Sep 2022 – Dec 2023).
- **Users**: customers, in-store sales associates and administrators.
- **Approach**: user research, workshops, UX mapping, Design System components, iterative testing.
- **Impact**: ==40,000 active users==.
- **Business**: purchase quotas and in-store sales restrictions made reliable.`,
        deep: `### Methodology zoom
- **Complex journeys**: the physical card carried implicit rules (quotas, sales restrictions). UX maps made them explicit before translating them into the interface.
- **Scalable Design System**: components designed to absorb new features without redrawing the app.
- **Short loops**: iterative user testing guided every design trade-off.`,
      },
    },
  'grdf': {
      fr: {
        standard: `### Contexte
**GRDF** (via mc2i), janvier – avril 2024. La plateforme **Act4Gaz** devient **justdecarb.grdf.fr**.

- **Ambition** : faire de GRDF une référence de la décarbonation en France.
- **Cadre** : une refonte en ==trois mois==, pensée **mobile first**.

### Problématique
Beaucoup de contenus, mais des lecteurs perdus : navigation complexe, contenu mal hiérarchisé, formats mélangés, liens cassés, aucun partage, lecture difficile sur mobile.

Deux exigences en plus : l'**accessibilité** (RGAA) et l'**éco-conception**.

### Son rôle
UX UI Designer : audits, recherche, identité graphique, Design System, maquettes et prototype.

### La solution
Trouver un contenu en trois gestes : la une, un filtre par thématique et par format, la recherche.

### 1 · Le persona
Julien, 28 ans, ingénieur en énergies renouvelables.

[[grdf-persona]]

### 2 · La carte d’expérience
Son parcours sur l’ancienne plateforme : là où il décroche.

[[grdf-map]]

### 3 · Le parcours, avant et après
Chaque friction de l’ancien parcours trouve sa réponse dans le nouveau.

[[flow]]

### 4 · Le moodboard et les partis pris
[[grdf-moodboard]]

**Améliorations et décisions graphiques**

- **Glassmorphisme maîtrisé** : le panneau translucide floute la photo derrière le texte. Le contraste et la lisibilité restent stables, quelle que soit l’image.
- **La couleur porte un sens, jamais seule** : deux verts et un bleu pour les thématiques et les actions, toujours doublés d’un libellé ou d’une icône.
- **De l’air** : un fond clair, une idée par bloc. Moins de charge cognitive, la page se balaie.
- **Hiérarchie typographique nette** : grands titres, texte lisible, chiffres clés au trait qui se voient sans concurrencer le texte.
- **Zones d’action généreuses** : boutons larges et espacés, pensés pour le pouce.

**Optimisation de la navigation**

- **Un menu toujours visible**, identique sur chaque page : plus de bouton « Menu », et un repère stable au clavier comme au lecteur d’écran.
- **Des parcours courts** : la une, un filtre ou la recherche mènent au contenu. Moins de pages chargées, moins de données échangées.
- **Rien ne bouge sans le lecteur** : fini le carrousel automatique. Un contenu à la fois, à lire, passer ou reprendre.
- **Le format annoncé avant le clic** : lecture, audio ou vidéo. Chacun choisit, sans lancer une vidéo par erreur.
- **Une barre fixe en bas sur mobile** : trois rubriques sous le pouce, chacune avec son libellé.

### 5 · Les écrans
Mobile first, puis ordinateur, à partir d’un Design System dédié.

[[grdf-screens]]

### 6 · Avant / Après
[[grdf-compare]]

### Accessibilité
- **Audit RGAA** de l’existant, pour partir des blocages réels.
- **Jamais la couleur seule** : thématique et format sont écrits, avec une icône.
- **Des boutons explicites** : « Retour », « Lire », « Passer ».
- **Le lecteur garde la main** : plus de défilement automatique à la une.
- **Des composants accessibles** dès le Design System.

### Impact
- ==EcoIndex de F à C==
- Conformité ==RGAA==
- En ligne : [justdecarb.grdf.fr](https://justdecarb.grdf.fr/)`,
        express: `- **Contexte** : plateforme Act4Gaz de GRDF, devenue **justdecarb.grdf.fr** (janv. – avril 2024).
- **Problématique** : refondre et rebrander, avec une exigence d’accessibilité (RGAA) et d’éco-conception.
- **Son rôle** : audits, identité graphique, Design System, maquettes et prototypes.
- **Solution** : audits UX & RGAA, nouvelle identité, Design System sobre et accessible, mobile-first.
- **Impact** : ==EcoIndex de F à C== + conformité ==RGAA==.`,
        deep: `### Zoom méthodologie
- **L’audit comme cahier des charges** : les audits UX et RGAA ont défini les contraintes du Design System avant la première maquette.
- **Sobriété par le système** : un Design System volontairement sobre limite ce qui est chargé et affiché — c’est lui qui porte la performance EcoIndex.
- **Accessibilité native** : les règles RGAA sont intégrées aux composants plutôt que vérifiées après coup.
- **Mobile-first** : concevoir d’abord pour le petit écran force à hiérarchiser le contenu.`,
      },
      en: {
        standard: `### Context
**GRDF** (through mc2i), January – April 2024. The **Act4Gaz** platform becomes **justdecarb.grdf.fr**.

- **Ambition**: make GRDF a reference in decarbonisation in France.
- **Frame**: a redesign in ==three months==, designed **mobile first**.

### The problem
A lot of content, but lost readers: complex navigation, poorly ranked content, mixed formats, broken links, no sharing, difficult reading on mobile.

Two further requirements: **accessibility** (RGAA) and **eco-design**.

### Her role
UX/UI Designer: audits, research, visual identity, Design System, mockups and prototype.

### The solution
Find content in three moves: the front page, a filter by topic and by format, the search.

### 1 · The persona
Julien, 28, a renewable energy engineer.

[[grdf-persona]]

### 2 · The experience map
His journey on the old platform: where he drops off.

[[grdf-map]]

### 3 · The journey, before and after
Every pain point of the old journey finds its answer in the new one.

[[flow]]

### 4 · The moodboard and design choices
[[grdf-moodboard]]

**Visual improvements and decisions**

- **Controlled glassmorphism**: the translucent panel blurs the photo behind the text. Contrast and readability stay stable, whatever the image.
- **Colour carries meaning, never alone**: two greens and a blue for topics and actions, always doubled with a label or an icon.
- **Breathing room**: a light background, one idea per block. Less cognitive load; the page can be scanned.
- **Clear typographic hierarchy**: large headings, readable text, outlined key figures that show without competing with the text.
- **Generous action areas**: wide, well-spaced buttons, designed for the thumb.

**Navigation optimisation**

- **An always-visible menu**, identical on every page: no more “Menu” button, and a stable landmark for keyboard and screen reader users.
- **Short journeys**: the front page, a filter or the search lead to the content. Fewer pages loaded, less data exchanged.
- **Nothing moves without the reader**: the automatic carousel is gone. One piece of content at a time, to read, skip or come back to.
- **Format announced before the click**: reading, audio or video. Everyone chooses, and no video is launched by mistake.
- **Fixed bottom bar on mobile**: three sections under the thumb, each with its label.

### 5 · The screens
Mobile first, then desktop, from a dedicated Design System.

[[grdf-screens]]

### 6 · Before / After
[[grdf-compare]]

### Accessibility
- **RGAA audit** of the existing platform, to start from the real blockers.
- **Never colour alone**: topic and format are written out, with an icon.
- **Explicit buttons**: “Back”, “Read”, “Skip”.
- **The reader stays in control**: no more auto-advancing front page.
- **Accessible components** from the Design System up.

### Impact
- ==EcoIndex from F to C==
- ==RGAA== compliance
- Live: [justdecarb.grdf.fr](https://justdecarb.grdf.fr/)`,
        express: `- **Context**: GRDF’s Act4Gaz platform, now **justdecarb.grdf.fr** (Jan – Apr 2024).
- **Problem**: redesign and rebrand, with accessibility (RGAA) and eco-design requirements.
- **Her role**: audits, visual identity, Design System, mockups and prototypes.
- **Solution**: UX & RGAA audits, new identity, lean accessible Design System, mobile-first.
- **Impact**: ==EcoIndex from F to C== + ==RGAA== compliance.`,
        deep: `### Methodology zoom
- **Audit as the brief**: the UX and RGAA audits defined the Design System’s constraints before the first mockup.
- **Lean by system**: a deliberately lean Design System limits what gets loaded and displayed — that is what carries the EcoIndex performance.
- **Accessibility built in**: RGAA rules live inside the components rather than being checked afterwards.
- **Mobile-first**: designing for the small screen first forces content prioritisation.`,
      },
    },
  'cdc': {
      fr: {
        standard: `### Contexte
De mai à août 2024, Anne-Sophie est UX UI Designer pour **La Caisse des Dépôts** (via mc2i), sur **Emaj**, l’outil interne de gestion stratégique des carrières.

### Problématique
Refondre cet outil métier en partant des besoins réels de ses utilisateurs, et aligner des parties prenantes différentes autour d’une même solution.

### Son rôle
Elle mène les entretiens et l’analyse de données, planifie et anime les ateliers, prototype, teste et coordonne les activités entre équipes.

### La solution
1. **Entretiens utilisateurs** pour comprendre les usages réels.
2. **Analyse de données** pour objectiver les constats.
3. **Ateliers de co-création** qu’elle facilite avec les parties prenantes.
4. **Prototypage haute fidélité**.
5. **Tests utilisateurs** pour valider les parcours.
6. **Coordination inter-équipes** tout au long du projet.

### Ce que cette mission montre
Sa capacité à mener un cycle de discovery complet sur un outil métier, et à aligner des équipes différentes autour d’une même vision.`,
        express: `- **Contexte** : **Emaj**, outil interne de gestion stratégique des carrières de la Caisse des Dépôts (mai – août 2024).
- **Problématique** : refondre l’outil à partir des besoins réels, en alignant les parties prenantes.
- **Son rôle** : entretiens, analyse, animation d’ateliers, prototypage, tests, coordination.
- **Solution** : discovery (entretiens + données), ateliers de co-création, prototype haute fidélité validé par des tests utilisateurs.`,
        deep: `### Zoom méthodologie
- **Qualitatif + quantitatif** : entretiens et analyse de données se complètent — les uns expliquent ce que les autres mesurent.
- **Co-création** : les ateliers font émerger les arbitrages avec les métiers plutôt que de les leur présenter.
- **Prototype comme outil de décision** : la haute fidélité permet de tester des parcours réalistes avant tout développement.`,
      },
      en: {
        standard: `### Context
From May to August 2024, Anne-Sophie was a UX/UI Designer for **La Caisse des Dépôts** (through mc2i), on **Emaj**, the internal strategic career-management tool.

### The problem
Redesign this business tool starting from its users' real needs, and align different stakeholders around one solution.

### Her role
She ran the interviews and data analysis, planned and facilitated the workshops, prototyped, tested and coordinated activities across teams.

### The solution
1. **User interviews** to understand real usage.
2. **Data analysis** to back up the findings.
3. **Co-creation workshops** that she facilitated with stakeholders.
4. **High-fidelity prototyping**.
5. **User testing** to validate the journeys.
6. **Cross-team coordination** throughout the project.

### What this engagement shows
Her ability to run a full discovery cycle on a business tool and align different teams around a shared vision.`,
        express: `- **Context**: **Emaj**, Caisse des Dépôts' internal strategic career-management tool (May – Aug 2024).
- **Problem**: redesign the tool from real needs, aligning the stakeholders.
- **Her role**: interviews, analysis, workshop facilitation, prototyping, testing, coordination.
- **Solution**: discovery (interviews + data), co-creation workshops, high-fidelity prototype validated by user testing.`,
        deep: `### Methodology zoom
- **Qualitative + quantitative**: interviews and data analysis complement each other — one explains what the other measures.
- **Co-creation**: workshops surface trade-offs with business teams rather than presenting them as done.
- **Prototype as a decision tool**: high fidelity lets realistic journeys be tested before any development.`,
      },
    },
  'background': {
      fr: {
        standard: `Un parcours en trois temps : **créer, piloter, concevoir**.

### 2019 — La création
Designer Broderie chez **Balmain** et Designer Studio chez **Indress**, à Paris. Elle y forge son œil : exigence du détail, sens de la matière et de la composition.

### 2021 – 2022 — Le digital
Coordinatrice de contenu digital & de projet chez **Eden Park** : pilotage de projets digitaux de bout en bout, calendrier éditorial, maintenance UX du site, production visuelle pour les campagnes SMO/SEA. Résultat : ==+20 % de ventes e-commerce== en 1 an.

### 2022 – 2023 — Le produit
Product Designer au sein du **Groupe Kering** : l’application *Privilege Card*, ==40 000 utilisateurs==.

### Depuis 2024 — Design Ops & IA
Product Designer chez **mc2i** : GRDF, La Caisse des Dépôts, puis une **banque d’investissement** au sein des équipes IA et UX.

Ce fil conducteur explique son profil : un héritage créatif mis au service de produits complexes et de l’outillage des équipes.`,
        express: `- **2019** : Designer Broderie chez Balmain, Designer Studio chez Indress.
- **2021 – 2022** : Eden Park, contenu digital & projet — ==+20 % de ventes e-commerce==.
- **2022 – 2023** : Product Designer, Groupe Kering — ==40 000 utilisateurs==.
- **Depuis 2024** : mc2i — GRDF, Caisse des Dépôts, une banque d’investissement (IA & UX).`,
      },
      en: {
        standard: `A path in three movements: **create, coordinate, design**.

### 2019 — Craft
Embroidery Designer at **Balmain** and Studio Designer at **Indress**, in Paris. This is where she trained her eye: attention to detail, a sense of material and composition.

### 2021 – 2022 — Digital
Digital Content & Project Coordinator at **Eden Park**: end-to-end digital project management, editorial calendar, website UX maintenance, visual production for SMO/SEA campaigns. Result: ==+20% e-commerce sales== in one year.

### 2022 – 2023 — Product
Product Designer at **Kering Group**: the *Privilege Card* app, ==40,000 users==.

### Since 2024 — Design Ops & AI
Product Designer at **mc2i**: GRDF, La Caisse des Dépôts, then an **investment bank** within the AI and UX teams.

That thread explains her profile: a creative heritage put to work on complex products and team tooling.`,
        express: `- **2019**: Embroidery Designer at Balmain, Studio Designer at Indress.
- **2021 – 2022**: Eden Park, digital content & project — ==+20% e-commerce sales==.
- **2022 – 2023**: Product Designer, Kering Group — ==40,000 users==.
- **Since 2024**: mc2i — GRDF, Caisse des Dépôts, an investment bank (AI & UX).`,
      },
    },
  'skills': {
      fr: {
        standard: `Les compétences d’Anne-Sophie s’organisent en trois piliers.

### Design & Prototypage
Figma (Expert), Storybook, Zeroheight, After Effects, Illustrator, Photoshop.

### IA & Vibecoding
Claude Code, *AI Skills* (création de skills, usage au quotidien), Prompt Engineering, Gemini, Midjourney, Adobe Firefly.

### Product & Tech
Discovery, Design Ops, Design System, rédaction de specs \`.md\`, HTML/CSS (Handoff Design-to-Dev), Jira, Confluence.

### En pratique
| Savoir-faire | Mis en œuvre chez |
|---|---|
| Recherche utilisateurs & ateliers | Kering, Caisse des Dépôts |
| Audits UX & accessibilité RGAA | GRDF |
| Design System (création, évolution, cadrage pour l’IA) | GRDF, Kering, banque d’investissement |
| AI Skills & vibecoding | Banque d’investissement |`,
        express: `- **Design** : Figma (Expert), Storybook, Zeroheight, suite Adobe.
- **IA** : Claude Code, *AI Skills*, Prompt Engineering, Gemini, Midjourney, Firefly.
- **Product & Tech** : Discovery, Design Ops, Design System, specs \`.md\`, HTML/CSS.
- **Terrain** : recherche utilisateurs, ateliers, audits RGAA, tests utilisateurs.`,
        deep: `### Ce qui est rare dans cette combinaison
- **Du Figma au code** : HTML/CSS pour le handoff et *vibecoding* pour prototyper — elle parle le langage des développeurs.
- **Du composant à la règle** : Storybook et Zeroheight pour documenter, AI Skills pour rendre cette documentation actionnable par un agent.
- **Du pixel au process** : la même personne conçoit l’interface et le workflow qui la produit.`,
      },
      en: {
        standard: `Anne-Sophie’s skills are organised around three pillars.

### Design & Prototyping
Figma (Expert), Storybook, Zeroheight, After Effects, Illustrator, Photoshop.

### AI & Vibecoding
Claude Code, *AI Skills* (creating skills, daily use), Prompt Engineering, Gemini, Midjourney, Adobe Firefly.

### Product & Tech
Discovery, Design Ops, Design System, \`.md\` spec writing, HTML/CSS (Design-to-Dev handoff), Jira, Confluence.

### In practice
| Know-how | Applied at |
|---|---|
| User research & workshops | Kering, Caisse des Dépôts |
| UX & RGAA accessibility audits | GRDF |
| Design System (creation, evolution, framing for AI) | GRDF, Kering, banque d’investissement |
| AI Skills & vibecoding | Banque d’investissement |`,
        express: `- **Design**: Figma (Expert), Storybook, Zeroheight, Adobe suite.
- **AI**: Claude Code, *AI Skills*, Prompt Engineering, Gemini, Midjourney, Firefly.
- **Product & Tech**: Discovery, Design Ops, Design System, \`.md\` specs, HTML/CSS.
- **Field**: user research, workshops, RGAA audits, user testing.`,
        deep: `### What is rare in this combination
- **From Figma to code**: HTML/CSS for handoff and *vibecoding* for prototyping — she speaks the developers' language.
- **From component to rule**: Storybook and Zeroheight to document, AI Skills to make that documentation actionable by an agent.
- **From pixel to process**: the same person designs the interface and the workflow that produces it.`,
      },
    },
  'stack': {
      fr: {
        standard: `Voici la stack d’Anne-Sophie, de la conception au handoff.

| Usage | Outils |
|---|---|
| **Conception & prototypage** | Figma (Expert) |
| **Documentation Design System** | Storybook, Zeroheight |
| **Motion & création visuelle** | After Effects, Illustrator, Photoshop |
| **IA — production** | Claude Code (*vibecoding*, *AI Skills*), Prompt Engineering |
| **IA — exploration** | Gemini, Midjourney, Adobe Firefly |
| **Handoff Design-to-Dev** | Specs \`.md\`, HTML/CSS |
| **Pilotage** | Jira, Confluence |

### Sa stack type sur un projet
\`\`\`
Figma  →  Design System (Storybook · Zeroheight)
       →  AI Skills (règles & guidelines)
       →  Claude Code (prototype fonctionnel)
       →  specs .md  →  handoff développeurs
\`\`\``,
        express: `- **Design** : Figma (Expert), Storybook, Zeroheight.
- **IA** : Claude Code, AI Skills, Gemini, Midjourney, Adobe Firefly.
- **Création** : After Effects, Illustrator, Photoshop.
- **Delivery** : specs \`.md\`, HTML/CSS, Jira, Confluence.`,
      },
      en: {
        standard: `Here is Anne-Sophie’s stack, from design to handoff.

| Use | Tools |
|---|---|
| **Design & prototyping** | Figma (Expert) |
| **Design System documentation** | Storybook, Zeroheight |
| **Motion & visual creation** | After Effects, Illustrator, Photoshop |
| **AI — production** | Claude Code (*vibecoding*, *AI Skills*), Prompt Engineering |
| **AI — exploration** | Gemini, Midjourney, Adobe Firefly |
| **Design-to-Dev handoff** | \`.md\` specs, HTML/CSS |
| **Delivery tracking** | Jira, Confluence |

### Her typical project stack
\`\`\`
Figma  →  Design System (Storybook · Zeroheight)
       →  AI Skills (rules & guidelines)
       →  Claude Code (functional prototype)
       →  .md specs  →  developer handoff
\`\`\``,
        express: `- **Design**: Figma (Expert), Storybook, Zeroheight.
- **AI**: Claude Code, AI Skills, Gemini, Midjourney, Adobe Firefly.
- **Creative**: After Effects, Illustrator, Photoshop.
- **Delivery**: \`.md\` specs, HTML/CSS, Jira, Confluence.`,
      },
    },
  'designsystem': {
      fr: {
        standard: `Le Design System est le fil rouge du parcours d’Anne-Sophie : elle en a **créé** un, **fait évoluer** un autre, et **cadré** un troisième pour l’IA.

| Contexte | Son rôle |
|---|---|
| **GRDF** | Création d’un Design System dédié, sobre et accessible (RGAA) |
| **Groupe Kering** | Composants de Design System évolutifs pour l’app Privilege Card |
| **Banque d’investissement** | Gouvernance des composants UI pour l’IA ; création de skills pour standardiser et accélérer le travail des équipes |

### Sa spécificité : le Design System lisible par l’IA
Dans une banque d’investissement, elle a contribué à poser quatre principes : le Design System comme source de vérité, une double bibliothèque en miroir, aucune valeur inventée, une boucle courte avec revue. Pour ce portfolio, elle a conçu et testé son propre skill avec Claude Code.

### Outils
Figma (Expert), Storybook, Zeroheight.`,
        express: `- **GRDF** : Design System dédié, sobre et accessible (RGAA).
- **Kering** : composants évolutifs pour une app à ==40 000 utilisateurs==.
- **Banque d’investissement** : cadrage d’un Design System lisible par l’IA, avec l’équipe.
- **Outils** : Figma (Expert), Storybook, Zeroheight.`,
        deep: `### Sa vision du Design System
- **Une source de vérité** : la bibliothèque de composants, documentée (Storybook, Zeroheight).
- **Des règles explicites** : ce qui n’est pas écrit ne peut être ni appliqué par un agent, ni vérifié par un designer.
- **Une conformité assistée** : un skill signale les écarts au moment de la production, pas en fin de cycle.
- **Un handoff structuré** : specs \`.md\` cohérentes avec le Design System, du prototype au développement.`,
      },
      en: {
        standard: `The Design System is the common thread of Anne-Sophie’s career: she **created** one, **evolved** another, and **framed** a third for AI.

| Context | Her role |
|---|---|
| **GRDF** | Creation of a dedicated, lean and accessible (RGAA) Design System |
| **Kering Group** | Scalable Design System components for the Privilege Card app |
| **Investment bank** | Governance of UI components for AI; creation of skills to standardise and speed up the teams' work |

### Her specificity: an AI-readable Design System
At an investment bank, she helped set four principles: the Design System as source of truth, a mirrored double library, no invented value, a short loop with review. For this portfolio, she designed and tested her own skill with Claude Code.

### Tools
Figma (Expert), Storybook, Zeroheight.`,
        express: `- **GRDF**: dedicated, lean and accessible (RGAA) Design System.
- **Kering**: scalable components for an app with ==40,000 users==.
- **Investment bank**: framing an AI-readable Design System, with the team.
- **Tools**: Figma (Expert), Storybook, Zeroheight.`,
        deep: `### Her view of the Design System
- **One source of truth**: the component library, documented (Storybook, Zeroheight).
- **Explicit rules**: what isn’t written down can neither be applied by an agent nor checked by a designer.
- **Assisted compliance**: a skill flags deviations at production time, not at the end of the cycle.
- **Structured handoff**: \`.md\` specs consistent with the Design System, from prototype to development.`,
      },
    },
  'vitalize': {
      fr: {
        standard: `### Contexte
Dernier projet de Master : imaginer une marque de bracelets connectés de sport, Vitaliz, et concevoir son application mobile, des personas aux supports promotionnels. Le bracelet suit et aide à améliorer tout ce qui compte pour la pratique sportive et le quotidien : activité, sommeil, alimentation, santé.

*Projet d’école : marque fictive.*

### Problématique
Le marché du bracelet connecté est saturé, et l’acheteur doute : quel modèle choisir, et les données sont-elles fiables ? Comment faire exister une nouvelle marque, et rassurer avant l’achat ?

### Son rôle
Cibles et personas, carte d’expérience, service blueprint, écrans et prototype de l’application, identité de marque et charte graphique, supports promotionnels.

### La solution
Trois décisions de conception, chacune partie d’un besoin de la cible, et une marque pour les porter. Sa signature : « Votre vie, au centre de tout ».

**Un seul modèle par persona** : l’acheteur n’a plus à comparer une gamme entière, il reconnaît le bracelet fait pour lui.

### 1 · La cible
Quatre cibles, de la plus large au cœur de cible : des actifs urbains de 27 à 37 ans, qui veulent rester motivés, suivre leur progression et relier le bracelet à leurs autres appareils.

*Personas et parcours sont des hypothèses de travail : l’exercice ne prévoyait pas d’utilisateurs réels.*

[[vitalize-persona]]

- **Sa motivation** : un suivi fiable, des données poussées, une interface intuitive.
- **Ses freins avant l’achat** : la robustesse du produit, la fiabilité des données de sport et de santé.

[[vitalize-map]]

- **Le doute grandit jusqu’à la décision** : motivé au départ, puis perdu devant l’offre, prudent, inquiet de se tromper.
- **Côté service**, un blueprint déroule le même parcours, de la prise de conscience au support : ce que la marque montre, et ce qu’elle doit faire en coulisses.

### 2 · Un programme à soi
[[vitaliz-decision-1]]

### 3 · Des données choisies
[[vitaliz-decision-2]]

### 4 · L’envie de revenir
[[vitaliz-decision-3]]

### 5 · La marque
[[vitalize-brand]]

- **Un logo en mouvement** : des lettres coupées, un « V » qui arrive comme un saut. La version miniature dessine une attache de montre.
- **Une charte qui encadre l’usage** : zones de protection, tailles minimales, interdits, échelle typographique.
- **Une marque pour tous, pas seulement pour les grands sportifs**. La garantie de trois ans répond au premier frein du persona : la fiabilité.

[[vitalize-shop]]

### Ce que ce projet montre
Un raisonnement tenu de bout en bout : un besoin de la cible, une décision, un écran. Et une marque construite pour porter l’ensemble.`,
        express: `- **Contexte** : dernier projet de Master — une marque de bracelets connectés de sport et son application mobile, pour suivre activité, sommeil, alimentation et santé. Projet d’école, marque fictive.
- **Problématique** : faire exister une nouvelle marque sur un marché saturé, et rassurer sur la fiabilité avant l’achat.
- **Son rôle** : personas, parcours, blueprint, identité, prototype, supports.
- **Solution** : un programme personnalisé, un accueil aux informations choisies, des challenges et un classement entre amis pour revenir ; un seul modèle par persona et une marque rassurante.`,
      },
      en: {
        standard: `### Context
Final Master’s project: invent a brand of connected sports wristbands, Vitaliz, and design its mobile app, from personas to promotional material. The wristband tracks and helps improve everything that matters for sport and daily life: activity, sleep, nutrition, health.

*School project: fictional brand.*

### The problem
The connected wristband market is saturated, and buyers hesitate: which model to choose, and is the data reliable? How do you make a new brand exist, and reassure before purchase?

### Her role
Audiences and personas, experience map, service blueprint, app screens and prototype, brand identity and guidelines, promotional material.

### The solution
Three design decisions, each starting from a need of the audience, and a brand to carry them. Its tagline: “Votre vie, au centre de tout” (your life, at the centre of everything).

**One model per persona**: buyers no longer have to compare a whole range, they recognise the wristband made for them.

### 1 · The audience
Four audiences, from the broadest to the core target: urban professionals aged 27 to 37 who want to stay motivated, track their progress and connect the wristband to their other devices.

*Personas and journeys are working hypotheses: the exercise did not involve real users.*

[[vitalize-persona]]

- **His motivation**: reliable tracking, detailed data, an intuitive interface.
- **His barriers before buying**: how robust the product is, how reliable the sports and health data are.

[[vitalize-map]]

- **Doubt grows until the decision**: motivated at first, then lost in the offer, cautious, worried about choosing wrong.
- **On the service side**, a blueprint lays out the same journey, from awareness to support: what the brand shows, and what it has to do backstage.

### 2 · A programme of your own
[[vitaliz-decision-1]]

### 3 · Chosen data
[[vitaliz-decision-2]]

### 4 · A reason to come back
[[vitaliz-decision-3]]

### 5 · The brand
[[vitalize-brand]]

- **A logo in motion**: cut letters, a “V” that lands like a jump. The compact version draws a watch clasp.
- **Guidelines that frame its use**: clear space, minimum sizes, don’ts, type scale.
- **A brand for everyone, not only for serious athletes**. The three-year warranty answers the persona’s first barrier: reliability.

[[vitalize-shop]]

### What this project shows
Reasoning held from end to end: a need of the audience, a decision, a screen. And a brand built to carry it all.`,
        express: `- **Context**: final Master’s project — a brand of connected sports wristbands and its mobile app, to track activity, sleep, nutrition and health. School project, fictional brand.
- **Problem**: make a new brand exist in a saturated market, and reassure on reliability before purchase.
- **Her role**: personas, journeys, blueprint, identity, prototype, promotional material.
- **Solution**: a personalised programme, a home screen with chosen information, challenges and a ranking among friends to come back; one model per persona and a reassuring brand.`,
      },
    },
  'bloombar': {
      fr: {
        standard: `### Contexte
Projet de Master 2, en 2023 : inventer une marque et la direction artistique d’un nouveau produit. Bloom Bar : des barres de céréales aux fleurs, fabriquées en France.

*Projet d’école : marque fictive.*

### Problématique
Une barre de céréales se perd au milieu de dizaines d’autres. Comment rendre désirable une saveur inattendue, la fleur, et donner envie de goûter ?

### Son rôle
Direction artistique, charte graphique et toutes les illustrations, dessinées en 3D sous Illustrator, jusqu’au packaging et à la page d’accueil.

### La solution
Un univers gourmand et joyeux, où chaque fleur devient un objet en volume que l’on a envie de croquer.

### 1 · L’univers
[[bloombar-hero]]

- **Des fleurs en relief**, brillantes comme des bonbons : la fleur n’est plus un décor, elle devient l’ingrédient.
- **Quatre couleurs franches**, rouge, rose, bleu et jaune, sur des fonds pastel : gourmand sans être enfantin.
- **Une bibliothèque de fleurs** déclinée en dizaines de variantes, pour composer chaque visuel sans jamais se répéter.

### 2 · Le packaging
[[bloombar-box]]

- **L’emballage reprend le volume des fleurs** : il semble gonflé, et le nom se lit en relief.
- **Une barre par saveur, une couleur par barre** : on reconnaît le goût avant de lire l’étiquette.

### 3 · De la structure à l’univers
La structure de la page existait ; la direction artistique lui donne son identité. Faites défiler les deux versions.

[[bloombar-screens]]

### Ce que ce projet montre
Une direction artistique complète, de l’illustration 3D au packaging : un savoir-faire visuel qui nourrit aujourd’hui ses interfaces.`,
        express: `- **Contexte** : projet de Master 2 en 2023 — inventer une marque et la direction artistique de Bloom Bar, des barres de céréales aux fleurs. Projet d’école, marque fictive.
- **Problématique** : rendre désirable une saveur inattendue, la fleur.
- **Son rôle** : direction artistique, charte et illustrations 3D sous Illustrator, jusqu’au packaging et à la page d’accueil.
- **Solution** : des fleurs en relief, quatre couleurs franches et un packaging qui reprend le même volume.`,
      },
      en: {
        standard: `### Context
Master’s year 2 project, in 2023: invent a brand and the art direction for a new product. Bloom Bar: cereal bars with flowers, made in France.

*School project: fictional brand.*

### The problem
A cereal bar gets lost among dozens of others. How do you make an unexpected flavour, the flower, desirable, and make people want to taste it?

### Her role
Art direction, brand guidelines and every illustration, drawn in 3D with Illustrator, down to the packaging and the home page.

### The solution
A joyful, indulgent world where each flower becomes an object in relief you want to bite into.

### 1 · The world
[[bloombar-hero]]

- **Flowers in relief**, shiny like sweets: the flower is no longer decoration, it becomes the ingredient.
- **Four bold colours**, red, pink, blue and yellow, on pastel backgrounds: indulgent without being childish.
- **A library of flowers** in dozens of variants, to compose every visual without repeating itself.

### 2 · The packaging
[[bloombar-box]]

- **The wrapper takes on the volume of the flowers**: it looks inflated, and the name reads in relief.
- **One bar per flavour, one colour per bar**: you recognise the taste before reading the label.

### 3 · From structure to world
The page structure already existed; the art direction gives it its identity. Scroll both versions.

[[bloombar-screens]]

### What this project shows
A complete art direction, from 3D illustration to packaging: a visual craft that feeds her interfaces today.`,
        express: `- **Context**: Master’s year 2 project in 2023 — invent a brand and the art direction for Bloom Bar, cereal bars with flowers. School project, fictional brand.
- **Problem**: make an unexpected flavour, the flower, desirable.
- **Her role**: art direction, brand guidelines and 3D illustrations in Illustrator, down to the packaging and the home page.
- **Solution**: flowers in relief, four bold colours and packaging with the same volume.`,
      },
    },
  'rebrand': {
      fr: {
        standard: `### Contexte
Exercice libre de rebranding, en Master 1 à la Digital School of Paris. La consigne : reprendre une marque existante et la faire parler à une autre cible. Marque choisie : McDonald’s.

*Projet d’école, sans lien avec McDonald’s.*

### Problématique
Tout le monde connaît la marque : rapide, bon marché, standardisée. Comment en faire une adresse plus haut de gamme, plus saine et toujours familiale, sans la rendre méconnaissable ?

### Son rôle
Direction artistique complète : logo, palette, typographies, messages, montages photo (Photoshop, Illustrator), maquettes ordinateur et mobile (Figma).

### La solution
Un McDonald’s « rétro chic » : garder les codes que l’on reconnaît, changer ce qu’ils racontent.

### 1 · La cible
Des familles urbaines, des parents de 30 à 45 ans attentifs à ce qu’ils mangent. Ils veulent un vrai moment à table avec leurs enfants : de bons produits, un cadre confortable, et le plaisir du burger intact.

### 2 · Le logo
[[rebrand-logo]]

- **Des cercles à la place des arches** : un clin d’œil aux cercles des Looney Tunes, pour garder le côté famille dans une identité rétro.
- **Le rouge et le jaune restent**, adoucis : on reconnaît la marque. **Le vert s’ajoute**, pour le frais.
- **Deux typographies** : un « Mc » à empattements, élégant ; un « Donald’s » rond et gras, convivial. Le haut de gamme et la famille dans le même logo.

### 3 · L’univers photo
[[rebrand-hero]]

- **Le burger devient un objet précieux** : posé dans des blocs de verre coloré, par montage photo.
- **Un burger vert à côté du classique** : le choix existe, le plaisir reste. C’est le sens de « I prefer that ».
- **Un décor de restaurant**, pas de fast-food : banquettes de velours rouge, laiton, lumière douce.

### 4 · Les messages
- **« Le confort McDonald’s »** : on s’installe, on ne fait plus que passer.
- **« Faites la connaissance de nos producteurs »** et **« La transparence »** : l’origine des produits devient un argument.
- **« Le McDonald’s intemporel »** : la marque assume son histoire.
- **Commander, récupérer, savourer** : le parcours reste simple, en trois étapes.

### 5 · Les écrans
Ordinateur et mobile : faites défiler chaque maquette.

[[rebrand-screens]]

### Ce que ce projet montre
Une identité construite de bout en bout, du logo aux écrans : la direction artistique au service d’un positionnement.`,
        express: `- **Contexte** : exercice libre de rebranding en Master 1 — faire parler McDonald’s à une autre cible. Projet d’école, sans lien avec la marque.
- **Problématique** : rendre la marque plus haut de gamme, plus saine et familiale, sans la rendre méconnaissable.
- **Son rôle** : direction artistique complète — logo, palette, typographies, messages, montages photo, maquettes.
- **Solution** : un McDonald’s « rétro chic », du logo aux écrans ordinateur et mobile.`,
      },
      en: {
        standard: `### Context
A free rebranding exercise, in the first year of a Master’s at the Digital School of Paris. The brief: take an existing brand and make it speak to a different audience. Brand chosen: McDonald’s.

*School project, not affiliated with McDonald’s.*

### The problem
Everyone knows the brand: fast, cheap, standardised. How do you turn it into a more premium, healthier and still family-friendly place, without making it unrecognisable?

### Her role
Full art direction: logo, palette, typography, messages, photo compositing (Photoshop, Illustrator), desktop and mobile mockups (Figma).

### The solution
A “retro chic” McDonald’s: keep the codes people recognise, change what they say.

### 1 · The audience
Urban families, parents aged 30 to 45 who care about what they eat. They want a real moment at the table with their children: good produce, a comfortable setting, and the pleasure of the burger intact.

### 2 · The logo
[[rebrand-logo]]

- **Circles instead of the arches**: a nod to the Looney Tunes rings, to keep the family feel within a retro identity.
- **Red and yellow stay**, softened: the brand is recognisable. **Green is added**, for freshness.
- **Two typefaces**: an elegant serif “Mc”; a round, bold, friendly “Donald’s”. Premium and family in the same logo.

### 3 · The photographic world
[[rebrand-hero]]

- **The burger becomes a precious object**: set inside blocks of coloured glass, through photo compositing.
- **A green burger next to the classic one**: the choice exists, the pleasure stays. That is the meaning of “I prefer that”.
- **A restaurant setting**, not a fast-food one: red velvet banquettes, brass, soft light.

### 4 · The messages
- **“Le confort McDonald’s”** (comfort): you settle in instead of passing through.
- **“Meet our producers”** and **“Transparency”**: where the produce comes from becomes an argument.
- **“The timeless McDonald’s”**: the brand owns its history.
- **Order, collect, enjoy**: the journey stays simple, in three steps.

### 5 · The screens
Desktop and mobile: scroll each mockup.

[[rebrand-screens]]

### What this project shows
An identity built end to end, from the logo to the screens: art direction in the service of a positioning.`,
        express: `- **Context**: a free rebranding exercise in Master’s year 1 — making McDonald’s speak to a different audience. School project, not affiliated with the brand.
- **Problem**: make the brand more premium, healthier and family-friendly, without making it unrecognisable.
- **Her role**: full art direction — logo, palette, typography, messages, photo compositing, mockups.
- **Solution**: a “retro chic” McDonald’s, from the logo to the desktop and mobile screens.`,
      },
    },
  'portfoliods': {
      fr: {
        standard: `Oui : ce portfolio a son propre Design System, lisible par une personne comme par une IA. C’est la démarche qu’Anne-Sophie mène avec son équipe dans une banque d’investissement pour rendre un Design System exploitable par l’IA. Ici, elle l’a appliquée de bout en bout.

### Pour vous : une page à parcourir
- **Fondations** : accessibilité, mise en page, contenu.
- **Styles** : couleurs en tokens, typographie, formes, élévation, icônes, en thème clair et sombre.
- **Composants** : rangés par fonction, chacun avec son exemple, son anatomie et ses états.

### Pour l’IA : un skill
Un skill est un dossier d’instructions qu’un agent IA charge de lui-même quand la tâche s’y prête — ici, dès qu’on lui demande de créer ou de modifier un écran. Il contient :

- **un fichier principal** : les quatre règles non négociables ;
- **trois fichiers de référence** : fondations, styles, composants ;
- **un script** que l’agent lance avant de livrer, pour vérifier ce qui peut l’être automatiquement (couleurs en dur, ombres, majuscules).

Un Design System classique documente pour des personnes. Un skill rend ces mêmes règles **applicables par une IA**, et vérifiables.

### Ses choix de conception
- **Chaque règle donne sa raison** : l’IA, comme un nouveau designer, comprend la règle au lieu de l’appliquer à l’aveugle, et sait quoi faire face à un cas imprévu.
- **Des fichiers ouverts seulement au besoin** : l’agent lit l’essentiel, puis la seule référence utile à sa tâche.
- **Des contrastes vérifiés** : chaque couple de couleurs est recalculé par un script avant chaque publication, dans les deux thèmes, et tous les textes passent le niveau AA des WCAG.

### Gouvernance : une seule source
La page n’a pas de contenu à elle : elle affiche directement les fichiers du skill. Un script vérifie que la version anglaise suit chaque modification de la version française. Ce que vous lisez est ce que l’IA applique : [voir le skill sur GitHub](https://github.com/Annesoji/Portfolio-ASL/blob/main/.claude/skills/asl-design-system/SKILL.md).

### Ce que ça change
Même demande confiée à deux agents, sur un projet vide, un seul essai par version : ==7 critères sur 7== respectés avec le skill, ==3 sur 7== sans. Anne-Sophie l’a conçu et testé avec Claude Code, en corrigeant la règle après chaque test.`,
        express: `- **Un Design System lisible par l’IA** : la démarche qu’elle mène avec son équipe dans une banque d’investissement, testée ici de bout en bout.
- **Une page** en trois niveaux (fondations, styles, composants), avec des tokens, un thème clair et sombre, et des contrastes AA vérifiés.
- **Un skill** : les mêmes règles, chacune avec sa raison, et un script de vérification.
- **Résultat du test** (un seul essai) : ==7 critères sur 7== avec le skill, ==3 sur 7== sans.`,
      },
      en: {
        standard: `Yes: this portfolio has its own Design System, readable by a person as well as by an AI. It is the approach Anne-Sophie leads with her team at an investment bank to make a Design System usable by AI. Here, she applied it end to end.

### For you: a page to browse
- **Foundations**: accessibility, layout, content.
- **Styles**: colours as tokens, typography, shape, elevation, icons, in light and dark themes.
- **Components**: grouped by function, each with its example, anatomy and states.

### For the AI: a skill
A skill is a folder of instructions that an AI agent loads on its own when the task calls for it — here, whenever it is asked to create or change a screen. It contains:

- **a main file**: the four non-negotiable rules;
- **three reference files**: foundations, styles, components;
- **a script** the agent runs before delivering, to check what can be checked automatically (hard-coded colours, shadows, capitals).

A classic Design System documents for people. A skill makes those same rules **applicable by an AI**, and verifiable.

### Her design choices
- **Every rule gives its reason**: the AI, like a new designer, understands the rule instead of applying it blindly, and knows what to do in an unforeseen case.
- **Files opened only when needed**: the agent reads the essentials, then only the reference its task needs.
- **Checked contrasts**: a script recalculates every colour pair before each release, in both themes, and all text passes WCAG level AA.

### Governance: a single source
The page has no content of its own: it displays the skill files directly. A script checks that the English version follows every change to the French one. What you read is what the AI applies: [see the skill on GitHub](https://github.com/Annesoji/Portfolio-ASL/blob/main/.claude/skills/asl-design-system/SKILL.md).

### What it changes
The same request given to two agents, on an empty project, one trial per version: ==7 criteria out of 7== met with the skill, ==3 out of 7== without. Anne-Sophie designed and tested it with Claude Code, fixing the rule after each test.`,
        express: `- **An AI-readable Design System**: the approach she leads with her team at an investment bank, tested here end to end.
- **A page** on three levels (foundations, styles, components), with tokens, light and dark themes, and checked AA contrasts.
- **A skill**: the same rules, each with its reason, and a check script.
- **Test result** (one trial): ==7 criteria out of 7== with the skill, ==3 out of 7== without.`,
      },
    },
  'education': {
      fr: {
        standard: `Une formation qui relie **arts appliqués, mode et design numérique**.

| Diplôme | École | Période |
|---|---|---|
| **Master Design UX/UI & Gestion de projet** | Digital School of Paris | 2021 – 2023 |
| **Bachelor Design de Mode & Textile** | Atelier Chardon Savard, Nantes | 2016 – 2020 |
| **MANAA — Arts Appliqués** | IMAD, Caen | 2015 – 2016 |

### Certifications
- **Scrum PSPO I** (Professional Scrum Product Owner), 2026 : le cadre Scrum, le rôle du Product Owner et la gestion du Product Backlog.
- **Certificat de connaissance Numérique Responsable**, 2026 : un numérique durable, éthique et inclusif.

Ce socle créatif nourrit aujourd’hui son travail de Product Designer : sens du détail, culture visuelle et rigueur de gestion de projet.`,
        express: `- **Master** Design UX/UI & Gestion de projet — Digital School of Paris (2021 – 2023).
- **Bachelor** Design de Mode & Textile — Atelier Chardon Savard, Nantes (2016 – 2020).
- **MANAA** Arts Appliqués — IMAD, Caen (2015 – 2016).
- **Certifications** : Scrum PSPO I et Numérique Responsable (2026).`,
      },
      en: {
        standard: `An education linking **applied arts, fashion and digital design**.

| Degree | School | Period |
|---|---|---|
| **Master’s in UX/UI Design & Project Management** | Digital School of Paris | 2021 – 2023 |
| **Bachelor in Fashion & Textile Design** | Atelier Chardon Savard, Nantes | 2016 – 2020 |
| **MANAA — Applied Arts foundation year** | IMAD, Caen | 2015 – 2016 |

### Certifications
- **Scrum PSPO I** (Professional Scrum Product Owner), 2026: the Scrum framework, the Product Owner role and Product Backlog management.
- **Responsible Digital knowledge certificate**, 2026: sustainable, ethical and inclusive digital.

This creative foundation feeds her work as a Product Designer today: attention to detail, visual culture and project-management rigour.`,
        express: `- **Master’s** in UX/UI Design & Project Management — Digital School of Paris (2021 – 2023).
- **Bachelor** in Fashion & Textile Design — Atelier Chardon Savard, Nantes (2016 – 2020).
- **MANAA** Applied Arts — IMAD, Caen (2015 – 2016).
- **Certifications**: Scrum PSPO I and Responsible Digital (2026).`,
      },
    },
  'languages': {
      fr: {
        standard: `Anne-Sophie travaille en **français** et en **anglais**.

| Langue | Niveau |
|---|---|
| Français | Natif |
| Anglais | Courant |
| Espagnol | B1 |`,
        express: `- **Français** : natif.
- **Anglais** : courant.
- **Espagnol** : B1.`,
      },
      en: {
        standard: `Anne-Sophie works in **French** and **English**.

| Language | Level |
|---|---|
| French | Native |
| English | Fluent |
| Spanish | B1 |`,
        express: `- **French**: native.
- **English**: fluent.
- **Spanish**: B1.`,
      },
    },
  'softskills': {
      fr: {
        standard: `Les soft skills d’Anne-Sophie se lisent dans ses missions autant que dans ses engagements.

### Dans le travail
- **Curieuse et autodidacte** : passée des arts visuels et de la mode à l’UX, puis aux workflows IA, elle a appris seule Claude Code et les skills.
- **Sens du collectif** : elle anime des ateliers de co-création (Caisse des Dépôts, Kering) et co-construit les process entre les pôles Technique, IA, UX et Produit dans une banque d’investissement.
- **Adaptable** : banque, luxe, énergie, secteur public. Elle prend vite ses repères dans un nouveau métier.
- **Écoute** : entretiens et tests utilisateurs au cœur de chaque projet.
- **Autonomie de bout en bout** : pilotage de projets digitaux complets chez Eden Park.

### En dehors
- **Bénévolat** — accompagnement à l’inclusion sociale et orientation administrative pour les jeunes de l’Aide Sociale à l’Enfance.
- **Piano classique** — plus de 5 ans de pratique : rigueur et régularité.
- **Course à pied** — endurance et constance.`,
        express: `- **Curieuse et autodidacte** : de la mode à l’UX, puis aux workflows IA.
- **Sens du collectif** : ateliers de co-création, process IA × UX.
- **Adaptable** : banque, luxe, énergie, secteur public.
- **Engagement** : bénévolat auprès des jeunes de l’Aide Sociale à l’Enfance.
- **Rigueur** : piano classique (+5 ans), course à pied.`,
      },
      en: {
        standard: `Anne-Sophie’s soft skills show in her engagements as much as in her commitments.

### At work
- **Curious and self-taught**: from visual arts and fashion to UX, then to AI workflows, she taught herself Claude Code and skills.
- **Team spirit**: she runs co-creation workshops (Caisse des Dépôts, Kering) and co-builds processes between the Tech, AI, UX and Product teams at an investment bank.
- **Adaptable**: banking, luxury, energy, public sector. She quickly finds her bearings in a new business.
- **Listening**: user interviews and testing at the heart of every project.
- **End-to-end autonomy**: managed complete digital projects at Eden Park.

### Outside work
- **Volunteering** — supporting social inclusion and administrative guidance for young people in child welfare care (Aide Sociale à l’Enfance).
- **Classical piano** — over 5 years of practice: rigour and consistency.
- **Running** — endurance and steadiness.`,
        express: `- **Curious and self-taught**: from fashion to UX, then to AI workflows.
- **Team spirit**: co-creation workshops, AI × UX processes.
- **Adaptable**: banking, luxury, energy, public sector.
- **Commitment**: volunteering with young people in child welfare care.
- **Rigour**: classical piano (5+ years), running.`,
      },
    },
  'salary': {
      fr: {
        standard: `La rémunération n’est pas un sujet que je peux traiter à sa place : elle dépend du **périmètre du poste**, du **niveau de responsabilité** et du **contexte de l’équipe**.

Anne-Sophie en parle volontiers de vive voix. Le plus simple : lui écrire en précisant le poste et votre fourchette, elle vous répondra directement.`,
        express: `- **Rémunération** : à discuter directement avec Anne-Sophie.
- **Dépend de** : périmètre, responsabilités, contexte d’équipe.
- **Prochaine étape** : un email avec le poste et votre fourchette.`,
      },
      en: {
        standard: `Compensation isn’t something I can settle on her behalf: it depends on the **scope of the role**, the **level of responsibility** and the **team context**.

Anne-Sophie is happy to discuss it directly. The simplest route: email her with the role and your range, and she will get back to you.`,
        express: `- **Compensation**: to be discussed directly with Anne-Sophie.
- **Depends on**: scope, responsibilities, team context.
- **Next step**: an email with the role and your range.`,
      },
    },
  'availability': {
      fr: {
        standard: `### Localisation
Anne-Sophie est basée à **Paris**. Elle recherche un poste en région PACA, de préférence à **Marseille**, en **hybride**.

### Situation actuelle
Elle est en poste chez **mc2i** depuis janvier 2024, actuellement en mission dans une banque d’investissement.

### Contrat et disponibilité
Elle recherche un **CDI**. Pour sa date de disponibilité, le plus simple est de lui écrire : elle vous répondra directement.`,
        express: `- **Basée à** : Paris. Poste recherché en région PACA, de préférence à Marseille, en hybride.
- **Contrat** : CDI.
- **Situation** : en poste chez mc2i, en mission dans une banque d’investissement.
- **Langues de travail** : français et anglais courant.
- **Disponibilité** : à préciser avec elle par email.`,
      },
      en: {
        standard: `### Location
Anne-Sophie is based in **Paris**. She is looking for a role in the PACA region (south-east France), preferably in **Marseille**, **hybrid**.

### Current situation
She has been at **mc2i** since January 2024, currently on assignment at an investment bank.

### Contract and availability
She is looking for a **permanent contract (CDI)**. For her start date, the simplest way is to write to her: she will answer directly.`,
        express: `- **Based in**: Paris. Looking for a role in the PACA region, preferably Marseille, hybrid.
- **Contract**: permanent (CDI).
- **Situation**: employed at mc2i, on assignment at an investment bank.
- **Working languages**: French and fluent English.
- **Availability**: to be confirmed with her by email.`,
      },
    },
  'contact': {
      fr: {
        standard: `Anne-Sophie répond volontiers aux prises de contact.

| Canal | Coordonnées |
|---|---|
| **Email** | [leroy.annesophie02@gmail.com](mailto:leroy.annesophie02@gmail.com) |
| **Téléphone** | [06 30 47 84 39](tel:+33630478439) |
| **LinkedIn** | [linkedin.com/in/anne-sophie-leroy](https://www.linkedin.com/in/anne-sophie-leroy) |

Réservez directement un créneau de 30 min, ou écrivez-lui\u00a0: l’email s’ouvre pré-rempli.`,
        express: `- **Email** : [leroy.annesophie02@gmail.com](mailto:leroy.annesophie02@gmail.com)
- **Téléphone** : [06 30 47 84 39](tel:+33630478439)
- **LinkedIn** : [linkedin.com/in/anne-sophie-leroy](https://www.linkedin.com/in/anne-sophie-leroy)`,
      },
      en: {
        standard: `Anne-Sophie is happy to hear from you.

| Channel | Details |
|---|---|
| **Email** | [leroy.annesophie02@gmail.com](mailto:leroy.annesophie02@gmail.com) |
| **Phone** | [+33 6 30 47 84 39](tel:+33630478439) |
| **LinkedIn** | [linkedin.com/in/anne-sophie-leroy](https://www.linkedin.com/in/anne-sophie-leroy) |

Book a 30-minute slot directly, or write to her: the email opens pre-filled.`,
        express: `- **Email**: [leroy.annesophie02@gmail.com](mailto:leroy.annesophie02@gmail.com)
- **Phone**: [+33 6 30 47 84 39](tel:+33630478439)
- **LinkedIn**: [linkedin.com/in/anne-sophie-leroy](https://www.linkedin.com/in/anne-sophie-leroy)`,
      },
    },
  'cv': {
      fr: {
        standard: `Le CV complet d’Anne-Sophie est disponible ici : une vue structurée pour le parcourir en 10 secondes, et un bouton pour le **télécharger en PDF**.

### L’essentiel
- **mc2i** (depuis janv. 2024) — une banque d’investissement, La Caisse des Dépôts, GRDF.
- **Groupe Kering** (2022 – 2023) — app Privilege Card, ==40 000 utilisateurs==.
- **Eden Park** (2021 – 2022) — ==+20 % de ventes e-commerce==.
- **Master** Design UX/UI & Gestion de projet, Digital School of Paris.`,
        express: `- **Aujourd’hui** : Product Designer chez mc2i, en mission dans une banque d’investissement.
- **Avant** : Groupe Kering, Eden Park, Balmain, Indress.
- **Formation** : Master Design UX/UI & Gestion de projet.
- **CV complet** : bouton ci-dessous.`,
      },
      en: {
        standard: `Anne-Sophie’s full CV is available here: a structured view you can scan in 10 seconds, and a button to **download it as a PDF**.

### The essentials
- **mc2i** (since Jan 2024) — une banque d’investissement, La Caisse des Dépôts, GRDF.
- **Kering Group** (2022 – 2023) — Privilege Card app, ==40,000 users==.
- **Eden Park** (2021 – 2022) — ==+20% e-commerce sales==.
- **Master’s** in UX/UI Design & Project Management, Digital School of Paris.`,
        express: `- **Today**: Product Designer at mc2i, on assignment at an investment bank.
- **Before**: Kering Group, Eden Park, Balmain, Indress.
- **Education**: Master’s in UX/UI Design & Project Management.
- **Full CV**: button below.`,
      },
    },
  'projects': {
      fr: {
        standard: `Trois missions en entreprise, puis des projets personnels, à explorer dans la barre latérale ou via les questions ci-dessous.

### Missions

| Projet | Sujet | Impact |
|---|---|---|
| **Banque d’investissement** | Cadrer une équipe UX augmentée par l’IA | ==5 modules sur 17== · ==~7 000 utilisateurs== |
| **Banque d’investissement** | Suivi des clauses de crédit assisté par l’IA | Parcours avant / après · prototype navigable |
| **GRDF** | Refonte éco-conçue justdecarb.grdf.fr | ==EcoIndex de F à C== + RGAA |

### Projets personnels
- **Portfolio · Design System automatisé avec l’IA** (2026) : le Design System de ce portfolio, écrit comme un skill que l’IA applique.
- **Vitaliz · Des personas à l’application mobile** (2023, Master 2) : étude UX complète d’une application de bracelet connecté, des personas au prototype.
- **Bloom Bar · Direction artistique et illustration 3D** (2023, Master 2) : direction artistique et illustration 3D d’une marque de barres aux fleurs.
- **McDonald’s · Rebranding pour une nouvelle cible** (2021, Master 1) : repositionner une marque connue pour une nouvelle cible.`,
        express: `- **Banque d’investissement** : équipe UX augmentée par l’IA — ==5 modules sur 17==.
- **Clauses de crédit** : suivi assisté par l’IA, parcours avant / après, prototype navigable.
- **GRDF** : refonte éco-conçue — ==EcoIndex de F à C== + RGAA.
- **Projets personnels** : Design System du portfolio, Vitaliz, Bloom Bar, McDonald’s.`,
      },
      en: {
        standard: `Three client missions, then personal projects, to explore in the sidebar or through the questions below.

### Missions

| Project | Topic | Impact |
|---|---|---|
| **Investment bank** | Framing an AI-augmented UX team | ==5 of 17 modules== · ==~7,000 users== |
| **Investment bank** | AI-assisted monitoring of loan clauses | Before / after journey · navigable prototype |
| **GRDF** | Eco-designed redesign of justdecarb.grdf.fr | ==EcoIndex from F to C== + RGAA |

### Personal projects
- **Portfolio · AI-automated Design System** (2026): this portfolio’s Design System, written as a skill that AI applies.
- **Vitaliz · From personas to the mobile app** (2023, Master’s year 2): a full UX study of a connected wristband app, from personas to prototype.
- **Bloom Bar · Art direction and 3D illustration** (2023, Master’s year 2): art direction and 3D illustration for a brand of flower bars.
- **McDonald’s · Rebranding for a new audience** (2021, Master’s year 1): repositioning a well-known brand for a new audience.`,
        express: `- **Investment bank**: AI-augmented UX team — ==5 of 17 modules==.
- **Loan clauses**: AI-assisted monitoring, before / after journey, navigable prototype.
- **GRDF**: eco-designed redesign — ==EcoIndex from F to C== + RGAA.
- **Personal projects**: portfolio Design System, Vitaliz, Bloom Bar, McDonald’s.`,
      },
    },
  'greeting': {
      fr: {
        standard: `Bonjour ! Je suis l’assistant portfolio d'**Anne-Sophie Leroy**, Product Designer spécialisée en UX/UI, Design Ops et workflows IA.

Je peux vous parler de son parcours, de ses projets (une banque d’investissement, Kering, GRDF, Caisse des Dépôts), de ses compétences ou de sa façon d’intégrer l’IA dans le design. Par où souhaitez-vous commencer ?`,
        express: `Bonjour ! Posez-moi une question sur **Anne-Sophie Leroy** : profil, projets, compétences, IA & Design Ops.`,
      },
      en: {
        standard: `Hello! I’m the portfolio assistant of **Anne-Sophie Leroy**, a Product Designer specialising in UX/UI, Design Ops and AI workflows.

I can tell you about her background, her projects (une banque d’investissement, Kering, GRDF, Caisse des Dépôts), her skills or how she brings AI into design. Where would you like to start?`,
        express: `Hello! Ask me anything about **Anne-Sophie Leroy**: profile, projects, skills, AI & Design Ops.`,
      },
    },
  'thanks': {
      fr: {
        standard: `Avec plaisir ! Si le profil d’Anne-Sophie vous intéresse, le plus simple est de lui écrire directement — elle sera ravie d’échanger.`,
        express: `Avec plaisir ! Pour aller plus loin, écrivez directement à Anne-Sophie.`,
      },
      en: {
        standard: `You’re welcome! If Anne-Sophie’s profile is a match, the simplest next step is to write to her directly — she will be glad to talk.`,
        express: `You’re welcome! To go further, write to Anne-Sophie directly.`,
      },
    },
  'experience': {
      fr: {
        standard: `Anne-Sophie a commencé en 2019 : designer broderie chez Balmain et designer studio chez Indress, à Paris, entre octobre et décembre. Elle devient ensuite coordinatrice de contenu digital et de projet chez Eden Park (janvier 2021 – juillet 2022), puis Product Designer chez le Groupe Kering (septembre 2022 – décembre 2023). Depuis janvier 2024, elle est Product Designer UX/UI Senior chez mc2i, en mission pour de grands comptes. Cela fait quatre ans de design digital et produit.

Pour son poste actuel, ses projets ou le rôle qu’elle recherche, posez-moi une autre question.`,
        express: `Elle a commencé en 2019 (design textile et studio), puis coordinatrice digitale chez Eden Park, Product Designer chez Kering (2022 – 2023) et chez mc2i depuis 2024. Quatre ans de design digital et produit. Posez-moi une question sur son **profil** ou ses **projets**.`,
      },
      en: {
        standard: `Anne-Sophie started in 2019: embroidery designer at Balmain and studio designer at Indress, in Paris, between October and December. She then became digital content and project coordinator at Eden Park (January 2021 – July 2022), then Product Designer at Kering Group (September 2022 – December 2023). Since January 2024, she has been a Senior UX/UI Product Designer at mc2i, on assignments for major accounts. That makes four years of digital and product design.

For her current role, her projects or the role she is looking for, ask me another question.`,
        express: `She started in 2019 (textile and studio design), then digital coordinator at Eden Park, Product Designer at Kering (2022 – 2023) and at mc2i since 2024. Four years of digital and product design. Ask me about her **profile** or her **projects**.`,
      },
    },
  'personal': {
      fr: {
        standard: `Ces questions relèvent de la vie privée, et elles n’ont pas leur place dans un recrutement. Anne-Sophie n’est pas évaluée sur ces critères, et je ne réponds pas à ce type de question.

Pour parler de son parcours, de ses projets ou du poste qu’elle recherche, posez-moi une autre question.`,
        express: `Je ne réponds pas aux questions de vie privée\u00a0: seul son parcours professionnel compte ici. Posez-moi une question sur son **profil**, ses **projets** ou le **poste** qu’elle recherche.`,
      },
      en: {
        standard: `These questions belong to private life, and they have no place in a recruitment process. Anne-Sophie is not assessed on these criteria, and I don’t answer questions of this kind.

To talk about her background, her projects or the role she is looking for, ask me another question.`,
        express: `I don’t answer private questions: only her professional background matters here. Ask me about her **profile**, her **projects** or the **role she is looking for**.`,
      },
    },
  'fallback': {
      fr: {
        standard: `Je n’ai pas d’information fiable sur ce point, et je préfère ne rien inventer sur Anne-Sophie.

### Ce que je sais faire
- **Présenter son profil** et ce qui la différencie.
- **Détailler ses projets** : une banque d’investissement, Groupe Kering, GRDF, Caisse des Dépôts, et ses projets personnels.
- **Expliquer sa pratique** : méthode, collaboration, Design System, *AI Skills*, *vibecoding*.
- **Répondre aux questions d’entretien** : séniorité, motivations, axes d’amélioration, ce qu’elle recherche.
- **Répondre aux questions pratiques** : formation, langues, outils, localisation.

Astuce : tapez \`/\` pour les commandes rapides (\`/cv\`, \`/projets\`, \`/skills\`, \`/contact\`, \`/stack\`). Et pour toute question précise, Anne-Sophie vous répondra directement.`,
        express: `Je n’ai pas cette information. Essayez une question sur son **profil**, ses **projets**, ses **compétences** ou l'**IA** — ou contactez-la directement.`,
      },
      en: {
        standard: `I don’t have reliable information on that, and I’d rather not make anything up about Anne-Sophie.

### What I can do
- **Present her profile** and what sets her apart.
- **Detail her projects**: an investment bank, Kering Group, GRDF, Caisse des Dépôts, and her personal projects.
- **Explain her practice**: method, collaboration, Design System, *AI Skills*, *vibecoding*.
- **Answer interview questions**: seniority, motivations, areas for growth, what she is looking for.
- **Answer practical questions**: education, languages, tools, location.

Tip: type \`/\` for quick commands (\`/cv\`, \`/projects\`, \`/skills\`, \`/contact\`, \`/stack\`). And for any specific question, Anne-Sophie will answer you directly.`,
        express: `I don’t have that information. Try a question about her **profile**, **projects**, **skills** or **AI** — or contact her directly.`,
      },
    },
  'method': {
      fr: {
        standard: `Anne-Sophie adapte sa méthode à chaque projet, mais suit toujours le même fil : comprendre, concevoir, valider, livrer.

### 1. Comprendre
- **Recherche et interviews** : comprendre les utilisateurs, leurs tâches et leurs irritants.
- **Benchmark** : voir ce qui existe, ce qui marche et ce qui manque.
- **Ateliers** : aligner utilisateurs, métiers et équipe produit sur le problème à résoudre.

### 2. Concevoir
- **Une V0, un « prototype à casser »** : quand les besoins sont flous ou le parcours très complexe, elle part d’un premier prototype volontairement imparfait. Il sert de base aux premiers ateliers, car il est plus facile de réagir à un écran qu’à une page blanche.
- **Prototypage** : du wireframe à la haute fidélité, jusqu’au prototype fonctionnel en *vibecoding*.

### 3. Valider
- **Démos** auprès des métiers et de l’équipe.
- **Tests utilisateurs**, puis itérations.

### 4. Livrer
- **Spécifications** : des specs UX/UI claires pour les développeurs, rédigées en \`.md\`.
- **Recette UI** : elle vérifie que ce qui est développé correspond à ce qui a été conçu.

### Le cadre
Elle travaille en **Scrum**, au rythme des sprints de l’équipe, et elle est certifiée **PSPO I** (Professional Scrum Product Owner).`,
        express: `- **Comprendre** : recherche, interviews, benchmark, ateliers.
- **Concevoir** : une V0 « à casser » quand le besoin est flou, puis un prototypage jusqu’à la haute fidélité.
- **Valider** : démos et tests utilisateurs.
- **Livrer** : specs UX/UI en \`.md\` et recette UI.
- **Cadre** : Scrum, certifiée PSPO I.`,
      },
      en: {
        standard: `Anne-Sophie adapts her method to each project, but always follows the same thread: understand, design, validate, deliver.

### 1. Understand
- **Research and interviews**: understanding users, their tasks and their pain points.
- **Benchmark**: seeing what exists, what works and what is missing.
- **Workshops**: aligning users, business teams and the product team on the problem to solve.

### 2. Design
- **A V0, a “prototype to break”**: when needs are unclear or the journey is very complex, she starts from a deliberately imperfect first prototype. It is the basis for the first workshops, because reacting to a screen is easier than to a blank page.
- **Prototyping**: from wireframe to high fidelity, up to a functional prototype through *vibecoding*.

### 3. Validate
- **Demos** to business teams and the product team.
- **User testing**, then iterations.

### 4. Deliver
- **Specifications**: clear UX/UI specs for developers, written in \`.md\`.
- **UI acceptance testing**: she checks that what is built matches what was designed.

### The framework
She works in **Scrum**, at the pace of the team’s sprints, and is **PSPO I** certified (Professional Scrum Product Owner).`,
        express: `- **Understand**: research, interviews, benchmark, workshops.
- **Design**: a V0 “to break” when the need is unclear, then prototyping up to high fidelity.
- **Validate**: demos and user testing.
- **Deliver**: UX/UI specs in \`.md\` and UI acceptance testing.
- **Framework**: Scrum, PSPO I certified.`,
      },
    },
  'collab': {
      fr: {
        standard: `Anne-Sophie travaille au centre de l’équipe produit, du cadrage à la mise en production.

### Le cadrage
Avec les PO et les métiers, elle clarifie le problème à résoudre, les utilisateurs concernés et les priorités, avant de dessiner le moindre écran.

### Les utilisateurs
Elle garde un lien direct avec eux tout au long du projet : interviews, ateliers, démos et tests. Quand l’équipe hésite entre deux options, leurs retours aident à trancher.

### Les PO et les métiers
Ateliers de co-création, démos régulières et arbitrages partagés sur ce qui apporte le plus de valeur.

### Défendre un choix de design
- **Par le test** : plutôt que d’opposer deux avis, elle fait tester les options aux utilisateurs.
- **Par les règles et les preuves** : Design System, normes d’accessibilité, bonnes pratiques d’ergonomie, retours utilisateurs et données.

### Les développeurs
- **Tôt dans le projet** : elle partage ses prototypes pour vérifier la faisabilité et intégrer les contraintes techniques avant qu’elles ne coûtent cher.
- **Des livrables clairs** : des specs en \`.md\` et des prototypes fonctionnels en *vibecoding*, plus proches du produit final qu’une maquette.
- **La recette UI** : elle vérifie avec eux que ce qui est développé correspond à ce qui a été conçu.

### Les équipes IA
Dans une banque d’investissement, elle a co-construit les process entre les pôles Technique, IA, UX et Produit.`,
        express: `- **Cadrage** : problème, utilisateurs et priorités clarifiés avec les PO et les métiers.
- **Utilisateurs** : un lien direct, des interviews aux tests ; leurs retours aident à trancher.
- **Défendre un choix** : elle fait tester, et argumente avec des règles et des preuves.
- **Développeurs** : prototypes partagés tôt, specs en \`.md\`, recette UI.
- **Équipes IA** : process co-construits entre les pôles Technique, IA, UX et Produit.`,
      },
      en: {
        standard: `Anne-Sophie works at the centre of the product team, from framing to release.

### Framing
With POs and business teams, she clarifies the problem to solve, the users involved and the priorities, before drawing a single screen.

### Users
She keeps a direct link with them throughout the project: interviews, workshops, demos and testing. When the team hesitates between two options, their feedback helps decide.

### POs and business teams
Co-creation workshops, regular demos and shared decisions on what brings the most value.

### Defending a design choice
- **Through testing**: rather than pitting two opinions against each other, she has users test the options.
- **Through rules and evidence**: the Design System, accessibility standards, usability best practices, user feedback and data.

### Developers
- **Early in the project**: she shares her prototypes to check feasibility and take technical constraints into account before they become costly.
- **Clear deliverables**: specs in \`.md\` and functional prototypes through *vibecoding*, closer to the final product than a mock-up.
- **UI acceptance testing**: she checks with them that what is built matches what was designed.

### AI teams
At an investment bank, she co-built the processes between the Tech, AI, UX and Product teams.`,
        express: `- **Framing**: problem, users and priorities clarified with POs and business teams.
- **Users**: a direct link, from interviews to testing; their feedback helps decide.
- **Defending a choice**: she has it tested, and argues with rules and evidence.
- **Developers**: prototypes shared early, specs in \`.md\`, UI acceptance testing.
- **AI teams**: processes co-built between the Tech, AI, UX and Product teams.`,
      },
    },
  'seniority': {
      fr: {
        standard: `Anne-Sophie a **4 ans d’expérience** en design digital et produit. Elle est aujourd’hui **Product Designer UX/UI Senior** chez mc2i.

### Ce qu’elle porte déjà
- **Le cadrage d’une équipe UX augmentée par l’IA** dans une banque d’investissement : des process co-construits entre les pôles Technique, IA, UX et Produit, et un Design System pensé pour l’IA.
- **Des projets de bout en bout**, de la recherche à la recette, chez Kering, GRDF et Eden Park.
- **Les échanges avec les métiers et la direction de programme** : ateliers, démos et arbitrages.

### La suite
Elle veut évoluer vers un rôle de **lead design**, au plus près du produit : encadrer une équipe, transmettre ce qu’elle a appris et continuer d’innover.`,
        express: `- **Expérience** : 4 ans en design digital et produit.
- **Aujourd’hui** : Product Designer UX/UI Senior chez mc2i.
- **Déjà porté** : le cadrage d’une équipe UX augmentée par l’IA, des projets de bout en bout.
- **La suite** : évoluer vers un rôle de lead design.`,
      },
      en: {
        standard: `Anne-Sophie has **4 years of experience** in digital and product design. She is currently a **Senior UX/UI Product Designer** at mc2i.

### What she already leads
- **Framing an AI-augmented UX team** at an investment bank: processes co-built between the Tech, AI, UX and Product teams, and a Design System designed for AI.
- **End-to-end projects**, from research to acceptance testing, at Kering, GRDF and Eden Park.
- **Exchanges with business teams and programme management**: workshops, demos and decisions.

### Next
She wants to grow into a **design lead** role, close to the product: leading a team, passing on what she has learned and keeping on innovating.`,
        express: `- **Experience**: 4 years in digital and product design.
- **Today**: Senior UX/UI Product Designer at mc2i.
- **Already led**: framing an AI-augmented UX team, end-to-end projects.
- **Next**: growing into a design lead role.`,
      },
    },
  'failure': {
      fr: {
        standard: `### Ce qui s’est passé
Sur un projet, Anne-Sophie a voulu aller vite et loin : beaucoup de changements d’un coup. Les utilisateurs ont perdu leurs repères. La nouvelle solution, pourtant meilleure, a été moins adoptée, et son impact a été plus faible que prévu.

### Ce qu’elle en a retenu
- **Embarquer les utilisateurs** dès le début, et à chaque étape.
- **Avancer par étapes** : changer moins à la fois, observer l’adoption, puis aller plus loin.
- **Penser l’adoption autant que la conception** : une solution réussit quand ses utilisateurs l’adoptent, pas seulement quand elle est bien conçue.`,
        express: `- **L’échec** : trop de changements d’un coup, des utilisateurs perdus, une adoption et un impact plus faibles que prévu.
- **La leçon** : embarquer les utilisateurs à chaque étape et avancer par étapes.
- **Aujourd’hui** : elle pense l’adoption autant que la conception.`,
      },
      en: {
        standard: `### What happened
On one project, Anne-Sophie wanted to go fast and far: many changes at once. Users lost their bearings. The new solution, although better, was less adopted, and its impact was lower than expected.

### What she took from it
- **Bring users along** from the start, and at every step.
- **Move in steps**: change less at a time, watch adoption, then go further.
- **Think about adoption as much as design**: a solution succeeds when its users adopt it, not only when it is well designed.`,
        express: `- **The failure**: too many changes at once, users lost, lower adoption and impact than expected.
- **The lesson**: bring users along at every step and move in steps.
- **Today**: she thinks about adoption as much as design.`,
      },
    },
  'weaknesses': {
      fr: {
        standard: `Deux points sur lesquels Anne-Sophie progresse, et ce qu’elle fait pour avancer.

### Savoir dire non
Face à de nombreuses demandes, le réflexe est de tout accepter. Elle apprend à prioriser avec le PO, selon la valeur pour les utilisateurs, et à refuser ce qui n’en apporte pas assez.

### Ralentir pour embarquer
Son envie d’avancer vite peut aller plus vite que l’équipe ou les utilisateurs. Elle pose désormais des étapes, et vérifie que chacun suit avant d’aller plus loin.`,
        express: `- **Savoir dire non** : elle apprend à prioriser selon la valeur pour les utilisateurs, et à refuser le reste.
- **Ralentir pour embarquer** : elle pose des étapes et vérifie que l’équipe et les utilisateurs suivent.`,
      },
      en: {
        standard: `Two points Anne-Sophie is working on, and what she does to progress.

### Saying no
Faced with many requests, the reflex is to accept everything. She is learning to prioritise with the PO, based on value for users, and to turn down what does not bring enough of it.

### Slowing down to bring people along
Her drive to move fast can outpace the team or the users. She now sets steps, and checks that everyone is following before going further.`,
        express: `- **Saying no**: she is learning to prioritise by value for users, and to turn down the rest.
- **Slowing down to bring people along**: she sets steps and checks that the team and users are following.`,
      },
    },
  'vision': {
      fr: {
        standard: `Pour Anne-Sophie, le design s’applique partout, et c’est ce qui le rend stimulant.

- **L’inspiration est partout** : un objet, un lieu, un service du quotidien peuvent nourrir un écran.
- **Tout est améliorable** : il y a toujours une façon de faire plus simple, et toujours de la place pour innover.
- **Le but** : un usage plus facile pour tous, plus accessible et plus responsable.

C’est ce qui l’a menée au Product Design : un métier qui réunit créativité, technique et impact concret sur le quotidien des gens.`,
        express: `- **Partout** : le design s’applique partout, et l’inspiration aussi.
- **Toujours améliorable** : il y a toujours plus simple, et de la place pour innover.
- **Le but** : un usage plus facile pour tous, plus accessible et plus responsable.`,
      },
      en: {
        standard: `For Anne-Sophie, design applies everywhere, and that is what makes it stimulating.

- **Inspiration is everywhere**: an object, a place or an everyday service can feed a screen.
- **Everything can be improved**: there is always a simpler way, and always room to innovate.
- **The goal**: easier use for everyone, more accessible and more responsible.

That is what led her to Product Design: a job that brings together creativity, technique and a concrete impact on people’s daily lives.`,
        express: `- **Everywhere**: design applies everywhere, and so does inspiration.
- **Always improvable**: there is always a simpler way, and room to innovate.
- **The goal**: easier use for everyone, more accessible and more responsible.`,
      },
    },
  'portfoliobuild': {
      fr: {
        standard: `Anne-Sophie a conçu ce portfolio et l’a construit en *vibecoding* avec Claude Code. Elle définit l’expérience, les contenus et le Design System ; l’IA écrit le code sous sa direction.

### Ce qu’il y a dessous
- **React, TypeScript et Tailwind**, sans serveur : tout tourne dans votre navigateur.
- **Son propre Design System**, écrit comme un skill que l’IA applique à chaque modification.
- **Deux langues**, français et anglais, et un thème clair et un thème sombre.

### L’assistant, en toute transparence
Aucune IA ne répond en direct. Anne-Sophie a écrit chaque réponse à l’avance, en trois niveaux de lecture, et l’assistant choisit celle qui correspond le mieux à votre question à partir de ses mots-clés. Il ne peut donc rien inventer sur elle.

### Pourquoi ce format
Une interface de chat montre, en une seule expérience, ce qu’elle sait faire : concevoir un produit, l’outiller avec l’IA et le livrer.`,
        express: `- **Construit** en *vibecoding* avec Claude Code : elle conçoit, l’IA code sous sa direction.
- **Dessous** : React, TypeScript, Tailwind, sans serveur, avec son propre Design System écrit comme un skill.
- **L’assistant** : aucune IA en direct ; des réponses écrites à l’avance, choisies selon vos mots-clés.`,
      },
      en: {
        standard: `Anne-Sophie designed this portfolio and built it through *vibecoding* with Claude Code. She defines the experience, the content and the Design System; the AI writes the code under her direction.

### Under the hood
- **React, TypeScript and Tailwind**, with no server: everything runs in your browser.
- **Its own Design System**, written as a skill the AI applies to every change.
- **Two languages**, French and English, and a light and a dark theme.

### The assistant, transparently
No AI answers live. Anne-Sophie wrote every answer in advance, at three reading levels, and the assistant picks the one that best matches your question from its keywords. So it cannot make anything up about her.

### Why this format
A chat interface shows, in a single experience, what she can do: design a product, equip it with AI and ship it.`,
        express: `- **Built** through *vibecoding* with Claude Code: she designs, the AI codes under her direction.
- **Under the hood**: React, TypeScript, Tailwind, no server, with its own Design System written as a skill.
- **The assistant**: no live AI; answers written in advance, picked from your keywords.`,
      },
    },
  'proudest': {
      fr: {
        standard: `Le projet dont Anne-Sophie est la plus fière : **l’intégration d’un workspace IA chez une grande banque d’investissement**.

### D’un hackathon à un vrai projet
Tout part d’un hackathon. L’idée devient un vrai projet, qui évolue beaucoup, et elle influence la création d’une équipe IA de ==40 personnes==.

### Ce qui a convaincu
La direction du programme a été convaincue par :
- **un travail collaboratif** entre UX/UI, développeurs et PO ;
- **une UX qui rend intuitif** un outil nouveau pour ses utilisateurs ;
- **une UI convaincante** ;
- **des fonctionnalités** qui apportent une vraie valeur.`,
        express: `- **Le projet** : l’intégration d’un workspace IA chez une grande banque d’investissement.
- **Le parcours** : d’un hackathon à un vrai projet, qui influence la création d’une équipe IA de ==40 personnes==.
- **Ce qui a convaincu** : le travail collaboratif, une UX intuitive, une UI convaincante, des fonctionnalités utiles.`,
      },
      en: {
        standard: `The project Anne-Sophie is proudest of: **integrating an AI workspace at a major investment bank**.

### From a hackathon to a real project
It all starts with a hackathon. The idea becomes a real project, which evolves a lot, and it influences the creation of an AI team of ==40 people==.

### What won people over
Programme management was won over by:
- **collaborative work** between UX/UI, developers and POs;
- **a UX that makes a new tool intuitive** for its users;
- **a convincing UI**;
- **features** that bring real value.`,
        express: `- **The project**: integrating an AI workspace at a major investment bank.
- **The path**: from a hackathon to a real project, which influences the creation of an AI team of ==40 people==.
- **What won people over**: collaborative work, an intuitive UX, a convincing UI, useful features.`,
      },
    },
  'whyleave': {
      fr: {
        standard: `Le conseil lui a beaucoup apporté : plusieurs secteurs, des contextes très différents et une grande capacité d’adaptation. Aujourd’hui, elle veut **s’investir dans un seul produit sur la durée**.

- **Voir un produit grandir** : suivre ses évolutions, mesurer l’effet de ses choix dans le temps, et pas seulement livrer une mission.
- **Faire partie d’une équipe** : connaître ses collègues et les autres équipes, construire des relations de confiance, et se sentir pleinement partie prenante plutôt que de passage.`,
        express: `- **Ce que le conseil lui a apporté** : plusieurs secteurs et une grande capacité d’adaptation.
- **Ce qu’elle cherche** : s’investir dans un seul produit sur la durée et le voir grandir.
- **Et une équipe** : en faire pleinement partie, plutôt que d’être de passage.`,
      },
      en: {
        standard: `Consulting has given her a lot: several sectors, very different contexts and a strong ability to adapt. Today, she wants to **commit to a single product over the long term**.

- **Watching a product grow**: following how it evolves, measuring the effect of her choices over time, not just delivering an engagement.
- **Being part of a team**: knowing her colleagues and the other teams, building trust, and feeling fully involved rather than just passing through.`,
        express: `- **What consulting gave her**: several sectors and a strong ability to adapt.
- **What she is looking for**: committing to a single product over the long term and watching it grow.
- **And a team**: being fully part of it, rather than passing through.`,
      },
    },
  'future': {
      fr: {
        standard: `Dans 3 à 5 ans, Anne-Sophie se voit **lead design, au plus près du produit**.

- **Encadrer une équipe** : faire grandir des designers, transmettre ce qu’elle a appris, et continuer d’apprendre avec eux.
- **Continuer d’innover** : tester de nouvelles approches, notamment avec l’IA, et les adopter quand elles apportent une vraie valeur.
- **Garder le produit au centre** : le Design Ops l’intéresse, mais ce sont le produit et ses utilisateurs qui la motivent le plus.`,
        express: `- **Le rôle** : lead design, au plus près du produit.
- **Encadrer** : faire grandir une équipe, transmettre et continuer d’apprendre.
- **Innover** : de nouvelles approches, notamment avec l’IA.
- **Le produit d’abord** : le Design Ops l’intéresse, le produit la motive le plus.`,
      },
      en: {
        standard: `In 3 to 5 years, Anne-Sophie sees herself as a **design lead, close to the product**.

- **Leading a team**: helping designers grow, passing on what she has learned, and keeping on learning with them.
- **Keeping on innovating**: trying new approaches, especially with AI, and adopting them when they bring real value.
- **Keeping the product at the centre**: Design Ops interests her, but the product and its users are what motivate her most.`,
        express: `- **The role**: design lead, close to the product.
- **Leading**: helping a team grow, passing on and keeping on learning.
- **Innovating**: new approaches, especially with AI.
- **Product first**: Design Ops interests her, the product motivates her most.`,
      },
    },
  'environment': {
      fr: {
        standard: `Anne-Sophie donne le meilleur d’elle-même dans un environnement qui réunit trois choses.

- **Exigeant et bienveillant** : des défis à relever, dans une équipe où l’on peut proposer, se tromper et progresser.
- **Une communication ouverte** : des échanges directs et réguliers, entre designers comme avec le produit et la tech.
- **Le sentiment d’apprendre** : chaque projet doit lui apprendre quelque chose de nouveau.`,
        express: `- **Exigeant et bienveillant** : des défis, dans une équipe où l’on peut proposer et progresser.
- **Une communication ouverte** : des échanges directs et réguliers.
- **Le sentiment d’apprendre** : chaque projet lui apprend quelque chose.`,
      },
      en: {
        standard: `Anne-Sophie does her best work in an environment that brings together three things.

- **Demanding and supportive**: challenges to take on, in a team where people can suggest, make mistakes and improve.
- **Open communication**: direct and regular exchanges, between designers as well as with product and tech.
- **A sense of learning**: every project should teach her something new.`,
        express: `- **Demanding and supportive**: challenges, in a team where people can suggest and improve.
- **Open communication**: direct and regular exchanges.
- **A sense of learning**: every project teaches her something.`,
      },
    },
  'veille': {
      fr: {
        standard: `Anne-Sophie suit l’actualité du design et de l’IA de trois façons.

- **Des newsletters** spécialisées, pour repérer les tendances et les nouveaux outils.
- **Des vidéos d’actualité**, pour voir les outils en action.
- **Des side projects**, pour les tester par elle-même. Ce portfolio, et son Design System écrit comme un skill, en est un exemple.`,
        express: `- **Newsletters** : les tendances et les nouveaux outils.
- **Vidéos d’actualité** : les outils en action.
- **Side projects** : tester par elle-même, comme ce portfolio.`,
      },
      en: {
        standard: `Anne-Sophie keeps up with design and AI in three ways.

- **Specialised newsletters**, to spot trends and new tools.
- **News videos**, to see the tools in action.
- **Side projects**, to try them out herself. This portfolio, with its Design System written as a skill, is one example.`,
        express: `- **Newsletters**: trends and new tools.
- **News videos**: the tools in action.
- **Side projects**: trying things herself, like this portfolio.`,
      },
    },
  'success': {
      fr: {
        standard: `Pour Anne-Sophie, un design réussi se mesure chez ses utilisateurs, avec des indicateurs choisis selon le produit.

- **La satisfaction** : ce que disent les utilisateurs, en entretien, en test et après la mise en production.
- **L’adoption** : les utilisateurs s’approprient-ils vraiment la solution ? Une solution bien conçue mais peu adoptée n’a pas d’impact.
- **L’engagement et la conversion** : selon le produit, le taux d’engagement ou de conversion montre si le parcours remplit son rôle.
- **La fluidité** : moins de frictions, moins d’erreurs, des tâches réalisées plus facilement.`,
        express: `- **Satisfaction** : ce que disent les utilisateurs, avant et après la mise en production.
- **Adoption** : une solution peu adoptée n’a pas d’impact.
- **Engagement et conversion** : selon le produit.
- **Fluidité** : moins de frictions et d’erreurs.`,
      },
      en: {
        standard: `For Anne-Sophie, a successful design is measured with its users, through indicators chosen for the product.

- **Satisfaction**: what users say, in interviews, in testing and after release.
- **Adoption**: are users really taking ownership of the solution? A well-designed solution that is barely adopted has no impact.
- **Engagement and conversion**: depending on the product, the engagement or conversion rate shows whether the journey does its job.
- **Smoothness**: fewer frictions, fewer errors, tasks completed more easily.`,
        express: `- **Satisfaction**: what users say, before and after release.
- **Adoption**: a barely adopted solution has no impact.
- **Engagement and conversion**: depending on the product.
- **Smoothness**: fewer frictions and errors.`,
      },
    },
  'responsibleai': {
      fr: {
        standard: `Anne-Sophie applique sept règles quand elle travaille avec l’IA.

- **Des données fictives** : jamais de données réelles ni confidentielles dans les outils d’IA.
- **Une vérification humaine** : l’IA propose, le designer vérifie et décide.
- **Des prompts précis** : bien cadrés dès le départ, ils limitent les allers-retours et les générations inutiles.
- **La sobriété** : utiliser l’IA quand elle apporte une vraie valeur, pas par réflexe.
- **Des règles écrites** : encadrer l’IA par un Design System et des skills, plutôt que de la laisser improviser.
- **L’accessibilité vérifiée** : contrôler que ce que l’IA génère respecte les contrastes et le RGAA, car elle ne le garantit pas seule.
- **Les biais** : relire les textes, personas et images générés pour éviter les stéréotypes.

Ce cadre rejoint sa certification Numérique Responsable.`,
        express: `- **Données fictives** : jamais de données réelles ni confidentielles.
- **Vérification humaine** : l’IA propose, le designer décide.
- **Prompts précis** : moins d’allers-retours et de générations inutiles.
- **Sobriété** : l’IA quand elle apporte une vraie valeur.
- **Règles écrites** : un Design System et des skills pour encadrer l’IA.
- **Accessibilité et biais** : contrastes, RGAA et stéréotypes vérifiés.`,
      },
      en: {
        standard: `Anne-Sophie applies seven rules when working with AI.

- **Fictional data**: never real or confidential data in AI tools.
- **Human review**: the AI suggests, the designer checks and decides.
- **Precise prompts**: well framed from the start, they limit back-and-forth and unnecessary generations.
- **Restraint**: using AI when it brings real value, not by reflex.
- **Written rules**: framing the AI with a Design System and skills, rather than letting it improvise.
- **Checked accessibility**: making sure what the AI generates meets contrast and RGAA requirements, because it does not guarantee this on its own.
- **Bias**: reviewing generated texts, personas and images to avoid stereotypes.

This approach echoes her Responsible Digital certification.`,
        express: `- **Fictional data**: never real or confidential data.
- **Human review**: the AI suggests, the designer decides.
- **Precise prompts**: less back-and-forth and fewer unnecessary generations.
- **Restraint**: AI when it brings real value.
- **Written rules**: a Design System and skills to frame the AI.
- **Accessibility and bias**: contrast, RGAA and stereotypes checked.`,
      },
    },
  'confidential': {
      fr: {
        standard: `Une partie de son travail en mission est confidentielle. Ce qu’elle peut montrer, et sous quelle forme, dépend de chaque projet.

Le plus simple est de lui écrire : elle vous dira ce qu’elle peut présenter, et vous trouverez ensemble le format le plus adapté à votre recrutement.`,
        express: `- **Confidentiel** : une partie de son travail en mission ne peut pas être montrée telle quelle.
- **Selon le projet** : ce qu’elle peut présenter varie.
- **Le plus simple** : lui écrire pour en parler.`,
      },
      en: {
        standard: `Part of her work on engagements is confidential. What she can show, and in what form, depends on each project.

The simplest way is to write to her: she will tell you what she can present, and together you will find the format that best suits your hiring process.`,
        express: `- **Confidential**: part of her engagement work cannot be shown as is.
- **Depending on the project**: what she can present varies.
- **The simplest way**: write to her to discuss it.`,
      },
    },
};
