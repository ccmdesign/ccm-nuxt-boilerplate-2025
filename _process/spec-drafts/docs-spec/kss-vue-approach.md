# KSS-Like Vue Documentation Approach

**Status**: Draft
**Created**: 2025-10-28
**Goal**: Single source of truth using vue-docgen-api to parse component files

## Concept

Documentation lives IN component files as JSDoc comments. A parser extracts metadata at build/runtime to generate living documentation.

## Architecture

```
Component Source (single file)
    ↓
vue-docgen-api (parser)
    ↓
Generic Docs Page (renders all components)
```

## Component Format

```vue
<!-- src/components/ds/ccmButton.vue -->
<script setup lang="ts">
/**
 * Primary button component following all 10 Component Standards.
 *
 * Uses semantic color tokens for variants. Sizes follow 1-6 scale.
 * See Component Design Decisions for full rationale.
 *
 * @component ccmButton
 * @category ds-component
 * @standards all-10
 *
 * @example Basic Usage
 * <ccmButton>Click me</ccmButton>
 *
 * @example Variants
 * <ccmButton variant="primary">Primary</ccmButton>
 * <ccmButton variant="secondary">Secondary</ccmButton>
 * <ccmButton variant="tertiary">Tertiary</ccmButton>
 *
 * @example Sizes
 * <ccmButton size="1">Small</ccmButton>
 * <ccmButton size="3">Medium</ccmButton>
 * <ccmButton size="6">Large</ccmButton>
 */

const props = defineProps({
  /** Visual style variant */
  variant: {
    type: String,
    default: 'primary'
  },
  /** Size scale 1-6 */
  size: {
    type: Number,
    default: 3
  }
})
</script>

<template>
  <button class="ccm-button" :style="cssVars">
    <slot />
  </button>
</template>
```

## Generic Docs Page

One page template for ALL components:

```vue
<!-- src/pages/docs/[component].vue -->
<script setup lang="ts">
const route = useRoute()
const componentName = route.params.component

// Parse component using vue-docgen-api
const metadata = await parseComponentDocs(componentName)
</script>

<template>
  <article class="component-docs">
    <!-- Header -->
    <header>
      <h1>{{ metadata.displayName }}</h1>
      <p>{{ metadata.description }}</p>
    </header>

    <!-- Examples (rendered live) -->
    <section v-for="example in metadata.examples" :key="example.title">
      <h2>{{ example.title }}</h2>
      <LiveDemo :code="example.code" />
      <details>
        <summary>Code</summary>
        <CodeBlock :code="example.code" />
      </details>
    </section>

    <!-- Props Table (auto-generated) -->
    <section>
      <h2>Props</h2>
      <PropsTable :props="metadata.props" />
    </section>

    <!-- Full Source -->
    <details>
      <summary>View Full Source</summary>
      <ComponentSource :name="componentName" />
    </details>
  </article>
</template>
```

## What Gets Built

### 1. Parser Utility
```ts
// src/utils/parseComponentDocs.ts
import { parse } from 'vue-docgen-api'

export async function parseComponentDocs(componentName: string) {
  const filePath = `src/components/ds/${componentName}.vue`
  return await parse(filePath)
}
```

### 2. LiveDemo Component
Renders example code as actual Vue components:
```vue
<!-- src/components/content/LiveDemo.vue -->
<template>
  <div class="demo">
    <component :is="compiledComponent" />
  </div>
</template>
```

### 3. PropsTable Component
Auto-generates prop documentation table from metadata.

### 4. ComponentSource Component
Shows syntax-highlighted source code (existing from previous spec).

## File Structure

```
src/
├─ components/ds/
│  ├─ ccmButton.vue         (source + docs in JSDoc)
│  ├─ ccmCard.vue           (source + docs in JSDoc)
│  └─ ...
├─ pages/docs/
│  └─ [component].vue       (ONE generic template)
└─ utils/
   └─ parseComponentDocs.ts (parser wrapper)
```

## Benefits

- ✅ **Single source of truth**: Component file only
- ✅ **No duplication**: Props, examples, docs all in one place
- ✅ **Auto-generated**: Props table comes from actual code
- ✅ **Live examples**: @example blocks render as real components
- ✅ **LLM-friendly**: Source code contains all context
- ✅ **One page template**: Add new component, docs auto-appear
- ✅ **Standard tool**: vue-docgen-api is battle-tested

## JSDoc Tags Reference

| Tag | Purpose | Example |
|-----|---------|---------|
| `@component` | Component name | `@component ccmButton` |
| `@category` | Component category | `@category ds-component` |
| `@standards` | Standards compliance | `@standards all-10` |
| `@example` | Live demo example | `@example Basic\n<ccmButton>Hi</ccmButton>` |
| Prop comments | Prop descriptions | `/** Size scale 1-6 */` |

## Migration Path

1. Install `vue-docgen-api`
2. Add JSDoc to 1 component (ccmButton)
3. Build parser utility
4. Build generic docs page
5. Test with ccmButton
6. Add LiveDemo component
7. Migrate remaining components
8. Delete old markdown files

## Success Criteria

- [ ] Component files contain all documentation
- [ ] Zero markdown files in `src/content/docs/components/`
- [ ] One generic page renders all components
- [ ] Examples render as live, interactive demos
- [ ] Props auto-documented from defineProps
- [ ] LLMs can read complete context from component file alone

## Open Questions

- Should we support multi-file examples (complex demos)?
- Do we need syntax validation for @example blocks?
- Should categories be auto-detected from directory structure?