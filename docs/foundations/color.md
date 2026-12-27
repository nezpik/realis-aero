---
title: "Color"
description: "Every colour is a token with one job: families have meanings, accents are never text, and no state relies on colour alone."
version: "0.7"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Color

Every colour is a token with one job: families have meanings, accents are never text, and no state relies on colour alone.

This page has no colour values on purpose. They live in [`tokens/realis-aero.tokens.css`](../../tokens/realis-aero.tokens.css), and the spec lists them per theme in [Semantic Color Roles](../../realis-aero.md#semantic-color-roles).

## One job each

Each family means one thing, so a colour on screen tells the reader something. See [Color Rules](../../realis-aero.md#color-rules).

| Family | It means | Rule |
|---|---|---|
| **White and mineral** | Calibration, clarity, breathing space | White is equilibrium, not sterile blankness. |
| **Aerospace blue** | Trust: navigation, major actions, dark surfaces | Lean blue before teal. |
| **Umber** | Material truth: infrastructure, repair, load | Brown signals something physical. |
| **Solar** | Measured energy, sunlight, progress, focus | Sparingly. Pale solar is never body text: use `solar-800` or `solar-900` on light. |
| **Teal and cyan** | A live system | Only for real updates, sensors, water, air or flow. |
| **Bio green** | Verified ecological gain | Not generic positivity. |
| **Signal coral** | A real operational issue | Never decoration. |

## Choose by role, not by hue

Components use semantic tokens only (see [How it works](../get-started/how-it-works.md)). In the Tailwind preset the names are shorter than the CSS variables and some differ: `ink` is the `text` variables, `edge` the `border` ones, and `canvas` the page `background`. Use the preset name with any colour utility, such as `bg-`, `text-` or `border-`.

| You need | Preset name | CSS variable |
|---|---|---|
| Page background | `canvas` | `--color-background` |
| A card | `surface` | `--color-surface` |
| A region inside a card | `surface-inset` | `--color-surface-inset` |
| A hovered row | `surface-hover` | `--color-surface-hover` |
| A selected item | `surface-selected` | `--color-surface-selected` |
| Body text | `ink-primary` | `--color-text-primary` |
| Supporting text | `ink-secondary` | `--color-text-secondary` |
| Metadata, labels, hints | `ink-muted` | `--color-text-muted` |
| Label on a filled action | `ink-on-action` | `--color-text-on-action` |
| Error text | `ink-danger` | `--color-danger-text` |
| A card's hairline | `edge-card` | `--color-border-card` |
| A row divider | `edge-subtle` | `--color-border-subtle` |
| An input's edge | `edge-control` | `--color-border-control` |
| The primary action | `action-primary` | `--color-action-primary` |
| A destructive action | `action-danger` | `--color-action-danger` |
| The focus ring | `focus-ring` | `--color-focus-ring` |
| The holder of a selected item, and the tick of a selected row | `selected-edge` | `--color-selected-edge` |
| A state's icon or edge | `state-warning-mark` | `--state-warning-mark` |
| A state's label | `state-warning-text` | `--state-warning-text` |
| A fill behind a state's label | `state-warning-tint` | `--state-warning-tint` |
| A chart series | `chart-generation` | `--chart-generation` |

The state names are `live`, `success`, `warning`, `error`, `maintenance`, `info`, `neutral` and `dirty`; swap one for `warning` above. There is no bare `ink` and no bare `state-warning`: see [Troubleshooting](../get-started/troubleshooting.md).

## Four rules that catch most mistakes

1. **Accents are never text.** The family accents (energy, material, success, warning, danger, info, live-data) are for icons, edges and fills, because several sit below 4.5:1 on a card. Text and marks that carry a state use the `state-*` tokens: `-mark` for icons and edges, `-text` for labels, `-tint` for a fill behind text.
2. **Charts use their own series tokens.** On a card the raw solar and teal accents measure 2.12:1 and 2.29:1, and two of the family colours are nearly the same under simulated deuteranopia. Every series also needs a line style and a direct label. See [Data Visualization Colors](../../realis-aero.md#data-visualization-colors).
3. **Never colour alone.** Pair colour with a mark, a label, a pattern or a stroke style, so the screen still reads in grayscale and in forced colors. See [State System](../../realis-aero.md#state-system).
4. **Do not reach for a primitive.** `aero-blue-800` is in the preset because the token file has it, and a component that uses it cannot follow a theme.

## What is measured

- Text reaches 4.5:1 on every surface it can sit on.
- Marks, control edges and focus rings reach 3:1.
- Outdoor holds text to 7:1 and marks and edges to 4.5:1.
- Chart series reach 3:1 on a card and stay at least 0.07 apart in OKLab under simulated protanopia, deuteranopia and tritanopia.

`npm run check:tokens` measures the contrast of every token pair in light, dark and outdoor, and `npm run check:cvd` measures the chart series. See [Verification](../../realis-aero.md#verification).

Previous: [Troubleshooting](../get-started/troubleshooting.md)
Next: [Button](../components/button.md)
