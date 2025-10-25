---
title: Token System Architecture
description: Complete technical reference for the CSS token system design and architecture.
published: true
status: Ready
priority: High
category: Design Tokens
order: 30
hero:
  brow: Design Tokens
  title: Token System Architecture
  tagline: Technical design and architecture of the token system
tags: [tokens, css, design-system, architecture]
---

# Token System Architecture

Complete reference for the Nuxt boilerplate CSS token system.

---

## Layer Architecture

```
@layer reset, defaults, tokens, themes, components, utils, overrides;

┌─────────────────────────────────────────────┐
│ TOKENS LAYER (Foundation)                  │
│ ├─ Primitive Colors: --color-red, etc.     │
│ ├─ Primitive Variants: tints/shades/alphas │
│ ├─ Semantic Colors: --color-success, etc.  │
│ └─ Semantic Variants: tints/shades/alphas  │
├─────────────────────────────────────────────┤
│ THEMES LAYER (Optional)                    │
│ └─ HSL Overrides: --hsl-primary, etc.     │
│    (Everything else cascades from tokens)  │
├─────────────────────────────────────────────┤
│ COMPONENTS LAYER                           │
│ └─ Vue components use tokens from above    │
├─────────────────────────────────────────────┤
│ UTILS LAYER                                │
│ └─ Utility classes: .color:primary, etc.  │
└─────────────────────────────────────────────┘
```

**Key Insight:** Theme layer is OPTIONAL. System works with just tokens layer.

---

## Token Naming Convention

```
Base tokens:
--color-{name}                        (e.g., --color-red, --color-success)

Variants:
--color-{name}-tint-{02-98}          (lighter: 02, 05, 11, 20, 30, 40, 50, 60, 70, 73, 80, 85, 90, 98)
--color-{name}-shade-{02-98}         (darker: same percentages)
--color-{name}-alpha-{05-95}         (transparent: 05, 10, 15...95)

Material aliases:
--color-{name}-light                 (alias for -tint-40)
--color-{name}-super-light           (alias for -tint-85)
--color-{name}-dark                  (alias for -shade-40)
--color-{name}-super-dark            (alias for -shade-85)
```

---

## Token Layers Explained

### 1. Primitive Colors
**File:** [src/public/css/tokens/primitive-colors.css](src/public/css/tokens/primitive-colors.css)

```css
/* HSL values */
--hsl-red: 0 100% 50%;
--hsl-blue: 220 90% 50%;
--hsl-green: 142 71% 45%;
--hsl-yellow: 45 100% 51%;
--hsl-navy: 220 13% 18%;
--hsl-base: var(--hsl-black);  /* Uses black as base */
--hsl-white: 0 0% 100%;
--hsl-black: 0 0% 0%;

/* Solid color references */
--color-red: hsl(var(--hsl-red));
--color-blue: hsl(var(--hsl-blue));
/* etc. */
```

**When to use:** Rarely directly. Mainly for building semantic colors.

### 2. Primitive Variants
**File:** [src/public/css/tokens/primitive-colors-shades-and-tints.css](src/public/css/tokens/primitive-colors-shades-and-tints.css)

```css
/* Generated using color-mix() */
--color-red-tint-40: color-mix(in srgb, var(--color-white), var(--color-red) 40%);
--color-red-shade-40: color-mix(in srgb, var(--color-black), var(--color-red) 40%);
--color-red-alpha-50: hsl(var(--hsl-red) / 50%);

/* Material aliases */
--color-red-light: var(--color-red-tint-40);
--color-red-dark: var(--color-red-shade-40);
```

**Pattern repeats for:** red, blue, green, yellow, navy, base, white, black

### 3. Semantic Colors
**File:** [src/public/css/tokens/semantic-colors.css](src/public/css/tokens/semantic-colors.css)

