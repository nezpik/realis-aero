---
title: "Button"
description: "Five specified variants (three built in the specimen), a 2px solar focus ring, and a disabled state that stays focusable and says why."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Button

Five specified variants (three built in the specimen), a 2px solar focus ring, and a disabled state that stays focusable and says why.

The anatomy, the variant specs and the full states table are in the spec, under [Buttons](../../realis-aero.md#buttons), and are not repeated here. This page is the short route: which variant, which tokens, what makes it accessible, and what is proven.

## Choose a variant

| Variant | Use it for | In the specimen |
|---|---|---|
| **Primary** | The main action | Built |
| **Secondary** | A supporting action | Built |
| **Tertiary** | A low-emphasis action | Specified only |
| **Danger** | A destructive or critical action | Built |
| **System** | An operational control | Specified only |

In a dialog, and in the footer of the [Writing Workspace](../../realis-aero.md#writing-workspace), there is one filled action.

## Size

A button is at least the density's control height: 36px comfortable, 28px compact, 44px touch, and never below 24px. The specimen sets it as a minimum; in Tailwind, `h-control` fixes it and `min-h-control` sets the minimum. See [Density](../../realis-aero.md#density).

## Tokens

The button's slots are component tokens, each mapped to a semantic token.

| Component token | Semantic token |
|---|---|
| `--c-button-primary-bg` | `--color-action-primary` |
| `--c-button-primary-bg-hover` | `--color-action-primary-hover` |
| `--c-button-primary-fg` | `--color-text-on-action` |
| `--c-button-danger-bg` | `--color-action-danger` |
| `--c-button-danger-bg-hover` | `--color-action-danger-hover` |
| `--c-button-disabled-bg` | `--color-disabled-fill` |
| `--c-button-disabled-fg` | `--color-disabled-text` |

Secondary has no component tokens. The specimen builds it from `surface`, `ink-primary` and `edge-control`.

## In Tailwind

With the [v3 preset](../../realis-aero.md#token-export), the primary button is:

```html
<button type="button" class="inline-flex h-control items-center rounded-pill bg-action-primary px-pad text-ink-on-action hover:bg-action-primary-hover">
  Apply changes
</button>
```

The label colour is `ink-on-action`, not `ink-primary`. Colours here do not take opacity modifiers; see [Troubleshooting](../get-started/troubleshooting.md).

## Accessibility

- **Focus** is a 2px solar ring with a 2px offset, never a glow alone. The ring has its own token (`focus-ring`) and re-points on a selected surface.
- **Disabled stays focusable.** Use `aria-disabled="true"`, not the `disabled` attribute, and tie the reason to the button with `aria-describedby`. The reason is also announced when the button is activated. The fill is neutral (`disabled-fill`, `disabled-text`) and never reduced opacity.
- **Forced colors:** primary and danger become outlined with a 3px border, and a disabled button gets a dashed border, so nothing depends on a fill.
- **Reduced motion:** motion tokens drop to 0ms, and the specimen removes the button's transition.
- **Offline:** disable the action and show the last-known sync context.

```html
<button type="button" class="…" aria-disabled="true" aria-describedby="why-disabled">Publish report</button>
<p id="why-disabled">Add a title before publishing.</p>
```

## What is measured

| Claim | Where it is measured |
|---|---|
| The label on every filled action reaches the text contrast target in every theme | `npm run check:tokens` |
| The focus ring is a solid line of at least 2px | `npm run check:render` |
| Controls are at least 36px high in comfortable density, and 28px in compact | `npm run check:render` |
| A disabled control is focusable, has a reason and is not faded | `npm run check:render` |
| In forced colors the primary button has a 3px border and the disabled one a dashed border | `npm run check:render` |

## Gaps

These are stated so nobody assumes they are covered.

- **Tertiary and System are specified but not built.** The specimen defines `btn--primary`, `btn--secondary` and `btn--danger` only.
- **Only the primary has a Tailwind example,** and it sets the colour, the height and the shape. The specimen's primary also has a faint solar gradient, `shadow-2`, a 560 weight and wider padding, and Secondary and Danger have no class list here yet.
- **Loading and Offline have no specimen.** No button in the specimen shows them, so no check covers them.
- **The spec and the specimen disagree on Secondary's border.** The spec says an aerospace-blue border; the specimen draws the control edge (`edge-control`), and that is what the checks measure.

Previous: [Color](../foundations/color.md)
Next: [Card](card.md)
