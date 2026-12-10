---
title: "Troubleshooting"
description: "Find the symptom, get the cause and the fix. Each one was reproduced in a Tailwind v3 build and in Chromium, and `npm run check:docs` reproduces it again."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Troubleshooting

Find the symptom, get the cause and the fix. Each one was reproduced in a Tailwind v3 build and in Chromium, and `npm run check:docs` reproduces it again.

None of these stops the build, and all but one print nothing in the browser console; the exception is a broken font URL, where the browser logs the failed request. They apply to the token file and the [Tailwind v3 preset](../../realis-aero.md#token-export). Tailwind v4 is not covered.

| Symptom | Cause |
|---|---|
| [`bg-white`, `text-gray-500` or `bg-blue-500` does nothing](#bg-white-text-gray-500-or-bg-blue-500-does-nothing) | The preset replaces Tailwind's palette. |
| [`bg-surface/50` does nothing](#bg-surface50-does-nothing) | Colours are variables, which take no opacity modifier. |
| [`text-ink` does nothing](#text-ink-does-nothing) | Most colour groups have no bare name. |
| [Nothing is themed, and `h-control` is only as tall as its text](#nothing-is-themed-and-h-control-is-only-as-tall-as-its-text) | The token file is not loaded. |
| [The text is in a system font](#the-text-is-in-a-system-font) | The fonts are not declared, or their URLs broke. |
| [The theme ignores my toggle](#the-theme-ignores-my-toggle) | `data-theme` is not set on the root. |
| [Controls are one height in every density](#controls-are-one-height-in-every-density) | `data-density` is not set. |
| [A themed panel looks like the page around it](#a-themed-panel-looks-like-the-page-around-it) | A derived token is declared on `:root` alone. |

## `bg-white`, `text-gray-500` or `bg-blue-500` does nothing

**Cause.** The preset replaces Tailwind's palette instead of extending it, so these names do not exist and Tailwind generates no CSS for them. This is deliberate: an off-system colour should not be one class away.

**Fix.** Pick a role, not a hue: `bg-surface`, `text-ink-secondary`, `bg-action-primary`. The [Color](../foundations/color.md) page maps each need to its name.

## `bg-surface/50` does nothing

**Cause.** Every colour in the preset is a plain `var(--…)`, and Tailwind v3 cannot apply an opacity modifier to a value like that, so it generates nothing for `bg-surface/50` or `bg-action-primary/20`.

**Fix.** For a soft fill, use a state tint such as `bg-state-warning-tint`. Use the `glass` tokens only where [glass is allowed](../../realis-aero.md#where-glass-is-allowed), with text on a reading plate.

## `text-ink` does nothing

**Cause.** Only `surface` and `rail` have a bare name. `ink`, `edge`, `action`, `accent`, `chart` and `state` need their second part, so `text-ink` is not generated.

**Fix.** Use `text-ink-primary`, `border-edge-card`, `bg-action-primary` or `text-state-warning-text`.

**Why you may not notice.** In light the unstyled text is black and `ink-primary` is `#11181C`, which look the same. In dark the text still inherits the page's own colour. Both are slightly wrong and neither looks broken.

## Nothing is themed, and `h-control` is only as tall as its text

**Cause.** The token file is not loaded. The utilities are `var(--…)` references and nothing defines the variables, so backgrounds are transparent and `h-control` has no height to take.

**Fix.** Load [`tokens/realis-aero.tokens.css`](../../tokens/realis-aero.tokens.css) once, ahead of your own styles.

## The text is in a system font

**Cause.** Either of two:

1. The faces are not declared. The font stack starts with Source Sans 3, but with no `@font-face` the browser quietly uses the next family.
2. They are declared and their URLs are broken. Tailwind's CLI inlines an `@import`ed stylesheet without rewriting its `url()`s, so the browser asks for `source-sans-3-upright.woff2` next to your output CSS, gets a 404, and the face's status becomes `error`.

**Diagnose.** In the browser console, run `[...document.fonts].map(f => f.family + ': ' + f.status)`. Every face you use should say `loaded`.

**Fix.** Load [`fonts/realis-aero.fonts.css`](../../fonts/realis-aero.fonts.css) as its own stylesheet, from where the woff2 files sit, instead of importing it through the CLI. With that, the face reached `loaded`. A bundler that rewrites `url()`s was not tried here.

## The theme ignores my toggle

**Cause.** With no `data-theme` on `<html>`, the system preference decides between light and dark. Your toggle has to set the attribute: `data-theme="light"` on a dark system gives a light page, and with the attribute removed the page follows the system again.

**Fix.** Set `data-theme` on `<html>` from your toggle. See [How it works](how-it-works.md).

## Controls are one height in every density

**Cause.** `data-density` is not set, or it is set on an element that does not contain the controls. It applies to that element and everything inside it. Without it, controls are 36px, and a coarse pointer gets touch.

**Fix.** Set `data-density="comfortable"`, `"compact"` or `"touch"` on `<html>`, or on the region that should change. `h-control` is then 36, 28 or 44px.

## A themed panel looks like the page around it

**Cause.** A token that points at another token is computed where it is declared. If a copy of the token file declares such a token on `:root` alone, a panel with its own `data-theme` keeps the root theme's value. The token file declares them on `:root, [data-theme]` for this reason.

**Fix.** Keep that selector when you copy or edit tokens, and prefer importing the file to retyping it. The [render check](../../realis-aero.md#verification) proves it on a dark panel inside a light page.

## How these were checked

Each entry above was reproduced with Tailwind 3.4.19 and Chromium against the v0.6 preset and token file, and `npm run check:docs` repeats the reproduction, so a change to the preset that makes an entry untrue fails the check.

Previous: [How it works](how-it-works.md)
Next: [Color](../foundations/color.md)
