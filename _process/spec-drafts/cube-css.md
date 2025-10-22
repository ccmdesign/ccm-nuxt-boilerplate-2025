# CUBE CSS Installation & Setup Guide

**Created**: 2025-10-21
**Status**: Draft - Installation Spec
**Reference**: [CUBE CSS Methodology](https://cube.fyi) | Boilerplate: `_process/support/cube-boilerplate-main/`

## Overview

Replace the current ad-hoc CSS layer structure with CUBE CSS methodology, organizing styles into **Composition**, **Utility**, **Block**, and **Exception** layers. This is an installation/setup guide focused on file structure, configuration, and integrating the CUBE CSS organization pattern into our Nuxt 3 boilerplate.

### Key Decisions

- **Design Tokens**: JSON files as source of truth (`colors.json`, `fonts.json`, `spacing.json`, etc.)
- **Build Tool**: Tailwind used only as a build tool (not as a utility framework)
- **Compositions**: Replace `everylayout.css` with CUBE's composition patterns (cluster, flow, grid, repel, sidebar, switcher, wrapper)
- **Blocks**: Mostly Vue component styles; `.prose` remains as CSS-only block for Markdown content
- **Vue Components**: Migrate to use CUBE compositions while maintaining component architecture
- **Reference**: Use `_process/support/cube-boilerplate-main/` as style guide (not imported directly)

## File Structure

### Current Structure
```
src/public/css/
├── styles.css                          # Main entry point
├── base/
│   ├── reset.css
│   ├── everylayout.css                 # TO BE REPLACED
│   └── typography.css
├── tokens/                             # TO BE REPLACED with JSON
│   ├── fonts.css
│   ├── primitive-colors.css
│   ├── semantic-colors.css
│   └── ...
├── themes/
│   └── default/
├── components/
│   └── prose.css                       # KEEP - becomes Block
└── utils/
    ├── color-utils-*.css
    ├── space-utils.css
    └── utils.css
```

### Target CUBE Structure
```
src/public/css/
├── styles.css                          # Updated main entry
├── global/
│   ├── reset.css                       # Ported from boilerplate
│   ├── fonts.css                       # From design-tokens JSON
│   ├── variables.css                   # Generated from JSON tokens
│   └── global-styles.css               # Base element styles
├── compositions/                       # NEW - layout primitives
│   ├── cluster.css
│   ├── flow.css
│   ├── grid.css
│   ├── repel.css
│   ├── sidebar.css
│   ├── switcher.css
│   └── wrapper.css
├── utilities/                          # Refined utilities
│   ├── region.css
│   ├── visually-hidden.css
│   └── [other utility classes]
├── blocks/                             # NEW - component styles
│   └── prose.css                       # Migrated from components/
└── exceptions/                         # NEW - one-off overrides
    └── [intentional overrides only]

src/design-tokens/                      # NEW - source of truth
├── colors.json
├── fonts.json
├── spacing.json
├── text-leading.json
├── text-sizes.json
├── text-weights.json
└── viewports.json
```

## Installation Steps

### 1. Design Tokens Setup

**Copy JSON tokens from boilerplate:**
```bash
mkdir -p src/design-tokens
cp _process/support/cube-boilerplate-main/src/design-tokens/*.json src/design-tokens/
```

**Review and customize tokens:**
- [colors.json](src/design-tokens/colors.json) - Primitive and semantic color values
- [spacing.json](src/design-tokens/spacing.json) - Spacing scale
- [fonts.json](src/design-tokens/fonts.json) - Font families
- [text-sizes.json](src/design-tokens/text-sizes.json) - Typography scale
- [text-weights.json](src/design-tokens/text-weights.json) - Font weights
- [text-leading.json](src/design-tokens/text-leading.json) - Line heights
- [viewports.json](src/design-tokens/viewports.json) - Breakpoints

### 2. Token Build Scripts

**Copy and integrate token generation scripts:**
```bash
mkdir -p scripts/css-utils
cp _process/support/cube-boilerplate-main/src/css-utils/*.js scripts/css-utils/
```

**Add npm scripts to `package.json`:**
```json
{
  "scripts": {
    "tokens:generate": "node scripts/css-utils/tokens-to-tailwind.js",
    "tokens:clamp": "node scripts/css-utils/clamp-generator.js",
    "predev": "npm run tokens:generate",
    "prebuild": "npm run tokens:generate"
  }
}
```

**Purpose**: These scripts transform `src/design-tokens/*.json` into:
- CSS custom properties in `src/public/css/global/variables.css`
- Tailwind config values (if needed for build tooling)

### 3. CSS Layer Structure

**Create new `src/public/css/styles.css`:**
```css
/* CUBE CSS Layer Declaration */
@layer composition, utilities, blocks, exceptions;

/* Global: Reset, Fonts, Variables, Base Styles */
@import 'global/reset.css';
@import 'global/fonts.css';
@import 'global/variables.css';      /* Generated from design-tokens */
@import 'global/global-styles.css';

/* Composition: Layout primitives */
@import 'compositions/cluster.css';
@import 'compositions/flow.css';
@import 'compositions/grid.css';
@import 'compositions/repel.css';
@import 'compositions/sidebar.css';
@import 'compositions/switcher.css';
@import 'compositions/wrapper.css';

/* Utilities: Single-purpose helpers */
@import 'utilities/region.css';
@import 'utilities/visually-hidden.css';

/* Blocks: Component-specific styles */
@import 'blocks/prose.css';

/* Exceptions: Intentional overrides (use sparingly) */
/* Add exception imports here with justification comments */
```

### 4. Port Composition Files

**Copy composition patterns from boilerplate:**
```bash
mkdir -p src/public/css/compositions
cp _process/support/cube-boilerplate-main/src/css/compositions/*.css src/public/css/compositions/
```

**Update each composition file to use `@layer composition`:**
```css
/* Example: compositions/cluster.css */
@layer composition {
  .cluster {
    /* composition rules */
  }
}
```

**Reference Documentation:**
- cluster: Group items with consistent spacing
- flow: Vertical rhythm spacing
- grid: CSS Grid layouts
- repel: Push items apart (space-between)
- sidebar: Sidebar layouts with breakpoint
- switcher: Switch between horizontal/vertical
- wrapper: Max-width container with padding

### 5. Port Utility Files

**Copy utilities from boilerplate:**
```bash
mkdir -p src/public/css/utilities
cp _process/support/cube-boilerplate-main/src/css/utilities/*.css src/public/css/utilities/
```

**Wrap in `@layer utilities`:**
```css
/* Example: utilities/region.css */
@layer utilities {
  .region {
    /* utility rules */
  }
}
```

### 6. Migrate Blocks

**Move `.prose` to blocks layer:**
```bash
mkdir -p src/public/css/blocks
mv src/public/css/components/prose.css src/public/css/blocks/prose.css
```

**Update prose.css:**
```css
@layer blocks {
  .prose {
    /* prose styles */
  }
}
```

**For other blocks**: Most styling remains in Vue SFCs using composition classes. Only extract to block CSS when:
- Styles are reusable across multiple components
- Content-driven components (like `.prose`) need pure CSS
- Complex variants benefit from centralized CSS

### 7. Create Exceptions Layer

**Create exceptions directory:**
```bash
mkdir -p src/public/css/exceptions
```

**Add exception policy comment in `styles.css`:**
```css
/* Exceptions: Intentional overrides (use sparingly)
 * - Require justification comment with each import
 * - Consider refactoring into proper layer when pattern repeats
 * - Review quarterly for removal opportunities
 */
```

### 8. Configure Tailwind (Build Tool Only)

**Install Tailwind:**
```bash
npm install -D tailwindcss
```

**Create `tailwind.config.js` (minimal config):**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [],  // Empty - not using utility classes
  theme: {
    extend: {
      // Token values injected here by scripts/css-utils/tokens-to-tailwind.js
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,  // Use our own reset
  },
}
```

**Purpose**: Tailwind's build pipeline generates CSS custom properties from design tokens, but we don't use Tailwind utility classes in markup.

### 9. Update PostCSS Config

**Ensure PostCSS plugins in `src/nuxt.config.ts`:**
```typescript
export default defineNuxtConfig({
  postcss: {
    plugins: {
      'postcss-import': {},
      'tailwindcss': {},  // For token processing only
      'postcss-preset-env': {
        stage: 3,
        features: {
          'nesting-rules': true,
          'custom-media-queries': true,
        },
      },
    },
  },
})
```

### 10. Clean Up Old Files

**After verifying the new structure works:**
```bash
# Backup first
git add -A && git commit -m "Backup before CUBE CSS cleanup"

# Remove old structure
rm -rf src/public/css/tokens/
rm -rf src/public/css/themes/
rm src/public/css/base/everylayout.css
```

## Vue Component Migration Guide

### Before (Old Approach)
```vue
<template>
  <div class="hero">
    <div class="hero__content">
      <h1>{{ title }}</h1>
    </div>
  </div>
</template>

<style scoped>
.hero {
  display: flex;
  padding: var(--space-large);
  gap: var(--space-medium);
}

.hero__content {
  max-width: 60ch;
}
</style>
```

### After (CUBE CSS Approach)
```vue
<template>
  <div class="cluster" data-layout="hero">
    <div class="wrapper">
      <h1>{{ title }}</h1>
    </div>
  </div>
</template>

<style scoped>
/* Component-specific styling only */
[data-layout="hero"] {
  --cluster-space: var(--space-large);
  /* Custom properties to configure composition */
}
</style>
```

**Key Changes:**
- Use composition classes (`cluster`, `wrapper`, `flow`, etc.) for layout
- Use data attributes or minimal classes for component identity
- Configure compositions via CSS custom properties
- Keep scoped styles minimal and semantic

## Verification Checklist

- [ ] Design tokens copied to `src/design-tokens/`
- [ ] Token generation scripts in `scripts/css-utils/`
- [ ] npm scripts added for token generation
- [ ] New CSS structure created under `src/public/css/`
- [ ] Compositions ported and wrapped in `@layer composition`
- [ ] Utilities ported and wrapped in `@layer utilities`
- [ ] `.prose` moved to `blocks/` and wrapped in `@layer blocks`
- [ ] Exceptions directory created with policy comment
- [ ] Tailwind configured as build tool only
- [ ] PostCSS config updated
- [ ] `styles.css` updated with CUBE layer imports
- [ ] `npm run dev` starts without errors
- [ ] `npm run build` completes successfully
- [ ] Old token/theme files removed after verification

## Reference Documentation

### CUBE CSS Principles
- **Composition**: Layout primitives, intrinsically responsive
- **Utility**: Single-purpose, immutable classes
- **Block**: Component-specific styles (Vue SFCs in our case)
- **Exception**: Rare, justified overrides

### Key Resources
- [CUBE CSS Official Docs](https://cube.fyi)
- Local Boilerplate: `_process/support/cube-boilerplate-main/`
- Design Tokens: [src/design-tokens/](src/design-tokens/)

## Next Steps (Post-Installation)

1. **Component Audit**: Review existing Vue components to identify opportunities to use compositions
2. **Documentation**: Create component examples showing CUBE pattern usage
3. **Team Training**: Share CUBE principles with team members
4. **Gradual Migration**: Update components incrementally, no need for big-bang rewrite

## Out of Scope

- Full component migration (do gradually)
- Testing infrastructure changes
- Content authoring workflows
- Breaking changes to existing component APIs
