---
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
| Créer ou modifier un composant (bouton, tag, carte, menu…) | `references/composants.md` : chaque composant y est décrit (exemple, anatomie, états). Suis sa structure plutôt que d’en inventer une. |
| Choisir une couleur, une taille de texte, un arrondi, une icône | `references/styles.md`. La source de vérité des valeurs reste `src/index.css`. |
| Composer un écran, écrire un libellé, vérifier l’accessibilité | `references/fondations.md` |

Ces trois fichiers sont aussi la source de la page « Design System » du portfolio : une règle changée ici change la page.

## Les quatre règles non négociables

Ce sont celles dont l’oubli se voit tout de suite à l’écran.

### 1. Aucune couleur écrite en dur

Toute couleur passe par un token (`bg-accent`, `text-ink`, `border-line`, `var(--ai)`…). Jamais de `#640017`, de `rgb(...)` ni de couleur Tailwind standard (`bg-red-500`, `text-gray-600`, `text-white`).

Pourquoi : les tokens changent de valeur selon le thème. Une couleur en dur reste figée, donc l’écran casse en mode sombre, et elle sort de la palette sans que personne le remarque.

Conséquence : n’utilise pas le préfixe `dark:` de Tailwind. Le thème est porté par `data-theme` sur `<html>` ; avec des tokens, les deux thèmes fonctionnent sans rien écrire de plus.

- Oui : `className="bg-accent text-accent-fg"`
- Non : `className="bg-[#640017] text-white"`

### 2. Des surfaces neutres et unies

Un fond est une couleur pleine et neutre : `bg-bg`, `bg-elevated` ou `bg-sidebar`. Aucune texture : pas de motif, pas de dégradé décoratif, pas de forme décorative, et pas de grande surface colorée (un bandeau olive, une carte bordeaux).

La couleur vit dans les petits éléments qui portent une action ou une information : boutons, tags, pastilles d’icône, et les calques décalés sous les cartes.

Pourquoi : les effets et les motifs de fond (quadrillage, points, croix) ont été essayés puis retirés, parce qu’ils gênaient la lecture ou chargeaient la page sans rien apporter. Et une grande surface colorée écrase tout ce qui l’entoure. Pour qu’un bloc ressorte, joue sur la taille du texte, l’espace et une seule action colorée : voir `references/fondations.md`, « Mise en page ».

- Oui : `className="rounded-3xl border border-line bg-elevated p-5"` avec un `btn-primary` à l’intérieur
- Non : `className="bg-olive text-olive-fg"` sur toute la largeur

### 3. Le relief est un calque plein, jamais une ombre floue

Aucune ombre floue. Le relief vient d’un calque plein décalé, entouré du contour adouci (`--outline`, 1,5 px), comme les fenêtres d’un vieil ordinateur. Il existe en trois intensités, et chacune a sa place :

- **Double calque** : seulement les cartes de l’écran d’accueil (`.card-window`).
- **Simple calque** : les cartes dans les réponses et les pages (posé automatiquement par `.app-page`).
- **Socle** : ce qui se clique, posé dessous : boutons (`btn-primary`, `btn-secondary`), zone de saisie (`.prompt-bar`), relances et ancres. Le socle s’enfonce au clic.

Un tag, un menu ou une image n’ont ni calque ni socle : ils se détachent par un aplat et un contour.

Pourquoi : le calque donne au portfolio sa signature rétro sans flouter ni salir l’écran. Doser les trois intensités garde la hiérarchie : l’accueil attire, les réponses se lisent, les actions se cliquent.

### 4. Une couleur, un seul sens

