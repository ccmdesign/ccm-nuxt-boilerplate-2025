# Component Design Decisions

Documentation of architectural decisions and patterns for the Design System components (`src/components/ds/`).

---

## Decision Log

### DD-001: inheritAttrs Configuration Strategy

**Date:** 2025-10-22
**Status:** Accepted
**Context:** Component configurations vs DOM cleanliness

#### Problem

Design system components accept configuration props like `size`, `backgroundColor`, `variant` that map to CSS custom properties. By default, Vue passes these props as HTML attributes to the root element, which:
- **In development**: Provides valuable debugging visibility in browser inspector
- **In production**: Creates unnecessary DOM pollution

#### Decision

Configure `inheritAttrs` at the **component level** (not project-wide) with environment-based toggling:

```vue
<script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  size: { type: String, default: 'l' },
  backgroundColor: { type: String, default: 'transparent' }
})

const cssVars = computed(() => ({
  '--_ccm-component-padding': `var(--space-${props.size})`,
  '--_ccm-component-background-color': `var(--${props.backgroundColor})`
}))
</script>

<template>
  <div class="ccm-component" :style="cssVars">
    <slot />
  </div>
</template>
```

#### Rationale

1. **Developer Experience**: Configuration props remain visible as attributes during `npm run dev`, making debugging intuitive
2. **Production Cleanliness**: Attributes are removed during `npm run build`, reducing HTML payload
3. **Component-Level Control**: Each component explicitly declares this behavior, making the pattern clear and allowing exceptions if needed
4. **No Magic**: Avoids global mixins or complex build plugins; the behavior is visible in component code

#### Consequences

**Positive:**
- Clean separation: development debugging vs production optimization
- Explicit per-component configuration
- No hydration mismatches (environment is consistent)
- Simple to understand and maintain

**Negative:**
- Requires adding `defineOptions` to each component (2 lines of boilerplate)
- Cannot be configured globally (deliberate trade-off for clarity)

**Neutral:**
- Boolean props appear as `prop="true"` in dev (acceptable for debugging)

#### Examples

**Development DOM (`npm run dev`):**
```html
<section
  class="ccm-section"
  size="xl"
  background-color="color-primary"
  style="--_ccm-section-padding-block: var(--space-xl); ..."
>
```

**Production DOM (`npm run build`):**
```html
<section
  class="ccm-section"
  style="--_ccm-section-padding-block: var(--space-xl); ..."
>
```

#### Related Decisions
- See DD-002 for CSS variable naming conventions
- See DD-003 for style binding strategy

---

## Pattern Templates

### Standard Component Structure

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-{name}"
    :style="cssVars"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

// Environment-based inheritAttrs
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Visual configuration props
  size: { type: String, default: 'm' },
  backgroundColor: { type: String, default: 'transparent' },
  variant: { type: String, default: 'default' }
})

// Auto-map props to CSS variables
const cssVars = computed(() => ({
  '--_ccm-{name}-padding': `var(--space-${props.size})`,
  '--_ccm-{name}-background-color': `var(--${props.backgroundColor})`
}))
</script>

<style scoped>
.ccm-{name} {
  /* Default CSS variable values */
  --_ccm-{name}-padding: var(--space-m);
  --_ccm-{name}-background-color: transparent;

  /* Apply variables */
  padding: var(--_ccm-{name}-padding);
  background-color: var(--_ccm-{name}-background-color);
}

/* Variant attribute selectors (for semantic variants) */
.ccm-{name}[variant='minimal'] {
  padding: 0;
}
</style>
```

---

## Open Questions

1. Should we create a VSCode snippet for the standard component structure?
2. Do we need a linting rule to enforce `defineOptions` presence in DS components?
3. Should component variants (primary/secondary/ghost) use attribute selectors or classes?

---

## References

- [Component Standards](./component-standards.md) - Canonical standards for all DS components
- [Component Migration Checklist](../../../../_process/spec-drafts/component-migration-checklist.md) - Migration instructions
- [Component Consistency Recommendations](../../../../_process/spec-drafts/component-consistency-recommendations.md) - Historical analysis
- [Vue 3 defineOptions RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0040-script-setup.md)
- [Nuxt 3 Environment Variables](https://nuxt.com/docs/guide/going-further/runtime-config)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Maintainers:** Design System Team
