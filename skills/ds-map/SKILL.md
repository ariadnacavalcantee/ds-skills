---
name: ds-map
description: Reads an existing codebase or design system and writes its contract - ds.config.json (tokens, components, contrast pairs) and DS.md (when to use what) - so UI can be built and checked against it. Use when the user wants an AI to learn or follow their design system, asks to document tokens and components for agents, or when ds-build or ds-review finds no ds.config.json.
license: MIT
---

# Map a design system

Produce two files at the project root. `ds.config.json` says what exists, for the checker. `DS.md` says when to use it, for whoever builds.

Record the system as it is. Do not improve it, rename anything or add what you think is missing.

## 1. Find the source of truth

- Tokens: CSS custom properties, a Tailwind theme, a token JSON, Figma variables if a Figma tool is connected.
- Components: the UI folder, the package the app imports from, Storybook stories.
- Real use: open three to five finished screens. They show which components are alive and how they are combined.

If two sources disagree, ask which one wins. If there are no tokens or shared components, stop and say so: there is no system to map yet, and inventing one is a different job.

The checker reads tokens from CSS custom properties. If the tokens live only in JSON or JavaScript, point to the generated CSS. If there is none, tell the user.

## 2. Write ds.config.json

Follow [references/contract.md](references/contract.md). Paths are relative to the file.

- List a component only after opening its source.
- `replaces` names the raw HTML element that the component stands in for.
- For `contrast`, list the text and background pairs that screens really use, and field borders with `"min": 3`.
- Put the component library's own folder in `ignore`. It is allowed to use raw elements.

## 3. Write DS.md

Keep it under 150 lines. Skip what the code already shows, such as prop lists. For each component write one line for when to use it and one for when not to. Then cover:

- **Character:** three sentences on what makes this product recognisable, and what it never does.
- **Colour roles:** what each semantic colour means. "Yellow marks the one thing to do next" is useful. "Yellow is #FFC93C" is not.
- **Layout habits:** density, alignment, where the main action sits.
- **Voice:** how buttons, errors and empty states are worded, with real strings from the product.
- **Known gaps:** things screens need that the system does not have.

Mark anything you inferred from use rather than read in documentation with `(inferred)`.

## 4. Check the map

Run the checker from ds-review on two finished screens:

```
node <ds-review folder>/scripts/ds-check.mjs --config ds.config.json <screens>
```

Many findings on screens the team considers correct usually mean the contract is wrong, so fix the contract first. What remains is real drift: report it, and do not change the screens.

End by showing the user the `(inferred)` lines and asking them to correct those.
