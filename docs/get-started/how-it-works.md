---
title: "How it works"
description: "Three token tiers, themes and densities set by attribute, and one rule: components use semantic tokens only, so a theme change needs no rebuild."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# How it works

Three token tiers, themes and densities set by attribute, and one rule: components use semantic tokens only, so a theme change needs no rebuild.

## Tokens come in three tiers

| Tier | Looks like | Who uses it |
|---|---|---|
| **Primitive** | `--aero-blue-800` | Nobody but the token file. Raw ramps. |
| **Semantic** | `--color-surface-inset`, `--state-warning-text` | Components. Themes re-point these and nothing else. |
| **Component** | `--c-button-primary-bg` | One component's named slots, mapped to semantic tokens. |

The full rules are in [Token Architecture](../../realis-aero.md#token-architecture).

## A theme is an attribute

Themes and densities are set with attributes, on any element, and everything inside follows.

```html
<html data-theme="dark" data-density="compact" dir="ltr">
  <aside data-theme="light">A light panel on a dark page.</aside>
</html>
```

- **`data-theme`** is `light`, `dark` or `outdoor`. With none on the root, the system preference picks light or dark. See [Setting a Theme](../../realis-aero.md#setting-a-theme).
- **`data-density`** is `comfortable`, `compact` or `touch`: controls of 36, 28 or 44px. With none, a coarse pointer gets touch and everything else gets comfortable. See [Density](../../realis-aero.md#density).
- **`data-reduced-transparency="true"`** on the root turns glass into solid surfaces. The browser's own preference is honoured where it exists.
- **`dir="rtl"`** on the root mirrors the layout, because positions and edges are logical, not physical. See [Right to Left](../../realis-aero.md#right-to-left).

A theme change is a different set of values for the same variable names, so nothing is rebuilt. This holds with Tailwind too: the [preset](../../realis-aero.md#token-export) emits `var(--…)`, so `bg-surface` follows `data-theme` at run time.

## Components use semantic tokens only

A component that names a primitive cannot follow a theme. The sharpest case was the Ruled Sheet's focus label, which used the primitives `aero-blue-800` and `aero-blue-600`: in dark they measured 1.45:1 and 2.50:1, so the pattern could not ship in dark. The semantic tokens `state-info-text` and `selected-edge` measure 7.61:1 to 8.70:1 there. The [changelog](../../CHANGELOG.md) has the full account. A product may adjust primitives within the measured targets, and does not repurpose a semantic token or add a family.

## No state rests on one cue

Every state has a **mark** (a shape), a **text label** and, where it needs one, an **edge** that is a real border. Colour reinforces. The test is to view the screen in grayscale and in forced colors and still tell every state apart. See [State System](../../realis-aero.md#state-system).

## Glass is optional by construction

Bare glass carries no text: text sits on a reading plate. Outdoor, reduced transparency, print, forced colors and a browser without `backdrop-filter` all turn glass into the solid surface of its layer, so the interface never depends on it. See [Glass](../../realis-aero.md#glass).

## Every claim has a check

Contrast, colour-vision safety, rendering, the token export and character coverage are measured by scripts, and `npm run check` runs them. Building the checks found real defects in earlier versions, and each one was corrected in the spec; the [changelog](../../CHANGELOG.md) lists them. See [Verification](../../realis-aero.md#verification).

Previous: [Introduction](introduction.md)
Next: [Troubleshooting](troubleshooting.md)
