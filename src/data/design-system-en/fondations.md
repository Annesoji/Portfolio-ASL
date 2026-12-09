<!-- source-hash: 9b3fc7ce8f38 -->
# Foundations

What applies to every screen, whatever the component: accessibility, layout, content.
This file is also the source of the portfolio’s “Design System” page: what you read here is what is displayed there.

## Accessibility

Everything must be readable, reachable by keyboard and announced, in both themes.

### Rules

- Every clickable element is a `<button>` or an `<a>`, never a `<div>`.
- Keyboard focus stays visible: it is handled globally, do not remove it. An invisible input (before/after slider) shows its focus on the handle; the prompt field, on the whole pill.
- A state (selected, open) is also announced: `aria-pressed`, `aria-expanded`, `aria-current`.
- A button that contains only an icon carries an `aria-label`. A decorative icon carries `aria-hidden`.
- Animations stop when the person has asked for reduced motion: the answer then appears at once, and scrolling is immediate (`scrollBehavior()`).
- A link that opens a new tab shows it with a small vermilion arrow after its text, and announces it to screen readers (`NewTabHint`).
- An area that scrolls horizontally can be reached with the keyboard and says so: `tabIndex`, `role="region"` and an `aria-label`.
- A skip link, “Skip to content”, is the first keyboard stop.
- What is hidden leaves the keyboard path and screen readers (`inert`): collapsed sidebar or closed drawer. An open drawer or window makes the rest of the page inert, closes with Escape and gives focus back to the button that opened it.
- When the view changes (CV, Design System, next page), focus moves to its heading.
- Each view has a single `h1`, and heading levels follow each other without skipping.
- What arrives without the person acting is announced in a `role="status"` area (end of an answer, the assistant thinking). Text written word by word is not read word by word.
- An English word in the French interface (“Hello”, “Light”, “Dark”) carries `lang="en"`.
- A choice menu is a button that opens a list of buttons (`aria-expanded`, `aria-pressed`), navigable with the arrow keys. An input suggestion follows the `combobox` pattern.

### Verified contrasts

Every text and background pair used in the components, grouped by use, with its ratios calculated by `npm run check:a11y` from the values in `src/index.css`. Each header gives the group’s WCAG AA threshold: 4.5 for text, 3 for an icon, none for a decorative element. A semi-transparent background is measured on the page background; the script also checks its threshold on a card, and in the sidebar when it is used there.

| Body text · threshold 4.5 | Light | Dark |
|---|---|---|
| `text-ink` on `bg-bg` | 14.8 | 14.4 |
| `text-ink` on `bg-elevated` | 16.2 | 12.8 |
| `text-ink` on `bg-sidebar` | 14.0 | 15.2 |
| `text-ink` on `bg-surface-2` | 13.0 | 11.4 |
| `text-muted` on `bg-bg` | 6.7 | 7.9 |
| `text-muted` on `bg-elevated` | 7.3 | 7.1 |
| `text-muted` on `bg-sidebar` | 6.3 | 8.4 |
| `text-muted` on `bg-surface-2` | 5.8 | 6.3 |
| `text-accent-text` on `bg-bg` (links) | 12.3 | 8.7 |
| `text-accent-text` on `bg-elevated` | 13.5 | 7.8 |
| `text-accent-text` on `bg-accent-tint` | 10.5 | 7.1 |
| `text-olive` on `bg-bg` (home “Hello”) | 6.3 | 5.1 |
| `--title-accent` on `--bg` (answer headings) | 12.3 | 10.5 |

| Buttons and messages · threshold 4.5 | Light | Dark |
|---|---|---|
| `text-accent-fg` on `bg-accent` | 12.8 | 7.0 |
| `text-accent-fg` on `bg-accent-hover` (hover) | 10.2 | 8.8 |
| `text-accent` on `bg-accent-fg` (last step number) | 12.8 | 7.0 |
| `text-olive-fg` on `bg-olive` | 6.5 | 5.4 |
| `text-bg` on `bg-ink` | 14.8 | 14.4 |
| `text-bubble-fg` on `bg-bubble` (your message) | 12.2 | 10.5 |

| Tags · threshold 4.5 | Light | Dark |
|---|---|---|
| `text-olive-text` on `bg-olive-tint` (positive) | 6.9 | 7.7 |
| `--ai-text` on `--ai-tint` (AI) | 4.5 | 8.0 |
| `--warn-text` on `--warn-tint` (friction) | 5.8 | 6.8 |

| Code block · threshold 4.5 | Light | Dark |
|---|---|---|
| `--code-ink` on `--code-bg` | 13.8 | 16.0 |
| `--code-muted` on `--code-bg` | 6.8 | 7.4 |
| `--code-heading` on `--code-bg` | 8.3 | 9.6 |
| `--code-key` on `--code-bg` | 9.6 | 11.2 |
| `--code-key` on `--code-key-tint` | 6.7 | 8.0 |

