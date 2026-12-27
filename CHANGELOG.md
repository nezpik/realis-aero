# Changelog

What changed in each version of Realis Aero, and the defects the checks found while it was built. The document itself is [`realis-aero.md`](realis-aero.md).

Realis Aero is at version 0.7 and is used from this repository: it is not published as a package (`"private": true` in `package.json`). Versions are numbered 0.x. Each entry says which of the token file, the specimen, the checks and the document it changed.

## v0.7, and Realis Pale v0.5

One change in both: **the holder** takes the place of the bold coloured bar on the leading edge. No token has a new value.

- **The holder**: an upright and a foot, like a bookend, that what matters rests in. It means "this is where you are" or "this needs care". See [The Holder](realis-aero.md#the-holder). It is on degraded and maintenance cards, an invalid field, a conflict, the current place in the rail, a selected list item and reading line, the highlighted part of a sheet, a failure notice, and the plate of maintenance and alert glass. In Realis Pale it is on the lit Pane.
- **Table rows have a selection box** with a tick, before the marker slot. Rows are chosen several at a time, so a holder on each would hold nothing. A press on the box does what Space does, which the pointer could not do before. The large table had only a fill to say a row was selected; it now has the tick too.
- **Focus in the Ruled Sheet is the standard ring.** It was a 2px blue bar, against the rule that focus is always an offset ring and nothing else.
- **The Tailwind preset** has `held`, `held-close` and `holder-*`. The Metric and Field pages use them, and the padding that made room for the bar is gone.
- **Checks** measure the holder where it is drawn: its two borders, its colour and contrast, its side in right to left, forced colors and print, and that nothing moves when it arrives.

**A correction to Realis Pale v0.5, made after it.** The Glimmer's light is `skyline` with `glow-sky`, as the specimen has always drawn it. The text named `glow-1`, which is lantern light and means the one thing to do next. The specimen's Glimmer now has the `xl` radius the text gives it. One check holds the specimen to both.

## Realis Pale v0.4

Realis Pale has its own version. v0.4 changes its token file, specimen, checks and document, for [Realis UI](https://github.com/nezpik/realis-ui), which builds components on it. Realis Aero itself is unchanged.

- **Accents that stay apart.** `lichen` and `rose` were 0.006 apart in OKLab under simulated deuteranopia, so "done" and "difficulty" were one colour, and `skyline` and `wisp` were 0.013 apart. `skyline`, `lichen`, `rose` and `wisp` have new values at every hour and in Last Light; every two accents are now at least 0.07 apart under every simulated deficiency. `lantern`, the surfaces and the text colours are unchanged.
- **An hour on any element.** `data-hour` and `data-theme="last-light"` worked on the root only. They now work on any element, and glow and motion are computed again there.
- **Roles that were missing**: `selected-*`, `disabled-*` and `scrim`. `spark` now follows the hour and has a value in Last Light, where the specimen used to patch it.
- **Forced colors** maps the token names to system colours, so a fill or stroke drawn from a token stays visible.
- **No `disabled` attribute.** *Undo tidy* and *Link* stay focusable when they cannot act and say why. Before, pressing *Undo tidy* dropped focus.
- **Checks**: colour-vision distance, the new roles, an hour on one element, every value and figure in the tables of sections 3.3, 3.5 and 3.6, and the printed number of checks. Section 15 had two stale figures, corrected.

## v0.6

v0.6 is a documentation release. The token file, the Tailwind preset, the exports and the specimen's behaviour are unchanged (only their version labels moved). It adds a short route into the spec, and checks that hold that route to a browser.

- **Nine pages under `docs/`**: [Introduction](docs/get-started/introduction.md), [How it works](docs/get-started/how-it-works.md), [Troubleshooting](docs/get-started/troubleshooting.md), [Color](docs/foundations/color.md), and the components [Button](docs/components/button.md), [Card](docs/components/card.md), [Dialog](docs/components/dialog.md), [Field](docs/components/field.md) and [Metric](docs/components/metric.md), chained by Previous and Next links. A page names tokens and links to the spec section that states them; it never copies a value or one of the spec's tables.
- **Troubleshooting, reproduced**: eight symptoms that fail silently (a replaced palette, no opacity modifier on a variable colour, no bare `ink`, a missing token file, fonts that 404 when imported through Tailwind's CLI, `data-theme`, `data-density`, and a derived token declared on `:root` alone), each reproduced with the Tailwind v3 CLI and in Chromium.
- **A component page template**: the Button page, with a section for what is specified but not built. The template is in [`AGENTS.md`](AGENTS.md). Four more pages follow it, for the components the specimen builds and the checks measure: Card, Dialog, Field and Metric. Each one has its Tailwind example, and the example is rendered with the preset alone and compared with the specimen's own element in light, dark and outdoor (every state of a metric and a field, the tonal-ladder card, the discard confirmation).
- **`llms.txt` and `AGENTS.md`**: an index of every page, generated from the pages, and the rules for changing this repository.
- **`npm run check:docs`**: frontmatter and version, the Previous/Next chain, every link and anchor in the pages, the spec, this file, `AGENTS.md` and the README, the colour table and every component-token and slot table against the preset and the token file, the component examples against the specimen, `llms.txt` freshness, and the Troubleshooting reproductions. Wired into `npm run check` and the workflow. It was tested by introducing defects on purpose (seven for the first pages, five for the component pages), and caught each one.
- **Release notes out of the spec**: the "What Changed" sections moved here, and the spec opens on the Executive Definition.
- **A shorter Verification section**: one row per check, with the enumeration beneath, and no check counts typed into prose.

Writing the pages found one defect, corrected here:

- **`#accessibility` pointed at the wrong section.** Two headings were titled "Accessibility", and the Ruled Sheet's came first, so the anchor resolved to it and not to the Accessibility section. The sub-heading is now "Ruled Sheet Accessibility".

Rendering the component examples found one more: a text input does not inherit `tabular-nums` from `body` under Tailwind's preflight, so digits in a field were proportional until the example set it on the input. The Field page now says so.

It also found things that are stated in the pages and not yet fixed. The preset has no weight, line-height or tracking utilities, because the token file has no tokens for them, so a metric, a label or a dialog title needs arbitrary values (`font-[550] leading-[1.05] tracking-[-0.01em]`). Each state of a metric needs two to four class changes where the specimen sets one attribute. The spec puts dialogs on two layers and lists elevation 4 for hero overlays only, and its Forms & Inputs section asks for a border change on focus that the specimen does not draw. And three more: Tertiary, System, Loading and Offline buttons are specified but not built, and the spec and the specimen disagree on Secondary's border; the preset's header says Tailwind v4 loads with `@config` while the spec says v4 is not covered; and the fonts stylesheet breaks when Tailwind's CLI inlines it. The first two are on the [next steps](realis-aero.md#recommended-v08-next-steps) list; the fonts one is documented under Troubleshooting.

## v0.5

v0.5 adds the mechanics that dense and long-running products need. As in v0.4, each addition is in the token file, the specimen and the checks.

- **Density**: comfortable, compact and touch as one token switch. See [Density](realis-aero.md#density).
- **Tables and data grids**: anatomy, a keyboard model implemented and tested key by key, and stated limits. See [Tables & Data Grids](realis-aero.md#tables--data-grids).
- **Layered state, undo and offline**: baseline, committed, queued and draft layers; Apply, Reset, Revert and Undo; offline as a whole-surface state; conflicts shown, not overwritten. See [Layered State, Undo and Offline](realis-aero.md#layered-state-undo-and-offline).
- **Typography as engineering**: bundled open-licensed faces (Source Sans 3, Source Code Pro, Noto Sans Arabic), tabular digits and real weights proven by checks, and a check that every character drawn is covered by a bundled face. See [Font Stack](realis-aero.md#font-stack).
- **Right to left**: the layout mirrors through logical properties, and numbers and dates are isolated. See [Internationalization and Right to Left](realis-aero.md#internationalization-and-right-to-left).
- **Token export**: DTCG JSON for Figma tooling, a Tailwind preset and a React Native module, generated from the token file and checked against it. See [Token Export](realis-aero.md#token-export).
- **The table model, completed**: range selection, copy and paste with a preview, column visibility, order and width with a keyboard alternative for every pointer action, middle truncation of paths, and a virtualized table of 12,408 rows with a measured budget. See [Tables & Data Grids](realis-aero.md#tables--data-grids).
- **The Ruled Sheet and the Writing Workspace, built and measured**: the sheet, the workspace and the reading pages are in a specimen, and 141 checks hold the document's claims to the browser. They found that the pattern could not ship in dark as specified. See [Ruled Sheet](realis-aero.md#ruled-sheet-writing--reading).
- **Glass, specified and measured**: bare glass carries no text, text sits on reading plates, and the plate's legibility is measured on real rendered pixels. All four variants are now tokens, and the internal data layer, glass states and wear are built. See [Glass](realis-aero.md#glass).
- **A settings screen**: staged until Apply, an inert preview, locked settings with their owner, reordering without a pointer, find and stated scope. See [Settings and Personalization](realis-aero.md#settings-and-personalization).
- **Smaller sections**: [Performance](realis-aero.md#performance), [Measuring Success](realis-aero.md#measuring-success), and zoom in [Accessibility](realis-aero.md#accessibility).

Building the checks found defects, corrected here:

- **Numbers and dates broke in right-to-left layouts.** "−12.4" displayed as "12.4−" and "12 Sep 2026" as "Sep 2026 12", because numbers join the bidirectional reordering of their cell. They are now isolated.
- **Charts clipped their labels in right-to-left pages**, because SVG text anchors follow the page direction while the chart's geometry does not. Charts now keep their own direction.
- **The 44px input height** made every desktop form and table taller than the work needs. 44px is now the touch density; comfortable is 36px and compact 28px.
- **Frutiger is a commercial face** that was first in the stack, so a device without it silently drew something else. The stack now leads with a bundled face.
- **The reason an action was unavailable was a message after a click**, not something a screen reader could find first. Every unavailable action now carries its reason as its description, and still announces it when activated.
- **The Ruled Sheet could not ship in dark.** Its focus label, focus bar and highlight bar used the primitives `aero-blue-800` and `aero-blue-600`, which measure 1.45:1, 2.50:1 and 2.86:1 in dark (the bars need 3:1, the label 4.5:1). The semantic tokens `state-info-text` and `selected-edge` give 7.61:1 to 8.70:1. Components use semantic tokens only, and this was the clearest case of why.
- **In forced colors the sheet had no focus indicator at all.** The focus bar and the highlight bar were `box-shadow`, which forced colors removes, and the writing field had `outline: none`. Both bars are now real borders, taken out of the padding so the text does not move.
- **The reading lines could not be reached from a keyboard** in the first implementation: clickable list items with no role and no tab stop. They are now options in a listbox with one tab stop, arrow keys, Home, End and Enter.
- **Quick-pick chips were about 26px tall,** under the 36px, 28px and 44px control heights the density system promises. They follow the density now.
- **The side panel was `aria-modal` but did not trap focus or make the screen inert.** It does both now.
- **Selecting a reading line rebuilt the list,** which destroyed the element before a double click could land on it: the same defect as the column-resize handle. Selection now updates the lines in place.
- **Frosted glass was legible only over near-white.** Measured, light frosted glass kept every text role at 4.5:1 only over backdrops brighter than gray 230, and dark frosted glass only below gray 138. Over a mid-gray photograph its muted and state text failed, so the glass could not carry text over the imagery it was specified for. Text now sits on a plate that holds over every backdrop.
- **The glass tokens contradicted the material table.** `opacity-glass-clear` was 0.72 (table: 0.58) and `opacity-glass-frosted` 0.82 (table: 0.72), nothing used them, and dense hardware glass and the alert blur were not tokens at all. A check now fails if a tint's alpha differs from its token.
- **Dense hardware glass broke outdoor's AAA promise.** It is a dark subtree, so inside an outdoor page it escaped the outdoor theme and its muted text measured 6.28:1 against the 7:1 target. In outdoor it now stays in the outdoor theme.
- **Every glass component put text directly on glass**, and the secondary button, the system button and the tooltip were specified as glass over a flat canvas or over arbitrary charts, which the tonal ladder forbids.
- **A virtualized table cannot be printed.** In print, the large table's spacer rows made the page about 500,000px tall, thousands of blank pages. The large table is now left out of print, and the page says why.
- **A plain click on a column edge rebuilt the header**, destroying the element before a double click could land on it. A pointer action that changes nothing must not re-render the control under the pointer.

## v0.4

v0.4 turns four promises of earlier versions into specifications. Each one is backed by a token file, a working specimen and automated checks that live beside this document.

- **State system**: every product and editing state now has a mark, a text label and, where needed, an edge, with collision rules for the states that share a colour family. See [State System](realis-aero.md#state-system).
- **Live values and data quality**: how freshness, pausing and good, uncertain, stale and bad readings are shown on the value itself. See [Live Values and Data Quality](realis-aero.md#live-values-and-data-quality).
- **Tokens in three tiers**: primitives, semantic and component tokens in [`tokens/realis-aero.tokens.css`](tokens/realis-aero.tokens.css), which is now the source of truth. See [Token Architecture](realis-aero.md#token-architecture).
- **Themes and modes**: a measured dark ladder, an outdoor theme held to AAA, forced colors, print, reduced transparency, and themes that can be set on any element. See [Themes and Modes](realis-aero.md#themes-and-modes).
- **Verification**: three scripts measure the tokens and the rendered specimen. See [Verification](realis-aero.md#verification).

Measuring found defects in v0.3, corrected here:

- **Focus ring on a selected item** measured 2.94:1 (solar-700 on aero-blue-100). Focus now re-points to a darker solar on selected surfaces (3.47:1), as muted text already did.
- **Chart colours** failed twice. On a card, the generation and live-flow colours measured 2.12:1 and 2.29:1. Under simulated deuteranopia, ecological gain and material collapsed into each other (OKLab distance 0.022 against a 0.07 target). Charts now use dedicated series tokens per theme.
- **Unsaved state used solar**, the family that also means focus and warning. Unsaved is now an ink dot.
- **Disabled contradicted itself** (neutral fill in one section, reduced opacity in another). Neutral fill is the rule; opacity is for imagery only.
- **Motion durations** were specified but missing from the CSS. They are tokens now, and drop to 0ms under reduced motion.

## v0.3

v0.3 keeps every v0.2 palette family and principle. It adds the missing rule for **how surfaces stack**, measured on the first desktop product built with the system:

- **Tonal ladder**: five named layers (rail, canvas, card, inset, overlay) with measured separation targets. In v0.2 most adjacent layers sat at 1.03–1.08:1 and merged into one cream field.
- **Dark aerospace rail** for desktop navigation, as the Navigation and Color sections already intended ("dark navigation", "anchor trust in aerospace blue").
- **Readable metadata**: muted text darkened to meet AA on every light surface (v0.2 graphite-500 measured 3.6–4.3:1).
- **Identifiable controls**: a 3:1 control edge for inputs and checkboxes (v0.2 borders measured 1.39:1).
- **Honest overlays**: solid surfaces over a defined scrim; glass only where content moves beneath it.
- **Danger that can be read and acted on**: coral-700 for danger text and destructive buttons.
- **Domain semantics**: how the palette families map onto a product outside energy and ecology.
- **Automated contrast check**: every pair below is meant to be asserted in code against the live tokens.

### v0.3.1: the Ruled Sheet

v0.3.1 adds one pattern, found while building a daily work log: the **Ruled Sheet**, a surface for writing and reading long text that borrows the *structure* of a working notebook (margin, ruled lines, an order of parts) without its texture. Form boxes ask for "a few words"; a ruled page invites the writing the task really needs. See [Ruled Sheet (Writing & Reading)](realis-aero.md#ruled-sheet-writing--reading) and [Writing Workspace](realis-aero.md#writing-workspace).
