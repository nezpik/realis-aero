# Realis Aero: guide for agents and contributors

Realis Aero is a design system kept in this repository: a spec ([`realis-aero.md`](realis-aero.md)), tokens, a specimen and checks. Start with [`llms.txt`](llms.txt), the index of every page, and read only the pages the task needs.

## Commands

```sh
npm install --no-package-lock && npx playwright install chromium
npm run check          # every check, including the Realis Pale checks
npm run check:docs     # the pages under docs/: links, anchors, names, the Troubleshooting reproductions, and the component examples against the specimen
npm run build:docs     # rewrite llms.txt from the pages
npm run build:tokens   # regenerate tokens/dist from the token file
```

## Rules for changes

- **The token file is the only source of values.** Edit [`tokens/realis-aero.tokens.css`](tokens/realis-aero.tokens.css), then run `npm run build:tokens`. Never edit `tokens/dist/`: `check:export` fails if it differs from what the exporter produces.
- **Components use semantic and component tokens only.** A component that names a primitive cannot follow a theme. A product may adjust primitives within the measured targets; it does not repurpose a semantic token or add a family.
- **No state rests on colour alone.** Every state has a mark, a text label and, where needed, an edge that is a real border (not a `box-shadow`, which forced colors removes).
- **No bold coloured bar down one side.** What needs that weight rests in [the holder](realis-aero.md#the-holder), and every place that has one is listed in [`specimen/holder.css`](specimen/holder.css).
- **Bare glass carries no text.** Text sits on a reading plate, and every glass surface has a solid fallback.
- **A disabled control stays focusable.** Use `aria-disabled="true"` with its reason in `aria-describedby`, never the `disabled` attribute, and never reduced opacity.
- **A number in the spec has a check that measures it.** If you change one, run the check that owns it (see [Verification](realis-aero.md#verification)) and say so.
- **Do not edit `llms.txt` by hand.** Change a page, then run `npm run build:docs`.
- **`docs/realis-aero.pdf` is rebuilt only with `npm run build:pdf`.** It is not updated by other changes, so it can lag the spec.

## Writing a page under `docs/`

The pages are short routes into the spec. The spec stays the reference and the token file stays the source of truth.

- **Frontmatter** has `title`, `description` and `version`. The description is one sentence of 40 to 160 characters and is repeated as the first paragraph under the title. The version is the spec's.
- **Name tokens, never copy their values.** Link to the spec section that states a value, so a token change cannot make a page wrong. Do not copy the spec's tables.
- **Link by anchor** to a heading whose title is unique in its file. `check:docs` fails on a missing or ambiguous anchor.
- **End with Previous and Next links.** They are the page order, and `llms.txt` is generated from it. A new page goes in a group folder: `get-started`, `foundations` or `components`.
- **A symptom in Troubleshooting needs a reproduction** in `tools/check-docs.mjs`, and an entry nobody has reproduced does not go on the page.
- **Say what is not built or not measured.** The Button page has a Gaps section for this.

## Component page template

Copy [`docs/components/button.md`](docs/components/button.md). Sections, in order:

1. **Lead:** one sentence with a number in it, equal to the description.
2. **Choose a variant:** a table of variant, use, and whether the specimen builds it. For a component whose choice is a state or a layer, say "Choose a state" or add a "Layers" section instead.
3. **Size:** the control height by density.
4. **Tokens:** the component's `--c-*` tokens and the semantic token each points at (`| Component token | Semantic token |`), then the utility for each slot (`| Slot | Token | Utility |`). The check verifies every row, and that each utility is generated and uses the token named.
5. **In Tailwind:** one `html` block rooted on one element, with the v3 preset alone. `check:docs` renders it and compares it, element by element and in every theme, with the specimen's own element, so it must mirror the specimen's markup. A component with states adds a table of the classes each state removes and adds, and the check applies each row and compares it too (see Metric and Field).
6. **Accessibility:** focus, states, forced colors, reduced motion, each one a rule and not a hope.
7. **What is measured:** each claim, and the `npm run check:*` command that measures it.
8. **Gaps:** what is specified but not built, and where the spec and the specimen disagree.

The anatomy, variant specs and states table stay in the spec, linked from the page.
