<!-- source-hash: 71d4affc74e4 -->
# Styles

Colour, typography, shapes, elevation, icons. The source of truth for values remains `src/index.css`:
this file says what each style is for, it does not copy the values.

## Colour

Each colour has a single meaning. Everything goes through tokens, which change value with the theme.

### Surfaces and text

<!-- exemple: neutrals -->

| Class | Use |
|---|---|
| `bg-bg` | Background of the main area |
| `bg-sidebar` | Background of the navigation drawer |
| `bg-elevated` | Card, field, menu: what sits on the background |
| `bg-surface-2` | Hover, selected element, neutral button |
| `text-ink` | Main text |
| `text-muted` | Secondary text, caption |
| `bg-ink` + `text-bg` | Inverted neutral: selected option, Stop button. Never a hover state. |
| `border-line` | Standard outline of cards and fields |
| `border-rule` | Strong line: heading rule, outlined button |

Backgrounds are neutral and solid: no decorative gradient, no transparency effect (frosted glass, blur), no large coloured surface. No texture or pattern. The light veils of the tokens (`surface-2`, tag backgrounds) are not an effect: they stay solid.

Three tokens carry the retro direction:

- `--outline` (with `--outline-w`, 1.5 px): the softened outline of windows, cards and pills. It is decorative: never the only cue for a state.
- `--chip-1` to `--chip-4` and `--chip-fg`: the icon badges of the home cards, dark enough for a light icon.

### Dark theme

The dark theme uses the same tokens, with its own values in `src/index.css`.

- Backgrounds are almost neutral greys, barely warm: never brown or burgundy over a large surface. Colour stays on the elements that carry a meaning (olive, burgundy, turquoise, orange, vermilion).
- Text is an off-white with a hint of cream, not the palette’s cream: on a dark background, overly coloured text reads less well and adds one more colour.
- Meaningful colours get lighter to keep their contrast; they keep the same meaning.

### Colours that carry meaning

<!-- exemple: meanings -->

| Colour | Meaning | Classes |
|---|---|---|
| Solid olive | Main action | `bg-olive` + `text-olive-fg` |
| Pale olive | Positive element: tag, result | `bg-olive-tint` + `text-olive-text` |
| Burgundy | Secondary action as an icon button, step number, icon badge, link, answer heading, card layer, base of a button with a burgundy badge | `bg-accent` + `text-accent-fg`, `bg-accent-tint` + `text-accent-text` |
| Turquoise | What comes from the AI, and only that: never as decoration (layer, base, bubble, background) | `bg-[var(--ai-tint)]` + `text-[var(--ai-text)]` |
| Orange | Friction point, alert | `bg-[var(--warn-tint)]` + `text-[var(--warn-text)]` |
| Vermilion | Punctuation and small elements: bullet, caret, small arrow, send button, card layer. Never a text, never a large surface | `bg-vermillion`, `text-vermillion` |

### Reserved tokens

- `bg-bubble` + `text-bubble-fg`: the bubble of the sent message, pale olive with an outline.
- `bg-[var(--overlay)]`: the scrim behind the navigation drawer, on small screens.
- `code-*`: only code blocks and the file preview. They stay dark in both themes.
- `--avatar-bg`: the avatar background, light and fixed in both themes.

### Do

- Use a token for every colour.
- Stay neutral if no meaning matches. Figures stay neutral.

### Don’t

- Hard-code a colour, or use the `dark:` prefix.
- Repurpose a colour because it “would look good”.
- A pale olive button, a solid olive tag, vermilion text.

## Typography

Two typefaces, not one more: Gloock for large titles, Outfit for everything else.

### Scale

<!-- exemple: typescale -->

| Use | Classes |
|---|---|
| Large title (name, page title) | `font-title font-normal`, 30 px and above |
| Key figure | `font-display text-[1.7rem] font-semibold` |
| Section heading, answer heading | `font-display text-[1.2rem] font-bold` |
| Body text | `text-[15px]` or `text-sm` |
| Small label | `eyebrow` |
| Caption, detail | `text-xs`, `text-[12.5px]` |

### Rules

- Gloock (`font-title`) only in large sizes, from about 30 px: the name, a page title. Small, its thin strokes read poorly.
- All other headings: `font-display` (Outfit), in `font-bold` for section and answer headings.
- Long text in `font-light`; what must stand out in `font-medium` or `font-semibold`.
- Build hierarchy through weight, size and colour, never through capitals (see `fondations.md`, “Content”).

## Shapes

Rounded shapes everywhere, with no sharp corner.

### Three radii

<!-- exemple: shapes -->

- Buttons, tags, badges: `rounded-full`.
- Cards, prompt input: `rounded-3xl` (cards resting on a layer go to 16-18 px, the framed page to 20 px).
- Smaller inner elements: `rounded-2xl`.

## Elevation

No blurred shadow: depth is a solid offset layer with its softened outline. `shadow-signature` has become a solid base (`--shadow`).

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

A single library, `lucide-react`, between 12 and 18 px.

### Icon placement

<!-- exemple: iconplace -->

- In a button with a label, the icon is always to the right of the label.
- In a tag or before a name (a file, a role), it comes first: it qualifies the information.
- In a link written as text (LinkedIn, phone), it comes first too: it says which link it is. It is not a button: no background, no outline.

### Rules

- An icon matches the content, it is not repeated for decoration.
- A decorative icon carries `aria-hidden`.
