<!-- source-hash: 8cb3a5834862 -->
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
| Create or modify a component (button, tag, card, menu…) | `references/composants.md`: every component is described there (example, anatomy, states). Follow its structure rather than inventing one. |
| Choose a colour, a text size, a radius, an icon | `references/styles.md`. The source of truth for values remains `src/index.css`. |
| Compose a screen, write a label, check accessibility | `references/fondations.md` |

These three files are also the source of the portfolio’s “Design System” page: a rule changed here changes the page.

## The four non-negotiable rules

These are the ones whose omission shows on screen straight away.

### 1. No hard-coded colour

Every colour goes through a token (`bg-accent`, `text-ink`, `border-line`, `var(--ai)`…). Never `#640017`, `rgb(...)` or a standard Tailwind colour (`bg-red-500`, `text-gray-600`, `text-white`).

Why: tokens change value with the theme. A hard-coded colour stays fixed, so the screen breaks in dark mode, and it leaves the palette without anyone noticing.

Consequence: do not use Tailwind’s `dark:` prefix. The theme is carried by `data-theme` on `<html>`; with tokens, both themes work without writing anything more.

- Yes: `className="bg-accent text-accent-fg"`
- No: `className="bg-[#640017] text-white"`

### 2. Neutral, solid surfaces

A background is a solid, neutral colour: `bg-bg`, `bg-elevated` or `bg-sidebar`. No texture: no pattern, no decorative gradient, no decorative shape, and no large coloured surface (an olive banner, a burgundy card).

Colour lives in the small elements that carry an action or a piece of information: buttons, tags, icon badges, and the offset layers under the cards.

Why: background effects and patterns (grid, dots, crosses) were tried and then removed, because they got in the way of reading or cluttered the page without adding anything. And a large coloured surface overwhelms everything around it. To make a block stand out, work with text size, space and a single coloured action: see `references/fondations.md`, “Layout”.

- Yes: `className="rounded-3xl border border-line bg-elevated p-5"` with a `btn-primary` inside
- No: `className="bg-olive text-olive-fg"` across the full width

### 3. Depth is a solid layer, never a blurred shadow

No blurred shadow. Depth comes from a solid offset layer, surrounded by the softened outline (`--outline`, 1.5 px), like the windows of an old computer. It comes in three intensities, each with its place:

- **Double layer**: only the home screen cards (`.card-window`).
- **Single layer**: the cards in answers and pages (set automatically by `.app-page`).
- **Base**: what you click, resting on it: buttons (`btn-primary`, `btn-secondary`), prompt input (`.prompt-bar`), follow-ups and anchors. The base sinks on click.

A tag, a menu or an image has neither layer nor base: they stand out through a flat fill and an outline.

Why: the layer gives the portfolio its retro signature without blurring or muddying the screen. Dosing the three intensities keeps the hierarchy: the home screen attracts, answers read, actions click.

### 4. One colour, one meaning

| Colour | Meaning | Tokens |
|---|---|---|
| Solid olive | Main action | `olive`, `olive-fg` |
| Pale olive | Positive element (tag, badge) | `olive-tint`, `olive-text` |
| Burgundy | Secondary action as an icon button, step number, icon badge, link, answer heading, card layer, base of a button with a burgundy badge | `accent`, `accent-fg`, `accent-text`, `accent-tint`, `--title-accent` |
| Turquoise | What comes from the AI, and only that: never as decoration (layer, base, bubble, background) | `--ai`, `--ai-text`, `--ai-tint` |
| Orange | Friction point, alert | `--warn-text`, `--warn-tint` |
| Vermilion | Punctuation and small elements: bullet, caret, small arrow, send button, card layer. Never a text, never a large surface | `vermillion` |

Olive exists in two intensities, and the difference matters: solid for a button, pale for information. A tag is never solid olive, a button never pale olive: a button that is not the main action stays neutral (outlined or `bg-surface-2`).

Do not repurpose a colour because it “would look good”. If no meaning matches, stay neutral: `text-ink`, `text-muted`, `border-line`. Figures, in particular, stay neutral.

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

Assembling a new component from the building blocks and tokens that already exist (pill, card, badge) is not a decision: build it, then say so when you deliver, as `references/composants.md` provides.

To ask: say what is missing and why you need it now. Offer 2 or 3 options, each with its advantage in one line, and recommend one. Wait for an explicit answer: agreement given on something else does not count.

You can act without asking when you apply a decision already made, exactly as it is written. If you find a value that does not come from the system: in the code you have just written, fix it; in the code that existed before you, flag it and suggest a fix, without changing it silently.

Why: an invented value goes unnoticed in review, then gets copied elsewhere. The system drifts without anyone deciding it.

## Composing the screen

A screen can follow the four rules and still fail: elements that overlap, lines that separate nothing. Before creating or reorganising a block, read “Layout” in `references/fondations.md`.

Worth remembering even without opening it: **no text is in all caps**, neither button, nor tag, nor label (no `uppercase` class), and **in a button, the icon is to the right of the label**.

## Before delivering

First run the check script on the files you created or modified:

```bash
node .claude/skills/asl-design-system/scripts/check.mjs src/components/MonComposant.tsx
```

With no argument, it checks all of `src/`. It reports two levels:

- `✗` an error: a rule is broken (hard-coded colour, gradient, unplanned shadow, all-caps text), fix it before delivering;
- `?` to check: the script cannot decide on its own (a shadow, a coloured surface). See whether the use is legitimate.

The script does not see everything. It judges neither the meaning of a colour (rule 4), nor the structure of a component (icon on the right, suggestion card), nor the composition: a text that covers another escapes it. These points remain yours.

Before delivering the component, also check by hand:

- no text written in the component: everything goes through `i18n.ts`, in French and English;
- each colour has the meaning set by its table (rule 4);
- the icon is to the right of the label, and an icon-only button has an `aria-label`;
- the component is right in both themes, at 375 px as well as 1280 px.

If you changed a colour in `src/index.css`, also run `npm run check:a11y`: it recalculates the contrasts in both themes and blocks below the AA threshold.

If you have to depart from a rule, write the reason just above the line, then say so clearly in your reply:

```tsx
{/* ds-ignore: le prototype est toujours clair, son support reste blanc */}
```

A reported deviation is better than a hidden one.
