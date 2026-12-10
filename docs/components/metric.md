---
title: "Metric"
description: "A metric is a value, its unit and its freshness, drawn in one of eight data states that each have a mark, a text label and, where needed, an edge."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Metric

A metric is a value, its unit and its freshness, drawn in one of eight data states that each have a mark, a text label and, where needed, an edge.

The requirements and the formatting rules are in the spec, under [Metrics](../../realis-aero.md#metrics), and the states under [State System](../../realis-aero.md#state-system). They are not repeated here. This page is the short route: which state, which classes, what is accessible, and what is proven. In the specimen a metric is a [Card](card.md) with a state; the card page covers the container, this page the content.

## Choose a state

A state describes the value on the card, and it is never a colour alone. The label always says what the mark cannot.

| State | Use it when | In the specimen |
|---|---|---|
| **Live** | The value is updating now. The label carries the time of the last reading. | Built |
| **Paused** | The user froze the view. The label counts the updates waiting. | Built |
| **Stale** | The value is old. The label gives its age, and the border is dashed. | Built |
| **Offline** | The source is unreachable. The label gives the last sync, and the card is recessed. | Built |
| **Degraded** | The system works at reduced output. A 3px leading edge, with the share of expected output in the label. | Built |
| **Maintenance** | Planned work. A 3px leading edge, and the label says who and until when. It is not a fault. | Built |
| **Success** | The system of record confirmed the value. The label is in the past tense. | Built |
| **Uncertain** | The value is an estimate. A dotted border, a "≈" before the value, and the reason in the label. | Built |

A value whose quality is bad (communication lost) is replaced by "—" with the age of the failure. That is built as a table row, not as a metric card; see [Live Values and Data Quality](../../realis-aero.md#live-values-and-data-quality).

## Size

A metric has no size of its own. In a card the value is `metric-md`, the name `body-sm`, the unit `body-sm`, the freshness line and the source `caption`. `metric-lg` is the step for a primary live metric, `metric-md` the one for a card. The card pads and spaces as in [Card](card.md#size).

## Tokens

A metric has no component tokens of its own beyond the mark size (`--c-mark-size`, 16px). It is built from semantic and state tokens.

| Slot | Token | Utility |
|---|---|---|
| Value | `--text-metric-md` | `text-metric-md` |
| Name | `--text-body-sm` | `text-body-sm` |
| Name colour | `--color-text-secondary` | `text-ink-secondary` |
| Freshness and source | `--text-caption` | `text-caption` |
| Freshness colour | `--color-text-muted` | `text-ink-muted` |
| State label size | `--text-label-md` | `text-label-md` |
| Live label | `--state-live-text` | `text-state-live-text` |
| Live mark | `--state-live-mark` | `text-state-live-mark` |
| Leading edge width | `--stroke-state` | `border-s-state` |
| Offline fill | `--color-surface-inset` | `bg-surface-inset` |

Each state has a `-mark` and a `-text` token under `state-<family>`; the family is in the table below.

## In Tailwind

Put `tabular-nums` and `text-ink-primary` on `body`, as the specimen does. The live card:

```html
<article class="grid min-w-0 content-start gap-2 rounded-lg border-sm border-edge-card bg-surface p-4 shadow-1">
  <span class="inline-flex items-center gap-[6px] text-label-md font-[560] leading-[1.2] text-state-live-text">
    <svg class="size-4 flex-none text-state-live-mark" aria-hidden="true"><use href="#m-live"/></svg>
    <span>Live · 14:02:31</span>
  </span>
  <span class="text-body-sm text-ink-secondary">Roof array output</span>
  <span class="text-metric-md font-[550] leading-[1.05] tracking-[-0.01em]">42.6 <span class="text-body-sm font-normal tracking-normal text-ink-secondary">kW</span></span>
  <span class="text-caption text-ink-muted">Measured · roof array sensor</span>
</article>
```

Another state changes the family in the label and the mark, and the classes below. The edge is a real border, and only on the cards that have it.

| State | Family | Card removes | Card adds | Value adds |
|---|---|---|---|---|
| Live | `live` | — | — | — |
| Paused | `neutral` | — | — | — |
| Stale | `neutral` | `border-edge-card` | `border-dashed border-edge-control` | `text-ink-secondary` |
| Offline | `neutral` | `bg-surface shadow-1` | `bg-surface-inset shadow-none` | `text-ink-secondary` |
| Degraded | `warning` | — | `border-s-state border-s-state-warning-mark ps-[calc(var(--space-4)-var(--stroke-state)+var(--stroke-sm))]` | — |
| Maintenance | `maintenance` | — | `border-s-state border-s-state-maintenance-mark ps-[calc(var(--space-4)-var(--stroke-state)+var(--stroke-sm))]` | — |
| Success | `success` | — | — | — |
| Uncertain | `neutral` | `border-sm border-edge-card p-4` | `border-lg border-dotted border-edge-control p-[calc(var(--space-4)-var(--stroke-sm))]` | — |

The calculated padding keeps the content where it was when a thicker border appears. The preset has no weight, line-height or tracking utilities, so the type steps in the example need those arbitrary values; see Gaps.

## Accessibility

- **Never colour alone.** Every state has a mark of at least 14px and a text label, and the edge is a border. Each mark belongs to one state. The only shared marks are bad and offline, and unsaved and queued.
- **The label says what the mark cannot:** the age of stale data, the reason for uncertainty, who is doing maintenance and until when.
- **Tabular figures** keep digits aligned, so a value that changes does not shift its neighbours.
- **A fresh reading may pulse its mark once and settle.** Nothing loops, and under reduced motion the label carries the state.
- **Forced colors:** the edges stay borders (3px for degraded and maintenance, dashed for stale, dotted for uncertain), and marks take the system text colour.
- **Right to left:** the leading edge follows the direction (`border-s-state`, `ps-`), and the spec isolates a number with `<bdi>`; see [Right to Left](../../realis-aero.md#right-to-left).
- **Screen readers:** the spec's pattern gives value, unit, change, freshness and source in one sentence; see [Screen Reader Metric Pattern](../../realis-aero.md#screen-reader-metric-pattern).

## What is measured

| Claim | Where it is measured |
|---|---|
| Each of the eight states is on the page with a text label and a visible mark, and no two states share a mark except the two named pairs | `npm run check:render` |
| Painted text reaches its contrast target on the surface it sits on, in light, dark and outdoor | `npm run check:render` |
| State edges are real borders (3px, dashed, dotted) in forced colors, and a card without the state has none | `npm run check:render` |
| Digits are tabular | `npm run check:render` |
| Every character a metric draws as text (digits, signs, units, the "≈") is in a bundled face, so no device substitutes a font | `npm run check:glyphs` |
| Each state above is computed the same as the specimen's card, in light, dark and outdoor | `npm run check:docs` |
| Every utility in the token table exists in the preset and points at the token named | `npm run check:docs` |

## Gaps

- **Type weight, line height and tracking have no utilities.** The spec gives the value 550, 1.05 and −0.01em, but `text-metric-md` sets only the size. Under Tailwind's preflight the line height is then 1.5 × 28px = 42px, not 29.4px, and the weight is 400. The example writes the three with arbitrary values (`font-[550]`, `leading-[1.05]`, `tracking-[-0.01em]`). The label and the name have the same gap.
- **Each state needs two to four class changes.** The specimen sets a state once as an attribute and its colours follow (`--s-mark`, `--s-text`). The preset has no equivalent, so the table above is what a component has to encode.
- **No utility keeps the content still when an edge appears.** The calculated `ps-` and `p-` values duplicate the arithmetic of the specimen.
- **`gap-[6px]` between mark and text is a local value.** There is no token for it, and `size-4` equals the mark size only while `--space-4` is 16px.
- **The live pulse has no preset support.** The preset has the duration (`live-pulse`) but no keyframes.
- **The spec's screen reader sentence is not in the specimen.** Its metric cards read as their visible text, and no check hears them.
- **A delta and a confidence level have no slot of their own.** The specimen puts the comparison and the source on the last line, as text.

Previous: [Field](field.md)
