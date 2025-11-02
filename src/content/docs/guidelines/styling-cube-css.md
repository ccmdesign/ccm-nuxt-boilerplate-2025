---
title: Styling & CUBE CSS
description: Canonical guidance for applying CUBE CSS, design tokens, and utilities across the CCM design system.
category: Guidelines
type: guide
status: canonical
published: true
priority: High
version: 2025.11
last_updated: 2025-11-02
author: Design System Team
tags:
  - styling
  - cube-css
  - tokens
hero:
  brow: Guidelines
  title: Styling & CUBE CSS
  tagline: Compose layouts with utilities and tokens—no custom CSS guesswork
related_docs:
  - component-standards.md
  - tokens-governance.md
  - component-development.md
  - demo-playbook.md
---

# Styling & CUBE CSS

This guide defines how we style components, demos, and content using CUBE CSS, design tokens, and utilities. Follow it alongside `${PATH_DOCS_GUIDELINES}/component-standards` to keep implementations consistent.

---

## 1. CUBE CSS Overview

Layer order (defined in `src/public/css/styles.css`):

```
@layer reset, defaults, tokens, themes, components, utils, overrides;
```

| Layer | Purpose | Source |
| --- | --- | --- |
| reset | Normalize browser defaults | `public/css/reset/` |
| defaults | Base typography, body styles | `public/css/defaults/` |
| tokens | Semantic + primitive tokens | `${PATH_PUBLIC_TOKENS}` |
| themes | Optional overrides (e.g., dark mode) | `public/css/themes/theme.css` |
| components | Styles within SFCs | `<style scoped>` blocks |
| utils | CUBE utilities (stack, cluster, etc.) | `public/css/utils/` |
| overrides | Exception cases (use sparingly) | `public/css/overrides/` |

**Rules:**

- Component authors work primarily in the components layer using scoped styles.
- Utilities supplement components only when composition demands it.
- Overrides require maintainer approval and documentation.

---

## 2. Global Styles & Asset Map

```
src/public/css/
├── styles.css           # Entry point importing layers
├── reset/
├── defaults/
├── tokens/
│   ├── primitive-*.css
│   ├── semantic-*.css
│   └── semantic-misc.css
├── themes/
│   └── theme.css
└── utils/
    ├── layout/
    ├── color/
    └── space/
```

- Always import tokens before themes so overrides cascade correctly.
- Utilities rely on tokens; keep token files updated before adding utilities.
- Fonts and iconography load through semantic token files—avoid inlining new `@font-face` blocks without review.

---

## 3. Composition Utilities

Use utilities before writing new layout selectors. Key utilities (see `${PATH_DOCS_UTILITIES}` for full docs):

| Utility | Purpose | Controls |
| --- | --- | --- |
| `.stack` | Vertical rhythm between siblings | `data-space="3xs..3xl"` |
| `.cluster` | Horizontal groups with wrapping | `data-space`, `[split-left]`, `[split-right]` |
| `.center` | Constrain width & center content | `data-measure="narrow|normal|wide|full"`, `data-padding` |
| `.grid` | Fluid auto-fill grid | `data-gap`, `data-min-width` |
| `.reel` | Horizontal scroll list | `data-space`, `data-item-width` |
| `.switcher` | Responsive split layout | `data-threshold`, `data-space` |

Example:

```html
<div class="stack" data-space="l">
  <h2>Title</h2>
  <div class="cluster" data-space="m">
    <ccmButton variant="primary">Save</ccmButton>
    <ccmButton variant="secondary">Cancel</ccmButton>
  </div>
</div>
```

Avoid reimplementing flexbox or grid patterns already covered by utilities. If a new pattern is necessary, propose it via `${PATH_DOCS_GUIDELINES}/component-development` and document in `${PATH_DOCS_UTILITIES}`.

---

## 4. Design Tokens

### Semantic vs. Primitive

