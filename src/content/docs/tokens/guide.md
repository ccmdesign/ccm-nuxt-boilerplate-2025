---
title: Token Usage Guide
description: Learn how to use CSS tokens in your Vue components and stylesheets.
published: true
status: Ready
priority: High
category: Design Tokens
order: 10
hero:
  brow: Design Tokens
  title: Token Usage Guide
  tagline: Practical guide for using design tokens in components
tags: [tokens, css, design-system, guide]
---

# Token Consumption Guide

Learn how to use CSS tokens in your Vue components and stylesheets.

## Quick Start

### In Vue SFC Scoped Styles

```vue
<template>
  <button class="my-button">Click me</button>
</template>

<style scoped>
.my-button {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--space-m);
  border-radius: var(--border-radius-l);
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.my-button:hover {
  background-color: var(--color-primary-shade-20);
  transform: scale(1.05);
}

.my-button:active {
  background-color: var(--color-primary-shade-40);
}

.my-button:disabled {
  background-color: var(--color-primary-alpha-50);
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
```

### Using Utility Classes

```vue
<template>
  <div class="bg:primary-tint-85 color:primary-shade-40 p:m">
    Styled with utility classes
  </div>
</template>
```

**Available utility class prefixes:**
- `color:*` - Sets text color
- `bg:*` - Sets background color
- `border:*` - Sets border color
- `p:*`, `m:*` - Padding and margin (space tokens)

## Token Layers Explained

The token system is organized into three layers:

### 1. Primitive Layer (Foundation)
**Used for:** Building blocks, rarely used directly in components

**File:** [src/public/css/tokens/primitive-colors.css](src/public/css/tokens/primitive-colors.css)

```css
--color-red, --color-blue, --color-green, etc.
--hsl-red, --hsl-blue, --hsl-green, etc.
```

**When to use:**
- You have a very specific color need
- Building a custom semantic token
- Creating theme variations

### 2. Semantic Layer (Intent-Based) ⭐ USE THIS
**Used for:** All component colors, following UI intent

**File:** [src/public/css/tokens/semantic-colors.css](src/public/css/tokens/semantic-colors.css)

```css
--color-primary       /* Brand color (default: blue) */
--color-secondary     /* Secondary brand color */
--color-success       /* Success feedback (green) */
--color-fail          /* Error feedback (red) */
--color-warning       /* Warning feedback (yellow) */
--color-info          /* Info feedback (navy) */
--color-text          /* Body text color (black) */
--color-link          /* Link color (blue) */
```

**Best practices:**
- Always use semantic tokens in components
- If a semantic token doesn't exist for your use case, create one
- Document why the token was added

### 3. Theme Layer (Optional Customization)
**Used for:** Overriding default colors, dark mode, brand customization

**File:** [src/public/css/themes/theme.css](src/public/css/themes/theme.css) (currently all commented out)

**How it works:**
- Only overrides HSL values (e.g., `--hsl-primary`)
- All tints, shades, and derived tokens automatically update
- Completely optional - app works fine with just primitives + semantics

## Decision Tree: Which Token to Use?

```
┌─ Need a color for something?
│
├─ Is it feedback/status?
│  ├─ Success → --color-success
│  ├─ Error → --color-fail
│  ├─ Warning → --color-warning
│  └─ Info → --color-info
│
├─ Is it brand/identity?
│  ├─ Primary action → --color-primary
│  ├─ Secondary action → --color-secondary
│  ├─ Accent → --color-accent
│  └─ Tertiary → --color-tertiary
│
├─ Is it text/neutral?
│  ├─ Body text → --color-text
│  ├─ Links → --color-link
│  ├─ Light backgrounds → --color-light
│  └─ Dark backgrounds → --color-dark
│
└─ Need a variant?
   ├─ Lighter (hover-like) → add -tint-{40,73,85}
   ├─ Darker (active-like) → add -shade-{20,40,85}
   └─ Transparent → add -alpha-{20,50,80}
```

## Common Patterns

### Pattern 1: Interactive States

```vue
<style scoped>
.button {
  /* Default state */
  background-color: var(--color-primary);
  color: var(--color-white);

  /* Hover state - lighter shade */
  &:hover {
    background-color: var(--color-primary-shade-20);
  }

  /* Active state - even darker */
  &:active {
    background-color: var(--color-primary-shade-40);
  }

  /* Disabled state - semi-transparent */
  &:disabled {
    background-color: var(--color-primary-alpha-50);
    cursor: not-allowed;
  }
}
</style>
```

### Pattern 2: Status Messages

```vue
<template>
  <div :class="`alert alert-${status}`">
    {{ message }}
  </div>
</template>

<style scoped>
.alert {
  padding: var(--space-m);
  border-left: 4px solid;
  border-radius: var(--border-radius-s);
}

.alert-success {
  background-color: var(--color-success-tint-85);
  border-color: var(--color-success);
  color: var(--color-success-shade-40);
}

.alert-fail {
  background-color: var(--color-fail-tint-85);
  border-color: var(--color-fail);
  color: var(--color-fail-shade-40);
}

.alert-warning {
  background-color: var(--color-warning-tint-85);
  border-color: var(--color-warning);
  color: var(--color-warning-shade-40);
}
</style>
```

### Pattern 3: Gradients

```vue
<style scoped>
.hero {
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-shade-40)
  );
  color: var(--color-white);
}
</style>
```

### Pattern 4: Component Props