```css
/* Intent-based naming */
--color-text: var(--color-base);
--color-dark: var(--color-base);
--color-light: var(--color-base-tint-02);

/* Brand colors */
--color-primary: var(--color-blue);
--color-secondary: var(--color-green);
--color-tertiary: var(--color-yellow);
--color-accent: var(--color-navy);

/* UI feedback */
--color-success: var(--color-green);
--color-fail: var(--color-red);
--color-warning: var(--color-yellow);
--color-info: var(--color-navy);

/* Links */
--color-link: var(--color-blue);
--color-link-visited: var(--color-navy);
```

**When to use:** ALWAYS. Use these in components, not primitives.

### 4. Semantic Variants
**File:** [src/public/css/tokens/semantic-colors-shades-and-tints.css](src/public/css/tokens/semantic-colors-shades-and-tints.css)

```css
/* Full tint/shade/alpha matrix for each semantic color */
--color-success-tint-40: color-mix(in srgb, var(--color-white), var(--color-success) 40%);
--color-success-shade-40: color-mix(in srgb, var(--color-black), var(--color-success) 40%);
--color-success-alpha-50: hsl(var(--hsl-green) / 50%);
```

**When to use:** Hover states, disabled states, backgrounds, borders.

### 5. Theme Layer (Optional)
**File:** [src/public/css/themes/theme.css](src/public/css/themes/theme.css)

```css
/* Override ONLY HSL values - everything else cascades */
@layer themes {
  :root {
    /* Uncomment to customize */
    /* --hsl-primary: 30 100% 50%; */    /* Changes primary to orange */
    /* --hsl-secondary: 280 60% 50%; */  /* Changes secondary to purple */
  }
}
```

**Effect:** All tints/shades/alphas automatically update when you override HSL.

**When to use:** Theme switching, dark mode, brand customization.

---

## Token Resolution Examples

### Example 1: Basic Semantic Color

```vue
<style scoped>
button {
  background: var(--color-primary);
}
</style>
```

**Resolution chain:**
1. `--color-primary` → found in [semantic-colors.css](src/public/css/tokens/semantic-colors.css)
2. Resolves to `var(--color-blue)`
3. `--color-blue` → found in [primitive-colors.css](src/public/css/tokens/primitive-colors.css)
4. Resolves to `hsl(var(--hsl-blue))`
5. `--hsl-blue` → `220 90% 50%`
6. **Result:** `hsl(220 90% 50%)` = blue

### Example 2: Semantic Tint

```vue
<style scoped>
button:hover {
  background: var(--color-primary-shade-20);
}
</style>
```

**Resolution chain:**
1. `--color-primary-shade-20` → found in [semantic-colors-shades-and-tints.css](src/public/css/tokens/semantic-colors-shades-and-tints.css)
2. Computed as `color-mix(in srgb, var(--color-black), var(--color-primary) 20%)`
3. `--color-primary` resolves to blue (see Example 1)
4. **Result:** 20% darker blue

### Example 3: With Theme Override

```css
/* theme.css */
--hsl-primary: 30 100% 50%;  /* Orange instead of blue */
```

```vue
<style scoped>
button {
  background: var(--color-primary);
}
</style>
```

