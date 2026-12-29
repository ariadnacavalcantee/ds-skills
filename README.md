# DS Skills

AI loves making up colors, buttons and shadows. These three skills make it use the ones in your design system.

[**Demo**](https://ariadnacavalcantee.github.io/ds-skills/) · [Português](README.pt-BR.md)

![Two versions of the same laundry app side by side, with the problems of the first one marked](site/preview.png)

| Skill | |
| --- | --- |
| [`ds-map`](skills/ds-map/SKILL.md) | Reads your code and notes which tokens and components exist |
| [`ds-build`](skills/ds-build/SKILL.md) | Builds screens with them, and tells you when a part is missing |
| [`ds-review`](skills/ds-review/SKILL.md) | Finds what slipped through |

## Install

```
npx skills add ariadnacavalcantee/ds-skills
```

As a Claude Code plugin:

```
/plugin marketplace add ariadnacavalcantee/ds-skills
/plugin install ds-skills@ds-skills
```

Or copy the folders in `skills/` to `.claude/skills/`. Then ask your AI to "map my design system".

## Just the checker

One file, no dependencies, Node 18+.

```
node skills/ds-review/scripts/ds-check.mjs --config ds.config.json src/
```

```
examples/02-late-order/before.html
    11  unknown-token     --vr-primary
        it does not exist in the design system
```

It reads HTML, CSS, SCSS, JSX, TSX, Vue, Svelte and Tailwind classes. It exits with 1 when it finds something, so it works in CI. The config is explained [here](skills/ds-map/references/contract.md), with a shadcn/ui example.

## Limits

- Clean code can still be bad design. The checker only knows if you used the system.
- It reads text, so it misses styles created at runtime.
- Tokens need to be CSS custom properties.
- Contrast is tested only for the pairs you list.

## The example

[Varal](examples/varal/DS.md) is a made-up laundry app. I staged both versions of each screen to show the difference; they are not recorded model output. To test your own AI, give it a `prompt.md` with and without the skills and run the checker on both.

MIT, [Ariadna Cavalcante](https://ariadnacavalcante-site.vercel.app). Fonts under the SIL Open Font License.