```vue
<template>
  <component :is="tag" :class="`button button-${color}`">
    <slot />
  </component>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'success', 'fail'].includes(v)
  },
  tag: {
    type: String,
    default: 'button'
  }
})
</script>

<style scoped>
.button {
  /* Base styles */
  padding: var(--space-m);
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.button-primary {
  --_button-color: var(--color-primary);
  background-color: var(--_button-color);
  color: var(--color-white);
}

.button-secondary {
  --_button-color: var(--color-secondary);
  background-color: transparent;
  color: var(--_button-color);
  border: 2px solid var(--_button-color);
}

.button-success {
  --_button-color: var(--color-success);
  background-color: var(--_button-color);
  color: var(--color-white);
}

.button:hover {
  background-color: color-mix(in srgb, var(--_button-color) 90%, black 10%);
}
</style>
```

## Token Variants

All semantic colors have the same variants available:

### Tints (Lighter)
```css
--color-primary-tint-02    /* Very light */
--color-primary-tint-11
--color-primary-tint-20
--color-primary-tint-40    /* Light (recommended for backgrounds) */
--color-primary-tint-73
--color-primary-tint-85    /* Super light */
--color-primary-tint-90
--color-primary-tint-98    /* Nearly white */
```

### Shades (Darker)
```css
--color-primary-shade-02   /* Very dark */
--color-primary-shade-11
--color-primary-shade-20   /* Dark (recommended for hover states) */
--color-primary-shade-40   /* Darker */
--color-primary-shade-73
--color-primary-shade-85   /* Very dark */
--color-primary-shade-90
--color-primary-shade-98   /* Nearly black */
```

### Material Aliases (Shortcuts)
```css
--color-primary-light        /* Same as -tint-40 */
--color-primary-super-light  /* Same as -tint-85 */
--color-primary-dark         /* Same as -shade-40 */
--color-primary-super-dark   /* Same as -shade-85 */
```

### Alpha / Transparency
```css
--color-primary-alpha-05  /* 5% opacity */
--color-primary-alpha-20  /* 20% opacity (recommended for disabled states) */
--color-primary-alpha-50  /* 50% opacity (recommended for hover overlays) */
--color-primary-alpha-80  /* 80% opacity */
```

## What NOT to Do

### ❌ Hardcoded Colors

```vue
<!-- WRONG -->
<style scoped>
.button {
  background-color: #0066cc;  /* Don't do this! */
  color: rgb(0, 0, 0);        /* Don't do this! */
}
</style>
```

### ❌ Mixing Token Layers

```vue
<!-- WRONG - Don't mix primitives and semantics -->
<style scoped>
.button {
  background-color: var(--color-blue);      /* Primitive, but use semantic! */
  border-color: var(--color-primary);       /* OK */
}
</style>

<!-- RIGHT -->
<style scoped>
.button {
  background-color: var(--color-primary);
  border-color: var(--color-primary-shade-20);
}
</style>
```

### ❌ Using Theme-Only Variables Directly

```vue
<!-- WRONG - This only works if theme is loaded -->
<style scoped>
.button {
  background-color: var(--hsl-primary);  /* Don't reference HSL! */
}
</style>

<!-- RIGHT - Use semantic colors -->
<style scoped>
.button {
  background-color: var(--color-primary);
}
</style>
```

### ❌ Creating Custom Colors Without Documentation

```vue
<!-- WRONG - Creates maintenance burden -->
<style scoped>
.special-purple {
  background-color: var(--color-navy-tint-30);  /* What's this for? */
}
</style>

<!-- RIGHT - Document and use semantic tokens -->
<style scoped>
.button-secondary {
  background-color: var(--color-secondary);  /* Clear intent */
}
</style>
```

## Accessibility Considerations

### Color Contrast

Always ensure sufficient contrast between text and background:

```vue
<!-- ✅ Good: Dark text on light background -->
<div style="background-color: var(--color-primary-tint-85); color: var(--color-primary-shade-40)">
  Good contrast
</div>

<!-- ❌ Bad: Light text on light background -->
<div style="background-color: var(--color-primary-tint-85); color: var(--color-primary-tint-40)">
  Poor contrast - hard to read
</div>
```

### Don't Rely on Color Alone

```vue
<!-- ❌ Bad -->
<div :class="{ 'color:fail': isError }">{{ message }}</div>

<!-- ✅ Good -->
<div :class="{ 'color:fail': isError }">
  {{ isError ? '⚠️ Error: ' : '✓ ' }}{{ message }}
</div>
```

## FAQ

**Q: Can I add a new semantic token?**
A: Yes! Create it in [src/public/css/tokens/semantic-colors.css](src/public/css/tokens/semantic-colors.css) and document it in this guide. Example:
```css
--color-highlight: var(--color-yellow);
```

**Q: How do I change the primary color?**
A: Edit [src/public/css/tokens/semantic-colors.css](src/public/css/tokens/semantic-colors.css) and change what `--color-primary` references:
```css
--color-primary: var(--color-navy);  /* Changed from blue to navy */
```

**Q: How do I theme the app?**
A: Uncomment variables in [src/public/css/themes/theme.css](src/public/css/themes/theme.css):
```css
--hsl-primary: 30 100% 50%;  /* Orange instead of blue */
```

**Q: Will my component work without a theme?**
A: Yes! The theme layer is optional. Components work with just semantic tokens.

**Q: Can I use `transparent` or `currentColor`?**
A: Yes, these are valid CSS keywords and don't need to be tokens.

---

## Related Resources

- [Token Reference](/docs/tokens/reference) - Complete token listing
- [Token Architecture](/docs/tokens/architecture) - System design
- [Token Maintenance](/docs/tokens/maintenance) - Troubleshooting guide