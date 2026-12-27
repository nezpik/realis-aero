---
title: "Field"
description: "A field has a visible label, a control at the density's height, a fixed unit and a message that says how to fix it, in eight built states."
version: "0.7"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Field

A field has a visible label, a control at the density's height, a fixed unit and a message that says how to fix it, in eight built states.

The rules are in the spec, under [Forms & Inputs](../../realis-aero.md#forms--inputs), and the states under [Editing and Interaction States](../../realis-aero.md#editing-and-interaction-states). They are not repeated here. This page is the short route: which state, which classes, what is accessible, and what is proven. It covers a field for a value. Long prose goes on the [Ruled Sheet](../../realis-aero.md#ruled-sheet-writing--reading).

## Choose a state

| State | Use it when | In the specimen |
|---|---|---|
| **Rest** | The field is editable and has a value. The message gives the range or the format. | Built |
| **Placeholder** | The field is empty. The placeholder is an example in italics, never the label. | Built |
| **Error** | The value is refused. A coral control edge resting in a coral [holder](../../realis-aero.md#the-holder), a mark, and a message that says how to correct it. | Built |
| **Warning** | The value is allowed but worth a second look. A solar edge, a mark and a message. | Built |
| **Unsaved** | The value changed. An ink dot after the label, and "Unsaved · was …" under the field. | Built |
| **Queued** | The change waits for the network. The dot, a mark and "Queued · syncs when the network returns". | Built |
| **Disabled** | The user cannot change it now. The reason is given, and the control stays focusable. | Built |
| **Read-only** | A computed value. It has no edge and takes the surface it sits on. | Built |

Error outranks warning: when a value has both, show the error.

## Size

The control is at least the density's height: 36px comfortable, 28px compact, 44px touch, and never below 24px. In Tailwind `min-h-control` sets the minimum, and `px-pad` the horizontal padding. Neighbouring fields keep a gap of at least 12px. See [Density](../../realis-aero.md#density).

## Tokens

The field's slots are component tokens, each mapped to a semantic token.

| Component token | Semantic token |
|---|---|
| `--c-field-bg` | `--color-surface` |
| `--c-field-border` | `--color-border-control` |
| `--c-field-placeholder` | `--color-text-muted` |

The preset exports semantic tokens, so in Tailwind the field is built from these utilities.

| Slot | Token | Utility |
|---|---|---|
| Control fill | `--color-surface` | `bg-surface` |
| Control edge | `--color-border-control` | `border-edge-control` |
| Edge width | `--stroke-sm` | `border-sm` |
| Radius | `--radius-sm` | `rounded-sm` |
| Label | `--text-label-md` | `text-label-md` |
| Label colour | `--color-text-secondary` | `text-ink-secondary` |
| Value | `--text-body-sm` | `text-body-sm` |
| Placeholder and unit | `--color-text-muted` | `text-ink-muted` |
| Message | `--text-caption` | `text-caption` |
| Error edge | `--state-error-mark` | `border-state-error-mark` |
| Error text | `--state-error-text` | `text-state-error-text` |
| Holder stroke | `--stroke-state` | `held-close` |
| Disabled fill | `--color-disabled-fill` | `bg-disabled-fill` |
| Disabled text | `--color-disabled-text` | `text-disabled-text` |
| Focus ring | `--color-focus-ring` | `outline-focus-ring` |

## In Tailwind

The field at rest. The ring is on the control, so it surrounds the unit as well as the input. The input sets `tabular-nums` itself: under Tailwind's preflight a form control does not inherit it from `body`.

```html
<div class="grid min-w-0 content-start gap-[6px]">
  <label class="flex items-center gap-2 text-label-md font-[560] text-ink-secondary" for="setpoint">Setpoint</label>
  <div class="flex min-h-control items-center rounded-sm border-sm border-edge-control bg-surface focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus-ring">
    <input id="setpoint" class="min-w-0 flex-1 self-stretch border-0 bg-transparent px-pad text-body-sm tabular-nums text-inherit outline-none placeholder:italic placeholder:text-ink-muted" value="21.5" inputmode="decimal" aria-describedby="setpoint-m">
    <span class="pe-pad text-body-sm text-ink-muted">°C</span>
  </div>
  <span class="flex items-start gap-[6px] text-caption text-ink-muted" id="setpoint-m">Range 16–26 °C</span>
</div>
```

The other states change the classes below. A mark in the message is the state's own, drawn before the text.

| State | Control removes | Control adds | Input adds | Message colour | Mark |
|---|---|---|---|---|---|
| Rest | — | — | — | `text-ink-muted` | — |
| Error | `border-edge-control` | `border-state-error-mark held-close holder-state-error-mark` | — | `text-state-error-text` | `error` |
| Warning | `border-edge-control` | `border-state-warning-mark` | — | `text-state-warning-text` | `warning` |
| Disabled | `border-edge-control bg-surface` | `bg-disabled-fill border-edge-card text-disabled-text` | — | `text-ink-muted` | — |
| Read-only | `border-edge-control bg-surface` | `border-transparent bg-transparent` | `ps-0` | `text-ink-muted` | — |

Unsaved and Queued add a mark to the label and change the message; they are not in this table.

## Accessibility

- **The label is always visible and tied to the control** with `for`. A placeholder is an example, in italics and the muted colour, and never the name. A read-only value is named by its caption.
- **An invalid field says so and says why.** Set `aria-invalid="true"` and tie the message with `aria-describedby`. The message gives the fix ("Above the pump maximum of 400 L/min. Enter 400 or less."), and the error has a mark and a holder as well as its colour.
- **A warning is allowed.** It has its own mark and text, and the value is kept.
- **Disabled stays focusable.** Use `aria-disabled="true"` with `readonly`, not the `disabled` attribute, and give the reason as the description. The fill is neutral, never reduced opacity.
- **Focus is a 2px solar ring** with a 2px offset on the control, never a glow alone, and never removed.
- **A number field says its unit** in a fixed label beside the value, and uses `inputmode="decimal"`.
- **Forced colors:** the error keeps its holder, a 3px border.
- **Right to left:** the unit and the padding use logical utilities (`pe-pad`, `ps-0`), and the holder follows the direction.
- **Critical inputs** (automation, safety, energy, maintenance) require confirmation; see [Dialog](dialog.md).

## What is measured

| Claim | Where it is measured |
|---|---|
| Every focusable field shows a solid ring of at least 2px, and targets are at least 36px high in comfortable density | `npm run check:render` |
| Neighbouring fields keep a gap of at least 12px, whatever the length of their message | `npm run check:render` |
| A disabled control is focusable, has a reason and is not faded | `npm run check:render` |
| Error and warning each have a text label and a mark of at least 14px | `npm run check:render` |
| The error field keeps its holder in forced colors | `npm run check:render` |
| In the writing workspace an invalid field is `aria-invalid`, described by its error, and its edge turns coral | `npm run check:render` |
| Painted text, including each field's message, reaches its contrast target in light, dark and outdoor | `npm run check:render` |
| Each state in the table is computed the same as the specimen's field, and so is the focus ring, in light, dark and outdoor | `npm run check:docs` |
| Every utility in the token table exists in the preset and points at the token named | `npm run check:docs` |

## Gaps

- **Focus has no border change.** The spec says "Solar ring plus clear border change". The specimen draws the ring on the control and leaves the edge as it was, and that is what the checks measure.
- **Type weight has no utility.** The label's 560 needs `font-[560]`, as in [Metric](metric.md#gaps).
- **The ring is three utilities.** `outline-2` is Tailwind's own 2px and equals `--stroke-lg` only by coincidence; the preset has no outline width.
- **Local values:** `gap-[6px]` between a field's parts has no token.
- **Unsaved and Queued are not in the Tailwind table.** The specimen builds them, and they are measured in the specimen, but this page does not prove a class list for them.
- **Only a text field is built.** Select, checkbox, radio, switch and slider are specified under [Toggles, Sliders & Controls](../../realis-aero.md#toggles-sliders--controls), and have no specimen of this kind.

Previous: [Dialog](dialog.md)
Next: [Metric](metric.md)
