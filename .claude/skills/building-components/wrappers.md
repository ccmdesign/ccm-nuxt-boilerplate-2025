# Wrapper Component Patterns

Project wrappers live in `src/components/` and wrap DS components to add business logic.

## When to Create a Wrapper

**✅ Create wrapper when:**
- Custom CSS variables needed
- Data structure differs from DS content object
- Custom slot content needed consistently
- Reused across multiple pages

**❌ Use DS directly when:**
- Simple prop changes only
- Data matches DS structure
- One-off usage
- No transformation needed

## Core Pattern

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="variant"
    :backgroundColor="backgroundColor"
    :style="customVars"
  >
    <!-- Optional: Override slots -->
    <template #image>
      <!-- Custom treatment -->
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
  featured?: boolean
}

const props = defineProps({
  // Project content
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },

  // Explicitly forward design props (required!)
  size: { type: String, default: 'l' },
  variant: { type: String, default: null },
  backgroundColor: { type: String, default: 'color-primary-tint-20' }
})

// Transform project data → DS content structure
const shapedContent = computed(() => ({
  title: props.content.title,
  description: props.content.description || 'No description'
}))

// Auto-detect variant from data (business logic)
const computedVariant = computed(() =>
  props.variant || (props.content.featured ? 'featured' : 'default')
)

// Custom CSS variables (if needed)
const customVars = computed(() => ({
  '--_ccm-card-border-color': props.content.featured
    ? 'var(--color-accent)'
    : 'transparent'
}))
</script>

<style scoped>
/* Minimal custom CSS - accents only */
</style>
```

## Key Requirements

1. **Explicit prop forwarding** - MUST explicitly pass design props (size, variant, backgroundColor)
2. **No `v-bind="$attrs"`** - Won't work due to `inheritAttrs: false` in DS components
3. **Single content object** - One data object for project data
4. **Composables for logic** - Use `useSlugify()`, `useTruncate()`, etc.
5. **Minimal custom CSS** - Inherit DS styling, add accents only

## Data Transformation

Use composables:

```vue
<script setup lang="ts">
import { useTruncate } from '~/composables/useTruncate'
import { useSlugify } from '~/composables/useSlugify'

const shapedContent = computed(() => ({
  title: props.content.title,
  description: useTruncate(props.content.description, 120),
  to: props.content.slug || `/projects/${slugify(props.content.title)}`
}))
</script>
```

## Common Wrapper Examples

**projectCard** - Wraps ccmCard:
- Transforms project API data
- Auto-detects featured variant
- Custom border for featured items

**testimonialCard** - Wraps ccmCard:
- Transforms testimonial data
- Auto-detects verified status
- Custom avatar treatment

**authorByline** - Wraps ccmByLine:
- Transforms author data
- Adds social links
- Custom formatting