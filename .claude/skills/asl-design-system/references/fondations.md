# Fondations

Ce qui vaut pour tout écran, quel que soit le composant : accessibilité, mise en page, contenu.
Ce fichier est aussi la source de la page « Design System » du portfolio : ce que tu lis ici est ce qui y est affiché.

## Accessibilité

Tout doit pouvoir se lire, s’atteindre au clavier et s’annoncer, dans les deux thèmes.

### Règles

- Tout élément cliquable est un `<button>` ou un `<a>`, jamais un `<div>`.
- Le focus au clavier reste visible : il est géré globalement, ne le retire pas. Un champ invisible (curseur avant/après) montre son focus sur la poignée ; la zone de saisie, sur toute la pilule.
- Un état (sélectionné, ouvert) est aussi annoncé : `aria-pressed`, `aria-expanded`, `aria-current`.
- Un bouton qui ne contient qu’une icône porte un `aria-label`. Une icône décorative porte `aria-hidden`.
- Les animations se coupent quand la personne a demandé moins de mouvement : la réponse s’affiche alors d’un coup, et les défilements sont immédiats (`scrollBehavior()`).
- Un lien qui ouvre un nouvel onglet le montre par une petite flèche vermillon après son texte, et l’annonce aux lecteurs d’écran (`NewTabHint`).
- Une zone qui défile horizontalement s’atteint au clavier et le dit : `tabIndex`, `role="region"` et un `aria-label`.
- Un lien d’évitement, « Aller au contenu », est le premier arrêt du clavier.
- Ce qui est masqué sort du parcours clavier et des lecteurs d’écran (`inert`) : barre latérale repliée ou tiroir fermé. Un tiroir ou une fenêtre ouverts rendent le reste de la page inerte, se ferment avec Échap et rendent le focus au bouton qui les a ouverts.
- Quand la vue change (CV, Design System, page suivante), le focus va sur son titre.
- Chaque vue a un seul `h1`, et les niveaux de titres se suivent sans en sauter.
- Ce qui arrive sans action de la personne s’annonce dans une zone `role="status"` (fin d’une réponse, réflexion de l’assistant). Le texte qui s’écrit mot à mot n’est pas lu mot à mot.
- Un mot anglais dans l’interface française (« Hello », « Light », « Dark ») porte `lang="en"`.
- Un menu de choix est un bouton qui ouvre une liste de boutons (`aria-expanded`, `aria-pressed`), navigable aux flèches. Une suggestion de saisie suit le modèle `combobox`.

### Contrastes vérifiés

Tous les couples texte et fond utilisés dans les composants, rangés par usage, avec leurs rapports calculés par `npm run check:a11y` sur les valeurs de `src/index.css`. Chaque en-tête donne le seuil WCAG AA du groupe : 4,5 pour un texte, 3 pour une icône, aucun pour un élément décoratif. Un fond semi-transparent est mesuré sur le fond de page ; le script vérifie aussi son seuil sur une carte, et dans la barre latérale quand il y est utilisé.

| Texte courant · seuil 4,5 | Clair | Sombre |
|---|---|---|
| `text-ink` sur `bg-bg` | 14,8 | 14,4 |
| `text-ink` sur `bg-elevated` | 16,2 | 12,8 |
| `text-ink` sur `bg-sidebar` | 14,0 | 15,2 |
| `text-ink` sur `bg-surface-2` | 13,0 | 11,4 |
| `text-muted` sur `bg-bg` | 6,7 | 7,9 |
| `text-muted` sur `bg-elevated` | 7,3 | 7,1 |
| `text-muted` sur `bg-sidebar` | 6,3 | 8,4 |
| `text-muted` sur `bg-surface-2` | 5,8 | 6,3 |
| `text-accent-text` sur `bg-bg` (liens) | 12,3 | 8,7 |
| `text-accent-text` sur `bg-elevated` | 13,5 | 7,8 |
| `text-accent-text` sur `bg-accent-tint` | 10,5 | 7,1 |
| `text-olive` sur `bg-bg` (« Hello » de l’accueil) | 6,3 | 5,1 |
| `--title-accent` sur `--bg` (titres des réponses) | 12,3 | 10,5 |

