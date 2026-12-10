# Realis Aero

A design system for a future that can actually be built: optimistic because it is measurable, beautiful because it is honest, and calm because it is built to be maintained.

By Naji Zouiti.

## Contents

| Path | What it is |
|---|---|
| [`docs/`](docs/get-started/introduction.md) | Short pages that route into the document, in the order of [`llms.txt`](llms.txt): [Introduction](docs/get-started/introduction.md), [How it works](docs/get-started/how-it-works.md), [Troubleshooting](docs/get-started/troubleshooting.md), [Color](docs/foundations/color.md), and the components [Button](docs/components/button.md), [Card](docs/components/card.md), [Dialog](docs/components/dialog.md), [Field](docs/components/field.md) and [Metric](docs/components/metric.md). Start here |
| [`realis-aero.md`](realis-aero.md) | The document (v0.6): principles, tokens, tonal ladder, state system, density, tables, layered state and offline, themes, typography, components, implementation, verification |
| [`CHANGELOG.md`](CHANGELOG.md) | What changed in each version, and the defects the checks found |
| [`AGENTS.md`](AGENTS.md) and [`llms.txt`](llms.txt) | Rules for agents and contributors, the template for a component page, and the generated index of every page |
| [`realis-pale.md`](realis-pale.md) | Realis Pale (v0.3, draft): a dusk-native design direction for personal knowledge tools (notebook, bookmarks, wiki, knowledge graph, idea diagram), used alone and late: dim light that follows the hour, sparks of ideas, threads written in the text, a graph that is never arranged for you; derived from Ednocte (pull request 1). Contrast computed from its tokens; a working specimen, checked in a browser |
| [`tokens/realis-pale.tokens.css`](tokens/realis-pale.tokens.css) | Realis Pale tokens: Dusk, Late and Deep hours and the Last Light variant |
| [`specimen/pale.html`](specimen/pale.html) | Realis Pale specimen (the hours, the Notebook, Keeps, the Graph, the Spark, the Sketch) and [`specimen/pale-art.html`](specimen/pale-art.html), its illustrations; renders in `specimen/pale/screenshots/` |
| [`tokens/realis-aero.tokens.css`](tokens/realis-aero.tokens.css) | Design tokens in three tiers (primitive, semantic, component) for light, dark and outdoor, with forced colors, print, reduced motion and reduced transparency |
| [`tokens/dist/`](tokens/dist/) | Generated, not edited: DTCG JSON sets for Figma tooling and Style Dictionary, a Tailwind v3 preset and a React Native module, all from the token file |
| [`docs/realis-aero.pdf`](docs/realis-aero.pdf) | The whole document as a PDF, with a cover, a summary and the review renders; rebuilt with `npm run build:pdf` |
| [`fonts/`](fonts/) | The bundled faces (Source Sans 3, Source Code Pro, Noto Sans Arabic), their `@font-face` file and their SIL Open Font License texts |
| [`specimen/index.html`](specimen/index.html) | A working page showing every surface and state, a keyboard-operable table (range selection, copy and paste with a preview, column controls, truncation), a virtualized table of 12,408 rows and a layered-state demo. Add `?theme=light`, `?theme=dark`, `?theme=outdoor`, `?transparency=reduced`, `?density=compact`, `?density=touch` or `?dir=rtl` |
| [`specimen/settings.html`](specimen/settings.html) | A settings screen: staged until Apply, an inert preview, a locked setting with its owner, reordering without a pointer, find. Add nothing: it stores the applied settings in the browser |
| [`specimen/glass.html`](specimen/glass.html) | Glass: its anatomy with a switch for each layer, a legibility matrix of four variants over four stress backdrops, the internal data layer over a live field, a moving list under a notice, states, and every fallback. Add `?theme=dark`, `?theme=outdoor` or `?transparency=reduced` |
| [`specimen/sheet.html`](specimen/sheet.html) | The Ruled Sheet and Writing Workspace: a work log with a side-panel workspace (setup bar, ruled sheet, drafts, a discard dialog), reading pages of fixed-height lines with a pane, and a print sheet. Add `?theme=dark`, `?theme=outdoor`, `?density=touch`, `?dir=rtl` or `?open=1` |
| [`specimen/screenshots/`](specimen/screenshots/) | Review renders: each theme, density, right to left, grayscale, forced colors, print, 200% zoom |
| [`tools/`](tools/) | The checks |

## Checks

```sh
npm run check:tokens   # WCAG contrast for every token pair, per theme
npm run check:cvd      # chart series under simulated colour-vision deficiency
npm install && npx playwright install chromium
npm run check:render   # browser checks on the specimen, settings, glass and ruled-sheet pages; writes the screenshots
npm run check:glyphs   # every drawn character, in French and Arabic too, is in a bundled face
npm run build:tokens   # regenerate tokens/dist (DTCG JSON, Tailwind preset, React Native module)
npm run check:pale     # Realis Pale: token contrast in every hour, and the specimen in a real browser
npm run capture:pale   # review renders of the Realis Pale specimen and illustrations
npm run check:docs     # the pages under docs/: links, anchors, names, each Troubleshooting symptom reproduced, and each component example compared with the specimen
npm run build:docs     # rewrite llms.txt from the pages
npm run check:export   # the export is fresh, valid, and equal to the CSS in a browser; real Tailwind and Style Dictionary builds
# Reproduce another machine's rendering, e.g. the CI runner's pixel-snapped glyph advances:
RA_CHROMIUM_ARGS=--font-render-hinting=full npm run check:render
npm run check          # all of the above
```

The workflow in `.github/workflows/checks.yml` runs the same checks on every change to the tokens, the specimen or the tools.

## Licensing note

The specimen bundles Source Sans 3 and Source Code Pro (Adobe) and Noto Sans Arabic (The Noto Project Authors), all under the SIL Open Font License 1.1; the licence texts are in `fonts/`. The Source files are the publishers' own web fonts, unmodified.