| Icons · threshold 3 | Light | Dark |
|---|---|---|
| `text-olive` on `bg-olive-fg` (badge) | 6.5 | 5.4 |
| `text-ink` on `bg-line` (icon button hover) | 10.6 | 10.6 |
| `text-vermillion` on `bg-bg` | 3.3 | 5.6 |
| `text-vermillion` on `bg-elevated` | 3.6 | 5.0 |
| `--send-fg` on `--send-bg` (send button) | 3.4 | 3.4 |
| `--chip-fg` on `--chip-1` (home badge) | 6.5 | 6.5 |
| `--chip-fg` on `--chip-2` (AI badge) | 5.4 | 5.4 |
| `--chip-fg` on `--chip-3` | 3.4 | 3.4 |
| `--chip-fg` on `--chip-4` | 12.8 | 7.0 |

| Decorative · no threshold | Light | Dark |
|---|---|---|
| `--ai` on `--bg` (AI dot) | 2.9 | 7.2 |
| `border-line` on `bg-bg` | 1.4 | 1.4 |
| `--outline` on `--bg` (softened outline) | 3.2 | 3.6 |

All text pairs pass AA in both themes.

- Vermilion does not pass for text in the light theme: it remains punctuation.
- A decorative element, such as `border-line`, never carries information or a state on its own.
- A new pair is a decision: ask before using it, then add its row to the table for its use.
- The script blocks if a component uses a missing pair, if a ratio falls below its threshold or if a displayed figure is no longer true.

## Layout

A screen can respect every colour and still fail. Layout says how to rank, space and separate.

### Making a block stand out

When you are asked to make an element “visible”, use hierarchy, in this order:

1. **Text size and weight**: a heading in `font-display font-bold`, larger than what surrounds it.
2. **Space**: air around the block sets it apart better than a frame.
3. **A single solid action**: a `btn-primary` draws the eye to where action is needed.

Do not add a coloured background, a blurred shadow or an extra layer to “mark” a block.

### Action hierarchy

<!-- exemple: hierarchy -->

| Importance | Button | Appearance |
|---|---|---|
| The main action of the screen | `btn-primary` | Solid, olive green, on a base |
| A neighbouring, less important action | `btn-secondary` | Outlined |
| A secondary or supporting action | `icon-btn` | Burgundy icon button |

- **Two buttons side by side: one solid, one outlined.** The more important one is solid, therefore green. Never two solid neighbours.
- **Burgundy is not a colour for a solid button with text.** It is used for icon buttons and step numbers.
- **A button that is not the main action stays neutral**: outlined or `bg-surface-2`, never pale olive.
- When in doubt, go down a notch: a screen with too little colour reads better than a screen where everything calls out.

### Nothing overlaps

- Align comparable elements in a **grid** (`grid grid-cols-3 gap-3`): one column per element.
- Put `min-w-0` on a child of `flex` or `grid` that contains text, otherwise it pushes its neighbours.
- **Fit the text size to the available width**, not to the desire for impact.
- On a small screen, switch to one column (`grid-cols-1 sm:grid-cols-3`) rather than shrinking the text. Nothing overflows horizontally.

### Lines

A line separates two pieces of content. It does not decorate.

- **A card** has a thin outline on its four sides: `border border-line`.
- **A horizontal line** goes between two stacked pieces of content from the same set: the rows of a table, the header and the body of a card.
- **No line under an isolated block**: it would separate nothing.
- `border-rule` (strong line) is reserved for heading rules and the outline of outlined buttons.

### Spacing

Multiples of 4 px (`gap-2`, `gap-3`, `p-4`, `p-5`). Between two blocks: `my-4` to `my-6`.

### Checking by eye

The script checks colours, shadows and capitals, not composition. If you can display the screen, look at it at 375 px and 1280 px wide: no text should touch another. If you cannot display it, say so rather than assuming it holds.

## Content

How texts are written and what goes with them.

### No all-caps text

<!-- exemple: nocaps -->

No text is displayed in all caps: neither button, nor tag, nor label, nor selector option, nor caption. A capital on the first word, the rest in lower case.

- No `uppercase` class, no `text-transform`, no letter spacing to imitate capitals.
- Labels are written in sentence case in the data.
- The only exceptions: acronyms (FR, EN, CV, PDF, IA).

To build hierarchy without capitals, work with weight, size and colour.

### Number or icon

<!-- exemple: numbericon -->

A number states an order. An icon states a subject.

- **Number**: only for elements that follow one another — a flow, a process, an ordered list.
- **Icon**: for elements with no order between them. Choose an icon that matches the content, not a repeated decorative icon.
- If neither adds information, put nothing.

A number is written in two ways, depending on what it numbers:

- **In a round burgundy badge** (`bg-accent text-accent-fg`): the steps of a journey or an approach, numbered cards.
- **“01” in burgundy italics, without a badge** (`font-display italic text-accent-text`): the entries of a list or a menu — projects in the navigation drawer, section anchors, numbered lists in an answer.

### Two languages

No visible text is written in a component. Every label exists in French and in English:

- interface texts: `src/data/i18n.ts`;
- content of the answers: `src/data/knowledgeBase.ts`.

The component receives `t` (the texts) or `lang` as a prop.
