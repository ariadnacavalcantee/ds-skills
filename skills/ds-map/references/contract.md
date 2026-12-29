# ds.config.json

```json
{
  "name": "Varal",
  "tokens": ["src/styles/tokens.css"],
  "stylesheets": ["src/styles/components.css"],
  "classPrefix": "vr-",
  "components": [
    { "name": "Button", "class": "vr-button", "replaces": "button" },
    { "name": "Choice", "class": "vr-choice-input", "replaces": "input[type=radio]" }
  ],
  "contrast": [
    { "text": "--vr-ink", "on": "--vr-surface" },
    { "text": "--vr-edge", "on": "--vr-surface", "min": 3 }
  ],
  "ignore": ["src/components/ui"]
}
```

| Field | Required | Meaning |
| --- | --- | --- |
| `name` | no | Shown in reports. |
| `tokens` | yes | CSS files that define the custom properties. A selector or media query containing `dark` is read as the dark theme. |
| `stylesheets` | no | CSS files that define component classes. Needed to catch invented classes. |
| `classPrefix` | no | Classes starting with this must exist in `stylesheets`. |
| `components[].replaces` | no | Raw element, or list of elements, that should not appear without the component. `input[type=radio]` is supported. |
| `components[].class` | one of | For class-based systems: the class that marks correct use. |
| `components[].import` | one of | For React, Vue or Svelte: where the component comes from. The raw element is then reported unless `alsoAccept` matches. |
| `components[].alsoAccept` | no | Names that make a raw element acceptable, such as the `buttonVariants` helper. |
| `contrast` | no | Pairs to test in each theme. `min` defaults to 4.5. |
| `ignore` | no | Files or folders to skip. `tokens` and `stylesheets` are always skipped. |
| `allowVars` | no | Prefixes of custom properties that come from elsewhere, such as `--radix-`. |
| `tailwindPalette` | no | `"allow"` accepts classes such as `bg-blue-500`. They are reported by default. |

For shadcn/ui:

```json
{
  "name": "Product UI",
  "tokens": ["app/globals.css"],
  "components": [
    { "name": "Button", "import": "@/components/ui/button", "replaces": "button", "alsoAccept": ["buttonVariants"] },
    { "name": "Input", "import": "@/components/ui/input", "replaces": "input" }
  ],
  "contrast": [
    { "text": "--foreground", "on": "--background" },
    { "text": "--muted-foreground", "on": "--background" },
    { "text": "--primary-foreground", "on": "--primary" }
  ],
  "ignore": ["components/ui"],
  "allowVars": ["--radix-", "--tw-"]
}
```
