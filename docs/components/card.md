---
title: "Card"
description: "A card is layer L2 of a five-layer ladder: tone first, then a hairline, then shadow, and never an empty box."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Card

A card is layer L2 of a five-layer ladder: tone first, then a hairline, then shadow, and never an empty box.

The anatomy and the variants are in the spec, under [Cards & Panels](../../realis-aero.md#cards--panels), and the layers under [Surface Layering](../../realis-aero.md#surface-layering-tonal-ladder--v03). They are not repeated here. This page is the short route: which variant, which layer, which tokens, and what is proven.

## Choose a variant

A card says one thing about the system: a state, a metric, an action or a relationship. If it has nothing to say, it is not a card.

| Variant | Use it for | In the specimen |
|---|---|---|
| **Metric card** | One value with its unit, freshness and state; see [Metric](metric.md) | Built |
| **Control panel** | Inputs and confirmations in one place; see [Field](field.md) | Built |
| **System card** | A health state with its subsystems and maintenance context | Specified only |
| **Narrative card** | Short explanatory text with measured evidence | Specified only |
| **Hero panel** | A large glass panel over imagery, with its text on plates | The material is built; see [Glass](../../realis-aero.md#glass) |

## Layers

Depth is read from tone, then from the hairline, then from shadow. Each layer has one job, and the preset names each one.

| Layer | Role | Utilities |
|---|---|---|
| **L0 Rail** | Persistent navigation | `bg-rail` |
| **L1 Canvas** | The workspace behind everything | `bg-canvas` |
| **L2 Card** | A panel, a step, a metric | `bg-surface` `border-edge-card` `shadow-1` |
| **L3 Inset** | A region inside a card: a table head, a track, a drop zone | `bg-surface-inset` |
| **L4 Overlay** | A dialog or a side panel, over a scrim | `bg-surface` `bg-scrim` `shadow-4` |

A component placed on the canvas uses the card surface, not `surface-raised`. A raised track on the canvas nearly disappears. The separation targets are in the spec.

## Size

A card has no height of its own. The specimen pads its body with `space-4` and separates its parts with `space-3`. In a grid, give the card `min-w-0` so a long value cannot widen its column. The specimen's grid uses a 232px minimum column, which is a local value with no token.

## Tokens

The card's slots are component tokens, each mapped to a semantic token.

| Component token | Semantic token |
|---|---|
| `--c-card-bg` | `--color-surface` |
| `--c-card-border` | `--color-border-card` |

The preset exports semantic tokens and not component tokens, so in Tailwind the card is built from the utilities below. Radius, elevation and spacing have no component token.

| Slot | Token | Utility |
|---|---|---|
| Surface | `--color-surface` | `bg-surface` |
| Hairline | `--color-border-card` | `border-edge-card` |
| Hairline width | `--stroke-sm` | `border-sm` |
| Radius | `--radius-lg` | `rounded-lg` |
| Elevation | `--shadow-1` | `shadow-1` |
| Inset region | `--color-surface-inset` | `bg-surface-inset` |
| Inset radius | `--radius-sm` | `rounded-sm` |
| Body padding | `--space-4` | `p-4` |
| Gap between parts | `--space-3` | `gap-3` |

## In Tailwind

A card with an inset region, as the specimen's tonal ladder draws it:

```html
<div class="min-w-0 rounded-lg border-sm border-edge-card bg-surface shadow-1">
  <div class="grid gap-3 p-4">
    <span class="text-caption text-ink-muted">L2 card</span>
    <div class="rounded-sm bg-surface-inset p-3">
      <span class="text-caption text-ink-muted">L3 inset · table heads, tracks, drop zones</span>
    </div>
  </div>
</div>
```

A card that carries a state changes more than its colour; see [Metric](metric.md).

## Accessibility

- **A card is not the only carrier of its state.** A state card has a mark and a text label, and its edge is a real border (see [Metric](metric.md)).
- **Contrast is measured on the card.** Every text token is measured on the card surface, and on the inset and selected surfaces a card can contain.
- **Selected re-points, it does not override.** On a selected item, muted text steps up to its on-selected token once, on the selected element.
- **Forced colors** removes shadows and backgrounds, so the hairline is a border and the card keeps its outline.
- **Print:** the specimen keeps a card on one page (`break-inside: avoid`).

## What is measured

| Claim | Where it is measured |
|---|---|
| The rail, the card and the inset are each at least 1.12:1 from their neighbour, and every text token reaches its target on every surface it can sit on | `npm run check:tokens` |
| A `data-theme` subtree resolves its own card tone | `npm run check:render` |
| A card without a state has no state edge, even in forced colors | `npm run check:render` |
| The example above is computed the same as the specimen's card, in light, dark and outdoor | `npm run check:docs` |
| Every utility in the two tables above exists in the preset and points at the token named | `npm run check:docs` |

## Gaps

- **System card and Narrative card are specified but not built.** The specimen has no example of either.
- **The spec gives elevations two ways.** The ladder puts the card at elevation 1, while the Elevation & Shadow table lists elevation 1 for inputs and small chips and elevation 2 for compact cards. The specimen follows the ladder.
- **The overlay's separation is not measured.** The ladder states 2.8:1 between the L4 overlay and the dimmed page, and no check asserts it.
- **There is no Tailwind route for component tokens.** A change to `--c-card-bg` flows to the specimen, but not to a page built from `bg-surface`.
- **A card's header and action slots have no markup in the specimen.** Only the body is a class (`card__body`); the spec's header, context and action are not drawn.

Previous: [Button](button.md)
Next: [Dialog](dialog.md)
