# Styling Architecture

## CUBE CSS Methodology

This project uses CUBE CSS (Composition, Utility, Block, Element) with a layered approach.

### Layer Order

```css
@layer reset, defaults, tokens, themes, components, utils, overrides;
```

1. **reset** - CSS reset styles
2. **defaults** - Base HTML element styles
3. **tokens** - Design token definitions
4. **themes** - Theme-specific token variations
5. **components** - Component-specific styles
6. **utils** - Utility classes
7. **overrides** - Specific overrides and fixes

### CSS File Structure

```
src/public/css/
├── styles.css              # Main entry point with layer imports
├── reset/
│   └── reset.css           # CSS reset
├── defaults/
│   └── base.css            # Base element styles
├── tokens/
│   ├── colors.css          # Color tokens
│   ├── spacing.css         # Spacing tokens
│   ├── typography.css      # Typography tokens
│   ├── borders.css         # Border and radius tokens
│   └── shadows.css         # Shadow tokens
├── themes/
│   └── theme.css           # Theme variations
├── components/
│   └── components.css      # Component styles
└── utils/
    └── utilities.css       # Utility classes
```

## Design Token System

### Token Categories

**Primitive Tokens**: Base values
- Colors: `--color-red-500`, `--color-blue-300`
- Spacing: `--space-1`, `--space-2`, `--space-4`
- Typography: `--font-size-xs`, `--font-weight-bold`
- Borders: `--border-width-1`, `--radius-s`

**Semantic Tokens**: Context-specific aliases
- Colors: `--color-primary`, `--color-text`, `--color-background`
- Spacing: `--space-component-padding`, `--space-section-margin`
- Typography: `--text-heading`, `--text-body`

### Token Usage Guidelines

1. **Prefer semantic tokens** in components and utilities
2. **Use primitive tokens** only when semantic tokens don't exist
3. **Never hardcode values** in components
4. **Reference tokens via CSS custom properties**

### Token Count

- **800+ tokens** available across all categories
- **50+ semantic tokens** for common use cases
- **Validation**: Run `npm run validate:tokens` to check consistency

## Utility Classes

### Spacing Utilities
```css
.padding-block\:s { padding-block: var(--space-s); }
.padding-inline\:m { padding-inline: var(--space-m); }
.margin-block\:l { margin-block: var(--space-l); }
.gap\:m { gap: var(--space-m); }
```

### Color Utilities
```css
.color\:primary { color: var(--color-primary); }
.background\:surface { background: var(--color-surface); }
.border\:primary { border-color: var(--color-primary); }
```

### Typography Utilities
```css
.font-size\:1 { font-size: var(--font-size-1); }
.font-weight\:bold { font-weight: var(--font-weight-bold); }
.text-align\:center { text-align: center; }
```

### Layout Utilities
```css
.display\:flex { display: flex; }
.flex-direction\:column { flex-direction: column; }
.justify-content\:center { justify-content: center; }
.align-items\:center { align-items: center; }
```

## Component Styling

### CSS Variable Pattern

Components use the `--_ccm-{component}-{property}` pattern:

```css
.ccm-button {
  /* Component-specific variables */
  --_ccm-button-background: var(--color-primary);
  --_ccm-button-text-color: var(--color-on-primary);
  --_ccm-button-padding: var(--space-m);
  --_ccm-button-border-radius: var(--radius-s);
  
  /* Component styles */
  background: var(--_ccm-button-background);
  color: var(--_ccm-button-text-color);
  padding: var(--_ccm-button-padding);
  border-radius: var(--_ccm-button-border-radius);
}
```

### Style Binding

Props bind to CSS variables via computed `cssVars`:

```vue
<script setup lang="ts">
const cssVars = computed(() => ({
  '--_ccm-button-background': `var(--color-${props.variant})`,
  '--_ccm-button-padding': `var(--space-${props.size})`
}))
</script>

<template>
  <button class="ccm-button" :style="cssVars">
    <slot />
  </button>
</template>
```

## PostCSS Configuration

PostCSS plugins are configured in `src/nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  postcss: {
    plugins: {
      'postcss-import': {},
      'postcss-preset-env': {
        features: {
          'custom-properties': true,
          'nesting': true
        }
      }
    }
  }
})
```

**No separate `postcss.config.js` file** - configuration is in Nuxt config.

## CSS Validation

### Token Validation
```bash
npm run validate:tokens          # Check token consistency
npm run validate:tokens:fix      # Auto-fix token issues
```

### CSS Linting
```bash
npm run lint:css                 # Lint CSS/Vue files
npm run lint:css:fix             # Auto-fix CSS issues
```

### Validation Rules

- **Token consistency**: All tokens must be defined before use
- **Semantic token preference**: Use semantic tokens over primitives
- **Variable naming**: Follow `--_ccm-{component}-{property}` pattern
- **Layer ordering**: Styles must be in correct layers
- **Utility class naming**: Use consistent naming patterns

## Best Practices

### 1. Composition First
Always try to compose existing components and utilities before creating custom CSS.

### 2. Token Reference
Never hardcode values - always reference tokens.

```css
/* Bad */
.ccm-button {
  padding: 16px;
  background: #0066cc;
}

/* Good */
.ccm-button {
  padding: var(--space-m);
  background: var(--color-primary);
}
```

### 3. Layer Awareness
Place styles in appropriate layers to maintain cascade order.

### 4. Responsive Design
Use utility classes for responsive behavior:

```html
<div class="padding-block\:s padding-block\:m@tablet">
  Content
</div>
```

### 5. Performance
- Limit custom properties in component styles
- Use utility classes for common patterns
- Avoid deep nesting in component CSS

## Dark Mode Support

Dark mode is handled via theme tokens:

```css
.theme-dark {
  --color-primary: var(--color-primary-dark);
  --color-background: var(--color-background-dark);
  --color-text: var(--color-text-dark);
}
```

Components automatically adapt to theme changes through token references.