| Boutons et messages · seuil 4,5 | Clair | Sombre |
|---|---|---|
| `text-accent-fg` sur `bg-accent` | 12,8 | 7,0 |
| `text-accent-fg` sur `bg-accent-hover` (survol) | 10,2 | 8,8 |
| `text-accent` sur `bg-accent-fg` (numéro de la dernière étape) | 12,8 | 7,0 |
| `text-olive-fg` sur `bg-olive` | 6,5 | 5,4 |
| `text-bg` sur `bg-ink` | 14,8 | 14,4 |
| `text-bubble-fg` sur `bg-bubble` (votre message) | 12,2 | 10,5 |

| Tags · seuil 4,5 | Clair | Sombre |
|---|---|---|
| `text-olive-text` sur `bg-olive-tint` (positif) | 6,9 | 7,7 |
| `--ai-text` sur `--ai-tint` (IA) | 4,5 | 8,0 |
| `--warn-text` sur `--warn-tint` (friction) | 5,8 | 6,8 |

| Bloc de code · seuil 4,5 | Clair | Sombre |
|---|---|---|
| `--code-ink` sur `--code-bg` | 13,8 | 16,0 |
| `--code-muted` sur `--code-bg` | 6,8 | 7,4 |
| `--code-heading` sur `--code-bg` | 8,3 | 9,6 |
| `--code-key` sur `--code-bg` | 9,6 | 11,2 |
| `--code-key` sur `--code-key-tint` | 6,7 | 8,0 |

| Icônes · seuil 3 | Clair | Sombre |
|---|---|---|
| `text-olive` sur `bg-olive-fg` (pastille) | 6,5 | 5,4 |
| `text-ink` sur `bg-line` (survol d’un bouton-icône) | 10,6 | 10,6 |
| `text-vermillion` sur `bg-bg` | 3,3 | 5,6 |
| `text-vermillion` sur `bg-elevated` | 3,6 | 5,0 |
| `--send-fg` sur `--send-bg` (bouton d’envoi) | 3,4 | 3,4 |
| `--chip-fg` sur `--chip-1` (pastille d’accueil) | 6,5 | 6,5 |
| `--chip-fg` sur `--chip-2` (pastille IA) | 5,4 | 5,4 |
| `--chip-fg` sur `--chip-3` | 3,4 | 3,4 |
| `--chip-fg` sur `--chip-4` | 12,8 | 7,0 |

| Décoratif · sans seuil | Clair | Sombre |
|---|---|---|
| `--ai` sur `--bg` (point IA) | 2,9 | 7,2 |
| `border-line` sur `bg-bg` | 1,4 | 1,4 |
| `--outline` sur `--bg` (contour adouci) | 3,2 | 3,6 |

Tous les couples de texte passent AA dans les deux thèmes.

- Le vermillon ne passe pas pour du texte en thème clair : il reste une ponctuation.
- Un élément décoratif, comme `border-line`, ne porte jamais seul une information ni un état.
- Un nouveau couple est une décision : demande avant de l’utiliser, puis ajoute sa ligne dans le tableau de son usage.
- Le script bloque si un composant utilise un couple absent, si un rapport passe sous son seuil ou si un chiffre affiché n’est plus le vrai.

## Mise en page

Un écran peut respecter toutes les couleurs et rester raté. La mise en page dit comment hiérarchiser, espacer et séparer.

### Faire ressortir un bloc

Quand on te demande qu’un élément « se voie », utilise la hiérarchie, dans cet ordre :

1. **La taille et la graisse du texte** : un titre en `font-display font-bold`, plus grand que ce qui l’entoure.
2. **L’espace** : de l’air autour du bloc le détache mieux qu’un cadre.
3. **Une seule action pleine** : un `btn-primary` attire l’œil là où il faut agir.

N’ajoute ni fond coloré, ni ombre floue, ni calque supplémentaire pour « marquer » un bloc.

### Hiérarchie des actions

<!-- exemple: hierarchy -->