**Resolution chain:**
1. `--color-primary` → `var(--color-blue)`
2. `--color-blue` → `hsl(var(--hsl-blue))`
3. `--hsl-blue` → `220 90% 50%` (from primitives)
4. **Result:** Still blue (theme doesn't override --hsl-blue)

**Note:** To theme primary, semantic layer would need to use `--hsl-primary` directly, not `--color-blue`.

---

## Common Usage Patterns

### Pattern 1: Button States

```vue
<style scoped>
.button {
  background: var(--color-primary);
  color: var(--color-white);
}

.button:hover {
  background: var(--color-primary-shade-20);  /* Darker */
}

.button:active {
  background: var(--color-primary-shade-40);  /* Even darker */
}

.button:disabled {
  background: var(--color-primary-alpha-50);  /* Faded */
  color: var(--color-text-alpha-50);
}
</style>
```

### Pattern 2: UI Feedback

```vue
<template>
  <div :class="`alert alert-${type}`">
    {{ message }}
  </div>
</template>

<style scoped>
.alert {
  padding: 1rem;
  border-left: 4px solid;
}

.alert-success {
  background: var(--color-success-tint-85);
  border-color: var(--color-success);
  color: var(--color-success-shade-40);
}

.alert-fail {
  background: var(--color-fail-tint-85);
  border-color: var(--color-fail);
  color: var(--color-fail-shade-40);
}
</style>
```

### Pattern 3: Utility Classes

```vue
<template>
  <div class="bg:primary-tint-85 color:primary-shade-40">
    Using utility classes
  </div>
</template>
```

**Maps to:**
```css
/* In utils/color-utils-background-color.css */
.bg\:primary-tint-85 {
  background-color: var(--color-primary-tint-85) !important;
}

/* In utils/color-utils-color.css */
.color\:primary-shade-40 {
  color: var(--color-primary-shade-40) !important;
}
```

### Pattern 4: Gradients

```vue
<style scoped>
.hero {
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-shade-40)
  );
}
</style>
```

---

## Decision Tree: Which Token to Use?

```
Need to add color?
├─ Is it a UI feedback color?
│  ├─ Success → --color-success
│  ├─ Error → --color-fail
│  ├─ Warning → --color-warning
│  └─ Info → --color-info
│
├─ Is it a brand color?
│  ├─ Primary brand → --color-primary
│  ├─ Secondary brand → --color-secondary
│  └─ Accent → --color-accent
│
├─ Is it text or neutral?
│  ├─ Body text → --color-text
│  ├─ Dark background → --color-dark
│  └─ Light background → --color-light
│
└─ Need a variant?
   ├─ Lighter? → Add -tint-{percentage}
   ├─ Darker? → Add -shade-{percentage}
   └─ Transparent? → Add -alpha-{percentage}
```

---

## Common Issues & Solutions

### Issue: Token not resolving (shows as `initial` or `inherit`)

**Causes:**
- Typo in variable name
- Missing file import in [styles.css](src/public/css/styles.css)
- Wrong layer order

**Fix:**
1. Check spelling exactly: `--color-primary` not `--color-primar`
2. Verify file imported in [src/public/css/styles.css](src/public/css/styles.css)
3. Check browser DevTools > Computed styles

### Issue: Color doesn't change when updating token

**Causes:**
- Cached CSS
- Component using hardcoded value
- Token overridden by higher layer

**Fix:**
1. Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+F5` (Windows)
2. Run `npm run dev` to restart server
3. Search for hex colors in component: `grep -r "#[0-9a-f]\{6\}" src/components/`

### Issue: Theme colors don't apply

**Causes:**
- Theme file not loaded
- Overriding wrong variable
- Wrong layer order

**Fix:**
1. Check [theme.css](src/public/css/themes/theme.css) - variables must be uncommented
2. Override HSL values: `--hsl-primary` not `--color-primary`
3. Verify layer order in [styles.css](src/public/css/styles.css)

---

## Token Statistics

```
Total Color Tokens: ~150

Primitives:
  8 base colors × (1 base + 14 tints + 14 shades + 20 alphas) = ~312 variants

Semantics:
  12 semantic colors × (1 base + 14 tints + 14 shades + 20 alphas) = ~456 variants

Utility Classes: 500+
  171 color utilities
  170 background utilities
  168 border utilities
```

---

## File Structure

```
src/public/css/
├─ styles.css                                      (imports all below)
├─ tokens/
│  ├─ primitive-colors.css                         (HSL + base colors)
│  ├─ primitive-colors-shades-and-tints.css       (variants)
│  ├─ semantic-colors.css                          (intent-based)
│  └─ semantic-colors-shades-and-tints.css        (variants)
├─ themes/
│  └─ theme.css                                    (optional HSL overrides)
└─ utils/
   ├─ color-utils-color.css
   ├─ color-utils-background-color.css
   └─ color-utils-border-color.css
```

---

## Related Documents

- [Token Usage Guide](/docs/tokens/guide) - How to use tokens
- [Token Reference](/docs/tokens/reference) - Complete token listing
- [Token Maintenance](/docs/tokens/maintenance) - Troubleshooting guide