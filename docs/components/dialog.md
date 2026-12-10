---
title: "Dialog"
description: "A dialog interrupts the flow for one decision: solid over a scrim, focus on the safest answer, and Escape always leaves it."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Dialog

A dialog interrupts the flow for one decision: solid over a scrim, focus on the safest answer, and Escape always leaves it.

The rules are in the spec, under [Modals & Dialogs](../../realis-aero.md#modals--dialogs), and the overlay is layer L4 in [Surface Layering](../../realis-aero.md#surface-layering-tonal-ladder--v03). They are not repeated here. This page is the short route: which variant, which classes, what is accessible, and what is proven.

## Choose a variant

Use a modal only for a decision that interrupts the current flow. To inspect something or to write, prefer a side panel.

| Variant | Use it for | In the specimen |
|---|---|---|
| **Confirmation** | A decision with consequences, in an `alertdialog`. It says what will happen in plain words. | Built |
| **Side panel** | Inspecting or writing without leaving the page, in a `dialog`. It is a workspace of its own. | Built |
| **Overlay surface** | The L4 layer itself: solid over a defined scrim, with no blur | Built as a surface demo |

The confirmation is the Writing Workspace's discard prompt. The side panel is the Writing Workspace itself; see [Writing Workspace](../../realis-aero.md#writing-workspace).

## Size

A confirmation is as wide as its content up to 420px, and the specimen centres it. That width has no token. Its actions are buttons at the density's control height; see [Button](button.md#size).

## Tokens

A dialog has no component tokens. It is built from semantic tokens.

| Slot | Token | Utility |
|---|---|---|
| Surface | `--color-surface` | `bg-surface` |
| Hairline | `--color-border-card` | `border-edge-card` |
| Hairline width | `--stroke-sm` | `border-sm` |
| Radius | `--radius-lg` | `rounded-lg` |
| Elevation | `--shadow-4` | `shadow-4` |
| Scrim | `--color-scrim` | `bg-scrim` |
| Padding | `--space-5` | `p-5` |
| Gap between parts | `--space-3` | `gap-3` |
| Title | `--text-heading-md` | `text-heading-md` |
| Body | `--text-body-sm` | `text-body-sm` |
| Body colour | `--color-text-secondary` | `text-ink-secondary` |

## In Tailwind

The discard confirmation. The two buttons are left bare here; style them from [Button](button.md#in-tailwind), which documents only the primary so far:

```html
<div class="fixed inset-0 z-[100] grid place-items-center bg-scrim">
  <div role="alertdialog" aria-modal="true" aria-labelledby="discard-t" aria-describedby="discard-d"
       class="grid max-w-[420px] gap-3 rounded-lg border-sm border-edge-card bg-surface p-5 text-ink-primary shadow-4">
    <h2 id="discard-t" class="text-heading-md font-[520] leading-[1.25]">Discard your changes?</h2>
    <p id="discard-d" class="text-body-sm text-ink-secondary">The changes you made to this entry will not be saved.</p>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-intra">
      <button type="button">Keep editing</button>
      <button type="button">Discard</button>
    </div>
  </div>
</div>
```

The preset has no z-index or max-width scale, so `z-[100]` and `max-w-[420px]` are local values.

## Accessibility

- **The role says what it is.** A decision uses `role="alertdialog"` with `aria-modal="true"`, and it is named by its title (`aria-labelledby`) and described by its body (`aria-describedby`). A side panel uses `role="dialog"`.
- **Focus starts on the safest answer.** In the discard prompt that is "Keep editing", not "Discard".
- **Focus is trapped.** Tab and Shift+Tab wrap inside the dialog, and the page behind a side panel is inert.
- **Escape always leaves, and means the safe answer.** In the discard prompt it keeps editing, with the changes intact, and focus returns to where it was.
- **A side panel also has a close button**, as well as Escape.
- **The consequence is in plain words.** The body says what will happen, not "Are you sure?".
- **One filled action.** The destructive answer is the filled one, and the other is outlined.
- **No blur behind it.** The scrim is a defined tone and the surface is solid, so nothing moves behind the text.

## What is measured

| Claim | Where it is measured |
|---|---|
| The side panel is a labelled modal `dialog`, the page behind it is inert, and focus moves into it | `npm run check:render` |
| Tab and Shift+Tab wrap inside the panel, and Escape closes it and returns focus | `npm run check:render` |
| The discard confirmation is an `alertdialog` that starts on "Keep editing", wraps Tab, and treats Escape as keep editing | `npm run check:render` |
| Text on the overlay surface reaches its contrast target in light, dark and outdoor | `npm run check:render` |
| The example above is computed the same as the specimen's confirmation, in light, dark and outdoor | `npm run check:docs` |
| Every utility in the token table exists in the preset and points at the token named | `npm run check:docs` |

## Gaps

- **The spec lists dialogs on two layers.** The ladder puts dialogs on L2 in one row and on L4 in another, and the Elevation & Shadow table limits elevation 4 to hero overlays. The specimen draws them on L4 with elevation 4.
- **The confirmation has no close button.** The spec requires Escape, a close button and a focus trap. The specimen's confirmation has the first and the last, and two answers in place of a close button.
- **The overlay's separation is not measured.** The ladder states 2.8:1 between the overlay and the dimmed page, and no check asserts it.
- **There is no confirmation for a critical setting.** The spec requires one for automation, safety, energy and maintenance settings, and no specimen shows it.
- **No toast or alert.** Alerts are specified under [Alerts & Notifications](../../realis-aero.md#alerts--notifications) and not built, so there is no page for them.
- **Screen readers.** How a screen reader announces the dialog is not measured.

Previous: [Card](card.md)
Next: [Field](field.md)
