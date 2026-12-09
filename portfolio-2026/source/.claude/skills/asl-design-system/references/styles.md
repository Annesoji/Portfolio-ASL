# Styles

Couleur, typographie, formes, élévation, icônes. La source de vérité des valeurs reste `src/index.css` :
ce fichier dit à quoi sert chaque style, il ne recopie pas les valeurs.

## Couleur

Chaque couleur a un seul sens. Tout passe par des tokens, qui changent de valeur selon le thème.

### Surfaces et texte

<!-- exemple: neutrals -->

| Classe | Usage |
|---|---|
| `bg-bg` | Fond de la zone principale |
| `bg-sidebar` | Fond du menu latéral |
| `bg-elevated` | Carte, champ, menu : ce qui est posé sur le fond |
| `bg-surface-2` | Survol, élément choisi, bouton neutre |
| `text-ink` | Texte principal |
| `text-muted` | Texte secondaire, légende |
| `bg-ink` + `text-bg` | Neutre inversé : option choisie, bouton Stop. Jamais un état de survol. |
| `border-line` | Contour courant des cartes et des champs |
| `border-rule` | Trait marqué : filet de titre, bouton en contour |

Les fonds sont neutres et unis : pas de dégradé décoratif, pas d’effet de transparence (verre dépoli, flou), pas de grande surface colorée. Aucune texture ni motif. Les voiles légers des tokens (`surface-2`, fonds des tags) ne sont pas un effet : ils restent unis.

Trois tokens portent la direction rétro :

- `--outline` (avec `--outline-w`, 1,5 px) : le contour adouci des fenêtres, cartes et pilules. Il est décoratif : jamais le seul indice d’un état.
- `--chip-1` à `--chip-4` et `--chip-fg` : les pastilles d’icône des cartes d’accueil, assez foncées pour une icône claire.

### Thème sombre

Le thème sombre suit les mêmes tokens, avec des valeurs à part dans `src/index.css`.

- Les fonds sont des gris presque neutres, à peine chauds : jamais de brun ni de bordeaux en grande surface. La couleur reste aux éléments qui portent un sens (olive, bordeaux, turquoise, orange, vermillon).
- Le texte est un blanc cassé à peine crème, pas le crème de la palette : sur un fond sombre, un texte trop coloré se lit moins bien et ajoute une couleur de plus.
- Les couleurs porteuses de sens s’éclaircissent pour garder leur contraste ; elles gardent le même sens.

### Couleurs porteuses de sens

<!-- exemple: meanings -->

| Couleur | Sens | Classes |
|---|---|---|
| Olive plein | Action principale | `bg-olive` + `text-olive-fg` |
| Olive pâle | Élément positif : tag, résultat | `bg-olive-tint` + `text-olive-text` |
| Bordeaux | Action secondaire en bouton-icône, numéro d’étape, pastille d’icône, lien, titre d’une réponse, calque de carte, socle d’un bouton à pastille bordeaux | `bg-accent` + `text-accent-fg`, `bg-accent-tint` + `text-accent-text` |
| Turquoise | Ce qui vient de l’IA, et seulement ça : jamais en décoration (calque, socle, bulle, fond) | `bg-[var(--ai-tint)]` + `text-[var(--ai-text)]` |
| Orange | Point de friction, alerte | `bg-[var(--warn-tint)]` + `text-[var(--warn-text)]` |
| Vermillon | Ponctuation et petits éléments : puce, curseur, petite flèche, bouton d’envoi, calque de carte. Jamais un texte, jamais une grande surface | `bg-vermillion`, `text-vermillion` |

### Tokens réservés

- `bg-bubble` + `text-bubble-fg` : la bulle du message envoyé, olive pâle à contour.
- `bg-[var(--overlay)]` : le voile derrière le tiroir du menu, sur petit écran.
- `code-*` : uniquement les blocs de code et l’aperçu de fichiers. Ils restent sombres dans les deux thèmes.
- `--avatar-bg` : le fond de l’avatar, clair et fixe dans les deux thèmes.

### À faire

- Utiliser un token pour chaque couleur.
- Rester neutre si aucun sens ne correspond. Les chiffres restent neutres.

### À éviter

- Écrire une couleur en dur, ou utiliser le préfixe `dark:`.
- Détourner une couleur parce qu’elle « irait bien ».
- Un bouton en olive pâle, un tag en olive plein, un texte en vermillon.

## Typographie

Deux polices, pas une de plus : Gloock pour les grands titres, Outfit pour tout le reste.

### Échelle

<!-- exemple: typescale -->

| Usage | Classes |
|---|---|
| Grand titre (nom, titre de page) | `font-title font-normal`, 30 px et plus |
| Chiffre clé | `font-display text-[1.7rem] font-semibold` |
| Titre de section, titre de réponse | `font-display text-[1.2rem] font-bold` |
| Texte courant | `text-[15px]` ou `text-sm` |
| Petit libellé | `eyebrow` |
| Légende, détail | `text-xs`, `text-[12.5px]` |

### Règles

- Gloock (`font-title`) seulement en grand, à partir d’environ 30 px : le nom, le titre d’une page. En petit, ses traits fins se lisent mal.
- Tous les autres titres : `font-display` (Outfit), en `font-bold` pour les titres de section et de réponse.
- Texte long en `font-light` ; ce qui doit ressortir en `font-medium` ou `font-semibold`.
- Hiérarchiser par la graisse, la taille et la couleur, jamais par des capitales (voir `fondations.md`, « Contenu »).

## Formes

Des formes arrondies partout, sans angle vif.

### Trois rayons

<!-- exemple: shapes -->

- Boutons, tags, pastilles : `rounded-full`.
- Cartes, zone de saisie : `rounded-3xl` (les cartes posées sur un calque passent à 16-18 px, la page en cadre à 20 px).
- Éléments internes plus petits : `rounded-2xl`.

## Élévation

Pas d’ombre floue : le relief est un calque plein décalé, avec son contour adouci. `shadow-signature` est devenue un socle plein (`--shadow`).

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

Une seule bibliothèque, `lucide-react`, entre 12 et 18 px.

### Place de l’icône

<!-- exemple: iconplace -->

- Dans un bouton avec libellé, l’icône est toujours à droite du libellé.
- Dans un tag ou devant un nom (un fichier, un rôle), elle est devant : elle qualifie l’information.
- Dans un lien écrit comme du texte (LinkedIn, téléphone), elle est devant aussi : elle dit de quel lien il s’agit. Ce n’est pas un bouton : pas de fond, pas de contour.

### Règles

- Une icône correspond au contenu, elle n’est pas répétée pour décorer.
- Une icône décorative porte `aria-hidden`.