| Couleur | Sens | Tokens |
|---|---|---|
| Olive plein | Action principale | `olive`, `olive-fg` |
| Olive pâle | Élément positif (tag, pastille) | `olive-tint`, `olive-text` |
| Bordeaux | Action secondaire en bouton-icône, numéro d’étape, pastille d’icône, lien, titre d’une réponse, calque de carte, socle d’un bouton à pastille bordeaux | `accent`, `accent-fg`, `accent-text`, `accent-tint`, `--title-accent` |
| Turquoise | Ce qui vient de l’IA, et seulement ça : jamais en décoration (calque, socle, bulle, fond) | `--ai`, `--ai-text`, `--ai-tint` |
| Orange | Point de friction, alerte | `--warn-text`, `--warn-tint` |
| Vermillon | Ponctuation et petits éléments : puce, curseur, petite flèche, bouton d’envoi, calque de carte. Jamais un texte, jamais une grande surface | `vermillion` |

L’olive existe en deux intensités, et la différence compte : plein pour un bouton, pâle pour une information. Un tag n’est jamais en olive plein, un bouton jamais en olive pâle : un bouton qui n’est pas l’action principale reste neutre (contour ou `bg-surface-2`).

Ne détourne pas une couleur parce qu’elle « irait bien ». Si aucun sens ne correspond, reste neutre : `text-ink`, `text-muted`, `border-line`. Les chiffres, en particulier, restent neutres.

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

Assembler un nouveau composant avec les briques et les tokens qui existent déjà (pilule, carte, pastille) n’est pas une décision : construis-le, puis dis-le en livrant, comme le prévoit `references/composants.md`.

Pour demander : dis ce qui manque et pourquoi tu en as besoin maintenant. Propose 2 ou 3 options, chacune avec son avantage en une ligne, et recommandes-en une. Attends une réponse explicite : un accord donné sur autre chose ne compte pas.

Tu peux agir sans demander quand tu appliques une décision déjà prise, exactement comme elle est écrite. Si tu trouves une valeur qui ne vient pas du système : dans le code que tu viens d’écrire, corrige-la ; dans le code qui existait avant toi, signale-la et propose un correctif, sans la changer en silence.

Pourquoi : une valeur inventée passe inaperçue à la relecture, puis elle est copiée ailleurs. Le système dérive sans que personne l’ait décidé.

## Composer l’écran

Un écran peut respecter les quatre règles et rester raté : des éléments qui se chevauchent, des traits qui ne séparent rien. Avant de créer ou de réorganiser un bloc, lis « Mise en page » dans `references/fondations.md`.

À retenir même sans l’ouvrir : **aucun texte n’est tout en majuscules**, ni bouton, ni tag, ni libellé (pas de classe `uppercase`), et **dans un bouton, l’icône est à droite du libellé**.

## Avant de livrer

Lance d’abord le script de vérification sur les fichiers que tu as créés ou modifiés :

```bash
node .claude/skills/asl-design-system/scripts/check.mjs src/components/MonComposant.tsx
```

Sans argument, il vérifie tout `src/`. Il signale deux niveaux :

- `✗` une erreur : une règle est enfreinte (couleur en dur, dégradé, ombre non prévue, texte en majuscules), corrige avant de livrer ;
- `?` à vérifier : le script ne peut pas trancher seul (une ombre, une surface colorée). Regarde si l’usage est légitime.

Le script ne voit pas tout. Il ne juge ni le sens d’une couleur (règle 4), ni la structure d’un composant (icône à droite, carte de suggestion), ni la composition : un texte qui en recouvre un autre lui échappe. Ces points restent les tiens.

Avant de rendre le composant, vérifie aussi à la main :

- aucun texte écrit en dur dans le composant : tout passe par `i18n.ts`, en français et en anglais ;
- chaque couleur a le sens prévu par son tableau (règle 4) ;
- l’icône est à droite du libellé, et un bouton à icône seule porte un `aria-label` ;
- le composant est juste dans les deux thèmes, à 375 px comme à 1280 px.

Si tu as changé une couleur dans `src/index.css`, lance aussi `npm run check:a11y` : il recalcule les contrastes dans les deux thèmes et bloque sous le seuil AA.

Si tu dois t’écarter d’une règle, écris la raison juste au-dessus de la ligne, puis dis-le clairement dans ta réponse :

```tsx
{/* ds-ignore: le prototype est toujours clair, son support reste blanc */}
```

Un écart signalé vaut mieux qu’un écart caché.
