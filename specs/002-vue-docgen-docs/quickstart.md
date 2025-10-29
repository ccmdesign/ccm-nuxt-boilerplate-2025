# Quickstart: Vue-Docgen Component Documentation System

**Branch**: `002-vue-docgen-docs` | **Date**: 2025-10-28

## Overview

This quickstart guide walks through setting up and using the component documentation system from scratch—installation, documenting your first component, viewing the live docs, and common workflows.

---

## Prerequisites

- Nuxt 3.16+ project with TypeScript
- Vue 3.5+ with Composition API
- Design system components in `src/components/ds/`
- Basic familiarity with JSDoc syntax

---

## Installation

### 1. Install Dependencies

```bash
npm install vue-docgen-api nuxt-component-meta
```

**Packages**:
- `vue-docgen-api`: Parser for extracting component metadata
- `nuxt-component-meta`: Nuxt module for build integration and caching

### 2. Configure Nuxt

Add the module and runtime compiler to `src/nuxt.config.ts`:

```typescript
// src/nuxt.config.ts
export default defineNuxtConfig({
  // Enable nuxt-component-meta for automatic parsing
  modules: ['nuxt-component-meta'],

  componentMeta: {
    parserOptions: {
      alias: { '@': './src' },
      modules: ['./src']
    }
  },

  // Enable Vue runtime compiler for live examples
  vite: {
    resolve: {
      alias: {
        vue: 'vue/dist/vue.esm-bundler.js'
      }
    }
  },

  // Configure Shiki syntax highlighting (already in @nuxt/content)
  content: {
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark'
      },
      langs: ['vue', 'typescript', 'javascript', 'html', 'css']
    }
  }
})
```

### 3. Create Utility Files

Create parser utility at `src/utils/parseComponentDocs.ts`:

```typescript
import { parse } from 'vue-docgen-api'

export async function parseComponentDocs(componentName: string) {
  const filePath = `./src/components/ds/${componentName}.vue`

  try {
    const metadata = await parse(filePath, {
      alias: { '@': './src' }
    })

    return metadata
  } catch (error) {
    return {
      error: 'Parse failed',
      details: error
    }
  }
}
```

Create composable at `src/composables/useComponentDocs.ts`:

```typescript
import { ref, watch } from 'vue'
import { parseComponentDocs } from '~/utils/parseComponentDocs'

export function useComponentDocs(componentName) {
  const docs = ref(null)
  const loading = ref(true)
  const error = ref(null)

  watch(() => componentName, async (name) => {
    loading.value = true
    error.value = null

    const result = await parseComponentDocs(name)

    if (result.error) {
      error.value = result.error
    } else {
      docs.value = result
    }

    loading.value = false
  }, { immediate: true })

  return { docs, loading, error }
}
```

### 4. Create Documentation Page

Create dynamic page at `src/pages/docs/[component].vue`:

```vue
<template>
  <div class="component-docs">
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else-if="docs">
      <h1>{{ docs.displayName }}</h1>
      <p>{{ docs.description }}</p>

      <!-- Props Table -->
      <table v-if="docs.props">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="prop in docs.props" :key="prop.name">
            <td>{{ prop.name }}</td>
            <td>{{ prop.type }}</td>
            <td>{{ prop.default }}</td>
            <td>{{ prop.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const componentName = computed(() => route.params.component)
const { docs, loading, error } = useComponentDocs(componentName)
</script>
```

---

## Document Your First Component

### Example: ccmButton

Add JSDoc comments to `src/components/ds/ccmButton.vue`:

```vue
<template>
  <button
    :class="['ccm-button', `variant-${variant}`]"
    @click="handleClick"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
/**
 * Primary button component with multiple visual variants.
 *
 * @component ccmButton
 * @category ds/buttons
 * @standards Standard 1, Standard 2, Standard 5
 *
 * @example Basic Usage
 * <ccmButton label="Click me" />
 *
 * @example With Variant
 * <ccmButton label="Secondary Action" variant="secondary" />
 *
 * @example With Slot
 * <ccmButton variant="ghost">
 *   <span>Custom Content</span>
 * </ccmButton>
 */

interface Props {
  /** Button text label */
  label?: string

  /** Visual variant (primary, secondary, ghost) */
  variant?: 'primary' | 'secondary' | 'ghost'

  /** Whether button is disabled */
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false
})

const emit = defineEmits<{
  /** Emitted when button is clicked */
  click: [event: MouseEvent]
}>()

function handleClick(event: MouseEvent) {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped>
.ccm-button {
  /* Component styles */
}
</style>
```

---

## View Documentation

### Start Dev Server

```bash
npm run dev
```

### Navigate to Documentation

Open browser: `http://localhost:3000/docs/ccmButton`

You should see:
- ✅ Component name and description
- ✅ Props table with types and defaults
- ✅ Live interactive examples
- ✅ Code blocks with syntax highlighting

