---
name: ds-build
description: Builds or changes screens using only the project's own design system - its tokens, components, layout habits and voice - and reports gaps instead of inventing styles. Use whenever the user asks for a screen, page, form, modal or UI change in a project that has a design system or a ds.config.json, even if they do not mention the design system.
license: MIT
---

# Build with the design system

The goal is a screen that the team would believe one of their own designers made. Correct tokens are the minimum. The composition and the words must also belong to the product.

## 1. Read before drawing

1. Read `DS.md` and `ds.config.json`. If they do not exist, use ds-map first, or ask the user for permission to work from the code alone.
2. Open the source of each component you expect to use. Never guess a prop, class or variant from its name.
3. Open one finished screen that does a similar job, and note its density, alignment and where the main action sits.

## 2. Plan in parts, not pixels

Before writing code, list what the person using the screen needs, and what covers each need:

| Need | Covered by |
| --- | --- |
| Pick one of three times | Choice |
| See the total before paying | Summary |
| Know the pickup is late | Status, late variant |
| Upload a photo of a stain | **gap** |

For a small change, do this in your head. For a new screen, show the table when there are gaps.

## 3. When the system has no answer

Go down this list and stop at the first that works:

1. **Compose** existing components.
2. **Simplify** the need. Many custom widgets are a list and a button.
3. **Build a local piece from tokens only**, and mark it: `DS-GAP: photo upload, no component exists`.

Never add a token, change a shared component or create a new variant without asking. That is a decision for whoever owns the system.

A missing size or colour is a gap too. Do not write a literal value and move on.

## 4. Build

- Choose colour tokens by role, not by how close the shade looks.
- One main action per view, unless DS.md says otherwise.
- Use the right element: a button does something, a link goes somewhere. Every field has a visible label.
- Cover the states this screen can really reach: loading, empty, error, long text, disabled. Say which ones you left out.
- Follow the voice in DS.md. Errors say what happened and what to do next.
- Bring no habits from elsewhere. Gradients, emoji as icons, soft shadows, big radii and a purple accent belong here only if the system has them.

## 5. Check and hand over

If ds-review is installed, run its checker on the files you touched:

```
node <ds-review folder>/scripts/ds-check.mjs --config ds.config.json <files>
```

Fix the findings by using the system correctly, not by hiding them. Use `ds-check-ignore` only when the user agrees to the exception. Then look at the rendered screen if you can, on a narrow and a wide window. The checker cannot see whether it looks right.

Finish with the gaps you found, the states you did not cover, and anything you could not verify.
