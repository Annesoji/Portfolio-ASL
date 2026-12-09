import{c as e}from"./index-DID-G-3j.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=e("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),n=`---
name: asl-design-system
description: Design System du portfolio d’Anne-Sophie Leroy — couleurs par tokens, surfaces neutres et unies, ombre réservée, sens des couleurs, structure des composants (boutons, tags, cartes, menus), hiérarchie des actions, mise en page et typographie sans majuscules. À utiliser dès qu’on crée ou modifie un composant, un écran, un style, une couleur ou un bouton dans ce projet, même si la demande ne parle pas de « design system » (par exemple « ajoute une carte », « rends ce bloc plus visible », « crée une bannière »). Demandes en anglais aussi, comme « add a card », « button style », « dark mode » ou « accessible colour ». Pas pour écrire ou corriger le texte des réponses de l’assistant (src/data/knowledgeBase.ts, kbAnswers.ts).
---

# Design System du portfolio ASL

Ce portfolio a une direction précise : sobre, lisible, avec la couleur réservée à ce qui compte.
Ton rôle est de construire des écrans qui s’y fondent, pas de les rendre « plus beaux » à ta façon.
En cas de doute sur la manière de faire, fais plus simple. S’il te manque une valeur ou un nom, demande : voir « Quand une décision manque ».

## Avant d’écrire du code

Le système est rangé en trois fichiers, du plus général au plus précis. Ouvre ceux dont tu as besoin :

| Tu veux… | Lis |
|---|---|
| Créer ou modifier un composant (bouton, tag, carte, menu…) | \`references/composants.md\` : chaque composant y est décrit (exemple, anatomie, états). Suis sa structure plutôt que d’en inventer une. |
| Choisir une couleur, une taille de texte, un arrondi, une icône | \`references/styles.md\`. La source de vérité des valeurs reste \`src/index.css\`. |
| Composer un écran, écrire un libellé, vérifier l’accessibilité | \`references/fondations.md\` |

Ces trois fichiers sont aussi la source de la page « Design System » du portfolio : une règle changée ici change la page.

## Les quatre règles non négociables

Ce sont celles dont l’oubli se voit tout de suite à l’écran.

### 1. Aucune couleur écrite en dur

Toute couleur passe par un token (\`bg-accent\`, \`text-ink\`, \`border-line\`, \`var(--ai)\`…). Jamais de \`#640017\`, de \`rgb(...)\` ni de couleur Tailwind standard (\`bg-red-500\`, \`text-gray-600\`, \`text-white\`).

Pourquoi : les tokens changent de valeur selon le thème. Une couleur en dur reste figée, donc l’écran casse en mode sombre, et elle sort de la palette sans que personne le remarque.

Conséquence : n’utilise pas le préfixe \`dark:\` de Tailwind. Le thème est porté par \`data-theme\` sur \`<html>\` ; avec des tokens, les deux thèmes fonctionnent sans rien écrire de plus.

- Oui : \`className="bg-accent text-accent-fg"\`
- Non : \`className="bg-[#640017] text-white"\`

### 2. Des surfaces neutres et unies

Un fond est une couleur pleine et neutre : \`bg-bg\`, \`bg-elevated\` ou \`bg-sidebar\`. Aucune texture : pas de motif, pas de dégradé décoratif, pas de forme décorative, et pas de grande surface colorée (un bandeau olive, une carte bordeaux).

La couleur vit dans les petits éléments qui portent une action ou une information : boutons, tags, pastilles d’icône, et les calques décalés sous les cartes.

Pourquoi : les effets et les motifs de fond (quadrillage, points, croix) ont été essayés puis retirés, parce qu’ils gênaient la lecture ou chargeaient la page sans rien apporter. Et une grande surface colorée écrase tout ce qui l’entoure. Pour qu’un bloc ressorte, joue sur la taille du texte, l’espace et une seule action colorée : voir \`references/fondations.md\`, « Mise en page ».

- Oui : \`className="rounded-3xl border border-line bg-elevated p-5"\` avec un \`btn-primary\` à l’intérieur
- Non : \`className="bg-olive text-olive-fg"\` sur toute la largeur

### 3. Le relief est un calque plein, jamais une ombre floue

Aucune ombre floue. Le relief vient d’un calque plein décalé, entouré du contour adouci (\`--outline\`, 1,5 px), comme les fenêtres d’un vieil ordinateur. Il existe en trois intensités, et chacune a sa place :

- **Double calque** : seulement les cartes de l’écran d’accueil (\`.card-window\`).
- **Simple calque** : les cartes dans les réponses et les pages (posé automatiquement par \`.app-page\`).
- **Socle** : ce qui se clique, posé dessous : boutons (\`btn-primary\`, \`btn-secondary\`), zone de saisie (\`.prompt-bar\`), relances et ancres. Le socle s’enfonce au clic.

Un tag, un menu ou une image n’ont ni calque ni socle : ils se détachent par un aplat et un contour.

Pourquoi : le calque donne au portfolio sa signature rétro sans flouter ni salir l’écran. Doser les trois intensités garde la hiérarchie : l’accueil attire, les réponses se lisent, les actions se cliquent.

### 4. Une couleur, un seul sens

| Couleur | Sens | Tokens |
|---|---|---|
| Olive plein | Action principale | \`olive\`, \`olive-fg\` |
| Olive pâle | Élément positif (tag, pastille) | \`olive-tint\`, \`olive-text\` |
| Bordeaux | Action secondaire en bouton-icône, numéro d’étape, pastille d’icône, lien, titre d’une réponse, calque de carte, socle d’un bouton à pastille bordeaux | \`accent\`, \`accent-fg\`, \`accent-text\`, \`accent-tint\`, \`--title-accent\` |
| Turquoise | Ce qui vient de l’IA, et seulement ça : jamais en décoration (calque, socle, bulle, fond) | \`--ai\`, \`--ai-text\`, \`--ai-tint\` |
| Orange | Point de friction, alerte | \`--warn-text\`, \`--warn-tint\` |
| Vermillon | Ponctuation et petits éléments : puce, curseur, petite flèche, bouton d’envoi, calque de carte. Jamais un texte, jamais une grande surface | \`vermillion\` |

L’olive existe en deux intensités, et la différence compte : plein pour un bouton, pâle pour une information. Un tag n’est jamais en olive plein, un bouton jamais en olive pâle : un bouton qui n’est pas l’action principale reste neutre (contour ou \`bg-surface-2\`).

Ne détourne pas une couleur parce qu’elle « irait bien ». Si aucun sens ne correspond, reste neutre : \`text-ink\`, \`text-muted\`, \`border-line\`. Les chiffres, en particulier, restent neutres.

Pourquoi : dès qu’une couleur a deux sens, le lecteur ne peut plus s’y fier.

## Quand la demande contredit une règle

Il arrive qu’on te demande explicitement ce qu’une règle interdit (« mets un dégradé », « ajoute une ombre pour que ça ressorte »). La personne veut un résultat — que le bloc se voie — pas forcément ce moyen-là.

Construis la version conforme qui atteint le même but, puis dis clairement ce que tu n’as pas fait et pourquoi, et propose de le faire quand même si elle y tient. Ne l’ajoute pas en silence, et ne refuse pas sans rien livrer.

## Quand une décision manque

Tu ne décides jamais à la place d’Anne-Sophie. Si une valeur, un nom ou une règle n’existe pas dans le système, demande avant de l’écrire.

Cela couvre :

- une couleur, une taille, un arrondi ou un espacement, même dérivé d’une valeur existante : une teinte plus claire d’un token reste une décision ;
- une variante, un état ou une forme qui n’existe pas encore ;
- un nom de token ou de composant.

Assembler un nouveau composant avec les briques et les tokens qui existent déjà (pilule, carte, pastille) n’est pas une décision : construis-le, puis dis-le en livrant, comme le prévoit \`references/composants.md\`.

Pour demander : dis ce qui manque et pourquoi tu en as besoin maintenant. Propose 2 ou 3 options, chacune avec son avantage en une ligne, et recommandes-en une. Attends une réponse explicite : un accord donné sur autre chose ne compte pas.

Tu peux agir sans demander quand tu appliques une décision déjà prise, exactement comme elle est écrite. Si tu trouves une valeur qui ne vient pas du système : dans le code que tu viens d’écrire, corrige-la ; dans le code qui existait avant toi, signale-la et propose un correctif, sans la changer en silence.

Pourquoi : une valeur inventée passe inaperçue à la relecture, puis elle est copiée ailleurs. Le système dérive sans que personne l’ait décidé.

## Composer l’écran

Un écran peut respecter les quatre règles et rester raté : des éléments qui se chevauchent, des traits qui ne séparent rien. Avant de créer ou de réorganiser un bloc, lis « Mise en page » dans \`references/fondations.md\`.

À retenir même sans l’ouvrir : **aucun texte n’est tout en majuscules**, ni bouton, ni tag, ni libellé (pas de classe \`uppercase\`), et **dans un bouton, l’icône est à droite du libellé**.

## Avant de livrer

Lance d’abord le script de vérification sur les fichiers que tu as créés ou modifiés :

\`\`\`bash
node .claude/skills/asl-design-system/scripts/check.mjs src/components/MonComposant.tsx
\`\`\`

Sans argument, il vérifie tout \`src/\`. Il signale deux niveaux :

- \`✗\` une erreur : une règle est enfreinte (couleur en dur, dégradé, ombre non prévue, texte en majuscules), corrige avant de livrer ;
- \`?\` à vérifier : le script ne peut pas trancher seul (une ombre, une surface colorée). Regarde si l’usage est légitime.

Le script ne voit pas tout. Il ne juge ni le sens d’une couleur (règle 4), ni la structure d’un composant (icône à droite, carte de suggestion), ni la composition : un texte qui en recouvre un autre lui échappe. Ces points restent les tiens.

Avant de rendre le composant, vérifie aussi à la main :

- aucun texte écrit en dur dans le composant : tout passe par \`i18n.ts\`, en français et en anglais ;
- chaque couleur a le sens prévu par son tableau (règle 4) ;
- l’icône est à droite du libellé, et un bouton à icône seule porte un \`aria-label\` ;
- le composant est juste dans les deux thèmes, à 375 px comme à 1280 px.

Si tu as changé une couleur dans \`src/index.css\`, lance aussi \`npm run check:a11y\` : il recalcule les contrastes dans les deux thèmes et bloque sous le seuil AA.

Si tu dois t’écarter d’une règle, écris la raison juste au-dessus de la ligne, puis dis-le clairement dans ta réponse :

\`\`\`tsx
{/* ds-ignore: le prototype est toujours clair, son support reste blanc */}
\`\`\`

Un écart signalé vaut mieux qu’un écart caché.
`,t=`# Composants

Tous les composants du portfolio, rangés par fonction. Chaque composant suit la même trame : quand l’utiliser, exemple, anatomie, états, à faire, à éviter. Réutilise ce qui existe avant de créer ; si tu as besoin d’un composant qui n’est pas ici, construis-le avec les mêmes briques (pilule, carte, pastille) et dis-le en livrant.

Classes prêtes à l’emploi, définies dans \`src/index.css\` :

| Classe | Ce que c’est |
|---|---|
| \`btn-primary\` | Bouton plein vert olive, sur un socle plein |
| \`btn-secondary\` | Bouton en contour, sur un socle olive (bordeaux avec \`btn-socle-accent\`) |
| \`icon-btn\` | Bouton rond bordeaux pâle contenant une seule icône |
| \`icon-chip\` | Petite pastille ronde placée dans un bouton |
| \`tag\` | Tag : pilule d’information, à une seule taille ; on y ajoute les classes de couleur |
| \`eyebrow\` | Petit libellé (titre de section, étiquette) |
| \`caption\` | Légende en italique |
| \`t-all\` | Transition standard, sur tout élément qui change au survol |
| \`rise\` | Apparition douce d’un bloc |

Fichiers à réutiliser tels quels : \`Markdown.tsx\` (réponses, tableaux), \`Avatar.tsx\`, \`SectionNav.tsx\`, \`FlowBoard.tsx\`, \`CaseVisuals.tsx\` (cartes de chiffres et de principes), \`PromptInput.tsx\`, \`TopBar.tsx\`, \`Sidebar.tsx\`, tous dans \`src/components/\`.

## Actions

### Boutons

Un bouton déclenche une action. Son aspect dit son importance.

#### Variantes

<!-- exemple: buttons -->

| Variante | Classe | Quand |
|---|---|---|
| Principal | \`btn-primary\` | L’action principale. Une seule par zone. |
| Contour | \`btn-secondary\` | Une action voisine, moins importante. |

Tous les boutons sont des pilules. Le libellé est en casse normale, 13,5 px, semi-gras : c’est dans les classes, ne le réécris pas.

#### Anatomie

1. Conteneur en pilule
2. Libellé, en casse normale
3. Icône facultative, toujours à droite du libellé

\`\`\`tsx
<button className="btn-primary">Me contacter <Mail size={16} aria-hidden /></button>
\`\`\`

#### Pleine largeur avec pastille

<!-- exemple: buttons-wide -->

Dans une colonne étroite, le bouton prend toute la largeur : libellé à gauche, icône dans une pastille \`icon-chip\` à droite. La pastille inverse les couleurs du bouton.

Deux boutons en contour sont le même composant, même si leur pastille n’a pas la même couleur : « Nouvelle conversation » (pastille olive) et « Voir le CV » (pastille bordeaux) partent tous deux de \`btn-secondary\`. Seules la couleur de la pastille et celle du socle changent : le socle prend toujours la couleur de la pastille (olive par défaut, \`btn-socle-accent\` pour une pastille bordeaux). Ne réécris jamais les classes d’un bouton à la main : il perdrait les états communs, à commencer par le survol.

\`\`\`tsx
<button className="btn-primary w-full !justify-between !py-2 !pl-4 !pr-2">
  Contacter par email
  <span className="icon-chip bg-olive-fg text-olive"><Mail size={13} aria-hidden /></span>
</button>
\`\`\`

#### États

<!-- exemple: buttons-states -->

- Survol : un changement léger, jamais une inversion de couleur. Le bouton plein s’éclaircit (\`hover:opacity-90\`) ; le bouton en contour reçoit un voile neutre (\`hover:bg-surface-2\`), son texte et son trait ne changent pas.
- Appui : \`active:scale-[0.98]\`.
- Désactivé : \`disabled:opacity-40 disabled:cursor-not-allowed\`.
- Pressé : le bouton descend sur son socle (géré par \`btn-primary\` et \`btn-secondary\`).
- Après une action réussie : le libellé et l’icône changent (« Copié » et une coche), sans changer de couleur.

#### À faire

- Un plein et un contour quand deux boutons se suivent.

#### À éviter

- Deux boutons pleins voisins.
- Un bouton plein bordeaux avec du texte.
- L’icône à gauche du libellé.
- Un bouton dont les classes sont réécrites à la main au lieu de partir de \`btn-primary\` ou \`btn-secondary\`.

### Boutons-icônes

Une action secondaire ou d’appoint, portée par une seule icône.

#### Variantes

<!-- exemple: iconbuttons -->

| Variante | Aspect | Quand |
|---|---|---|
| Standard | \`icon-btn\` : rond bordeaux pâle | Fermer, ouvrir le menu, replier |
| Envoi | Rond vermillon \`bg-[var(--send-bg)] text-[var(--send-fg)]\`, à contour, identique dans les deux thèmes | Uniquement l’envoi du message |
| Stop | Rond \`bg-ink text-bg\` | Pendant une réponse |
| Contact | \`btn-secondary !h-11 !w-11 !p-0\` : rond à contour, sur son socle, 44 px | À côté d’une action principale à laquelle il offre une alternative, avec une icône universelle (l’email) et un libellé au survol (\`title\`) |

#### Accessibilité

- Chaque bouton-icône porte un \`aria-label\`.

### Sélecteur segmenté

Deux ou trois options exclusives, visibles en permanence : langue, thème, avant / après.

#### Variantes

<!-- exemple: segmented -->

| Variante | Quand | Exemple |
|---|---|---|
| Sans icône | Les options sont des sigles ou des mots très courts | Langue : FR / EN |
| Avec icône | Une icône aide à reconnaître l’option ; elle est à droite du libellé, en vermillon | Thème : Light + soleil, Dark + lune |

Les deux versions existent et s’utilisent ensemble : dans le menu latéral, le sélecteur de langue (sans icône) et le sélecteur de thème (avec icône) sont côte à côte, à largeur égale. Ne remplace pas l’une par l’autre, et n’écris pas « Français / English » en toutes lettres : la langue s’affiche en sigles.

L’option choisie est pleine, en neutre foncé (\`bg-ink text-bg\`) : ce n’est pas une couleur d’action. Les autres sont en \`text-muted\`.

\`\`\`tsx
{/* Sans icône : la langue */}
<div role="group" aria-label="Langue" className="flex flex-1 rounded-full border border-line p-0.5">
  <button aria-pressed className="t-all flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-2 py-1.5 text-xs font-semibold text-bg">FR</button>
  <button aria-pressed={false} className="t-all flex flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-semibold text-muted hover:text-ink">EN</button>
</div>

{/* Avec icône : le thème */}
<div role="group" aria-label="Thème" className="flex flex-1 rounded-full border border-line p-0.5">
  <button aria-pressed className="t-all flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-2 py-1.5 text-xs font-semibold text-bg">
    Light <Sun size={12} className="text-vermillion" aria-hidden />
  </button>
  <button aria-pressed={false} className="t-all flex flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-semibold text-muted hover:text-ink">
    Dark <Moon size={12} className="text-vermillion" aria-hidden />
  </button>
</div>
\`\`\`

#### À éviter

- Plus de trois options : utilise un menu déroulant.

#### Accessibilité

- Chaque option porte \`aria-pressed\`.

### Puces cliquables

Une petite pilule qui lance quelque chose : une question de relance.

#### Exemple

<!-- exemple: chips -->

\`\`\`tsx
<button className="t-all inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-sm text-ink hover:border-rule hover:bg-surface-2">
  Question de relance <ArrowUpRight size={14} className="shrink-0 text-vermillion" aria-hidden />
</button>
\`\`\`

#### Anatomie

1. Pilule en contour, fond neutre
2. Libellé en casse normale
3. Petite flèche à droite

#### À éviter

- Un fond coloré au repos : ce n’est pas une action principale.
- Une inversion de couleur au survol : comme un bouton en contour, une puce reçoit un voile neutre (\`hover:bg-surface-2\`).

## Communication

### Tags

Un tag informe, il ne se clique pas.

#### Variantes

<!-- exemple: tags -->

| Sens | Classes |
|---|---|
| Élément positif, résultat | \`bg-olive-tint text-olive-text\` |
| Ce que fait l’IA | \`bg-[var(--ai-tint)] text-[var(--ai-text)]\` |
| Friction, point de douleur | \`bg-[var(--warn-tint)] text-[var(--warn-text)]\` |
| Information neutre | \`border border-rule text-ink\`, sans fond |
| Neutre secondaire (un acteur comme le système) | \`bg-surface-2 text-ink\` |
| Neutre en retrait (ce qui se passe hors de l’outil) | \`border border-line text-muted\` |

\`\`\`tsx
<span className="tag bg-olive-tint text-olive-text">Résultat</span>
\`\`\`

Tous les tags ont la même taille : pars toujours de la classe \`tag\` (12 px, medium) et ajoute seulement la couleur. N’écris pas une taille ou un espacement à la main.

Dans une réponse, un chiffre d’impact s’écrit \`==chiffre==\` et devient un tag olive pâle. C’est la seule exception de taille : il suit le texte qui l’entoure.

#### Anatomie

1. Pilule pleine pâle, ou contour pour le neutre
2. Icône facultative (12 px), devant le texte
3. Texte en casse normale, de la même teinte

#### À éviter

- Un tag en capitales : il se lirait comme un bouton.
- Un tag en olive plein.

### Pastilles

Un rond qui porte une icône ou un numéro.

#### Variantes

<!-- exemple: badges -->

| Usage | Taille | Classes |
|---|---|---|
| Icône de sujet | 28 à 32 px | \`bg-accent-tint text-accent-text\` |
| Numéro d’étape | 28 à 32 px | \`bg-accent text-accent-fg\` |
| Icône dans un bouton | 24 px | \`icon-chip\`, couleurs inversées du bouton |
| Puce de liste | 6 px | \`bg-vermillion\` |

### Messages

La conversation : la question dans une bulle, la réponse sur la page.

#### Exemple

<!-- exemple: messages -->

#### Anatomie

1. Bulle de la question, à droite : \`rounded-3xl rounded-br-md bg-bubble text-bubble-fg\`
2. Avatar (\`Avatar.tsx\`), masqué sur mobile. La figurine détourée, devant un carré arrondi clair (\`--avatar-bg\`) : la tête dépasse du carré par le haut, et le buste est coupé net au bas du carré, sans contour, sans fondu ni ombre. À côté des réponses, l’avatar porte le badge IA (\`<Avatar ai />\`) : une pastille turquoise à étincelles, la même que la pastille IA des cartes d’accueil (\`--chip-2\`), pour dire que c’est l’assistant qui parle, pas Anne-Sophie. Dans la barre latérale, jamais de badge : là, c’est elle. Aucun conteneur ne doit la couper.
3. Nom de l’assistant et modèle
4. Réponse, sans bulle
5. Boutons d’action, puis puces de relance

#### États

- En attente : trois carrés aux couleurs de la palette qui sautent (\`thinking-dot\`), et l’avatar qui se penche doucement.
- En cours : un curseur (\`caret\`) après le dernier mot.
- Interrompue : un tag neutre le signale.

## Contenants

### Cartes

Une carte regroupe un contenu : coin arrondi, contour adouci, fond neutre. Dans la page, elle repose sur un simple calque de couleur, posé automatiquement : tu n’as rien à ajouter. Seules les cartes d’accueil (\`card-window\`) ont un double calque.

\`\`\`tsx
<div className="rounded-3xl border border-line bg-elevated p-5">…</div>
\`\`\`

Dans une réponse, les petites cartes d’une grille utilisent \`rounded-2xl\` et \`p-4\`. Une carte dans une carte prend \`bg-bg\` pour se détacher.

#### Carte de suggestion

<!-- exemple: card-suggestion -->

Une carte cliquable qui propose une question. Sa structure est fixe, ne la réinvente pas. Toute la carte est cliquable : la flèche montre qu’elle s’ouvre, elle n’est pas un second bouton. Les cartes se rangent sur deux colonnes ; une carte seule sur sa dernière ligne prend toute la largeur (\`sm:col-span-2\`).

\`\`\`tsx
<button className="card-window t-all group flex flex-col text-left">
  <span className="card-window-bar flex items-center gap-3">
    <span className="card-window-chip flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
      <UserRound size={15} aria-hidden />
    </span>
    <span className="eyebrow flex-1 font-bold text-ink">Titre</span>
    <ArrowUpRight size={15} className="t-all shrink-0 text-muted group-hover:text-ink" aria-hidden />
  </span>
  <span className="card-window-body text-[14.5px] font-light leading-relaxed text-ink">Texte de la carte</span>
</button>
\`\`\`

#### Anatomie

1. Icône de sujet dans une pastille, à gauche
2. Titre, sur la même ligne
3. Flèche en haut à droite, sans fond ni contour
4. Texte, en dessous, sur toute la largeur

#### Carte numérotée

<!-- exemple: card-numbered -->

Pour des principes ou des étapes qui se suivent : pastille de numéro à gauche, titre semi-gras et une ligne de texte.

#### Carte d’appel à l’action

<!-- exemple: card-cta -->

Un titre et une phrase à gauche, un seul \`btn-primary\` à droite ; sur mobile le bouton passe dessous.

#### À éviter

- Une carte colorée, ou une ombre floue.
- Un double calque ailleurs que sur l’accueil.
- Un numéro sur des cartes sans ordre entre elles.
- Un bouton plein dans une carte de suggestion.

### Tableau

Pour comparer des éléments selon les mêmes critères.

#### Exemple

<!-- exemple: table -->

Un tableau s’écrit toujours en Markdown dans la réponse : \`src/components/Markdown.tsx\` le met en forme (en-tête en petit libellé, filets fins, un nom de code jamais coupé ; jusqu’à trois colonnes il s’adapte à l’écran, au-delà ou si un nom de code est trop long, il défile horizontalement, et la mention « Faites défiler » l’indique jusqu’à la fin du tableau). Ne le construis pas à la main.

## Navigation

### Menu latéral

L’identité, les projets et les accès rapides, toujours au même endroit.

#### Exemple

<!-- exemple: sidemenu -->

Le bouton qui replie ou ouvre le menu fait partie du composant : un menu latéral sans ce bouton est incomplet.

#### Anatomie

1. Bouton de repli : un \`icon-btn\` au début de la barre du haut, à gauche du titre
2. Identité : avatar, nom, métier
3. Bouton « Nouvelle conversation », neutre
4. Deux dossiers repliables, « Projets professionnels » puis « Projets personnels ». Chacun a un titre (icône de dossier, nom, nombre de projets, chevron à droite) et ses projets numérotés dans leur ordre de présentation, avec leur année et leur contexte. Un seul dossier est ouvert à la fois : les projets professionnels par défaut ; le dossier du projet affiché s’ouvre de lui-même, et reste repliable à la main
5. Accès rapides : sur une ligne, la prise de rendez-vous en \`btn-primary\` et l’email en bouton-icône de contact ; dessous, le CV en \`btn-secondary\`. Le rendez-vous ouvre le calendrier Cal.com par-dessus le portfolio (\`src/lib/booking.ts\`), aux couleurs du thème ; son script ne se charge qu’au premier clic. Sur mobile, où la barre latérale est repliée, le rendez-vous reste visible en bouton flottant rond (\`btn-primary fab-booking\`), en bas à droite, au-dessus de la zone de question.
6. Réglages : deux sélecteurs segmentés côte à côte, la langue (FR / EN, sans icône) et le thème (Light / Dark, avec icône). Toujours les deux.

#### Comportement

- Sur ordinateur (à partir de 768 px) : visible par défaut, à largeur fixe. Le bouton de repli le masque et le contenu prend toute la largeur ; un second clic le rouvre.
- Sur petit écran : fermé par défaut. Le même bouton, au même endroit, l’ouvre en tiroir qui glisse depuis la gauche. Le tiroir ne couvre jamais tout l’écran (\`w-[304px] max-w-[88vw]\`), avec un voile derrière lui ; il se ferme au clic sur le voile ou sur le bouton-icône de fermeture placé dans son en-tête.

#### Accessibilité

- Le bouton de repli porte un \`aria-label\` qui dit ce qu’il fait (ouvrir ou replier le menu).

#### À éviter

- Un menu plein écran : il fait perdre le contexte. Voir un bout de la page rappelle qu’on n’a pas changé d’écran.

### Ancres de section

Dans une longue réponse, passer d’une section à l’autre sans tout faire défiler. Utilise \`src/components/SectionNav.tsx\`.

#### Exemple

<!-- exemple: anchors -->

Les ancres sont numérotées, car les sections se suivent. La barre reste collée en haut de la conversation.

### Menu déroulant

Une liste d’options qui s’ouvre sous son déclencheur : le choix du modèle, les commandes.

#### Exemple

<!-- exemple: menu -->

#### Anatomie

1. Déclencheur : pilule neutre en contour (\`border border-line bg-elevated\`)
2. Chevron à droite, qui se retourne à l’ouverture
3. Panneau \`rounded-3xl border border-rule bg-elevated p-1.5\`, sans ombre
4. Option choisie : coche bordeaux à droite

#### Accessibilité

- Le déclencheur porte \`aria-haspopup="listbox"\` et \`aria-expanded\` ; l’option choisie porte \`aria-selected\`.
- Le menu se ferme au clic extérieur et à Échap.

### Onglets

Un document à lire (le CV, le Design System) s’ouvre comme une page à côté de la conversation, jamais par-dessus elle. Il a son onglet dans la barre du haut, que l’on referme avec sa croix. Plusieurs documents peuvent rester ouverts en même temps. Voir \`src/components/TopBar.tsx\`.

#### Exemple

<!-- exemple: tabs -->

#### Anatomie

1. Onglet de la conversation, avec son titre
2. Onglet du document, avec un libellé court
3. Croix de fermeture, dans l’onglet du document
4. Action du document à droite de la barre (télécharger), à la place du niveau de détail

#### Comportement

- L’onglet actif a un fond neutre (\`bg-surface-2 text-ink\`) ; l’autre est en \`text-muted\`.
- Cliquer sur l’onglet de la conversation y revient sans fermer le document ; la croix le ferme et revient à la conversation.
- Tant qu’un document est affiché, la zone de saisie est masquée.

#### À éviter

- Ouvrir un document dans une fenêtre par-dessus la page : le portfolio n’a pas de fenêtre modale.
- Mettre le prototype dans un onglet : conçu pour 1280 px de large, il s’ouvre en plein écran.
- Une fenêtre pour écrire un email : le bouton de contact ouvre directement la messagerie de la personne (\`mailto:\`).

#### Accessibilité

- Les onglets portent \`role="tab"\` et \`aria-selected\` ; la croix porte un \`aria-label\`.

## Saisie

### Zone de saisie

Le point d’entrée de la conversation : une barre en pilule posée sur un socle olive. Voir \`src/components/PromptInput.tsx\`.

#### Exemple

<!-- exemple: prompt -->

#### Anatomie

1. Conteneur \`prompt-bar rounded-[28px] border border-line bg-elevated\`
2. Bouton des commandes, neutre (\`bg-surface-2 text-ink\`)
3. Champ de texte, sans contour
4. Bouton d’envoi, rond vermillon plein

#### États

- Vide : l’envoi est désactivé.
- Focus : le contour du conteneur se renforce (\`focus-within:border-rule\`).
- Pendant une réponse : l’envoi devient Stop.

## Données

### Chiffres clés

Une tuile par chiffre : le chiffre en grand, ce qu’il mesure en dessous.

#### Exemple

<!-- exemple: figures -->

\`\`\`tsx
<ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
  <li className="min-w-0 rounded-2xl border border-line bg-elevated p-4">
    <span className="block font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-ink">40 000</span>
    <span className="mt-1.5 block text-xs font-light leading-snug text-muted">utilisateurs actifs</span>
  </li>
</ul>
\`\`\`

#### À faire

- Laisser le chiffre en neutre (\`text-ink\`) : sa taille suffit.

#### À éviter

- Colorer un chiffre.
- Deux chiffres sur la même ligne sans grille.

### Comparaison avant / après

Deux versions d’un même écran, superposées, avec une séparation que l’on fait glisser pour passer de l’une à l’autre.

#### Exemple

<!-- exemple: compare -->

#### Anatomie

1. Les deux images, cadrées de la même façon
2. Un tag « Avant » à gauche, un tag « Après » à droite
3. La séparation et sa poignée ronde, en neutre foncé
4. Une légende sous l’image

#### À faire

- Comparer deux écrans qui montrent la même chose : la même page, avant et après.

#### À éviter

- Colorer la poignée : elle se déplace, elle ne déclenche rien.
- Comparer deux écrans sans rapport : la séparation n’aurait plus de sens.

#### Accessibilité

- La séparation est un curseur (\`input type="range"\`) : elle se déplace au clavier et porte un \`aria-label\`.
- La légende dit en mots ce que montrent les deux images.

### Maquette défilante

Une maquette de page entière est trop haute pour être montrée d’un bloc. Elle s’affiche dans un cadre à hauteur fixe, que l’on fait défiler comme la vraie page.

#### Anatomie

1. Un cadre à hauteur fixe (\`h-[460px] overflow-y-auto\`), au contour fin
2. L’image entière à l’intérieur, à la largeur du cadre
3. Une légende sous le cadre
4. Pour un écran mobile : un cadre étroit, au format téléphone, à côté du cadre ordinateur

#### À éviter

- Réduire la maquette pour la faire tenir : elle deviendrait illisible.
- Un cadre sans légende : rien n’indiquerait qu’il se fait défiler.

#### Accessibilité

- Le cadre reçoit le focus (\`tabIndex={0}\`) et porte un \`aria-label\`, pour se faire défiler au clavier.

### Problème et réponse

Une décision de conception dans une étude de cas : le besoin de la cible, la réponse apportée, et les écrans qui la prouvent. Le lecteur lit la raison avant de voir l’écran.

#### Anatomie

1. Une carte (\`rounded-2xl border border-line bg-elevated\`)
2. En haut, deux colonnes : un tag neutre « Problème » et sa phrase, un tag vert pâle « Réponse » et sa phrase
3. En bas, sur fond \`bg-surface-2\`, un à trois écrans mobiles côte à côte, centrés (\`max-w-[180px]\`, \`rounded-xl border border-rule\`)
4. Une légende courte sous chaque écran

#### À faire

- Une seule décision par carte, et un titre de section au-dessus qui la nomme.
- Dire dans la réponse ce qui n’est pas maquetté, plutôt que de le laisser chercher.

#### À éviter

- Plus de trois écrans : ils deviennent illisibles.
- Un écran sans légende, ou une réponse qui ne se voit dans aucun écran.

### Parcours en étapes

Qui fait quoi, étape par étape, et où ça coince. Utilise \`src/components/FlowBoard.tsx\` avec des données, sur le modèle de \`src/data/covenantFlow.ts\`.

#### Exemple

<!-- exemple: flow -->

#### Anatomie

1. Étapes numérotées, reliées par un filet vertical
2. Petites cartes : une action par acteur
3. Tag d’acteur : seule l’IA est colorée, les autres acteurs sont neutres
4. Frictions en tags orange, sous l’étape concernée
5. Sélecteur avant / après s’il y a deux parcours
`,s='# Fondations\n\nCe qui vaut pour tout écran, quel que soit le composant : accessibilité, mise en page, contenu.\nCe fichier est aussi la source de la page « Design System » du portfolio : ce que tu lis ici est ce qui y est affiché.\n\n## Accessibilité\n\nTout doit pouvoir se lire, s’atteindre au clavier et s’annoncer, dans les deux thèmes.\n\n### Règles\n\n- Tout élément cliquable est un `<button>` ou un `<a>`, jamais un `<div>`.\n- Le focus au clavier reste visible : il est géré globalement, ne le retire pas. Un champ invisible (curseur avant/après) montre son focus sur la poignée ; la zone de saisie, sur toute la pilule.\n- Un état (sélectionné, ouvert) est aussi annoncé : `aria-pressed`, `aria-expanded`, `aria-current`.\n- Un bouton qui ne contient qu’une icône porte un `aria-label`. Une icône décorative porte `aria-hidden`.\n- Les animations se coupent quand la personne a demandé moins de mouvement : la réponse s’affiche alors d’un coup, et les défilements sont immédiats (`scrollBehavior()`).\n- Un lien qui ouvre un nouvel onglet le montre par une petite flèche vermillon après son texte, et l’annonce aux lecteurs d’écran (`NewTabHint`).\n- Une zone qui défile horizontalement s’atteint au clavier et le dit : `tabIndex`, `role="region"` et un `aria-label`.\n- Un lien d’évitement, « Aller au contenu », est le premier arrêt du clavier.\n- Ce qui est masqué sort du parcours clavier et des lecteurs d’écran (`inert`) : barre latérale repliée ou tiroir fermé. Un tiroir ou une fenêtre ouverts rendent le reste de la page inerte, se ferment avec Échap et rendent le focus au bouton qui les a ouverts.\n- Quand la vue change (CV, Design System, page suivante), le focus va sur son titre.\n- Chaque vue a un seul `h1`, et les niveaux de titres se suivent sans en sauter.\n- Ce qui arrive sans action de la personne s’annonce dans une zone `role="status"` (fin d’une réponse, réflexion de l’assistant). Le texte qui s’écrit mot à mot n’est pas lu mot à mot.\n- Un mot anglais dans l’interface française (« Hello », « Light », « Dark ») porte `lang="en"`.\n- Un menu de choix est un bouton qui ouvre une liste de boutons (`aria-expanded`, `aria-pressed`), navigable aux flèches. Une suggestion de saisie suit le modèle `combobox`.\n\n### Contrastes vérifiés\n\nTous les couples texte et fond utilisés dans les composants, rangés par usage, avec leurs rapports calculés par `npm run check:a11y` sur les valeurs de `src/index.css`. Chaque en-tête donne le seuil WCAG AA du groupe : 4,5 pour un texte, 3 pour une icône, aucun pour un élément décoratif. Un fond semi-transparent est mesuré sur le fond de page ; le script vérifie aussi son seuil sur une carte, et dans la barre latérale quand il y est utilisé.\n\n| Texte courant · seuil 4,5 | Clair | Sombre |\n|---|---|---|\n| `text-ink` sur `bg-bg` | 14,8 | 14,4 |\n| `text-ink` sur `bg-elevated` | 16,2 | 12,8 |\n| `text-ink` sur `bg-sidebar` | 14,0 | 15,2 |\n| `text-ink` sur `bg-surface-2` | 13,0 | 11,4 |\n| `text-muted` sur `bg-bg` | 6,7 | 7,9 |\n| `text-muted` sur `bg-elevated` | 7,3 | 7,1 |\n| `text-muted` sur `bg-sidebar` | 6,3 | 8,4 |\n| `text-muted` sur `bg-surface-2` | 5,8 | 6,3 |\n| `text-accent-text` sur `bg-bg` (liens) | 12,3 | 8,7 |\n| `text-accent-text` sur `bg-elevated` | 13,5 | 7,8 |\n| `text-accent-text` sur `bg-accent-tint` | 10,5 | 7,1 |\n| `text-olive` sur `bg-bg` (« Hello » de l’accueil) | 6,3 | 5,1 |\n| `--title-accent` sur `--bg` (titres des réponses) | 12,3 | 10,5 |\n\n| Boutons et messages · seuil 4,5 | Clair | Sombre |\n|---|---|---|\n| `text-accent-fg` sur `bg-accent` | 12,8 | 7,0 |\n| `text-accent-fg` sur `bg-accent-hover` (survol) | 10,2 | 8,8 |\n| `text-accent` sur `bg-accent-fg` (numéro de la dernière étape) | 12,8 | 7,0 |\n| `text-olive-fg` sur `bg-olive` | 6,5 | 5,4 |\n| `text-bg` sur `bg-ink` | 14,8 | 14,4 |\n| `text-bubble-fg` sur `bg-bubble` (votre message) | 12,2 | 10,5 |\n\n| Tags · seuil 4,5 | Clair | Sombre |\n|---|---|---|\n| `text-olive-text` sur `bg-olive-tint` (positif) | 6,9 | 7,7 |\n| `--ai-text` sur `--ai-tint` (IA) | 4,5 | 8,0 |\n| `--warn-text` sur `--warn-tint` (friction) | 5,8 | 6,8 |\n\n| Bloc de code · seuil 4,5 | Clair | Sombre |\n|---|---|---|\n| `--code-ink` sur `--code-bg` | 13,8 | 16,0 |\n| `--code-muted` sur `--code-bg` | 6,8 | 7,4 |\n| `--code-heading` sur `--code-bg` | 8,3 | 9,6 |\n| `--code-key` sur `--code-bg` | 9,6 | 11,2 |\n| `--code-key` sur `--code-key-tint` | 6,7 | 8,0 |\n\n| Icônes · seuil 3 | Clair | Sombre |\n|---|---|---|\n| `text-olive` sur `bg-olive-fg` (pastille) | 6,5 | 5,4 |\n| `text-ink` sur `bg-line` (survol d’un bouton-icône) | 10,6 | 10,6 |\n| `text-vermillion` sur `bg-bg` | 3,3 | 5,6 |\n| `text-vermillion` sur `bg-elevated` | 3,6 | 5,0 |\n| `--send-fg` sur `--send-bg` (bouton d’envoi) | 3,4 | 3,4 |\n| `--chip-fg` sur `--chip-1` (pastille d’accueil) | 6,5 | 6,5 |\n| `--chip-fg` sur `--chip-2` (pastille IA) | 5,4 | 5,4 |\n| `--chip-fg` sur `--chip-3` | 3,4 | 3,4 |\n| `--chip-fg` sur `--chip-4` | 12,8 | 7,0 |\n\n| Décoratif · sans seuil | Clair | Sombre |\n|---|---|---|\n| `--ai` sur `--bg` (point IA) | 2,9 | 7,2 |\n| `border-line` sur `bg-bg` | 1,4 | 1,4 |\n| `--outline` sur `--bg` (contour adouci) | 3,2 | 3,6 |\n\nTous les couples de texte passent AA dans les deux thèmes.\n\n- Le vermillon ne passe pas pour du texte en thème clair : il reste une ponctuation.\n- Un élément décoratif, comme `border-line`, ne porte jamais seul une information ni un état.\n- Un nouveau couple est une décision : demande avant de l’utiliser, puis ajoute sa ligne dans le tableau de son usage.\n- Le script bloque si un composant utilise un couple absent, si un rapport passe sous son seuil ou si un chiffre affiché n’est plus le vrai.\n\n## Mise en page\n\nUn écran peut respecter toutes les couleurs et rester raté. La mise en page dit comment hiérarchiser, espacer et séparer.\n\n### Faire ressortir un bloc\n\nQuand on te demande qu’un élément « se voie », utilise la hiérarchie, dans cet ordre :\n\n1. **La taille et la graisse du texte** : un titre en `font-display font-bold`, plus grand que ce qui l’entoure.\n2. **L’espace** : de l’air autour du bloc le détache mieux qu’un cadre.\n3. **Une seule action pleine** : un `btn-primary` attire l’œil là où il faut agir.\n\nN’ajoute ni fond coloré, ni ombre floue, ni calque supplémentaire pour « marquer » un bloc.\n\n### Hiérarchie des actions\n\n<!-- exemple: hierarchy -->\n\n| Importance | Bouton | Aspect |\n|---|---|---|\n| L’action principale de l’écran | `btn-primary` | Plein, vert olive, sur un socle |\n| Une action voisine, moins importante | `btn-secondary` | Contour |\n| Une action secondaire ou d’appoint | `icon-btn` | Bouton-icône bordeaux |\n\n- **Deux boutons côte à côte : un plein, un en contour.** Le plus important est plein, donc vert. Jamais deux pleins voisins.\n- **Le bordeaux n’est pas une couleur de bouton plein avec texte.** Il sert aux boutons-icônes et aux numéros d’étape.\n- **Un bouton qui n’est pas l’action principale reste neutre** : contour ou `bg-surface-2`, jamais olive pâle.\n- En cas de doute, descends d’un cran : un écran avec trop peu de couleur se lit mieux qu’un écran où tout appelle.\n\n### Rien ne se chevauche\n\n- Aligne des éléments comparables dans une **grille** (`grid grid-cols-3 gap-3`) : une colonne par élément.\n- Mets `min-w-0` sur un enfant de `flex` ou de `grid` qui contient du texte, sinon il pousse ses voisins.\n- **Adapte la taille du texte à la largeur disponible**, pas à l’envie d’impact.\n- Sur petit écran, passe en une colonne (`grid-cols-1 sm:grid-cols-3`) plutôt que de réduire le texte. Rien ne déborde en largeur.\n\n### Les traits\n\nUn trait sépare deux contenus. Il ne décore pas.\n\n- **Une carte** a un contour fin sur ses quatre côtés : `border border-line`.\n- **Un trait horizontal** se place entre deux contenus empilés du même ensemble : les lignes d’un tableau, l’en-tête et le corps d’une carte.\n- **Pas de trait sous un bloc isolé** : il ne séparerait rien.\n- `border-rule` (trait marqué) est réservé aux filets de titre et au contour des boutons en contour.\n\n### Espacements\n\nMultiples de 4 px (`gap-2`, `gap-3`, `p-4`, `p-5`). Entre deux blocs : `my-4` à `my-6`.\n\n### Vérifier à l’œil\n\nLe script contrôle les couleurs, les ombres et les majuscules, pas la composition. Si tu peux afficher l’écran, regarde-le à 375 px et à 1280 px de large : aucun texte ne doit en toucher un autre. Si tu ne peux pas l’afficher, dis-le plutôt que de supposer que ça tient.\n\n## Contenu\n\nComment les textes s’écrivent et ce qui les accompagne.\n\n### Pas de texte tout en majuscules\n\n<!-- exemple: nocaps -->\n\nAucun texte n’est affiché tout en majuscules : ni bouton, ni tag, ni libellé, ni option de sélecteur, ni légende. Une majuscule au premier mot, le reste en minuscules.\n\n- Pas de classe `uppercase`, pas de `text-transform`, pas d’espacement de lettres pour imiter des capitales.\n- Les libellés s’écrivent en casse normale dans les données.\n- Seules exceptions : les sigles (FR, EN, CV, PDF, IA).\n\nPour hiérarchiser sans capitales, joue sur la graisse, la taille et la couleur.\n\n### Numéro ou icône\n\n<!-- exemple: numbericon -->\n\nUn numéro dit un ordre. Une icône dit un sujet.\n\n- **Numéro** : seulement pour des éléments qui se suivent — un parcours, une démarche, une liste ordonnée.\n- **Icône** : pour des éléments sans ordre entre eux. Choisis une icône qui correspond au contenu, pas une icône décorative répétée.\n- Si aucun des deux n’apporte d’information, ne mets rien.\n\nUn numéro s’écrit de deux façons, selon ce qu’il numérote :\n\n- **Dans une pastille ronde bordeaux** (`bg-accent text-accent-fg`) : les étapes d’un parcours ou d’une démarche, les cartes numérotées.\n- **« 01 » en italique bordeaux, sans pastille** (`font-display italic text-accent-text`) : les entrées d’une liste ou d’un menu — projets du menu latéral, ancres de section, listes numérotées d’une réponse.\n\n### Deux langues\n\nAucun texte visible n’est écrit dans un composant. Chaque libellé existe en français et en anglais :\n\n- textes d’interface : `src/data/i18n.ts` ;\n- contenu des réponses : `src/data/knowledgeBase.ts`.\n\nLe composant reçoit `t` (les textes) ou `lang` en propriété.\n',r=`# Styles

Couleur, typographie, formes, élévation, icônes. La source de vérité des valeurs reste \`src/index.css\` :
ce fichier dit à quoi sert chaque style, il ne recopie pas les valeurs.

## Couleur

Chaque couleur a un seul sens. Tout passe par des tokens, qui changent de valeur selon le thème.

### Surfaces et texte

<!-- exemple: neutrals -->

| Classe | Usage |
|---|---|
| \`bg-bg\` | Fond de la zone principale |
| \`bg-sidebar\` | Fond du menu latéral |
| \`bg-elevated\` | Carte, champ, menu : ce qui est posé sur le fond |
| \`bg-surface-2\` | Survol, élément choisi, bouton neutre |
| \`text-ink\` | Texte principal |
| \`text-muted\` | Texte secondaire, légende |
| \`bg-ink\` + \`text-bg\` | Neutre inversé : option choisie, bouton Stop. Jamais un état de survol. |
| \`border-line\` | Contour courant des cartes et des champs |
| \`border-rule\` | Trait marqué : filet de titre, bouton en contour |

Les fonds sont neutres et unis : pas de dégradé décoratif, pas d’effet de transparence (verre dépoli, flou), pas de grande surface colorée. Aucune texture ni motif. Les voiles légers des tokens (\`surface-2\`, fonds des tags) ne sont pas un effet : ils restent unis.

Trois tokens portent la direction rétro :

- \`--outline\` (avec \`--outline-w\`, 1,5 px) : le contour adouci des fenêtres, cartes et pilules. Il est décoratif : jamais le seul indice d’un état.
- \`--chip-1\` à \`--chip-4\` et \`--chip-fg\` : les pastilles d’icône des cartes d’accueil, assez foncées pour une icône claire.

### Thème sombre

Le thème sombre suit les mêmes tokens, avec des valeurs à part dans \`src/index.css\`.

- Les fonds sont des gris presque neutres, à peine chauds : jamais de brun ni de bordeaux en grande surface. La couleur reste aux éléments qui portent un sens (olive, bordeaux, turquoise, orange, vermillon).
- Le texte est un blanc cassé à peine crème, pas le crème de la palette : sur un fond sombre, un texte trop coloré se lit moins bien et ajoute une couleur de plus.
- Les couleurs porteuses de sens s’éclaircissent pour garder leur contraste ; elles gardent le même sens.

### Couleurs porteuses de sens

<!-- exemple: meanings -->

| Couleur | Sens | Classes |
|---|---|---|
| Olive plein | Action principale | \`bg-olive\` + \`text-olive-fg\` |
| Olive pâle | Élément positif : tag, résultat | \`bg-olive-tint\` + \`text-olive-text\` |
| Bordeaux | Action secondaire en bouton-icône, numéro d’étape, pastille d’icône, lien, titre d’une réponse, calque de carte, socle d’un bouton à pastille bordeaux | \`bg-accent\` + \`text-accent-fg\`, \`bg-accent-tint\` + \`text-accent-text\` |
| Turquoise | Ce qui vient de l’IA, et seulement ça : jamais en décoration (calque, socle, bulle, fond) | \`bg-[var(--ai-tint)]\` + \`text-[var(--ai-text)]\` |
| Orange | Point de friction, alerte | \`bg-[var(--warn-tint)]\` + \`text-[var(--warn-text)]\` |
| Vermillon | Ponctuation et petits éléments : puce, curseur, petite flèche, bouton d’envoi, calque de carte. Jamais un texte, jamais une grande surface | \`bg-vermillion\`, \`text-vermillion\` |

### Tokens réservés

- \`bg-bubble\` + \`text-bubble-fg\` : la bulle du message envoyé, olive pâle à contour.
- \`bg-[var(--overlay)]\` : le voile derrière le tiroir du menu, sur petit écran.
- \`code-*\` : uniquement les blocs de code et l’aperçu de fichiers. Ils restent sombres dans les deux thèmes.
- \`--avatar-bg\` : le fond de l’avatar, clair et fixe dans les deux thèmes.

### À faire

- Utiliser un token pour chaque couleur.
- Rester neutre si aucun sens ne correspond. Les chiffres restent neutres.

### À éviter

- Écrire une couleur en dur, ou utiliser le préfixe \`dark:\`.
- Détourner une couleur parce qu’elle « irait bien ».
- Un bouton en olive pâle, un tag en olive plein, un texte en vermillon.

## Typographie

Deux polices, pas une de plus : Gloock pour les grands titres, Outfit pour tout le reste.

### Échelle

<!-- exemple: typescale -->

| Usage | Classes |
|---|---|
| Grand titre (nom, titre de page) | \`font-title font-normal\`, 30 px et plus |
| Chiffre clé | \`font-display text-[1.7rem] font-semibold\` |
| Titre de section, titre de réponse | \`font-display text-[1.2rem] font-bold\` |
| Texte courant | \`text-[15px]\` ou \`text-sm\` |
| Petit libellé | \`eyebrow\` |
| Légende, détail | \`text-xs\`, \`text-[12.5px]\` |

### Règles

- Gloock (\`font-title\`) seulement en grand, à partir d’environ 30 px : le nom, le titre d’une page. En petit, ses traits fins se lisent mal.
- Tous les autres titres : \`font-display\` (Outfit), en \`font-bold\` pour les titres de section et de réponse.
- Texte long en \`font-light\` ; ce qui doit ressortir en \`font-medium\` ou \`font-semibold\`.
- Hiérarchiser par la graisse, la taille et la couleur, jamais par des capitales (voir \`fondations.md\`, « Contenu »).

## Formes

Des formes arrondies partout, sans angle vif.

### Trois rayons

<!-- exemple: shapes -->

- Boutons, tags, pastilles : \`rounded-full\`.
- Cartes, zone de saisie : \`rounded-3xl\` (les cartes posées sur un calque passent à 16-18 px, la page en cadre à 20 px).
- Éléments internes plus petits : \`rounded-2xl\`.

## Élévation

Pas d’ombre floue : le relief est un calque plein décalé, avec son contour adouci. \`shadow-signature\` est devenue un socle plein (\`--shadow\`).

### Trois intensités

<!-- exemple: elevation -->

- **Double calque** : les cartes de l’écran d’accueil.
- **Simple calque** : les cartes des réponses et des pages.
- **Socle** : les boutons, la zone de saisie, les relances et les ancres. Il s’enfonce au clic.

### À faire

- Doser : un seul double calque par écran (l’accueil), un simple calque ailleurs.
- Détacher un tag ou un menu par un aplat et un contour, sans calque.

### À éviter

- Une ombre floue, quelle qu’elle soit.
- Un calque en turquoise : cette couleur est réservée à l’IA.

## Icônes

Une seule bibliothèque, \`lucide-react\`, entre 12 et 18 px.

### Place de l’icône

<!-- exemple: iconplace -->

- Dans un bouton avec libellé, l’icône est toujours à droite du libellé.
- Dans un tag ou devant un nom (un fichier, un rôle), elle est devant : elle qualifie l’information.
- Dans un lien écrit comme du texte (LinkedIn, téléphone), elle est devant aussi : elle dit de quel lien il s’agit. Ce n’est pas un bouton : pas de fond, pas de contour.

### Règles

- Une icône correspond au contenu, elle n’est pas répétée pour décorer.
- Une icône décorative porte \`aria-hidden\`.
`,a=`#!/usr/bin/env node
/**
 * Vérifie les règles du Design System ASL contrôlables automatiquement, dans les composants (.tsx, .jsx)
 * et dans les feuilles de style (.css) : couleurs, fonds, ombres, majuscules, valeurs inventées.
 *
 *   node .claude/skills/asl-design-system/scripts/check.mjs               → tout src/
 *   node .claude/skills/asl-design-system/scripts/check.mjs src/a.tsx …   → fichiers donnés
 *
 * Sortie : une ligne par écart (fichier:ligne, règle, extrait). Code de retour 1 s'il y a une erreur.
 * Les « à vérifier » ne font pas échouer : ils demandent un regard humain (valeur inventée, grande surface).
 *
 * Pour assumer un écart, écrire sur la même ligne ou la ligne précédente, avec la raison :
 *   // ds-ignore: la raison
 * Sans raison, l'écart reste une erreur.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const STANDARD =
  'red|blue|green|gray|grey|slate|zinc|neutral|stone|amber|yellow|orange|lime|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose|white|black';

/** Espaces de noms de couleur CSS (hsl, oklch…) : une couleur doit venir d'un token. */
const COLOR_FUNCTIONS = /\\b(?:hsla?|oklch|oklab|lab|lch|hwb|color)\\(/g;

/**
 * Propriétés qui portent une couleur, écrites en style en ligne (style={{ color: 'red' }}) ou en CSS.
 */
const NAMED_COLOR_STYLE = new RegExp(
  \`\\\\b(?:color|backgroundColor|background|borderColor|fill|stroke|outlineColor)\\\\s*:\\\\s*['"](?:\${STANDARD}|transparent|currentColor)['"]\`,
  'g',
);

/**
 * Valeurs inventées : une classe Tailwind avec une valeur entre crochets. Les tailles déjà utilisées
 * par le portfolio sont tolérées ; le reste demande un regard (un jeton existe-t-il ?).
 */
const ARBITRARY = /(?<![\\w-])(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|min-w|min-h|max-w|max-h|rounded|top|bottom|left|right|inset|leading|tracking|z|duration|text|basis|grid-cols)-\\[[^\\]]+\\]/g;

/** Chaque contrôle : règle du skill, niveau, motif, message. */
const CHECKS = [
  { rule: 1, level: 'erreur', re: /#[0-9a-fA-F]{3,8}\\b/g, msg: 'couleur écrite en dur (hex) : utiliser un token', context: /(?<=["'\`(\\[:,=\\s])#[0-9a-fA-F]{3,8}\\b/g },
  { rule: 1, level: 'erreur', re: /\\brgba?\\(/g, msg: 'couleur écrite en dur (rgb) : utiliser un token' },
  { rule: 1, level: 'erreur', re: COLOR_FUNCTIONS, msg: 'couleur écrite en dur (hsl, oklch…) : utiliser un token' },
  { rule: 1, level: 'erreur', re: NAMED_COLOR_STYLE, msg: 'couleur nommée en style en ligne : utiliser un token' },
  {
    rule: 1,
    level: 'erreur',
    re: new RegExp(\`\\\\b(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|placeholder)-(?:\${STANDARD})(?:-\\\\d{2,3})?(?:\\\\/\\\\d+)?\\\\b\`, 'g'),
    msg: 'couleur Tailwind standard : utiliser un token',
  },
  { rule: 1, level: 'erreur', re: /\\bdark:/g, msg: 'préfixe dark: — le thème passe par les tokens' },
  { rule: 2, level: 'erreur', re: /\\b(?:bg-gradient-to-[a-z]+|bg-\\[(?:linear|radial|conic)-gradient)|(?:linear|radial|conic)-gradient\\(/g, msg: 'dégradé : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /\\bbg-\\[url\\(|backgroundImage|background-image:\\s*url\\(/g, msg: 'texture ou image de fond : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /(?<!backdrop-)\\bblur-(?:2xl|3xl|\\[)/g, msg: 'halo flou décoratif : les fonds sont unis' },
  { rule: 2, level: 'erreur', re: /\\bbackdrop-(?:blur|filter)\\b|backdrop-filter\\s*:/g, msg: 'effet de verre (flou d’arrière-plan) : les fonds sont unis' },
  {
    rule: 2,
    level: 'à vérifier',
    re: /\\b(?:w-full|w-screen|inset-x-0)\\b[^"'\`]*\\bbg-(?:accent|olive|vermillion)\\b(?!-)|\\bbg-(?:accent|olive|vermillion)\\b(?!-)[^"'\`]*\\b(?:w-full|w-screen|inset-x-0)\\b/g,
    msg: 'grande surface colorée ? Un bouton pleine largeur est permis, pas un bandeau ou une carte',
  },
  { rule: 3, level: 'erreur', re: /\\b(?:drop-)?shadow-(?!signature\\b|none\\b)[\\w[\\]().,%#/-]+/g, msg: 'ombre floue : le relief passe par un calque plein (card-window, socle des boutons, shadow-signature)' },
  // le mot « shadow » seul n'est une classe que dans un attribut de classes, pas dans un texte
  { rule: 3, level: 'erreur', onlyIn: /class(?:Name)?=|cls:/, re: /(?<![\\w-])shadow(?![\\w-])/g, msg: 'ombre floue : le relief passe par un calque plein (card-window, socle des boutons, shadow-signature)' },
  { rule: 3, level: 'erreur', re: /box-shadow\\s*:\\s*[^;}]*?-?\\d+(?:\\.\\d+)?px\\s+-?\\d+(?:\\.\\d+)?px\\s+(?!0(?:px)?\\b)\\d+(?:\\.\\d+)?px/g, msg: 'ombre floue (rayon non nul) : le relief passe par un calque plein' },
  { rule: 3, level: 'erreur', re: /drop-shadow\\(/g, msg: 'ombre floue (drop-shadow) : le relief passe par un calque plein' },
  { rule: 'typo', level: 'erreur', onlyIn: /class(?:Name)?=|cls:|\`|textTransform|text-transform/, re: /(?<![\\w-])uppercase(?![\\w-])/g, msg: 'texte tout en majuscules : casse normale partout (fondations.md)' },
  { rule: 3, level: 'à vérifier', re: /\\bshadow-signature\\b/g, msg: 'socle plein : réservé à ce qui se clique (boutons, zone de saisie, relances)' },
  { rule: 'valeur', level: 'à vérifier', re: ARBITRARY, msg: 'valeur inventée entre crochets : un jeton existe-t-il ? (sinon, la valeur demande une décision)' },
];

const SCANNED = /\\.(tsx|jsx|css)$/;

function listFiles(target) {
  const st = statSync(target);
  if (st.isFile()) return [target];
  return readdirSync(target).flatMap((name) => {
    if (name === 'node_modules' || name.startsWith('.')) return [];
    const p = join(target, name);
    return statSync(p).isDirectory() ? listFiles(p) : SCANNED.test(name) ? [p] : [];
  });
}

/**
 * Le code qui compte : sans commentaires, et sans les adresses et identifiants (href, src, id, to),
 * où « #faded » n'est pas une couleur.
 */
function codeOf(line, isCss) {
  // Dans une feuille de style, une couleur n'est écrite en dur que dans la définition d'un token (--nom: valeur)
  if (isCss && /^\\s*--[\\w-]+\\s*:/.test(line)) return '';
  let code = isCss ? line.replace(/\\/\\*.*?\\*\\//g, '') : line.replace(/\\/\\/.*$/, '').replace(/\\/\\*.*?\\*\\//g, '').replace(/^\\s*\\*.*$/, '');
  code = code.replace(/\\b(?:href|src|id|to)=(?:"[^"]*"|'[^']*'|\\{[^}]*\\})/g, '');
  return code;
}

const targets = process.argv.slice(2);
const files = (targets.length ? targets : ['src']).flatMap(listFiles);
const findings = [];
const ignores = [];

for (const file of files) {
  const isCss = file.endsWith('.css');
  const original = readFileSync(file, 'utf8').split('\\n');
  // Les commentaires sur plusieurs lignes ne sont pas du code : on les vide, en gardant les retours à la ligne
  const stripped = readFileSync(file, 'utf8')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, (m) => m.replace(/[^\\n]/g, ' '))
    .split('\\n');
  original.forEach((line, i) => {
    const marker = /ds-ignore:\\s*(.*)$/.exec(line) ?? (i > 0 ? /ds-ignore:\\s*(.*)$/.exec(original[i - 1]) : null);
    const reason = marker ? marker[1].replace(/\\*\\/.*$/, '').trim() : null;
    const code = codeOf(stripped[i], isCss);
    for (const c of CHECKS) {
      if (c.onlyIn && !c.onlyIn.test(code)) continue;
      const pattern = c.context ?? c.re;
      for (const m of code.matchAll(pattern)) {
        const finding = { file: relative(process.cwd(), file), line: i + 1, ...c, hit: m[0].slice(0, 60) };
        if (reason) {
          if (reason.length > 0) ignores.push({ ...finding, reason });
          // un ds-ignore sans raison ne masque rien
          if (reason.length > 0) continue;
        }
        findings.push(finding);
      }
    }
    if (marker && !reason) findings.push({ file: relative(process.cwd(), file), line: i + 1, rule: 'ignore', level: 'erreur', msg: 'ds-ignore sans raison : écrire la raison après « ds-ignore: »', hit: 'ds-ignore:' });
  });
}

const errors = findings.filter((f) => f.level === 'erreur');
const reviews = findings.filter((f) => f.level === 'à vérifier');

for (const f of [...errors, ...reviews]) {
  console.log(\`\${f.level === 'erreur' ? '✗' : '?'} \${f.file}:\${f.line}  règle \${f.rule}  \${f.msg}  →  \${f.hit}\`);
}
for (const f of ignores) console.log(\`  ↷ \${f.file}:\${f.line}  assumé : \${f.reason}\`);
console.log(\`\\n\${files.length} fichier(s) · \${errors.length} erreur(s) · \${reviews.length} à vérifier · \${ignores.length} écart(s) assumé(s) (ds-ignore)\`);
process.exit(errors.length ? 1 : 0);
`,l="asl-design-system/",u="https://github.com/Annesoji/Portfolio-ASL/blob/main/portfolio-2026/source/.claude/skills/asl-design-system/",c=[{path:"SKILL.md",content:n},{path:"references/fondations.md",content:s},{path:"references/styles.md",content:r},{path:"references/composants.md",content:t},{path:"scripts/check.mjs",content:a}];export{i as C,l as S,r as a,u as b,t as c,c as d,s as f,n as s};
