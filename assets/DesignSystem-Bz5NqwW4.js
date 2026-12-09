import{r as y,j as e,d as _,f as N,F as G,A as B,g as H,C as I,X as T,h as K,i as Q,k as D,m as k,S as Y,n as z,o as X,q as Z,M as v,u as E,v as J,U as O,w as R,x as ee,y as ne,z as te,B as ae,D as se,E as oe,G as ie}from"./index-BnPq36rv.js";import{s as re,f as le,a as ce,c as de,S as he,b as ue,C as me}from"./skillExample-CNndc8fC.js";import{FigureTiles as pe,GrdfCompare as be,PrincipleCards as ge}from"./CaseVisuals-BPskw7-a.js";import{F as xe,T as fe,R as ye}from"./FlowBoard-BMmbvz-j.js";import{B as M}from"./bot-zAWTXmg7.js";import"./arrow-down-C-hiV8jj.js";const we=`<!-- source-hash: 8cb3a5834862 -->
---
name: asl-design-system
description: Design System of Anne-Sophie Leroy’s portfolio — colours through tokens, neutral and solid surfaces, reserved shadow, colour meanings, component structure (buttons, tags, cards, menus), action hierarchy, layout and typography without capitals. Use it whenever a component, screen, style, colour or button is created or changed in this project, even if the request does not say “design system” (for example “add a card”, “make this block stand out”, “button style”, “dark mode”, “accessible colour”, or in French “ajoute une carte”). Not for writing or fixing the text of the assistant’s answers (src/data/knowledgeBase.ts, kbAnswers.ts).
---

# ASL portfolio Design System

This portfolio has a precise direction: restrained, readable, with colour reserved for what matters.
Your role is to build screens that blend into it, not to make them “prettier” in your own way.
When in doubt about how to do it, go simpler. If a value or a name is missing, ask: see “When a decision is missing”.

## Before writing code

The system is organised in three files, from the most general to the most specific. Open the ones you need:

| You want to… | Read |
|---|---|
| Create or modify a component (button, tag, card, menu…) | \`references/composants.md\`: every component is described there (example, anatomy, states). Follow its structure rather than inventing one. |
| Choose a colour, a text size, a radius, an icon | \`references/styles.md\`. The source of truth for values remains \`src/index.css\`. |
| Compose a screen, write a label, check accessibility | \`references/fondations.md\` |

These three files are also the source of the portfolio’s “Design System” page: a rule changed here changes the page.

## The four non-negotiable rules

These are the ones whose omission shows on screen straight away.

### 1. No hard-coded colour

Every colour goes through a token (\`bg-accent\`, \`text-ink\`, \`border-line\`, \`var(--ai)\`…). Never \`#640017\`, \`rgb(...)\` or a standard Tailwind colour (\`bg-red-500\`, \`text-gray-600\`, \`text-white\`).

Why: tokens change value with the theme. A hard-coded colour stays fixed, so the screen breaks in dark mode, and it leaves the palette without anyone noticing.

Consequence: do not use Tailwind’s \`dark:\` prefix. The theme is carried by \`data-theme\` on \`<html>\`; with tokens, both themes work without writing anything more.

- Yes: \`className="bg-accent text-accent-fg"\`
- No: \`className="bg-[#640017] text-white"\`

### 2. Neutral, solid surfaces

A background is a solid, neutral colour: \`bg-bg\`, \`bg-elevated\` or \`bg-sidebar\`. No texture: no pattern, no decorative gradient, no decorative shape, and no large coloured surface (an olive banner, a burgundy card).

Colour lives in the small elements that carry an action or a piece of information: buttons, tags, icon badges, and the offset layers under the cards.

Why: background effects and patterns (grid, dots, crosses) were tried and then removed, because they got in the way of reading or cluttered the page without adding anything. And a large coloured surface overwhelms everything around it. To make a block stand out, work with text size, space and a single coloured action: see \`references/fondations.md\`, “Layout”.

- Yes: \`className="rounded-3xl border border-line bg-elevated p-5"\` with a \`btn-primary\` inside
- No: \`className="bg-olive text-olive-fg"\` across the full width

### 3. Depth is a solid layer, never a blurred shadow

No blurred shadow. Depth comes from a solid offset layer, surrounded by the softened outline (\`--outline\`, 1.5 px), like the windows of an old computer. It comes in three intensities, each with its place:

- **Double layer**: only the home screen cards (\`.card-window\`).
- **Single layer**: the cards in answers and pages (set automatically by \`.app-page\`).
- **Base**: what you click, resting on it: buttons (\`btn-primary\`, \`btn-secondary\`), prompt input (\`.prompt-bar\`), follow-ups and anchors. The base sinks on click.

A tag, a menu or an image has neither layer nor base: they stand out through a flat fill and an outline.

Why: the layer gives the portfolio its retro signature without blurring or muddying the screen. Dosing the three intensities keeps the hierarchy: the home screen attracts, answers read, actions click.

### 4. One colour, one meaning

| Colour | Meaning | Tokens |
|---|---|---|
| Solid olive | Main action | \`olive\`, \`olive-fg\` |
| Pale olive | Positive element (tag, badge) | \`olive-tint\`, \`olive-text\` |
| Burgundy | Secondary action as an icon button, step number, icon badge, link, answer heading, card layer, base of a button with a burgundy badge | \`accent\`, \`accent-fg\`, \`accent-text\`, \`accent-tint\`, \`--title-accent\` |
| Turquoise | What comes from the AI, and only that: never as decoration (layer, base, bubble, background) | \`--ai\`, \`--ai-text\`, \`--ai-tint\` |
| Orange | Friction point, alert | \`--warn-text\`, \`--warn-tint\` |
| Vermilion | Punctuation and small elements: bullet, caret, small arrow, send button, card layer. Never a text, never a large surface | \`vermillion\` |

Olive exists in two intensities, and the difference matters: solid for a button, pale for information. A tag is never solid olive, a button never pale olive: a button that is not the main action stays neutral (outlined or \`bg-surface-2\`).

Do not repurpose a colour because it “would look good”. If no meaning matches, stay neutral: \`text-ink\`, \`text-muted\`, \`border-line\`. Figures, in particular, stay neutral.

Why: as soon as a colour has two meanings, the reader can no longer rely on it.

## When the request contradicts a rule

Sometimes you are explicitly asked for what a rule forbids (“add a gradient”, “add a shadow so it stands out”). The person wants a result — for the block to be seen — not necessarily that particular means.

Build the compliant version that reaches the same goal, then say clearly what you did not do and why, and offer to do it anyway if they insist. Do not add it silently, and do not refuse without delivering anything.

## When a decision is missing

You never decide on Anne-Sophie’s behalf. If a value, a name or a rule does not exist in the system, ask before writing it.

This covers:

- a colour, a size, a radius or a spacing, even one derived from an existing value: a lighter shade of a token is still a decision;
- a variant, a state or a shape that does not exist yet;
- a token or component name.

Assembling a new component from the building blocks and tokens that already exist (pill, card, badge) is not a decision: build it, then say so when you deliver, as \`references/composants.md\` provides.

To ask: say what is missing and why you need it now. Offer 2 or 3 options, each with its advantage in one line, and recommend one. Wait for an explicit answer: agreement given on something else does not count.

You can act without asking when you apply a decision already made, exactly as it is written. If you find a value that does not come from the system: in the code you have just written, fix it; in the code that existed before you, flag it and suggest a fix, without changing it silently.

Why: an invented value goes unnoticed in review, then gets copied elsewhere. The system drifts without anyone deciding it.

## Composing the screen

A screen can follow the four rules and still fail: elements that overlap, lines that separate nothing. Before creating or reorganising a block, read “Layout” in \`references/fondations.md\`.

Worth remembering even without opening it: **no text is in all caps**, neither button, nor tag, nor label (no \`uppercase\` class), and **in a button, the icon is to the right of the label**.

## Before delivering

First run the check script on the files you created or modified:

\`\`\`bash
node .claude/skills/asl-design-system/scripts/check.mjs src/components/MonComposant.tsx
\`\`\`

With no argument, it checks all of \`src/\`. It reports two levels:

- \`✗\` an error: a rule is broken (hard-coded colour, gradient, unplanned shadow, all-caps text), fix it before delivering;
- \`?\` to check: the script cannot decide on its own (a shadow, a coloured surface). See whether the use is legitimate.

The script does not see everything. It judges neither the meaning of a colour (rule 4), nor the structure of a component (icon on the right, suggestion card), nor the composition: a text that covers another escapes it. These points remain yours.

Before delivering the component, also check by hand:

- no text written in the component: everything goes through \`i18n.ts\`, in French and English;
- each colour has the meaning set by its table (rule 4);
- the icon is to the right of the label, and an icon-only button has an \`aria-label\`;
- the component is right in both themes, at 375 px as well as 1280 px.

If you changed a colour in \`src/index.css\`, also run \`npm run check:a11y\`: it recalculates the contrasts in both themes and blocks below the AA threshold.

If you have to depart from a rule, write the reason just above the line, then say so clearly in your reply:

\`\`\`tsx
{/* ds-ignore: le prototype est toujours clair, son support reste blanc */}
\`\`\`

A reported deviation is better than a hidden one.
`,ve=`<!-- source-hash: 58d796a8ad86 -->
# Components

All the portfolio’s components, organised by function. Every component follows the same outline: when to use it, example, anatomy, states, do, don’t. Reuse what exists before creating; if you need a component that is not here, build it with the same building blocks (pill, card, badge) and say so when you deliver.

Ready-to-use classes, defined in \`src/index.css\`:

| Class | What it is |
|---|---|
| \`btn-primary\` | Solid olive green button, on a solid base |
| \`btn-secondary\` | Outlined button, on an olive base (burgundy with \`btn-socle-accent\`) |
| \`icon-btn\` | Round pale burgundy button containing a single icon |
| \`icon-chip\` | Small round badge placed inside a button |
| \`tag\` | Tag: information pill, in a single size; add the colour classes to it |
| \`eyebrow\` | Small label (section heading, label) |
| \`caption\` | Caption in italics |
| \`t-all\` | Standard transition, on any element that changes on hover |
| \`rise\` | Gentle appearance of a block |

Files to reuse as they are: \`Markdown.tsx\` (answers, tables), \`Avatar.tsx\`, \`SectionNav.tsx\`, \`FlowBoard.tsx\`, \`CaseVisuals.tsx\` (figure and principle cards), \`PromptInput.tsx\`, \`TopBar.tsx\`, \`Sidebar.tsx\`, all in \`src/components/\`.

## Actions

### Buttons

A button triggers an action. Its appearance states its importance.

#### Variants

<!-- exemple: buttons -->

| Variant | Class | When |
|---|---|---|
| Primary | \`btn-primary\` | The main action. Only one per area. |
| Outlined | \`btn-secondary\` | A neighbouring, less important action. |

All buttons are pills. The label is in sentence case, 13.5 px, semibold: it is in the classes, do not rewrite it.

#### Anatomy

1. Pill container
2. Label, in sentence case
3. Optional icon, always to the right of the label

\`\`\`tsx
<button className="btn-primary">Me contacter <Mail size={16} aria-hidden /></button>
\`\`\`

#### Full width with badge

<!-- exemple: buttons-wide -->

In a narrow column, the button takes the full width: label on the left, icon in an \`icon-chip\` badge on the right. The badge inverts the button’s colours.

Two outlined buttons are the same component, even when their badge is a different colour: “New conversation” (olive badge) and “View the CV” (burgundy badge) both start from \`btn-secondary\`. Only the badge colour and the base colour change: the base always takes the badge colour (olive by default, \`btn-socle-accent\` for a burgundy badge). Never rewrite a button’s classes by hand: it would lose the shared states, starting with hover.

\`\`\`tsx
<button className="btn-primary w-full !justify-between !py-2 !pl-4 !pr-2">
  Contacter par email
  <span className="icon-chip bg-olive-fg text-olive"><Mail size={13} aria-hidden /></span>
</button>
\`\`\`

#### States

<!-- exemple: buttons-states -->

- Hover: a slight change, never a colour inversion. The solid button lightens (\`hover:opacity-90\`); the outlined button gets a neutral veil (\`hover:bg-surface-2\`), its text and outline do not change.
- Pressed: \`active:scale-[0.98]\`.
- Disabled: \`disabled:opacity-40 disabled:cursor-not-allowed\`.
- Pressed: the button sinks onto its base (handled by \`btn-primary\` and \`btn-secondary\`).
- After a successful action: the label and the icon change (“Copied” and a check mark), without changing colour.

#### Do

- One solid and one outlined when two buttons follow each other.

#### Don’t

- Two neighbouring solid buttons.
- A solid burgundy button with text.
- The icon to the left of the label.
- A button whose classes are rewritten by hand instead of starting from \`btn-primary\` or \`btn-secondary\`.

### Icon buttons

A secondary or supporting action, carried by a single icon.

#### Variants

<!-- exemple: iconbuttons -->

| Variant | Appearance | When |
|---|---|---|
| Standard | \`icon-btn\`: round, pale burgundy | Close, open the menu, collapse |
| Send | Round vermilion \`bg-[var(--send-bg)] text-[var(--send-fg)]\`, with an outline, identical in both themes | Only for sending the message |
| Stop | Round \`bg-ink text-bg\` | During an answer |
| Contact | \`btn-secondary !h-11 !w-11 !p-0\`: round and outlined, on its base, 44 px | Next to a main action it offers an alternative to, with a universal icon (email) and a hover label (\`title\`) |

#### Accessibility

- Every icon button carries an \`aria-label\`.

### Segmented control

Two or three exclusive options, permanently visible: language, theme, before / after.

#### Variants

<!-- exemple: segmented -->

| Variant | When | Example |
|---|---|---|
| Without icon | The options are acronyms or very short words | Language: FR / EN |
| With icon | An icon helps recognise the option; it sits to the right of the label, in vermilion | Theme: Light + sun, Dark + moon |

Both versions exist and are used together: in the navigation drawer, the language control (without icon) and the theme control (with icon) sit side by side, at equal width. Do not replace one with the other, and do not write “Français / English” in full: the language is shown as acronyms.

The selected option is solid, in dark neutral (\`bg-ink text-bg\`): it is not an action colour. The others are in \`text-muted\`.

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

#### Don’t

- More than three options: use a menu.

#### Accessibility

- Every option carries \`aria-pressed\`.

### Chips

A small pill that starts something: a follow-up question.

#### Example

<!-- exemple: chips -->

\`\`\`tsx
<button className="t-all inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-sm text-ink hover:border-rule hover:bg-surface-2">
  Question de relance <ArrowUpRight size={14} className="shrink-0 text-vermillion" aria-hidden />
</button>
\`\`\`

#### Anatomy

1. Outlined pill, neutral background
2. Label in sentence case
3. Small arrow on the right

#### Don’t

- A coloured background at rest: it is not a main action.
- A colour inversion on hover: like an outlined button, a chip gets a neutral veil (\`hover:bg-surface-2\`).

## Communication

### Tags

A tag informs, it is not clickable.

#### Variants

<!-- exemple: tags -->

| Meaning | Classes |
|---|---|
| Positive element, result | \`bg-olive-tint text-olive-text\` |
| What the AI does | \`bg-[var(--ai-tint)] text-[var(--ai-text)]\` |
| Friction, pain point | \`bg-[var(--warn-tint)] text-[var(--warn-text)]\` |
| Neutral information | \`border border-rule text-ink\`, no background |
| Secondary neutral (an actor such as the system) | \`bg-surface-2 text-ink\` |
| Receding neutral (what happens outside the tool) | \`border border-line text-muted\` |

\`\`\`tsx
<span className="tag bg-olive-tint text-olive-text">Résultat</span>
\`\`\`

All tags are the same size: always start from the \`tag\` class (12 px, medium) and add only the colour. Do not write a size or spacing by hand.

In an answer, an impact figure is written \`==chiffre==\` and becomes a pale olive tag. It is the only size exception: it follows the surrounding text.

#### Anatomy

1. Pale solid pill, or outlined for the neutral one
2. Optional icon (12 px), before the text
3. Text in sentence case, in the same hue

#### Don’t

- A tag in capitals: it would read as a button.
- A solid olive tag.

### Badges

A circle that carries an icon or a number.

#### Variants

<!-- exemple: badges -->

| Use | Size | Classes |
|---|---|---|
| Subject icon | 28 to 32 px | \`bg-accent-tint text-accent-text\` |
| Step number | 28 to 32 px | \`bg-accent text-accent-fg\` |
| Icon in a button | 24 px | \`icon-chip\`, inverted colours of the button |
| List bullet | 6 px | \`bg-vermillion\` |

### Messages

The conversation: the question in a bubble, the answer on the page.

#### Example

<!-- exemple: messages -->

#### Anatomy

1. Question bubble, on the right: \`rounded-3xl rounded-br-md bg-bubble text-bubble-fg\`
2. Avatar (\`Avatar.tsx\`), hidden on mobile. The cut-out figurine, in front of a light rounded square (\`--avatar-bg\`): the head pops out of the top of the square, and the bust is cut cleanly at the bottom of the square, with no outline, fade or shadow. Next to answers, the avatar wears the AI badge (\`<Avatar ai />\`): a turquoise badge with sparkles, the same as the AI badge of the home cards (\`--chip-2\`), to say that the assistant is speaking, not Anne-Sophie. In the sidebar, never a badge: there, it is her. No container may clip it.
3. Assistant name and model
4. Answer, without a bubble
5. Action buttons, then follow-up chips

#### States

- Waiting: three squares in the palette colours that hop (\`thinking-dot\`), and the avatar gently tilting.
- In progress: a caret (\`caret\`) after the last word.
- Interrupted: a neutral tag indicates it.

## Containers

### Cards

A card groups content: rounded corner, softened outline, neutral background. In the page, it rests on a single coloured layer, added automatically: you have nothing to add. Only the home cards (\`card-window\`) have a double layer.

\`\`\`tsx
<div className="rounded-3xl border border-line bg-elevated p-5">…</div>
\`\`\`

In an answer, the small cards of a grid use \`rounded-2xl\` and \`p-4\`. A card inside a card takes \`bg-bg\` to stand out.

#### Suggestion card

<!-- exemple: card-suggestion -->

A clickable card that suggests a question. Its structure is fixed, do not reinvent it. The whole card is clickable: the arrow shows that it opens, it is not a second button. Cards are laid out in two columns; a card alone on its last row takes the full width (\`sm:col-span-2\`).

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

#### Anatomy

1. Subject icon in a badge, on the left
2. Title, on the same line
3. Arrow at the top right, with no background or outline
4. Text, below, across the full width

#### Numbered card

<!-- exemple: card-numbered -->

For principles or steps that follow one another: number badge on the left, semibold title and one line of text.

#### Call-to-action card

<!-- exemple: card-cta -->

A title and a sentence on the left, a single \`btn-primary\` on the right; on mobile the button moves below.

#### Don’t

- A coloured card, or a blurred shadow.
- A double layer anywhere other than the home screen.
- A number on cards with no order between them.
- A solid button in a suggestion card.

### Table

For comparing elements against the same criteria.

#### Example

<!-- exemple: table -->

A table is always written in Markdown in the answer: \`src/components/Markdown.tsx\` formats it (header as a small label, thin rules, a code name never split; up to three columns it adapts to the screen, beyond that or if a code name is too long, it scrolls horizontally, and a “Scroll” note says so until the end of the table). Do not build it by hand.

## Navigation

### Navigation drawer

The identity, the projects and the shortcuts, always in the same place.

#### Example

<!-- exemple: sidemenu -->

The button that collapses or opens the menu is part of the component: a navigation drawer without it is incomplete.

#### Anatomy

1. Collapse button: an \`icon-btn\` at the start of the top bar, to the left of the title
2. Identity: avatar, name, job title
3. “New conversation” button, neutral
4. Two collapsible folders, “Work projects” then “Personal projects”. Each has a title (folder icon, name, number of projects, chevron on the right) and its projects, numbered in their order of presentation, with their year and context. Only one folder is open at a time: work projects by default; the folder of the displayed project opens by itself, and can still be collapsed by hand
5. Shortcuts: on one line, booking a call as \`btn-primary\` and email as a contact icon button; below, the CV as \`btn-secondary\`. Booking opens the Cal.com calendar over the portfolio (\`src/lib/booking.ts\`), in the theme’s colours; its script only loads on the first click. On mobile, where the sidebar is collapsed, booking stays visible as a round floating button (\`btn-primary fab-booking\`), bottom right, above the prompt field.
6. Settings: two segmented controls side by side, language (FR / EN, without icon) and theme (Light / Dark, with icon). Always both.

#### Behaviour

- On desktop (from 768 px upwards): visible by default, at a fixed width. The collapse button hides it and the content takes the full width; a second click reopens it.
- On a small screen: closed by default. The same button, in the same place, opens it as a drawer that slides in from the left. The drawer never covers the whole screen (\`w-[304px] max-w-[88vw]\`), with a scrim behind it; it closes on a click on the scrim or on the close icon button placed in its header.

#### Accessibility

- The collapse button carries an \`aria-label\` that says what it does (open or collapse the menu).

#### Don’t

- A full-screen menu: it makes you lose context. Seeing a piece of the page is a reminder that you have not changed screen.

### Section anchors

In a long answer, move from one section to another without scrolling through everything. Use \`src/components/SectionNav.tsx\`.

#### Example

<!-- exemple: anchors -->

The anchors are numbered, because the sections follow one another. The bar stays stuck to the top of the conversation.

### Menu

A list of options that opens under its trigger: the model choice, the commands.

#### Example

<!-- exemple: menu -->

#### Anatomy

1. Trigger: neutral outlined pill (\`border border-line bg-elevated\`)
2. Chevron on the right, which flips on opening
3. Panel \`rounded-3xl border border-rule bg-elevated p-1.5\`, without shadow
4. Selected option: burgundy check mark on the right

#### Accessibility

- The trigger carries \`aria-haspopup="listbox"\` and \`aria-expanded\`; the selected option carries \`aria-selected\`.
- The menu closes on an outside click and on Escape.

### Tabs

A document to read (the CV, the Design System) opens as a page next to the conversation, never on top of it. It has its own tab in the top bar, closed with its cross. Several documents can stay open at the same time. See \`src/components/TopBar.tsx\`.

#### Example

<!-- exemple: tabs -->

#### Anatomy

1. Conversation tab, with its title
2. Document tab, with a short label
3. Close cross, inside the document tab
4. Document action on the right of the bar (download), in place of the level of detail

#### Behaviour

- The active tab has a neutral fill (\`bg-surface-2 text-ink\`); the other is in \`text-muted\`.
- Clicking the conversation tab returns to it without closing the document; the cross closes it and returns to the conversation.
- While a document is displayed, the prompt input is hidden.

#### Don’t

- Opening a document in a window on top of the page: the portfolio has no dialog.
- Putting the prototype in a tab: designed for 1280 px wide, it opens full screen.
- A window to write an email: the contact button opens the person’s mail app directly (\`mailto:\`).

#### Accessibility

- Tabs carry \`role="tab"\` and \`aria-selected\`; the cross carries an \`aria-label\`.

## Input

### Prompt input

The entry point of the conversation: a pill-shaped bar resting on an olive base. See \`src/components/PromptInput.tsx\`.

#### Example

<!-- exemple: prompt -->

#### Anatomy

1. Container \`prompt-bar rounded-[28px] border border-line bg-elevated\`
2. Commands button, neutral (\`bg-surface-2 text-ink\`)
3. Text field, without outline
4. Send button, round, solid vermilion

#### States

- Empty: sending is disabled.
- Focus: the container’s outline strengthens (\`focus-within:border-rule\`).
- During an answer: Send becomes Stop.

## Data

### Key figures

One tile per figure: the figure in large, what it measures below.

#### Example

<!-- exemple: figures -->

\`\`\`tsx
<ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
  <li className="min-w-0 rounded-2xl border border-line bg-elevated p-4">
    <span className="block font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-ink">40 000</span>
    <span className="mt-1.5 block text-xs font-light leading-snug text-muted">utilisateurs actifs</span>
  </li>
</ul>
\`\`\`

#### Do

- Leave the figure neutral (\`text-ink\`): its size is enough.

#### Don’t

- Colouring a figure.
- Two figures on the same line without a grid.

### Before / after comparison

Two versions of the same screen, stacked, with a divider you drag to move from one to the other.

#### Example

<!-- exemple: compare -->

#### Anatomy

1. The two images, framed the same way
2. A “Before” tag on the left, an “After” tag on the right
3. The divider and its round handle, in dark neutral
4. A caption under the image

#### Do

- Compare two screens that show the same thing: the same page, before and after.

#### Don’t

- Colouring the handle: it moves, it triggers nothing.
- Comparing two unrelated screens: the divider would no longer make sense.

#### Accessibility

- The divider is a slider (\`input type="range"\`): it moves with the keyboard and carries an \`aria-label\`.
- The caption says in words what the two images show.

### Scrollable mockup

A full-page mockup is too tall to be shown in one block. It is displayed in a fixed-height frame that you scroll like the real page.

#### Anatomy

1. A fixed-height frame (\`h-[460px] overflow-y-auto\`), with a thin outline
2. The whole image inside, at the width of the frame
3. A caption under the frame
4. For a mobile screen: a narrow, phone-sized frame next to the desktop frame

#### Don’t

- Shrinking the mockup to make it fit: it would become unreadable.
- A frame without a caption: nothing would indicate that it scrolls.

#### Accessibility

- The frame takes focus (\`tabIndex={0}\`) and carries an \`aria-label\`, so it can be scrolled with the keyboard.

### Problem and answer

A design decision in a case study: the audience’s need, the answer given, and the screens that prove it. The reader reads the reason before seeing the screen.

#### Anatomy

1. A card (\`rounded-2xl border border-line bg-elevated\`)
2. At the top, two columns: a neutral “Problem” tag with its sentence, a pale green “Answer” tag with its sentence
3. At the bottom, on a \`bg-surface-2\` background, one to three mobile screens side by side, centred (\`max-w-[180px]\`, \`rounded-xl border border-rule\`)
4. A short caption under each screen

#### Do

- One decision per card, with a section title above that names it.
- Say in the answer what has not been designed, rather than letting people look for it.

#### Don’t

- More than three screens: they become unreadable.
- A screen without a caption, or an answer that no screen shows.

### Step flow

Who does what, step by step, and where it gets stuck. Use \`src/components/FlowBoard.tsx\` with data, modelled on \`src/data/covenantFlow.ts\`.

#### Example

<!-- exemple: flow -->

#### Anatomy

1. Numbered steps, linked by a vertical rule
2. Small cards: one action per actor
3. Actor tag: only the AI is coloured, the other actors are neutral
4. Frictions as orange tags, under the step concerned
5. Before / after segmented control if there are two flows
`,ke='<!-- source-hash: 9b3fc7ce8f38 -->\n# Foundations\n\nWhat applies to every screen, whatever the component: accessibility, layout, content.\nThis file is also the source of the portfolio’s “Design System” page: what you read here is what is displayed there.\n\n## Accessibility\n\nEverything must be readable, reachable by keyboard and announced, in both themes.\n\n### Rules\n\n- Every clickable element is a `<button>` or an `<a>`, never a `<div>`.\n- Keyboard focus stays visible: it is handled globally, do not remove it. An invisible input (before/after slider) shows its focus on the handle; the prompt field, on the whole pill.\n- A state (selected, open) is also announced: `aria-pressed`, `aria-expanded`, `aria-current`.\n- A button that contains only an icon carries an `aria-label`. A decorative icon carries `aria-hidden`.\n- Animations stop when the person has asked for reduced motion: the answer then appears at once, and scrolling is immediate (`scrollBehavior()`).\n- A link that opens a new tab shows it with a small vermilion arrow after its text, and announces it to screen readers (`NewTabHint`).\n- An area that scrolls horizontally can be reached with the keyboard and says so: `tabIndex`, `role="region"` and an `aria-label`.\n- A skip link, “Skip to content”, is the first keyboard stop.\n- What is hidden leaves the keyboard path and screen readers (`inert`): collapsed sidebar or closed drawer. An open drawer or window makes the rest of the page inert, closes with Escape and gives focus back to the button that opened it.\n- When the view changes (CV, Design System, next page), focus moves to its heading.\n- Each view has a single `h1`, and heading levels follow each other without skipping.\n- What arrives without the person acting is announced in a `role="status"` area (end of an answer, the assistant thinking). Text written word by word is not read word by word.\n- An English word in the French interface (“Hello”, “Light”, “Dark”) carries `lang="en"`.\n- A choice menu is a button that opens a list of buttons (`aria-expanded`, `aria-pressed`), navigable with the arrow keys. An input suggestion follows the `combobox` pattern.\n\n### Verified contrasts\n\nEvery text and background pair used in the components, grouped by use, with its ratios calculated by `npm run check:a11y` from the values in `src/index.css`. Each header gives the group’s WCAG AA threshold: 4.5 for text, 3 for an icon, none for a decorative element. A semi-transparent background is measured on the page background; the script also checks its threshold on a card, and in the sidebar when it is used there.\n\n| Body text · threshold 4.5 | Light | Dark |\n|---|---|---|\n| `text-ink` on `bg-bg` | 14.8 | 14.4 |\n| `text-ink` on `bg-elevated` | 16.2 | 12.8 |\n| `text-ink` on `bg-sidebar` | 14.0 | 15.2 |\n| `text-ink` on `bg-surface-2` | 13.0 | 11.4 |\n| `text-muted` on `bg-bg` | 6.7 | 7.9 |\n| `text-muted` on `bg-elevated` | 7.3 | 7.1 |\n| `text-muted` on `bg-sidebar` | 6.3 | 8.4 |\n| `text-muted` on `bg-surface-2` | 5.8 | 6.3 |\n| `text-accent-text` on `bg-bg` (links) | 12.3 | 8.7 |\n| `text-accent-text` on `bg-elevated` | 13.5 | 7.8 |\n| `text-accent-text` on `bg-accent-tint` | 10.5 | 7.1 |\n| `text-olive` on `bg-bg` (home “Hello”) | 6.3 | 5.1 |\n| `--title-accent` on `--bg` (answer headings) | 12.3 | 10.5 |\n\n| Buttons and messages · threshold 4.5 | Light | Dark |\n|---|---|---|\n| `text-accent-fg` on `bg-accent` | 12.8 | 7.0 |\n| `text-accent-fg` on `bg-accent-hover` (hover) | 10.2 | 8.8 |\n| `text-accent` on `bg-accent-fg` (last step number) | 12.8 | 7.0 |\n| `text-olive-fg` on `bg-olive` | 6.5 | 5.4 |\n| `text-bg` on `bg-ink` | 14.8 | 14.4 |\n| `text-bubble-fg` on `bg-bubble` (your message) | 12.2 | 10.5 |\n\n| Tags · threshold 4.5 | Light | Dark |\n|---|---|---|\n| `text-olive-text` on `bg-olive-tint` (positive) | 6.9 | 7.7 |\n| `--ai-text` on `--ai-tint` (AI) | 4.5 | 8.0 |\n| `--warn-text` on `--warn-tint` (friction) | 5.8 | 6.8 |\n\n| Code block · threshold 4.5 | Light | Dark |\n|---|---|---|\n| `--code-ink` on `--code-bg` | 13.8 | 16.0 |\n| `--code-muted` on `--code-bg` | 6.8 | 7.4 |\n| `--code-heading` on `--code-bg` | 8.3 | 9.6 |\n| `--code-key` on `--code-bg` | 9.6 | 11.2 |\n| `--code-key` on `--code-key-tint` | 6.7 | 8.0 |\n\n| Icons · threshold 3 | Light | Dark |\n|---|---|---|\n| `text-olive` on `bg-olive-fg` (badge) | 6.5 | 5.4 |\n| `text-ink` on `bg-line` (icon button hover) | 10.6 | 10.6 |\n| `text-vermillion` on `bg-bg` | 3.3 | 5.6 |\n| `text-vermillion` on `bg-elevated` | 3.6 | 5.0 |\n| `--send-fg` on `--send-bg` (send button) | 3.4 | 3.4 |\n| `--chip-fg` on `--chip-1` (home badge) | 6.5 | 6.5 |\n| `--chip-fg` on `--chip-2` (AI badge) | 5.4 | 5.4 |\n| `--chip-fg` on `--chip-3` | 3.4 | 3.4 |\n| `--chip-fg` on `--chip-4` | 12.8 | 7.0 |\n\n| Decorative · no threshold | Light | Dark |\n|---|---|---|\n| `--ai` on `--bg` (AI dot) | 2.9 | 7.2 |\n| `border-line` on `bg-bg` | 1.4 | 1.4 |\n| `--outline` on `--bg` (softened outline) | 3.2 | 3.6 |\n\nAll text pairs pass AA in both themes.\n\n- Vermilion does not pass for text in the light theme: it remains punctuation.\n- A decorative element, such as `border-line`, never carries information or a state on its own.\n- A new pair is a decision: ask before using it, then add its row to the table for its use.\n- The script blocks if a component uses a missing pair, if a ratio falls below its threshold or if a displayed figure is no longer true.\n\n## Layout\n\nA screen can respect every colour and still fail. Layout says how to rank, space and separate.\n\n### Making a block stand out\n\nWhen you are asked to make an element “visible”, use hierarchy, in this order:\n\n1. **Text size and weight**: a heading in `font-display font-bold`, larger than what surrounds it.\n2. **Space**: air around the block sets it apart better than a frame.\n3. **A single solid action**: a `btn-primary` draws the eye to where action is needed.\n\nDo not add a coloured background, a blurred shadow or an extra layer to “mark” a block.\n\n### Action hierarchy\n\n<!-- exemple: hierarchy -->\n\n| Importance | Button | Appearance |\n|---|---|---|\n| The main action of the screen | `btn-primary` | Solid, olive green, on a base |\n| A neighbouring, less important action | `btn-secondary` | Outlined |\n| A secondary or supporting action | `icon-btn` | Burgundy icon button |\n\n- **Two buttons side by side: one solid, one outlined.** The more important one is solid, therefore green. Never two solid neighbours.\n- **Burgundy is not a colour for a solid button with text.** It is used for icon buttons and step numbers.\n- **A button that is not the main action stays neutral**: outlined or `bg-surface-2`, never pale olive.\n- When in doubt, go down a notch: a screen with too little colour reads better than a screen where everything calls out.\n\n### Nothing overlaps\n\n- Align comparable elements in a **grid** (`grid grid-cols-3 gap-3`): one column per element.\n- Put `min-w-0` on a child of `flex` or `grid` that contains text, otherwise it pushes its neighbours.\n- **Fit the text size to the available width**, not to the desire for impact.\n- On a small screen, switch to one column (`grid-cols-1 sm:grid-cols-3`) rather than shrinking the text. Nothing overflows horizontally.\n\n### Lines\n\nA line separates two pieces of content. It does not decorate.\n\n- **A card** has a thin outline on its four sides: `border border-line`.\n- **A horizontal line** goes between two stacked pieces of content from the same set: the rows of a table, the header and the body of a card.\n- **No line under an isolated block**: it would separate nothing.\n- `border-rule` (strong line) is reserved for heading rules and the outline of outlined buttons.\n\n### Spacing\n\nMultiples of 4 px (`gap-2`, `gap-3`, `p-4`, `p-5`). Between two blocks: `my-4` to `my-6`.\n\n### Checking by eye\n\nThe script checks colours, shadows and capitals, not composition. If you can display the screen, look at it at 375 px and 1280 px wide: no text should touch another. If you cannot display it, say so rather than assuming it holds.\n\n## Content\n\nHow texts are written and what goes with them.\n\n### No all-caps text\n\n<!-- exemple: nocaps -->\n\nNo text is displayed in all caps: neither button, nor tag, nor label, nor selector option, nor caption. A capital on the first word, the rest in lower case.\n\n- No `uppercase` class, no `text-transform`, no letter spacing to imitate capitals.\n- Labels are written in sentence case in the data.\n- The only exceptions: acronyms (FR, EN, CV, PDF, IA).\n\nTo build hierarchy without capitals, work with weight, size and colour.\n\n### Number or icon\n\n<!-- exemple: numbericon -->\n\nA number states an order. An icon states a subject.\n\n- **Number**: only for elements that follow one another — a flow, a process, an ordered list.\n- **Icon**: for elements with no order between them. Choose an icon that matches the content, not a repeated decorative icon.\n- If neither adds information, put nothing.\n\nA number is written in two ways, depending on what it numbers:\n\n- **In a round burgundy badge** (`bg-accent text-accent-fg`): the steps of a journey or an approach, numbered cards.\n- **“01” in burgundy italics, without a badge** (`font-display italic text-accent-text`): the entries of a list or a menu — projects in the navigation drawer, section anchors, numbered lists in an answer.\n\n### Two languages\n\nNo visible text is written in a component. Every label exists in French and in English:\n\n- interface texts: `src/data/i18n.ts`;\n- content of the answers: `src/data/knowledgeBase.ts`.\n\nThe component receives `t` (the texts) or `lang` as a prop.\n',je=`<!-- source-hash: 71d4affc74e4 -->
# Styles

Colour, typography, shapes, elevation, icons. The source of truth for values remains \`src/index.css\`:
this file says what each style is for, it does not copy the values.

## Colour

Each colour has a single meaning. Everything goes through tokens, which change value with the theme.

### Surfaces and text

<!-- exemple: neutrals -->

| Class | Use |
|---|---|
| \`bg-bg\` | Background of the main area |
| \`bg-sidebar\` | Background of the navigation drawer |
| \`bg-elevated\` | Card, field, menu: what sits on the background |
| \`bg-surface-2\` | Hover, selected element, neutral button |
| \`text-ink\` | Main text |
| \`text-muted\` | Secondary text, caption |
| \`bg-ink\` + \`text-bg\` | Inverted neutral: selected option, Stop button. Never a hover state. |
| \`border-line\` | Standard outline of cards and fields |
| \`border-rule\` | Strong line: heading rule, outlined button |

Backgrounds are neutral and solid: no decorative gradient, no transparency effect (frosted glass, blur), no large coloured surface. No texture or pattern. The light veils of the tokens (\`surface-2\`, tag backgrounds) are not an effect: they stay solid.

Three tokens carry the retro direction:

- \`--outline\` (with \`--outline-w\`, 1.5 px): the softened outline of windows, cards and pills. It is decorative: never the only cue for a state.
- \`--chip-1\` to \`--chip-4\` and \`--chip-fg\`: the icon badges of the home cards, dark enough for a light icon.

### Dark theme

The dark theme uses the same tokens, with its own values in \`src/index.css\`.

- Backgrounds are almost neutral greys, barely warm: never brown or burgundy over a large surface. Colour stays on the elements that carry a meaning (olive, burgundy, turquoise, orange, vermilion).
- Text is an off-white with a hint of cream, not the palette’s cream: on a dark background, overly coloured text reads less well and adds one more colour.
- Meaningful colours get lighter to keep their contrast; they keep the same meaning.

### Colours that carry meaning

<!-- exemple: meanings -->

| Colour | Meaning | Classes |
|---|---|---|
| Solid olive | Main action | \`bg-olive\` + \`text-olive-fg\` |
| Pale olive | Positive element: tag, result | \`bg-olive-tint\` + \`text-olive-text\` |
| Burgundy | Secondary action as an icon button, step number, icon badge, link, answer heading, card layer, base of a button with a burgundy badge | \`bg-accent\` + \`text-accent-fg\`, \`bg-accent-tint\` + \`text-accent-text\` |
| Turquoise | What comes from the AI, and only that: never as decoration (layer, base, bubble, background) | \`bg-[var(--ai-tint)]\` + \`text-[var(--ai-text)]\` |
| Orange | Friction point, alert | \`bg-[var(--warn-tint)]\` + \`text-[var(--warn-text)]\` |
| Vermilion | Punctuation and small elements: bullet, caret, small arrow, send button, card layer. Never a text, never a large surface | \`bg-vermillion\`, \`text-vermillion\` |

### Reserved tokens

- \`bg-bubble\` + \`text-bubble-fg\`: the bubble of the sent message, pale olive with an outline.
- \`bg-[var(--overlay)]\`: the scrim behind the navigation drawer, on small screens.
- \`code-*\`: only code blocks and the file preview. They stay dark in both themes.
- \`--avatar-bg\`: the avatar background, light and fixed in both themes.

### Do

- Use a token for every colour.
- Stay neutral if no meaning matches. Figures stay neutral.

### Don’t

- Hard-code a colour, or use the \`dark:\` prefix.
- Repurpose a colour because it “would look good”.
- A pale olive button, a solid olive tag, vermilion text.

## Typography

Two typefaces, not one more: Gloock for large titles, Outfit for everything else.

### Scale

<!-- exemple: typescale -->

| Use | Classes |
|---|---|
| Large title (name, page title) | \`font-title font-normal\`, 30 px and above |
| Key figure | \`font-display text-[1.7rem] font-semibold\` |
| Section heading, answer heading | \`font-display text-[1.2rem] font-bold\` |
| Body text | \`text-[15px]\` or \`text-sm\` |
| Small label | \`eyebrow\` |
| Caption, detail | \`text-xs\`, \`text-[12.5px]\` |

### Rules

- Gloock (\`font-title\`) only in large sizes, from about 30 px: the name, a page title. Small, its thin strokes read poorly.
- All other headings: \`font-display\` (Outfit), in \`font-bold\` for section and answer headings.
- Long text in \`font-light\`; what must stand out in \`font-medium\` or \`font-semibold\`.
- Build hierarchy through weight, size and colour, never through capitals (see \`fondations.md\`, “Content”).

## Shapes

Rounded shapes everywhere, with no sharp corner.

### Three radii

<!-- exemple: shapes -->

- Buttons, tags, badges: \`rounded-full\`.
- Cards, prompt input: \`rounded-3xl\` (cards resting on a layer go to 16-18 px, the framed page to 20 px).
- Smaller inner elements: \`rounded-2xl\`.

## Elevation

No blurred shadow: depth is a solid offset layer with its softened outline. \`shadow-signature\` has become a solid base (\`--shadow\`).

### Three intensities

<!-- exemple: elevation -->

- **Double layer**: the home screen cards.
- **Single layer**: the cards of answers and pages.
- **Base**: buttons, the prompt input, follow-ups and anchors. It sinks on click.

### Do

- Dose it: one double layer per screen (the home screen), a single layer elsewhere.
- Set a tag or a menu apart with a flat fill and an outline, without a layer.

### Don’t

- Any blurred shadow.
- A turquoise layer: that colour is reserved for the AI.

## Icons

A single library, \`lucide-react\`, between 12 and 18 px.

### Icon placement

<!-- exemple: iconplace -->

- In a button with a label, the icon is always to the right of the label.
- In a tag or before a name (a file, a role), it comes first: it qualifies the information.
- In a link written as text (LinkedIn, phone), it comes first too: it says which link it is. It is not a button: no background, no outline.

### Rules

- An icon matches the content, it is not repeated for decoration.
- A decorative icon carries \`aria-hidden\`.
`,Ne=t=>/^[\p{L}«“"]/u.test(t.trim());function q(t,a){const s=t.startsWith("---")?t.slice(t.indexOf(`
---`,3)+4):t,n=[];let r,l=null,c=null,u=!1;for(const o of s.split(`
`)){o.startsWith("```")&&(u=!u);const p=u?null:o.match(/^(#{1,6})\s+(.*)$/);if(p){const h=p[1].length;if(h<a){r=h===1?void 0:p[2],l=null,c=null;continue}if(h===a){l={family:r,title:p[2],lead:"",sections:[]},c={title:"",body:""},l.sections.push(c),n.push(l);continue}if(h===a+1&&l){c={title:p[2],body:""},l.sections.push(c);continue}}c&&(c.body+=`${o}
`)}for(const o of n){const p=o.sections[0],h=p.body.split(`
`),w=h.findIndex(m=>m.trim());if(w>=0&&Ne(h[w])){let m=w;for(;m<h.length&&h[m].trim();)m++;o.lead=h.slice(w,m).join(" "),p.body=h.slice(m).join(`
`)}o.sections=o.sections.map(m=>({...m,body:m.body.trim()})).filter(m=>m.title||m.body)}return n}function $(t){const a=[],s=[];let n=!1;for(const r of t.split(`
`)){r.startsWith("```")&&(n=!n);const l=n?null:r.match(/^\s*(?:[-•]|\d+\.)\s+(.*)$/);l?a.push(l[1]):s.push(r)}return{items:a,rest:s.join(`
`).trim()}}const Ae=Object.assign({"./design-system-en/SKILL.md":we,"./design-system-en/composants.md":ve,"./design-system-en/fondations.md":ke,"./design-system-en/styles.md":je}),P=[{id:"start",title:{fr:"Démarrer",en:"Get started"}},{id:"foundations",title:{fr:"Fondations",en:"Foundations"}},{id:"styles",title:{fr:"Styles",en:"Styles"}},{id:"components",title:{fr:"Composants",en:"Components"}}],Se=["Les quatre règles non négociables","Quand la demande contredit une règle","Quand une décision manque","Avant de livrer"],Te=[{file:"SKILL.md",path:"SKILL.md",fr:re,group:"start",level:2,only:Se},{file:"fondations.md",path:"references/fondations.md",fr:le,group:"foundations",level:2},{file:"styles.md",path:"references/styles.md",fr:ce,group:"styles",level:2},{file:"composants.md",path:"references/composants.md",fr:de,group:"components",level:3}],Ce={Anatomie:"anatomy","À faire":"do","À éviter":"dont"};function Ie(t,a){return t.length===a.length&&t.every((s,n)=>s.sections.length===a[n].sections.length)}function De(t){return t.split(/(```[\s\S]*?```|`[^`\n]*`)/g).map((a,s)=>s%2?a:a.replace(/ ([:;?!»])/g," $1").replace(/« /g,"« ")).join("")}function ze(t){return Te.flatMap(a=>{const s=q(a.fr,a.level),n=Ae[`./design-system-en/${a.file}`],r=t==="en"&&n?q(n,a.level):null,l=r&&Ie(s,r)?r:s,c=l===s?De:u=>u;return s.map((u,o)=>({p:u,i:o})).filter(({p:u})=>!a.only||a.only.includes(u.title)).map(({p:u,i:o})=>({id:`${a.group}-${o}`,group:a.group,path:a.path,category:l[o].family,title:c(l[o].title),lead:l[o].lead&&c(l[o].lead),sections:u.sections.map((p,h)=>({title:l[o].sections[h].title&&c(l[o].sections[h].title),body:c(l[o].sections[h].body),kind:Ce[p.title]??"text"}))}))})}const L={},Pe=t=>L[t]??(L[t]=ze(t)),Le={fr:{contact:"Me contacter",cv:"Voir le CV",open:"Ouvrir le prototype",cancel:"Annuler",send:"Envoyer",copy:"Copier l’adresse",copied:"Copié",newChat:"Nouvelle conversation",email:"Contacter par email",booking:"Prendre rendez-vous",result:"Résultat",friction:"Relances répétées",repeat:"Pour chaque période",close:"Fermer",menu:"Menu",collapse:"Replier",stop:"Arrêter",q1:"Quel a été son rôle ?",q2:"Voir le projet Covenant",question:"Quel est son parcours ?",answer:"Anne-Sophie est Product Designer, spécialisée en **UX/UI**, Design Ops et workflows IA.",ctaTitle:"Essayez le parcours vous-même",ctaText:"Le prototype s’ouvre ici, sans quitter le portfolio.",dialogTitle:"Écrire à Anne-Sophie",dialogBody:"Le contenu de la fenêtre.",mailApp:"Ouvrir ma messagerie",placeholder:"Votre message…",title:"Titre de section",body:"Texte courant, pour lire sans effort.",caption:"Légende ou détail",label:"Petit libellé",figure:"Chiffre clé",display:"Titre d’accueil",card:"Carte",control:"Bouton, tag, pastille",inner:"Élément interne",promptZone:"Double calque : carte d’accueil",noShadow:"Simple calque : carte de réponse",yes:"Oui",no:"Non",ordered:"Des étapes : numéros",unordered:"Des sujets : icônes",step1:"Comprendre",step2:"Concevoir",topic1:"Profil",topic2:"Impact",projects:"Projets professionnels",personal:"Projets personnels",p1:"Cadrer une équipe UX augmentée",p2:"Clauses de crédit",ctx:"Contexte",approach:"Démarche",outcome:"Résultat",tableMd:`| Cas | Ce que fait l’outil |
|---|---|
| Document reçu | Extraction par l’IA |
| Valeur douteuse | Signalée à l’analyste |
| Seuil dépassé | Alerte |`,s1:"Profil & valeur ajoutée",s1t:"Résume le profil d’Anne-Sophie en quelques lignes.",s2:"Impact & chiffres clés",s2t:"Quels sont ses résultats mesurables ?",cPrimary:"Action principale",cPositive:"Élément positif",cSecondary:"Action secondaire, étape, lien",cAi:"Ce qui vient de l’IA",cWarn:"Friction, alerte",cPunct:"Ponctuation",bg:"Fond de page",sidebar:"Menu latéral",elevated:"Carte, champ",surface2:"Survol, neutre",ink:"Texte principal",muted:"Texte secondaire",inverse:"Neutre inversé",pair:"Couple",thLight:"Clair",thDark:"Sombre",pInk:"Texte principal sur fond",pMuted:"Texte secondaire sur fond",pBtn:"Bouton principal",pTagOk:"Tag olive pâle",pTagAi:"Tag IA",pTagWarn:"Tag friction",pVerm:"Vermillon (ponctuation)",m1:"Réponse courte",m1h:"L’essentiel",m2:"Réponse complète",m2h:"Structurée",m3:"Réponse détaillée",m3h:"Avec la méthode",r1t:"Aucune couleur en dur",r1:"Tout passe par un token, donc les deux thèmes fonctionnent.",r2t:"Surfaces neutres et unies",r2:"La couleur vit dans les petits éléments qui portent un sens.",r3t:"L’ombre est réservée",r3:"La zone de saisie et l’action principale, rien d’autre.",r4t:"Une couleur, un seul sens",r4:"Si aucun sens ne correspond, on reste neutre."},en:{contact:"Contact me",cv:"View the CV",open:"Open the prototype",cancel:"Cancel",send:"Send",copy:"Copy the address",copied:"Copied",newChat:"New conversation",email:"Contact by email",booking:"Book a call",result:"Outcome",friction:"Repeated reminders",repeat:"For each period",close:"Close",menu:"Menu",collapse:"Collapse",stop:"Stop",q1:"What was her role?",q2:"See the Covenant project",question:"What is her background?",answer:"Anne-Sophie is a Product Designer, specialised in **UX/UI**, Design Ops and AI workflows.",ctaTitle:"Try the journey yourself",ctaText:"The prototype opens here, without leaving the portfolio.",dialogTitle:"Write to Anne-Sophie",dialogBody:"The dialog content.",mailApp:"Open my mail app",placeholder:"Your message…",title:"Section title",body:"Body text, effortless to read.",caption:"Caption or detail",label:"Small label",figure:"Key figure",display:"Welcome title",card:"Card",control:"Button, tag, badge",inner:"Inner element",promptZone:"Double layer: home card",noShadow:"Single layer: answer card",yes:"Do",no:"Don’t",ordered:"Steps: numbers",unordered:"Topics: icons",step1:"Understand",step2:"Design",topic1:"Profile",topic2:"Impact",projects:"Work projects",personal:"Personal projects",p1:"Framing an AI-augmented UX team",p2:"Loan clauses",ctx:"Context",approach:"Approach",outcome:"Outcome",tableMd:`| Case | What the tool does |
|---|---|
| Document received | AI extraction |
| Doubtful value | Flagged to the analyst |
| Threshold exceeded | Alert |`,s1:"Profile & added value",s1t:"Sum up Anne-Sophie’s profile in a few lines.",s2:"Impact & key figures",s2t:"What are her measurable results?",cPrimary:"Main action",cPositive:"Positive element",cSecondary:"Secondary action, step, link",cAi:"What comes from the AI",cWarn:"Friction, alert",cPunct:"Punctuation",bg:"Page background",sidebar:"Side menu",elevated:"Card, field",surface2:"Hover, neutral",ink:"Main text",muted:"Secondary text",inverse:"Inverted neutral",pair:"Pair",thLight:"Light",thDark:"Dark",pInk:"Main text on background",pMuted:"Secondary text on background",pBtn:"Primary button",pTagOk:"Pale olive tag",pTagAi:"AI tag",pTagWarn:"Friction tag",pVerm:"Vermilion (punctuation)",m1:"Short answer",m1h:"The essentials",m2:"Full answer",m2h:"Structured",m3:"Detailed answer",m3h:"With the method",r1t:"No hard-coded colour",r1:"Everything goes through a token, so both themes work.",r2t:"Neutral, flat surfaces",r2:"Colour lives in the small elements that carry meaning.",r3t:"The shadow is reserved",r3:"The prompt area and the main action, nothing else.",r4t:"One colour, one meaning",r4:"If no meaning fits, stay neutral."}},j="tag",F="t-all flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold",W="t-all inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-sm text-ink hover:border-rule hover:bg-surface-2";function x({children:t}){return e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:t})}function f({cls:t,name:a,label:s,border:n}){return e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("span",{className:`h-10 w-10 shrink-0 rounded-2xl ${t} ${n?"border border-line":""}`,"aria-hidden":!0}),e.jsxs("span",{className:"min-w-0",children:[e.jsx("span",{className:"block text-[13px] font-medium leading-snug text-ink",children:s}),e.jsx("code",{className:"font-mono text-[11.5px] text-muted",children:a})]})]})}function Fe({id:t,lang:a,t:s}){const n=Le[a],[r,l]=y.useState(0),[c,u]=y.useState(!1),[o,p]=y.useState(!0),[h,w]=y.useState(0),[m,C]=y.useState(!1),[A,d]=y.useState(!0);switch(t){case"hierarchy":return e.jsxs(x,{children:[e.jsxs("button",{className:"btn-primary",children:[n.contact," ",e.jsx(v,{size:16,"aria-hidden":!0})]}),e.jsxs("button",{className:"btn-secondary",children:[n.cv," ",e.jsx(k,{size:16,"aria-hidden":!0})]}),e.jsx("button",{className:"icon-btn","aria-label":n.close,children:e.jsx(T,{size:18,"aria-hidden":!0})})]});case"nocaps":return e.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[e.jsxs("div",{className:"rounded-2xl border border-line bg-elevated p-4",children:[e.jsxs("p",{className:"mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-olive-text",children:[e.jsx(I,{size:13,"aria-hidden":!0})," ",n.yes]}),e.jsxs(x,{children:[e.jsx("button",{className:"btn-primary !px-4 !py-2",children:n.contact}),e.jsx("span",{className:`${j} bg-olive-tint text-olive-text`,children:n.result})]})]}),e.jsxs("div",{className:"rounded-2xl border border-line bg-elevated p-4",children:[e.jsxs("p",{className:"mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--warn-text)]",children:[e.jsx(T,{size:13,"aria-hidden":!0})," ",n.no]}),e.jsxs(x,{children:[e.jsx("span",{className:"inline-flex items-center rounded-full bg-olive px-4 py-2 text-[11.5px] font-semibold tracking-[0.14em] text-olive-fg",children:n.contact.toUpperCase()}),e.jsx("span",{className:"rounded-full bg-olive-tint px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-olive-text",children:n.result.toUpperCase()})]})]})]});case"numbericon":return e.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[e.jsxs("div",{className:"rounded-2xl border border-line bg-elevated p-4",children:[e.jsx("p",{className:"eyebrow mb-3 text-muted",children:n.ordered}),e.jsx(x,{children:[n.step1,n.step2].map((i,b)=>e.jsxs("span",{className:"inline-flex items-center gap-2 text-[13px] font-medium text-ink",children:[e.jsx("span",{className:"flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-fg",children:b+1})," ",i]},i))})]}),e.jsxs("div",{className:"rounded-2xl border border-line bg-elevated p-4",children:[e.jsx("p",{className:"eyebrow mb-3 text-muted",children:n.unordered}),e.jsx(x,{children:[{I:O,x:n.topic1},{I:R,x:n.topic2}].map(({I:i,x:b})=>e.jsxs("span",{className:"inline-flex items-center gap-2 text-[13px] font-medium text-ink",children:[e.jsx("span",{className:"flex h-7 w-7 items-center justify-center rounded-full bg-accent-tint text-accent-text",children:e.jsx(i,{size:14,"aria-hidden":!0})})," ",b]},b))})]})]});case"neutrals":return e.jsxs("ul",{className:"grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2",children:[e.jsx(f,{cls:"bg-bg",name:"bg-bg",label:n.bg,border:!0}),e.jsx(f,{cls:"bg-sidebar",name:"bg-sidebar",label:n.sidebar,border:!0}),e.jsx(f,{cls:"bg-elevated",name:"bg-elevated",label:n.elevated,border:!0}),e.jsx(f,{cls:"bg-surface-2",name:"bg-surface-2",label:n.surface2,border:!0}),e.jsx(f,{cls:"bg-ink",name:"text-ink · bg-ink",label:`${n.ink} · ${n.inverse}`}),e.jsx(f,{cls:"bg-muted",name:"text-muted",label:n.muted})]});case"meanings":return e.jsxs("ul",{className:"grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2",children:[e.jsx(f,{cls:"bg-olive",name:"bg-olive",label:n.cPrimary}),e.jsx(f,{cls:"bg-olive-tint",name:"bg-olive-tint",label:n.cPositive,border:!0}),e.jsx(f,{cls:"bg-accent",name:"bg-accent",label:n.cSecondary}),e.jsx(f,{cls:"bg-[var(--ai)]",name:"--ai",label:n.cAi}),e.jsx(f,{cls:"bg-[var(--warn-tint)]",name:"--warn-tint",label:n.cWarn,border:!0}),e.jsx(f,{cls:"bg-vermillion",name:"bg-vermillion",label:n.cPunct})]});case"typescale":return e.jsx("ul",{className:"space-y-4",children:[{cls:"font-title text-[2rem] font-normal leading-none tracking-[-0.01em]",label:n.display,spec:"Gloock · 2rem"},{cls:"font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em]",label:n.figure,spec:"Outfit · 1.7rem · semibold"},{cls:"font-display text-[1.2rem] font-bold leading-tight tracking-[-0.01em]",label:n.title,spec:"Outfit · 1.2rem · bold"},{cls:"text-[15px] font-light leading-relaxed",label:n.body,spec:"Outfit · 15px · light"},{cls:"eyebrow",label:n.label,spec:"Outfit · 12.5px · medium"},{cls:"text-xs font-light text-muted",label:n.caption,spec:"Outfit · 12px · light"}].map(i=>e.jsxs("li",{className:"flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-4 last:border-b-0 last:pb-0",children:[e.jsx("span",{className:`min-w-0 text-ink ${i.cls}`,children:i.label}),e.jsx("code",{className:"shrink-0 font-mono text-[11.5px] text-muted",children:i.spec})]},i.spec))});case"shapes":return e.jsx("ul",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[{cls:"rounded-full",label:n.control,spec:"rounded-full"},{cls:"rounded-3xl",label:n.card,spec:"rounded-3xl"},{cls:"rounded-2xl",label:n.inner,spec:"rounded-2xl"}].map(i=>e.jsxs("li",{children:[e.jsx("span",{className:`block h-16 border border-rule bg-elevated ${i.cls}`,"aria-hidden":!0}),e.jsx("span",{className:"mt-2 block text-[13px] font-medium text-ink",children:i.label}),e.jsx("code",{className:"font-mono text-[11.5px] text-muted",children:i.spec})]},i.spec))});case"elevation":return e.jsxs("div",{className:"grid grid-cols-1 items-center gap-4 sm:grid-cols-3",children:[e.jsx("div",{className:"card-window flex h-12 items-center px-4 text-[13px] font-light text-muted",children:n.promptZone}),e.jsx("div",{className:"flex justify-center",children:e.jsx("button",{className:"btn-primary",children:n.contact})}),e.jsx("div",{className:"flex h-12 items-center rounded-2xl border border-line bg-elevated px-4 text-[13px] font-light text-muted",children:n.noShadow})]});case"iconplace":return e.jsxs(x,{children:[e.jsxs("button",{className:"btn-secondary",children:[n.cv," ",e.jsx(k,{size:16,"aria-hidden":!0})]}),e.jsxs("span",{className:`${j} bg-[var(--ai-tint)] text-[var(--ai-text)]`,children:[e.jsx(M,{size:12,"aria-hidden":!0})," Claude"]})]});case"buttons":return e.jsxs(x,{children:[e.jsxs("button",{className:"btn-primary",children:[n.contact," ",e.jsx(v,{size:16,"aria-hidden":!0})]}),e.jsxs("button",{className:"btn-secondary",children:[n.cv," ",e.jsx(k,{size:16,"aria-hidden":!0})]}),e.jsx("button",{className:"btn-primary",children:n.open}),e.jsx("button",{className:"btn-secondary",children:n.cancel})]});case"buttons-wide":return e.jsxs("div",{className:"w-full max-w-[280px] space-y-2 rounded-3xl bg-sidebar p-4",children:[e.jsxs("button",{className:"btn-secondary w-full !justify-between !py-2 !pl-4 !pr-2",children:[n.newChat,e.jsx("span",{className:"icon-chip bg-olive text-base leading-none text-olive-fg",children:"+"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{className:"btn-primary min-w-0 flex-1 !justify-between !py-2 !pl-4 !pr-2",children:[n.booking,e.jsx("span",{className:"icon-chip bg-olive-fg text-olive",children:e.jsx(ie,{size:13,strokeWidth:2.25,"aria-hidden":!0})})]}),e.jsx("button",{"aria-label":n.email,title:n.email,className:"btn-secondary !h-11 !w-11 shrink-0 !p-0",children:e.jsx(v,{size:17,strokeWidth:2,"aria-hidden":!0})})]}),e.jsxs("button",{className:"btn-secondary btn-socle-accent w-full !justify-between !py-2 !pl-4 !pr-2",children:[n.cv,e.jsx("span",{className:"icon-chip bg-accent text-accent-fg",children:e.jsx(k,{size:14,strokeWidth:2.25,"aria-hidden":!0})})]})]});case"buttons-states":return e.jsxs(x,{children:[e.jsxs("button",{className:"btn-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none",disabled:!0,children:[n.send," ",e.jsx(v,{size:16,"aria-hidden":!0})]}),e.jsxs("button",{className:"btn-secondary",onClick:()=>{u(!0),window.setTimeout(()=>u(!1),1600)},children:[c?n.copied:n.copy," ",c?e.jsx(I,{size:16,"aria-hidden":!0}):e.jsx(me,{size:16,"aria-hidden":!0})]})]});case"iconbuttons":return e.jsxs(x,{children:[e.jsx("button",{className:"icon-btn","aria-label":n.close,children:e.jsx(T,{size:18,"aria-hidden":!0})}),e.jsx("button",{className:"icon-btn","aria-label":n.menu,children:e.jsx(ae,{size:19,"aria-hidden":!0})}),e.jsx("button",{className:"icon-btn","aria-label":n.collapse,children:e.jsx(E,{size:18,"aria-hidden":!0})}),e.jsx("span",{className:"mx-1 h-6 w-px bg-line","aria-hidden":!0}),e.jsx("button",{"aria-label":n.send,className:"t-all flex h-10 w-10 items-center justify-center rounded-full bg-[var(--send-bg)] text-[var(--send-fg)] hover:opacity-90",children:e.jsx(se,{size:18,strokeWidth:2.5,"aria-hidden":!0})}),e.jsx("button",{"aria-label":n.stop,className:"t-all flex h-10 w-10 items-center justify-center rounded-full bg-ink text-bg hover:opacity-85",children:e.jsx(oe,{size:14,className:"fill-current","aria-hidden":!0})})]});case"segmented":return e.jsxs(x,{children:[e.jsx("div",{role:"group","aria-label":s.theme,className:"flex w-56 rounded-full border border-line p-0.5",children:[{x:s.light,I:ne},{x:s.dark,I:te}].map(({x:i,I:b},g)=>e.jsxs("button",{"aria-pressed":r===g,onClick:()=>l(g),className:`${F} ${r===g?"bg-ink text-bg":"text-muted hover:text-ink"}`,children:[i," ",e.jsx(b,{size:12,className:"text-vermillion","aria-hidden":!0})]},i))}),e.jsxs("div",{role:"group","aria-label":s.language,className:"flex w-36 rounded-full border border-line p-0.5",children:[e.jsx("span",{className:`${F} bg-ink text-bg`,children:"FR"}),e.jsx("span",{className:`${F} text-muted`,children:"EN"})]})]});case"chips":return e.jsx(x,{children:[n.q1,n.q2].map(i=>e.jsxs("button",{className:W,children:[i," ",e.jsx(B,{size:14,className:"shrink-0 text-vermillion","aria-hidden":!0})]},i))});case"tags":return e.jsxs(x,{children:[e.jsx("span",{className:`${j} bg-olive-tint text-olive-text`,children:n.result}),e.jsxs("span",{className:`${j} bg-[var(--ai-tint)] text-[var(--ai-text)]`,children:[e.jsx(M,{size:12,"aria-hidden":!0})," Claude"]}),e.jsxs("span",{className:`${j} bg-[var(--warn-tint)] text-[var(--warn-text)]`,children:[e.jsx(fe,{size:12,"aria-hidden":!0})," ",n.friction]}),e.jsxs("span",{className:`${j} border border-rule text-ink`,children:[e.jsx(ye,{size:12,"aria-hidden":!0})," ",n.repeat]})]});case"badges":return e.jsxs(x,{children:[e.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-full bg-accent-tint text-accent-text",children:e.jsx(ee,{size:15,"aria-hidden":!0})}),e.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-fg",children:"1"}),e.jsx("span",{className:"icon-chip bg-olive text-olive-fg",children:e.jsx(v,{size:13,"aria-hidden":!0})}),e.jsx(z,{size:40})]});case"messages":return e.jsxs("div",{className:"space-y-5",children:[e.jsx("div",{className:"flex justify-end",children:e.jsx("div",{className:"max-w-[85%] rounded-3xl rounded-br-md bg-bubble px-5 py-3 text-[15px] leading-relaxed text-bubble-fg",children:n.question})}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"mt-0.5 hidden sm:block",children:e.jsx(z,{size:40,ai:!0})}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"eyebrow mb-2.5 flex items-center gap-2.5",children:[e.jsx("span",{className:"font-semibold text-ink",children:s.assistantName}),e.jsx("span",{className:"h-px w-5 bg-rule","aria-hidden":!0}),e.jsx("span",{className:"text-muted",children:s.models.standard.name})]}),e.jsx(N,{text:n.answer}),e.jsxs("div",{className:"mt-4 flex flex-wrap gap-3",children:[e.jsxs("button",{className:"btn-primary",children:[n.contact," ",e.jsx(v,{size:16,"aria-hidden":!0})]}),e.jsxs("button",{className:"btn-secondary",children:[n.cv," ",e.jsx(k,{size:16,"aria-hidden":!0})]})]})]})]})]});case"card-suggestion":return e.jsx("div",{className:"card-window-grid grid grid-cols-1 gap-3 sm:grid-cols-2",children:[{I:O,a:n.s1,b:n.s1t},{I:R,a:n.s2,b:n.s2t}].map(({I:i,a:b,b:g})=>e.jsxs("button",{className:"card-window t-all group flex flex-col text-left",children:[e.jsxs("span",{className:"card-window-bar flex items-center gap-3",children:[e.jsx("span",{className:"card-window-chip flex h-8 w-8 shrink-0 items-center justify-center rounded-full",children:e.jsx(i,{size:15,"aria-hidden":!0})}),e.jsx("span",{className:"eyebrow flex-1 font-bold text-ink",children:b}),e.jsx(B,{size:15,className:"t-all shrink-0 text-muted group-hover:text-ink","aria-hidden":!0})]}),e.jsx("span",{className:"card-window-body text-[14.5px] font-light leading-relaxed text-ink",children:g})]},b))});case"card-numbered":return e.jsx(ge,{lang:a});case"card-cta":return e.jsxs("div",{className:"flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-line bg-elevated p-5",children:[e.jsxs("div",{className:"min-w-0 flex-1 basis-56",children:[e.jsx("p",{className:"text-sm font-semibold text-ink",children:n.ctaTitle}),e.jsx("p",{className:"mt-1 text-[13px] font-light leading-relaxed text-muted",children:n.ctaText})]}),e.jsxs("button",{className:"btn-primary",children:[n.open," ",e.jsx(J,{size:14,className:"fill-current","aria-hidden":!0})]})]});case"table":return e.jsx(N,{text:n.tableMd});case"sidemenu":return e.jsxs("div",{className:"relative flex h-72 overflow-hidden rounded-3xl border border-line bg-bg",children:[e.jsxs("div",{className:`t-all flex shrink-0 flex-col overflow-hidden bg-sidebar ${A?"w-[62%] max-w-[250px] border-r border-line p-4":"w-0 p-0"}`,children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx(z,{size:32}),e.jsx("p",{className:"min-w-0 flex-1 truncate font-display text-[14px] font-semibold text-ink",children:"Anne-Sophie Leroy"})]}),e.jsxs("p",{className:"mt-5 flex items-center gap-2 text-[12.5px] font-medium text-ink",children:[e.jsx(X,{size:13,className:"shrink-0 text-accent-text","aria-hidden":!0}),e.jsx("span",{className:"min-w-0 flex-1 truncate",children:n.projects}),e.jsx(D,{size:13,className:"rotate-180 text-muted","aria-hidden":!0})]}),e.jsx("ul",{className:"mt-2 space-y-2 pl-2",children:[n.p1,n.p2].map((i,b)=>e.jsxs("li",{className:"flex items-baseline gap-2.5 text-[12.5px] leading-snug text-ink",children:[e.jsx("span",{className:"font-display text-[12px] font-medium italic text-accent-text",children:String(b+1).padStart(2,"0")})," ",i]},i))}),e.jsxs("p",{className:"mt-3 flex items-center gap-2 text-[12.5px] font-medium text-ink",children:[e.jsx(Z,{size:13,className:"shrink-0 text-accent-text","aria-hidden":!0}),e.jsx("span",{className:"min-w-0 flex-1 truncate",children:n.personal}),e.jsx(D,{size:13,className:"text-muted","aria-hidden":!0})]}),e.jsxs("span",{className:"mt-auto inline-flex items-center justify-between rounded-full bg-olive py-1.5 pl-3.5 pr-1.5 text-[12px] font-semibold text-olive-fg",children:[n.email,e.jsx("span",{className:"icon-chip !h-5 !w-5 bg-olive-fg text-olive",children:e.jsx(v,{size:11,"aria-hidden":!0})})]})]}),e.jsx("div",{className:"flex min-w-0 flex-1 flex-col",children:e.jsxs("div",{className:"flex items-center gap-2 border-b border-line px-3 py-2",children:[e.jsx("button",{onClick:()=>d(!A),"aria-label":n.collapse,"aria-expanded":A,className:"icon-btn",children:e.jsx(E,{size:18,"aria-hidden":!0})}),e.jsx("p",{className:"eyebrow min-w-0 flex-1 truncate text-ink",children:n.newChat})]})})]});case"anchors":return e.jsx("div",{className:"px-1",children:e.jsx(Y,{label:s.caseStudies,links:[{id:"ds-top",label:n.ctx},{id:"ds-anchor-2",label:n.approach},{id:"ds-anchor-3",label:n.outcome}]})});case"tabs":return e.jsxs("div",{className:"flex items-center gap-1 rounded-2xl border border-line bg-bg px-3 py-2",children:[e.jsx("span",{className:"rounded-full px-3 py-1.5 text-[12.5px] font-medium text-muted",children:n.newChat}),e.jsxs("span",{className:"flex items-center rounded-full bg-surface-2 text-[12.5px] font-medium text-ink",children:[e.jsx("span",{className:"py-1.5 pl-3 pr-1.5",children:s.cv.tab}),e.jsx("button",{"aria-label":s.cv.closeTab,className:"t-all mr-1 flex h-6 w-6 items-center justify-center rounded-full text-muted hover:bg-line hover:text-ink",children:e.jsx(T,{size:13,"aria-hidden":!0})})]}),e.jsx("span",{className:"flex-1"}),e.jsxs("button",{className:"btn-primary !px-4 !py-2",children:[s.cv.download," ",e.jsx(k,{size:16,"aria-hidden":!0})]})]});case"menu":{const i=[[n.m1,n.m1h],[n.m2,n.m2h],[n.m3,n.m3h]];return e.jsx("div",{className:o?"h-52":"",children:e.jsxs("div",{className:"relative inline-block",children:[e.jsxs("button",{onClick:()=>p(!o),"aria-haspopup":"listbox","aria-expanded":o,className:"t-all flex items-center gap-2 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-[13px] hover:border-rule",children:[e.jsx("span",{className:"h-2 w-2 rounded-full bg-vermillion","aria-hidden":!0}),e.jsx("span",{className:"font-semibold text-ink",children:i[h][0]}),e.jsx(D,{size:15,className:`t-all text-muted ${o?"rotate-180":""}`,"aria-hidden":!0})]}),o&&e.jsx("ul",{role:"listbox",className:"absolute left-0 top-full z-10 mt-2 w-[260px] rounded-3xl border border-rule bg-elevated p-1.5",children:i.map(([b,g],S)=>e.jsx("li",{role:"option","aria-selected":S===h,children:e.jsxs("button",{onClick:()=>w(S),className:"t-all flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-surface-2",children:[e.jsxs("span",{className:"min-w-0 flex-1 text-sm font-semibold text-ink",children:[b," ",e.jsxs("span",{className:"font-normal text-muted",children:["· ",g]})]}),S===h&&e.jsx(I,{size:16,className:"shrink-0 text-accent-text","aria-hidden":!0})]})},b))})]})})}case"prompt":return e.jsxs("div",{children:[e.jsx("div",{className:"flex justify-end",children:e.jsx("button",{onClick:()=>C(!m),className:"btn-secondary !px-3.5 !py-1.5",children:m?n.send:n.stop})}),e.jsx("div",{className:"pt-44",children:e.jsx(Q,{t:s,isStreaming:m,onSend:()=>{},onStop:()=>C(!1)})})]});case"compare":return e.jsx(be,{lang:a});case"figures":return e.jsx(pe,{lang:a});case"flow":return e.jsx(xe,{lang:a,board:K});default:return null}}function V({children:t}){return e.jsx("h2",{className:"mb-3 font-display text-[1.2rem] font-bold leading-tight tracking-[-0.01em] text-ink",children:t})}function U({body:t,lang:a,t:s}){const n={},r=t.replace(/^<!--\s*exemple:\s*([a-z-]+)\s*-->$/gm,(l,c)=>(n[c]=e.jsx("div",{className:"my-4 rounded-3xl border border-line bg-bg p-5 sm:p-6",children:e.jsx(Fe,{id:c,lang:a,t:s})}),`[[${c}]]`));return r.trim()?e.jsx(N,{text:r,embeds:n}):null}function Be({section:t,lang:a,t:s}){return e.jsxs("section",{children:[t.title&&e.jsx(V,{children:t.title}),e.jsx(U,{body:t.body,lang:a,t:s})]})}function We({section:t,lang:a,t:s}){const{items:n,rest:r}=$(t.body);return e.jsxs("section",{children:[e.jsx(V,{children:t.title}),e.jsx("ol",{className:"grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2",children:n.map((l,c)=>e.jsxs("li",{className:"flex items-start gap-2.5",children:[e.jsx("span",{className:"flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-fg",children:c+1}),e.jsx("span",{className:"min-w-0 pt-px",children:e.jsx(N,{text:l})})]},c))}),e.jsx(U,{body:r,lang:a,t:s})]})}function Ee({section:t}){const a=t.kind==="do";return e.jsxs("div",{className:"rounded-3xl border border-line bg-elevated p-5",children:[e.jsxs("p",{className:`tag mb-3 ${a?"bg-olive-tint text-olive-text":"bg-[var(--warn-tint)] text-[var(--warn-text)]"}`,children:[a?e.jsx(I,{size:12,"aria-hidden":!0}):e.jsx(T,{size:12,"aria-hidden":!0})," ",t.title]}),e.jsx("ul",{className:"space-y-2",children:$(t.body).items.map((s,n)=>e.jsx("li",{children:e.jsx(N,{text:s})},n))})]})}function Oe({page:t,lang:a,t:s}){const n=[];for(let r=0;r<t.sections.length;r++){const l=t.sections[r];if(l.kind==="do"||l.kind==="dont"){const c=[l],u=t.sections[r+1];u&&(u.kind==="do"||u.kind==="dont")&&c.push(t.sections[++r]),n.push(e.jsx("section",{className:`grid grid-cols-1 gap-3 ${c.length>1?"sm:grid-cols-2":""}`,children:c.map(o=>e.jsx(Ee,{section:o},o.title))},r))}else l.kind==="anatomy"?n.push(e.jsx(We,{section:l,lang:a,t:s},r)):n.push(e.jsx(Be,{section:l,lang:a,t:s},r))}return e.jsx(e.Fragment,{children:n})}function _e({lang:t,t:a}){const s=_[t],n=Pe(t),[r,l]=y.useState(n[0].id),c=y.useRef(null),u=Math.max(0,n.findIndex(d=>d.id===r)),o=n[u],p=n[u-1],h=n[u+1],w=y.useRef(null);y.useEffect(()=>{var d;return(d=w.current)==null?void 0:d.focus({preventScroll:!0})},[r]);const m=d=>{var i;l(d),(i=c.current)==null||i.scrollTo({top:0})},C=P.find(d=>d.id===o.group).title[t],A=d=>e.jsx("li",{children:e.jsx("button",{onClick:()=>m(d.id),"aria-current":d.id===r?"page":void 0,className:`t-all w-full rounded-full px-3 py-1.5 text-left text-[13.5px] ${d.id===r?"bg-surface-2 font-semibold text-ink":"font-normal text-muted hover:text-ink"}`,children:d.title})},d.id);return e.jsxs("div",{className:"flex min-h-0 flex-1",children:[e.jsx("nav",{"aria-label":s.pages,className:"hidden w-[232px] shrink-0 overflow-y-auto border-r border-line px-3 py-5 xl:block",children:P.map(d=>{const i=n.filter(g=>g.group===d.id),b=[...new Set(i.map(g=>g.category??""))];return e.jsxs("div",{className:"mb-6",children:[e.jsx("p",{className:"px-3 font-display text-[13px] font-semibold text-ink",children:d.title[t]}),b.map(g=>e.jsxs("div",{children:[g&&e.jsx("p",{className:"mt-4 px-3 text-[11.5px] font-medium text-accent-text",children:g}),e.jsx("ul",{className:"mt-1.5 space-y-0.5",children:i.filter(S=>(S.category??"")===g).map(A)})]},g))]},d.id)})}),e.jsxs("div",{ref:c,className:"min-w-0 flex-1 overflow-y-auto",children:[e.jsxs("div",{className:"border-b border-line px-4 py-3 xl:hidden",children:[e.jsx("label",{className:"sr-only",htmlFor:"ds-page",children:s.pages}),e.jsx("select",{id:"ds-page",value:o.id,onChange:d=>m(d.target.value),className:"w-full rounded-full border border-rule bg-elevated px-4 py-2 text-[13.5px] font-semibold text-ink",children:P.map(d=>e.jsx("optgroup",{label:d.title[t],children:n.filter(i=>i.group===d.id).map(i=>e.jsx("option",{value:i.id,children:i.title},i.id))},d.id))})]}),e.jsxs("article",{id:"ds-top",className:"mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-10",children:[e.jsxs("p",{className:"eyebrow text-accent-text",children:[C,o.category?` · ${o.category}`:""]}),e.jsx("h1",{ref:w,tabIndex:-1,className:"mt-2 font-title text-[clamp(1.8rem,5vw,2.4rem)] font-normal leading-none tracking-[-0.01em] text-ink outline-none",children:o.title}),o.lead&&e.jsx("div",{className:"mt-4 text-muted [&>div]:text-[16px] [&>div]:font-light [&>div]:text-muted",children:e.jsx(N,{text:o.lead})}),e.jsx("div",{className:"mt-9 space-y-10",children:e.jsx(Oe,{page:o,lang:t,t:a})},o.id),e.jsxs("p",{className:"mt-12 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-light text-muted",children:[e.jsx(G,{size:13,className:"shrink-0 text-accent-text","aria-hidden":!0})," ",s.source,t==="fr"?" :":":",e.jsxs("a",{href:ue+o.path,target:"_blank",rel:"noopener noreferrer",className:"t-all font-mono text-[11.5px] font-medium text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2",children:[he,o.path,e.jsx(B,{size:13,className:"ml-0.5 inline-block align-[-1px] text-vermillion","aria-hidden":!0}),e.jsx("span",{className:"sr-only",children:t==="fr"?" (sur GitHub, nouvel onglet)":" (on GitHub, new tab)"})]})]}),e.jsxs("footer",{className:"mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6",children:[p?e.jsxs("button",{onClick:()=>m(p.id),className:W,children:[e.jsx("span",{className:"opacity-60",children:s.previous})," ",p.title]}):e.jsx("span",{}),h&&e.jsxs("button",{onClick:()=>m(h.id),className:W,children:[e.jsx("span",{className:"opacity-60",children:s.next})," ",h.title,e.jsx(H,{size:14,className:"shrink-0 text-vermillion","aria-hidden":!0})]})]})]})]})]})}export{_e as default};
