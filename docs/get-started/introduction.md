---
title: "Introduction"
description: "A design system for interfaces that show how a real system is doing: tokens you import, a spec you read, and checks that hold both to a browser."
version: "0.6"
---

> Index of all pages for agents: [llms.txt](../../llms.txt)

# Introduction

A design system for interfaces that show how a real system is doing: tokens you import, a spec you read, and checks that hold both to a browser.

## What it is

Realis Aero is a design system for a future that can actually be built. An interface made with it shows what is happening in a real system, with its unit, its age and its uncertainty, and it stays calm because the system behind it is monitored and repairable. It rejects the opposite: glow, gloss and "everything is solved" messaging. The test is the [Anti-Escapism rule](../../realis-aero.md#6-anti-escapism-rule): every optimistic cue must be backed by an engineering cue.

## What is in the repository

| Piece | What it is | Where |
|---|---|---|
| **Spec** | One long document: principles, tokens, materials, states, components, implementation, verification. | [`realis-aero.md`](../../realis-aero.md) |
| **Tokens** | CSS custom properties in three tiers, for light, dark and outdoor, in three densities. The source of truth for every value. | [`tokens/realis-aero.tokens.css`](../../tokens/realis-aero.tokens.css) |
| **Export** | DTCG JSON, a Tailwind v3 preset and a React Native module, generated from the token file. | [`tokens/dist/`](../../tokens/dist/) |
| **Fonts** | Three bundled faces under the SIL Open Font License. Nothing depends on a system font. | [`fonts/`](../../fonts/) |
| **Specimen** | Working pages: every state, a keyboard-operable table, glass, settings, the Ruled Sheet. | [`specimen/`](../../specimen/) |
| **Checks** | Scripts that measure contrast, colour-vision safety, rendering, the export and character coverage. | [`tools/`](../../tools/), `npm run check` |
| **Realis Pale** | A separate dusk direction for personal knowledge tools. | [`realis-pale.md`](../../realis-pale.md) |

## Six rules to design by

Each links to its full statement in the spec.

1. [**Feasibility is beauty.**](../../realis-aero.md#1-feasibility-is-beauty) Every visual decision should imply a working system: show metrics, tolerances, states and thresholds, not decorative futurism.
2. [**Honest translucency.**](../../realis-aero.md#2-honest-translucency) Glass reveals. Remove the backdrop: if the panel says the same thing, it should not be glass. Bare glass carries no text.
3. [**Earned optimism.**](../../realis-aero.md#3-earned-optimism) Hope comes from clarity, progress and control, never from "effortless perfection".
4. [**Repairable beauty.**](../../realis-aero.md#4-repairable-beauty) Modular, maintained, touched by use. Degraded states are designed, not hidden.
5. [**Measured nature-tech symbiosis.**](../../realis-aero.md#5-measured-nature-tech-symbiosis) Nature appears as data and constraints, not as wallpaper.
6. [**Anti-escapism.**](../../realis-aero.md#6-anti-escapism-rule) If the interface still looks beautiful with every metric, state and constraint removed, it is drifting.

## Find your way

| Page | Read it when |
|---|---|
| [How it works](how-it-works.md) | You want the model before the details: tiers, attributes, fallbacks. |
| [Troubleshooting](troubleshooting.md) | A utility, a theme or a font silently does nothing. |
| [Color](../foundations/color.md) | You are choosing a colour token. |
| [Button](../components/button.md) | You are building or reviewing a button, or writing the next component page. |
| [Card](../components/card.md) | You are choosing a surface layer, or building a panel. |
| [Dialog](../components/dialog.md) | You are interrupting the flow for a decision, or opening a side panel. |
| [Field](../components/field.md) | You are building an input, with its label, unit, message and states. |
| [Metric](../components/metric.md) | You are showing a value with its freshness and its data state. |

Everything else is still in the spec, by section: [State System](../../realis-aero.md#state-system), [Tables & Data Grids](../../realis-aero.md#tables--data-grids), [Glass](../../realis-aero.md#glass), [Themes and Modes](../../realis-aero.md#themes-and-modes), [Accessibility](../../realis-aero.md#accessibility) and [Token Export](../../realis-aero.md#token-export).

## How these pages relate to the spec

These pages are the short route in. The spec stays the reference, and the token file stays the source of truth for values. A page names tokens and links to the section that states them; it never copies a value, so a token change cannot make a page wrong. `npm run check:docs` checks that every link and anchor resolves and that each symptom in [Troubleshooting](troubleshooting.md) still reproduces.

## Version

These pages document Realis Aero v0.6, which is stamped in each page's frontmatter and checked against the spec. Release notes are in [`CHANGELOG.md`](../../CHANGELOG.md).

Next: [How it works](how-it-works.md)