---

## Common Workflows

### Add New Example

Add `@example` tag to component JSDoc:

```javascript
/**
 * @example With Icon
 * <ccmButton label="Delete" variant="danger">
 *   <IconTrash />
 * </ccmButton>
 */
```

Refresh documentation page—new example appears automatically.

### Update Prop Description

Update JSDoc comment above prop:

```typescript
defineProps({
  /** Button text label displayed when slot is empty */
  label: String
})
```

Refresh documentation page—prop description updates.

### Add Custom Tag

Add project-specific tag to component JSDoc:

```javascript
/**
 * @component ccmButton
 * @category ds/buttons
 * @standards Standard 1, Standard 2
 * @a11y WCAG 2.1 Level AA compliant
 */
```

Access in documentation page via `docs.tags.a11y`.

---

## Troubleshooting

### Component Not Found

**Error**: "Documentation not found"

**Solution**:
- Verify component exists at `src/components/ds/{componentName}.vue`
- Check file name matches URL param (case-sensitive)
- Ensure component has JSDoc comments

### Parse Failed

**Error**: "Parsing incomplete due to syntax errors"

**Solution**:
- Check for Vue syntax errors in component file
- Verify `defineProps` doesn't use spread operators
- Run `npm run lint` to catch syntax issues

### Example Not Rendering

**Warning**: "This example contains syntax errors"

**Solution**:
- Verify Vue template syntax in `@example` code
- Ensure all referenced components exist
- Check component name is in ALLOWED_COMPONENTS whitelist

### Runtime Compiler Missing

**Error**: "Component is missing template or render function"

**Solution**:
- Verify Vite alias in `nuxt.config.ts`: `vue: 'vue/dist/vue.esm-bundler.js'`
- Restart dev server after config change
- Check browser console for detailed error

---

## Testing Your Changes

### Manual Testing Checklist

1. ✅ Navigate to `/docs/ccmButton`
2. ✅ Verify props table displays correctly
3. ✅ Verify examples render as live components
4. ✅ Click "View Code" to see syntax highlighting
5. ✅ Expand "View Full Source"
6. ✅ Edit component JSDoc → refresh → verify update

### Build Verification

```bash
npm run build && npm run preview
```

Expected:
- ✅ Build completes without errors
- ✅ Documentation pages accessible in preview
- ✅ Component metadata cached in `src/.nuxt/component-metadata/`
- ✅ Bundle size increase <50 kB gzipped

---

## Next Steps

### For Component Developers

1. **Add JSDoc to existing components**: Start with most-used components (ccmButton, ccmCard)
2. **Include multiple examples**: Show all prop variants and slot usage
3. **Document edge cases**: Empty states, loading states, error states
4. **Follow component standards**: See `src/content/docs/guidelines/component-standards.md`

### For Documentation Consumers

1. **Browse all components**: Navigate to `/docs/` (index page—TBD)
2. **Copy examples**: Use "View Code" to copy-paste working examples
3. **Check standards compliance**: Look for @standards tag
4. **Report issues**: Missing docs? Syntax errors? File issue with component owner

### For System Maintainers

1. **Add Vitest specs**: Test parser utility and composables (≥80% coverage)
2. **Monitor bundle size**: Track impact on documentation pages
3. **Optimize caching**: Consider build-time pre-compilation for production
4. **Add dark mode**: Theme switching for syntax highlighting

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/utils/parseComponentDocs.ts` | Parser utility (calls vue-docgen-api) |
| `src/composables/useComponentDocs.ts` | Vue composable for fetching docs |
| `src/pages/docs/[component].vue` | Generic documentation template |
| `src/components/ds/*.vue` | Component source files with JSDoc |
| `src/.nuxt/component-metadata/` | Build-time cached metadata (gitignored) |
| `specs/002-vue-docgen-docs/` | Planning and contract files |

---

## Performance Expectations

- **Development**: First load <2s per component (on-demand parsing)
- **Production**: Instant load (pre-generated metadata)
- **Build time**: +6s for 20 components (~300ms each)
- **Bundle size**: +35 kB on documentation pages (runtime compiler + Shiki)

---

## Security Notes

- ⚠️ Runtime compiler requires CSP `unsafe-eval` (acceptable for internal docs)
- ✅ Example templates validated against ALLOWED_COMPONENTS whitelist
- ✅ No user-generated content (examples from component files only)
- 🔮 Plan for build-time pre-compilation if documentation becomes public-facing

---

## Support

- **Documentation Guidelines**: `/docs/guidelines/component-standards`
- **Spec**: `specs/002-vue-docgen-docs/spec.md`
- **Planning**: `specs/002-vue-docgen-docs/plan.md`
- **Research**: `specs/002-vue-docgen-docs/research.md`

---

**Document Version**: 1.0
**Last Updated**: 2025-10-28