- **Semantic tokens** (`--color-primary`, `--space-m`) encode intent. Use these everywhere.
- **Primitive tokens** (`--color-blue`, `--space-32`) back semantic tokens. Only use them when adding new semantics.

Token structure:

- Colors: `semantic-colors.css`, `semantic-colors-shades-and-tints.css`.
- Spacing: `semantic-space.css`.
- Typography: `semantic-misc.css`.
- Themes: `themes/theme.css` overrides HSL values to recolor the system.

### Usage Rules

1. Reference semantic tokens in components, wrappers, demos, and utilities.
2. When a semantic token doesn’t exist, add it via `${PATH_DOCS_GUIDELINES}/tokens-governance` before using primitives.
3. Document any temporary primitive usage in the component overview and schedule follow-up work to create semantics.

### Examples

```css
background: var(--color-primary);
color: var(--color-on-primary);
padding: var(--space-l);
```

```html
<div class="bg:primary-tint-85 color:primary-shade-40 p:l">
  Utility classes leverage the same tokens.
</div>
```

---

## 5. Component Styling Patterns

- Declare internal variables with defaults in scoped styles.
- Bind tokens via computed `cssVars` objects.
- Use attribute selectors for semantic variants only.
- Extract repeated logic into composables rather than duplicating CSS.

Pattern:

```ts
const cssVars = computed(() => ({
  '--_ccm-card-padding': `var(--space-${props.size})`,
  '--_ccm-card-background-color': `var(--${props.backgroundColor ?? 'surface-base'})`
}))
```

```css
.ccm-card[variant='minimal'] {
  border: none;
  background: transparent;
}
```

### Overrides

- Consumers override internal variables via inline `:style` (see DD-002).
- If more than ~5 overrides are needed, propose a wrapper or new variant.
- Document sanctioned override patterns in demos.

---

## 6. Custom CSS Rules

Allowed when:

- Utilities and existing components cannot express the layout.
- Styles remain scoped to the component and reference tokens.
- Naming follows the BEM-inspired component pattern (`.ccm-component__element`).

Forbidden:

- Global overrides without approval.
- Hard-coded values (`px`, `#hex`, `rgb()` literals).
- `!important` except in documented utilities or overrides.

If a custom rule feels broadly useful, refactor it into a utility and document the change.

---

## 7. Dark Mode & Theming

- Theme overrides live in `public/css/themes/theme.css`. Change HSL values (`--hsl-primary`, etc.) to recolor semantic tokens automatically.
- Components must rely on semantic tokens so themes propagate without updates.
- When adding new semantics, consider how they should behave in alternative themes.
- Document theme-specific considerations in the component overview.

---

## Appendices

### Token Quick Reference

- `${PATH_DOCS_TOKENS}` – Architecture, usage, maintenance.
- `${PATH_DOCS_TOKENS}/reference` – Complete token listing.
- `${PATH_DOCS_TOKENS}/guide` – Practical consumption examples.

### Utility Cheat Sheet

```html
<!-- Stack with custom gap -->
<div class="stack" data-space="xl">...</div>

<!-- Cluster with split alignment -->
<div class="cluster" data-space="m">
  <span>Left</span>
  <span split-left></span>
  <span>Right</span>
</div>

<!-- Center with narrow measure -->
<div class="center" data-measure="narrow" data-padding="l">...</div>
```

### Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Double spacing between sections | Nested stacks with default gaps | Set inner `data-space` or use `flow-exception`. |
| Token undefined errors | Typo or missing import | Run `npm run validate:tokens`, check spelling, ensure token file loaded. |
| Utility overrides component spacing unexpectedly | Utility applied inside component scope | Move utility to parent or use CSS variables to bridge spacing. |
| Z-index conflicts | New layer added without token | Define semantic z-index tokens or restructure DOM to avoid stacking wars. |

Keep this guide open while styling. Consistency at the token and utility level keeps the system cohesive and easy to maintain.

