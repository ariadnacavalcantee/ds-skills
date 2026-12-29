---
name: ds-review
description: Audits UI code against the project's design system and reports hard-coded values, invented tokens or classes, raw elements that should be components, low contrast and off-system composition. Use when the user asks to review a screen or pull request for design system consistency, check AI-generated UI, measure design system adoption, or find colours and sizes outside the tokens.
license: MIT
---

# Review against the design system

Two passes: a script for what can be measured, then judgement for what cannot.

## 1. Measure

The script is in this skill's folder and needs only Node 18 or later. It requires a `ds.config.json`. If there is none, use ds-map first.

```
node <this folder>/scripts/ds-check.mjs --config ds.config.json <files or folders>
```

Add `--json` for structured output. It exits with 0 when clean, 1 with findings and 2 when it could not run.

| Rule | What it means |
| --- | --- |
| `hardcoded-color`, `-size`, `-font`, `-shadow` | A literal value where a token belongs |
| `unknown-token`, `unknown-class` | A name that is not in the system, often invented by an AI |
| `raw-element` | Plain HTML where a component exists |
| `fake-button` | A click handler on an element that the keyboard cannot reach |
| `contrast` | A declared colour pair below its minimum |
| `contrast-unknown` | A pair the script could not compute. Check it by hand |

Read each finding in context before you repeat it. The suggested token is the nearest value, not always the right role.

## 2. Judge

Read `DS.md` and the code, and look at the rendered screen if you can. Ask:

- Is each component used for its purpose, or only for its looks?
- Do colours carry the meaning that DS.md gives them?
- Is there one clear main action?
- Do spacing and density match neighbouring screens?
- Do the words sound like the product?
- Which reachable states are missing?

## 3. Report

Start with a verdict in one sentence. Then list findings in this order: blocks someone from using the screen, breaks the system, small drift. Give the file, the line and the change for each. Group repeats: "14 hard-coded colours, all from one gradient" beats 14 lines.

Separate **code drift** (the screen is wrong) from **system gaps** (the screen needed something that does not exist). The second list is for the design system's owner and is often the more valuable one.

A clean script run does not mean good design. Never present it as a quality score. Change code only if the user asked for fixes.
