---
title: Token Reference
description: Complete reference of all available CSS design tokens.
published: true
order: 20
hero:
  brow: Design Tokens
  title: Token Reference
  tagline: Complete listing of all available design tokens
tags: [tokens, css, design-system, reference]
---

# Token Reference

Complete reference of all available CSS tokens.

## Quick Index

- [Semantic Colors](#semantic-colors) - ⭐ Use these in components
- [Primitive Colors](#primitive-colors) - Foundation colors (rarely use directly)
- [Spacing Tokens](#spacing-tokens) - Padding, margins, gaps
- [Typography Tokens](#typography-tokens) - Font families, sizes, weights

---

## Semantic Colors

**Usage:** `var(--color-*)`

These are intent-based colors - always use these in your components instead of primitives.

### Brand Colors

| Token | Resolves To | Use Case |
|-------|-------------|----------|
| `--color-primary` | `--color-blue` | Primary brand color, main CTAs |
| `--color-secondary` | `--color-green` | Secondary actions, alternatives |
| `--color-tertiary` | `--color-yellow` | Tertiary actions, highlights |
| `--color-accent` | `--color-navy` | Accents, special elements |

### Feedback Colors

| Token | Resolves To | Use Case |
|-------|-------------|----------|
| `--color-success` | `--color-green` | Success messages, confirmations |
| `--color-fail` | `--color-red` | Error messages, destructive actions |
| `--color-warning` | `--color-yellow` | Warning messages, alerts |
| `--color-info` | `--color-navy` | Information, hints, tooltips |

### Text & Neutral Colors

| Token | Resolves To | Use Case |
|-------|-------------|----------|
| `--color-text` | `--color-base` | Body text, default text color |
| `--color-dark` | `--color-base` | Dark surfaces, dark mode backgrounds |
| `--color-light` | `--color-base-tint-02` | Light surfaces, light backgrounds |
| `--color-link` | `--color-blue` | Links, clickable text |
| `--color-link-visited` | `--color-navy` | Visited links |

### Color Variants

Each semantic color has tints, shades, and transparency variants:

**Tints (Lighter):** `-tint-02`, `-tint-05`, `-tint-11`, `-tint-20`, `-tint-30`, `-tint-40`, `-tint-50`, `-tint-60`, `-tint-70`, `-tint-73`, `-tint-80`, `-tint-85`, `-tint-90`, `-tint-98`

**Shades (Darker):** `-shade-02`, `-shade-05`, `-shade-11`, `-shade-20`, `-shade-30`, `-shade-40`, `-shade-50`, `-shade-60`, `-shade-70`, `-shade-73`, `-shade-80`, `-shade-85`, `-shade-90`, `-shade-98`

**Aliases (Shortcuts):**
- `-light` (same as `-tint-40`)
- `-super-light` (same as `-tint-85`)
- `-dark` (same as `-shade-40`)
- `-super-dark` (same as `-shade-85`)

**Transparency:** `-alpha-05`, `-alpha-10`, `-alpha-15`, ..., `-alpha-95` (5% to 95% opacity)

### Example Combinations

```css
/* Primary color family */
--color-primary              /* Base: blue */
--color-primary-tint-40      /* Light blue (backgrounds) */
--color-primary-tint-85      /* Very light blue */
--color-primary-shade-20     /* Dark blue (hover) */
--color-primary-shade-40     /* Darker blue (active) */
--color-primary-alpha-50     /* Semi-transparent blue */
--color-primary-light        /* Alias: same as -tint-40 */
--color-primary-super-dark   /* Alias: same as -shade-85 */

/* Success color family */
--color-success              /* Base: green */
--color-success-tint-85      /* Very light green (alert background) */
--color-success-shade-40     /* Dark green (alert text) */
--color-success-alpha-20     /* Subtle green overlay */
```

---

## Primitive Colors

**Usage:** `var(--color-*)`

Foundation colors - use these only when building semantic tokens or creating custom color schemes.

### Base Colors

| Token | HSL Value | Visual |
|-------|-----------|--------|
| `--color-red` | `0 100% 50%` | 🔴 Red |
| `--color-blue` | `220 90% 50%` | 🔵 Blue |
| `--color-green` | `142 71% 45%` | 🟢 Green |
| `--color-yellow` | `45 100% 51%` | 🟡 Yellow |
| `--color-navy` | `220 13% 18%` | 🔹 Navy |
| `--color-base` | `0 0% 0%` | ⚫ Black |
| `--color-white` | `0 0% 100%` | ⚪ White |
| `--color-black` | `0 0% 3%` | ⚫ Black (slightly off) |

### HSL References

All colors have corresponding HSL tokens for theme customization:

| Token | Value |
|-------|-------|
| `--hsl-red` | `0 100% 50%` |
| `--hsl-blue` | `220 90% 50%` |
| `--hsl-green` | `142 71% 45%` |
| `--hsl-yellow` | `45 100% 51%` |
| `--hsl-navy` | `220 13% 18%` |
| `--hsl-base` | `0 0% 0%` |
| `--hsl-white` | `255 100% 100%` |
| `--hsl-black` | `0 0% 3%` |

### Primitive Variants

Each primitive color also has tints, shades, and alphas:
- `--color-red-tint-*`, `--color-red-shade-*`, `--color-red-alpha-*`
- `--color-blue-tint-*`, `--color-blue-shade-*`, `--color-blue-alpha-*`
- ... (same for all primitive colors)

---

## Spacing Tokens

**Usage:** `var(--space-*)`

Standard spacing scale for padding, margins, gaps, and layout dimensions.

| Token | Size | Usage |
|-------|------|-------|
| `--space-3xs` | 4px | Tight spacing, small gaps |
| `--space-2xs` | 8px | Small gaps, inner spacing |
| `--space-xs` | 12px | Small padding, list gaps |
| `--space-s` | 16px | Default padding, medium gaps |
| `--space-m` | 24px | Standard padding, component spacing |
| `--space-l` | 32px | Large padding, section spacing |
| `--space-xl` | 48px | Extra large, major sections |
| `--space-2xl` | 64px | Double extra large |
| `--space-3xl` | 96px | Triple extra large |

### Utility Classes

Apply spacing with utility classes:

```html
<!-- Padding -->
<div class="p:s">Padding small</div>
<div class="p:m">Padding medium</div>
<div class="p:l">Padding large</div>

<!-- Margin -->
<div class="m:s">Margin small</div>
<div class="m:xl">Margin extra large</div>

<!-- Specific sides (if available) -->
<div class="pt:m">Padding top medium</div>
<div class="ml:l">Margin left large</div>
```

---

## Typography Tokens

**Usage:** `var(--font-*)` or utility classes

### Font Families

| Token | Value | Usage |
|-------|-------|-------|
| `--font-family-base` | System font stack | Body text, default |
| `--font-family-mono` | Monospace stack | Code, pre-formatted text |

### Font Sizes

Available through `--size-*` tokens (e.g., `--size--1`, `--size-0`, `--size-1`, etc.)

| Level | Relative Size |
|-------|---------------|
| `--size--2` | Smallest (9px equivalent) |
| `--size--1` | Extra small (11px equivalent) |
| `--size-0` | Small (14px equivalent, default) |
| `--size-1` | Medium (18px equivalent) |
| `--size-2` | Large (24px equivalent) |
| `--size-3` | Extra large (32px equivalent) |
| `--size-4` | Huge (48px equivalent) |

### Font Weights

| Token | Weight | Usage |
|-------|--------|-------|
| `--font-weight-normal` | 400 | Body text |
| `--font-weight-bold` | 700 | Headings, emphasis |

### Line Heights

| Token | Value | Usage |
|-------|-------|-------|
| `--line-height-tight` | 1.2 | Headings |
| `--line-height-normal` | 1.5 | Body text |
| `--line-height-loose` | 1.8 | Reading-heavy content |

---

## Component-Specific Tokens

These tokens are defined internally by components using the `--_*` pattern:

```css
--_button-color
--_button-background-color
--_button-border-color
--_card-color
--_card-background-color
--_section-background-color
/* ... etc */
```

These are implementation details and should not be used directly. They're set by components based on props and semantic tokens.

---

## Theme-Only Tokens

These tokens only exist when the theme layer is loaded (currently all commented out):

| Token | Purpose | Default |
|-------|---------|---------|
| `--hsl-primary` | Theme primary color | Not defined (uses `--color-primary` → `--color-blue`) |
| `--hsl-secondary` | Theme secondary color | Not defined |
| `--hsl-tertiary` | Theme tertiary color | Not defined |
| `--hsl-accent` | Theme accent color | Not defined |
| `--theme-center-measure` | Max content width | 1100px (commented out) |
| `--theme-stack-space` | Default stack spacing | var(--space-s) (commented out) |
| `--theme-card-border-radius` | Card border radius | var(--border-radius-l) (commented out) |

To enable theme tokens, uncomment them in [src/public/css/themes/theme.css](src/public/css/themes/theme.css).

---

## Token Statistics

```
Semantic Colors:
  8 base colors × (1 base + 14 tints + 14 shades + alpha variants) ≈ ~240 tokens

Primitive Colors:
  8 colors × (1 base + 14 tints + 14 shades + alpha variants) ≈ ~240 tokens

Spacing:
  ~10 tokens

Typography:
  ~20 tokens

Total: ~500+ tokens available
```

---

## Token Resolution Examples

### Example 1: Button Default State
```
User writes:    background-color: var(--color-primary)
Resolves to:    background-color: var(--color-blue)
Then to:        background-color: hsl(220 90% 50%)
Renders as:     blue background
```

### Example 2: Button Hover (with tint)
```
User writes:    background-color: var(--color-primary-shade-20)
Resolves to:    color-mix(in srgb, var(--color-primary) 20%, black 80%)
Then to:        color-mix(in srgb, var(--color-blue) 20%, black 80%)
Renders as:     darker blue background
```

### Example 3: With Theme Override
```
Theme sets:     --hsl-primary: 30 100% 50%
User writes:    background-color: var(--color-primary)
Resolves to:    background-color: hsl(var(--hsl-blue)) [still blue, not affected]

Note: Theme doesn't affect --color-primary because it references --color-blue directly.
To use theme primary, the semantic layer would need to reference --hsl-primary.
```

---

## How to Use This Reference

1. **Need a color?** → Check [Semantic Colors](#semantic-colors)
2. **Need spacing?** → Check [Spacing Tokens](#spacing-tokens)
3. **Need typography?** → Check [Typography Tokens](#typography-tokens)
4. **Want to understand color math?** → Check [Token Resolution Examples](#token-resolution-examples)
5. **Creating a new semantic color?** → Reference primitive colors, document it

---

## See Also

- [Token Usage Guide](/docs/tokens/guide) - How to use tokens
- [Token Architecture](/docs/tokens/architecture) - System design
- [Token Maintenance](/docs/tokens/maintenance) - Troubleshooting