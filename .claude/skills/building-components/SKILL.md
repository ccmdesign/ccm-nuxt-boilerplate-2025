---
name: building-components
description: Guides creation of design system components (DS, wrappers, content). Runs decision trees to determine component type, enforces all 10 Component Standards, provides tier-appropriate templates. Use when creating components or deciding between composition vs creation.
---

# Building Components

Complete workflow for creating components following all design system standards.

## Decision Trees

### Should I compose or create?

**✅ Compose existing components when:**
- 80%+ achievable with existing components
- Only visual/spacing tweaks needed (fewer than 5-6 CSS variable overrides)
- Customizations are context-specific

**🔨 Create new component when:**
- No existing component provides base functionality
- Pattern will be reused across contexts
- Complex business logic required

### Which tier?

**Tier 1 (DS Component)** - `src/components/ds/`:
- Defines visual design patterns
- Pure presentation, minimal logic
- CSS variable-driven

**Tier 2 (Wrapper)** - `src/components/`:
- Wraps one DS component
- Adds business logic
- Transforms project data

**Tier 3 (Content)** - `src/components/content/`:
- Orchestrates multiple components
- Content structure patterns

## Quick Start

### Creating a DS Component (Tier 1)

See [standards.md](standards.md) for all 10 required standards.

**Template:**

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-{name}"
    :variant="variant"
    :style="cssVars"
    :aria-label="computedAriaLabel"
  >
    <slot name="top" />
    <slot>
      <h3 v-if="content.title">{{ content.title }}</h3>
    </slot>
    <slot name="bottom" />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural
  is: { type: String, default: 'div' },

  // Content
  content: {
    type: Object as PropType<ComponentContent>,
    default: () => ({})
  },

  // Visual
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'transparent' },

  // Accessibility
  ariaLabel: { type: String, default: null }
})

const componentTag = computed(() => props.is)

const cssVars = computed(() => ({
  '--_ccm-{name}-padding': `var(--space-${props.size})`,
  '--_ccm-{name}-background-color': `var(--${props.backgroundColor})`
}))

const computedAriaLabel = computed(() =>
  props.ariaLabel || props.content.title || null
)
</script>

<style scoped>
.ccm-{name} {
  --_ccm-{name}-padding: var(--space-m);
  --_ccm-{name}-background-color: transparent;

  padding: var(--_ccm-{name}-padding);
  background-color: var(--_ccm-{name}-background-color);
}

.ccm-{name}[variant='minimal'] {
  padding: 0;
}
</style>
```

**Location:** `src/components/ds/ccm{ComponentName}.vue`

### Creating a Wrapper (Tier 2)

**Template:**

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="computedVariant"
    :style="customVars"
  >
    <template #image>
      <!-- Custom treatment if needed -->
    </template>
  </ccmCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'
import ccmCard from '~/components/ds/ccmCard.vue'

interface ProjectData {
  title: string
  description?: string
  // ... project fields
}

const props = defineProps({
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },

  // Explicitly forward design props
  size: { type: String, default: 'l' },
  variant: { type: String, default: null },
  backgroundColor: { type: String, default: 'color-primary-tint-20' }
})

// Transform data
const shapedContent = computed(() => ({
  title: props.content.title,
  description: props.content.description || 'No description'
}))

// Auto-detect variant from data
const computedVariant = computed(() =>
  props.variant || (props.content.featured ? 'featured' : 'default')
)

// Custom CSS variables if needed
const customVars = computed(() => ({
  '--_ccm-card-border-color': 'var(--color-accent)'
}))
</script>
```

**Location:** `src/components/{wrapperName}.vue`

**Key requirements:**
- Explicitly forward design props (size, variant, backgroundColor)
- Use composables for reusable logic
- Minimal custom CSS

### Creating a Content Component (Tier 3)

**Template:**

```vue
<template>
  <section>
    <div class="stack" style="--stack-gap: var(--space-l)">
      <ccmHero :content="heroContent" size="m" />

      <div class="cluster">
        <ccmButton label="Action 1" variant="primary" />
        <ccmButton label="Action 2" variant="secondary" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' }
})

const heroContent = computed(() => ({
  title: props.title,
  tagline: props.description
}))
</script>
```

**Location:** `src/components/content/{componentName}.vue`

## Composition Pattern

Customize child components via CSS variable manipulation:

```vue
<template>
  <ccmCard :style="cardStyles">
    <ccmButton :style="buttonStyles">Submit</ccmButton>
  </ccmCard>
</template>

<script setup>
const cardStyles = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': '0'
}

const buttonStyles = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)'
}
</script>
```

**When to use:**
- Fewer than 5-6 variable overrides per component
- Context-specific customizations
- Not a reusable pattern

## Demo Pages

For DS components, create demo page at `src/pages/docs/{name}.vue`:

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmComponentName"
    description="Brief description"
    docs-path="/docs/components/ccmComponentName"
  >
    <!-- Basic Examples -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <div class="cluster">
          <!-- Examples -->
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>
```

See [demo-pages.md](demo-pages.md) for complete structure.

## Validation

**DS components must pass all 10 standards:**
1. CSS Variable Naming (`--_ccm-{component}-{property}`)
2. Style Binding (`:style` with `cssVars`)
3. Props as Attributes (`inheritAttrs: import.meta.env.PROD ? false : true`)
4. Scoped Styles (`<style scoped>` with `.ccm-{name}`)
5. Accessibility (ARIA with fallbacks)
6. Prop Organization (by category with comments)
7. Prop Validation (all props used)
8. Default Values (production-ready, no placeholders)
9. Graceful Degradation (functional slot fallbacks)
10. Slot Naming (positional: #top, #bottom)

Use the validating-components skill to audit compliance.

## Available Resources

**Existing DS Components (13):**
ccmButton, ccmCard, ccmChip, ccmFormField, ccmToggleButton, ccmMenu, ccmMenuItem, ccmMenuButton, ccmSection, ccmHero, ccmTopbar, ccmFooter, ccmByLine

**Composables:**
- `useSlugify()` - URL slug generation
- `useTruncate()` - Text truncation
- `useContentStream()` - Fetch multiple items
- `useContentItem()` - Fetch single item

**CUBE CSS Utilities:**
- `.stack` - Vertical spacing
- `.cluster` - Horizontal wrapping
- Spacing: `.padding-block:*`, `.margin-block:*`
- Colors: `.color:*`, `.background-color:*`
- Typography: `.font-size:*`, `.font-weight:*`

**Design Tokens:**
- Colors: `--color-primary`, `--color-success`, etc.
- Spacing: `--space-3xs` to `--space-3xl`
- Typography: `--size--2` to `--size-5`

## Reference Files

- [standards.md](standards.md) - All 10 Component Standards
- [demo-pages.md](demo-pages.md) - Demo page structure
- [wrappers.md](wrappers.md) - Wrapper component patterns
- [composition.md](composition.md) - CSS variable manipulation patterns