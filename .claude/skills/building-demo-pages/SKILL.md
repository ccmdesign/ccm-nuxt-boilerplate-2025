---
name: building-demo-pages
description: Generates comprehensive demo pages for design system components. Analyzes component features (props, slots, events), creates complete demo page with interactive examples using CUBE CSS utilities. Use when creating or updating demo pages.
---

# Building Demo Pages

Generate interactive demo pages at `src/pages/docs/{name}.vue` for components.

## Quick Start

**Ask:** Which component to create demo for?

**Process:**
1. Read component file
2. Analyze props, slots, events
3. Determine required sections
4. Generate complete demo page
5. Include interactive state

## Demo Structure

### Required Sections (Always)

1. **Basic Examples** - Simple usage with defaults
2. **Real-World Use Cases** - 3-5 realistic scenarios

### Conditional Sections

3. **Sizes** - If has `size` prop
4. **Variants** - If has `variant` prop
5. **Colors** - If has `color` prop
6. **Interactive Examples** - If emits events
7. **States** - If has disabled, loading, error states

## Template

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmComponentName"
    description="One-sentence description"
    docs-path="/docs/components/ccmComponentName"
  >
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <p class="description">Default with minimal configuration</p>
        <div class="cluster">
          <ccmComponent label="Example 1" />
          <ccmComponent label="Example 2" />
        </div>
      </div>
    </ccmSection>

    <!-- More sections... -->
  </NuxtLayout>
</template>

<script setup>
import { ref } from 'vue'

// Interactive state if needed
const items = ref([...])
</script>
```

## CUBE CSS Utilities

**Always use these, never custom CSS:**

```vue
<div class="stack">        <!-- Vertical spacing -->
  <h2>Title</h2>
  <p class="description">Description</p>
  <div class="cluster">    <!-- Horizontal wrapping -->
    <ccmComponent />
  </div>
</div>
```

**Typography classes:**
- `.brow` - Eyebrow text
- `.tagline` - Subtitle
- `.description` - Section description

**Semantic classes (use sparingly):**
- `.active-filters` - Display active state
- `.grid-label` - Labels in comparison grids

## Interactive State Patterns

See [state-patterns.md](state-patterns.md) for common patterns.

## Section Templates

See [section-templates.md](section-templates.md) for all section structures.

## Validation

- [ ] Uses `demo` layout
- [ ] All required sections present
- [ ] Interactive examples with state
- [ ] Real-world use cases realistic
- [ ] Uses `.stack` and `.cluster`
- [ ] No custom CSS
- [ ] docs-path links to documentation

## File Naming

`src/pages/docs/{descriptiveName}.vue`:
- `chips.vue` for ccmChip
- `buttons.vue` for ccmButton
- `cards.vue` for ccmCard

Use plural or descriptive names, not component name.