| Importance | Bouton | Aspect |
|---|---|---|
| L’action principale de l’écran | `btn-primary` | Plein, vert olive, sur un socle |
| Une action voisine, moins importante | `btn-secondary` | Contour |
| Une action secondaire ou d’appoint | `icon-btn` | Bouton-icône bordeaux |

- **Deux boutons côte à côte : un plein, un en contour.** Le plus important est plein, donc vert. Jamais deux pleins voisins.
- **Le bordeaux n’est pas une couleur de bouton plein avec texte.** Il sert aux boutons-icônes et aux numéros d’étape.
- **Un bouton qui n’est pas l’action principale reste neutre** : contour ou `bg-surface-2`, jamais olive pâle.
- En cas de doute, descends d’un cran : un écran avec trop peu de couleur se lit mieux qu’un écran où tout appelle.

### Rien ne se chevauche

- Aligne des éléments comparables dans une **grille** (`grid grid-cols-3 gap-3`) : une colonne par élément.
- Mets `min-w-0` sur un enfant de `flex` ou de `grid` qui contient du texte, sinon il pousse ses voisins.
- **Adapte la taille du texte à la largeur disponible**, pas à l’envie d’impact.
- Sur petit écran, passe en une colonne (`grid-cols-1 sm:grid-cols-3`) plutôt que de réduire le texte. Rien ne déborde en largeur.

### Les traits

Un trait sépare deux contenus. Il ne décore pas.

- **Une carte** a un contour fin sur ses quatre côtés : `border border-line`.
- **Un trait horizontal** se place entre deux contenus empilés du même ensemble : les lignes d’un tableau, l’en-tête et le corps d’une carte.
- **Pas de trait sous un bloc isolé** : il ne séparerait rien.
- `border-rule` (trait marqué) est réservé aux filets de titre et au contour des boutons en contour.

### Espacements

Multiples de 4 px (`gap-2`, `gap-3`, `p-4`, `p-5`). Entre deux blocs : `my-4` à `my-6`.

### Vérifier à l’œil

Le script contrôle les couleurs, les ombres et les majuscules, pas la composition. Si tu peux afficher l’écran, regarde-le à 375 px et à 1280 px de large : aucun texte ne doit en toucher un autre. Si tu ne peux pas l’afficher, dis-le plutôt que de supposer que ça tient.

## Contenu

Comment les textes s’écrivent et ce qui les accompagne.

### Pas de texte tout en majuscules

<!-- exemple: nocaps -->

Aucun texte n’est affiché tout en majuscules : ni bouton, ni tag, ni libellé, ni option de sélecteur, ni légende. Une majuscule au premier mot, le reste en minuscules.

- Pas de classe `uppercase`, pas de `text-transform`, pas d’espacement de lettres pour imiter des capitales.
- Les libellés s’écrivent en casse normale dans les données.
- Seules exceptions : les sigles (FR, EN, CV, PDF, IA).

Pour hiérarchiser sans capitales, joue sur la graisse, la taille et la couleur.

### Numéro ou icône

<!-- exemple: numbericon -->

Un numéro dit un ordre. Une icône dit un sujet.

- **Numéro** : seulement pour des éléments qui se suivent — un parcours, une démarche, une liste ordonnée.
- **Icône** : pour des éléments sans ordre entre eux. Choisis une icône qui correspond au contenu, pas une icône décorative répétée.
- Si aucun des deux n’apporte d’information, ne mets rien.

Un numéro s’écrit de deux façons, selon ce qu’il numérote :

- **Dans une pastille ronde bordeaux** (`bg-accent text-accent-fg`) : les étapes d’un parcours ou d’une démarche, les cartes numérotées.
- **« 01 » en italique bordeaux, sans pastille** (`font-display italic text-accent-text`) : les entrées d’une liste ou d’un menu — projets du menu latéral, ancres de section, listes numérotées d’une réponse.

### Deux langues

Aucun texte visible n’est écrit dans un composant. Chaque libellé existe en français et en anglais :

- textes d’interface : `src/data/i18n.ts` ;
- contenu des réponses : `src/data/knowledgeBase.ts`.

Le composant reçoit `t` (les textes) ou `lang` en propriété.
