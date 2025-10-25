---
title: Component Design Decisions
description: Documentation of architectural decisions and patterns for the Design System components.
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Component Design Decisions
  tagline: Architectural decisions and patterns for the Design System
---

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

### DD-002: CSS Variable Manipulation as Composition Strategy

**Date:** 2025-10-24
**Status:** Accepted
**Context:** Component reuse and composition patterns

#### Problem

Design systems often face tension between two approaches:

**Approach A: Minimal components + many wrappers**
- Pros: Each use case has dedicated component
- Cons: Proliferation of similar components, maintenance burden, inconsistency

**Approach B: Feature-rich components**
- Pros: One component handles many use cases
- Cons: Prop bloat, complex APIs, tight coupling

Both approaches have significant drawbacks. We need a middle path that enables flexible composition without requiring a wrapper component for every variation.

#### Decision

Leverage the CSS variable architecture to enable **composition through variable manipulation**. Internal CSS variables (prefixed with `_`) are designed to be manipulable from parent components for composition purposes.

**Pattern:**
```vue
<template>
  <ccmCard :style="cardCustomization">
    <ccmButton :style="buttonCustomization">
      Submit
    </ccmButton>
  </ccmCard>
</template>

<script setup>
const cardCustomization = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': '0'
}

const buttonCustomization = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)'
}
</script>
```

#### Rationale

1. **Flexible Composition**: Enables fine-tuned customization without creating wrapper components for one-off use cases
2. **Leverages CSS Cascade**: Works with the natural CSS cascade rather than against it
3. **Explicit Customization**: Style objects make customizations visible and auditable
4. **Maintains Encapsulation**: Components still control their internal structure and behavior
5. **Progressive Enhancement**: Start with DS components directly, add customizations only when needed
6. **Common Sense Boundary**: Self-limiting pattern - if you need more than 5-6 variable overrides, create a proper component

#### Guidelines

**When to use:**
- ✅ Creating composite components with context-specific styling
- ✅ Building page-specific compositions (landing pages, feature sections)
- ✅ One-off variations that don't warrant dedicated components
- ✅ Adjusting child component appearance within specific contexts

**When NOT to use:**
- ❌ When a component prop exists for the same purpose (prefer props)
- ❌ When overriding more than 5-6 variables (create wrapper instead)
- ❌ When the pattern will be reused across multiple contexts (create wrapper)
- ❌ As a workaround for missing component features (add the feature or create proper component)

#### Consequences

**Positive:**
- Reduces need for wrapper components in many cases
- Enables rapid iteration and prototyping
- Maintains design system consistency (still using DS components)
- Clear, explicit customization in code
- Leverages existing CSS architecture

**Negative:**
- Requires awareness of available internal CSS variables
- Can be misused to create brittle, tightly-coupled code
- May tempt developers to over-customize instead of abstracting patterns

**Neutral:**
- Developers must use common sense to balance composition vs abstraction
- Component documentation should list available internal variables
- Requires discipline to extract patterns to proper components when appropriate

#### Examples

**Good usage:**
```vue
<!-- Landing page hero with custom spacing -->
<ccmSection :style="{ '--_ccm-section-padding-block': 'var(--space-4xl)' }">
  <ccmHero size="2xl">...</ccmHero>
</ccmSection>
```

**Borderline usage:**
```vue
<!-- Many customizations - consider wrapper -->
<ccmCard :style="{
  '--_ccm-card-padding': 'var(--space-2xl)',
  '--_ccm-card-border-radius': 'var(--border-radius-xl)',
  '--_ccm-card-background-color': 'var(--surface-emphasis)',
  '--_ccm-card-box-shadow': 'var(--shadow-lg)',
  '--_ccm-card-border': '2px solid var(--color-accent)'
}">
```
*Note: 5+ customizations suggests this pattern should be extracted to a wrapper component*

**Anti-pattern:**
```vue
<!-- DON'T: Overriding prop-controllable values -->
<ccmButton
  size="m"
  :style="{ '--_ccm-button-padding-block': 'var(--space-xl)' }"
/>
<!-- Instead: Use size="xl" prop -->
```

#### Progressive Enhancement Path

1. **Phase 1**: Use DS components directly
2. **Phase 2**: Add inline `:style` customization as needed
3. **Phase 3**: Extract to computed when logic emerges
4. **Phase 4**: Extract to wrapper component when pattern stabilizes

This progression allows organic evolution from simple to complex without premature abstraction.

#### Related Standards

- Standard 1 (CSS Variable Naming): Defines the `--_ccm-*` pattern
- See [Component Development Guide - Component Composition & Reuse](./component-development-guide.md#component-composition--reuse) for implementation patterns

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
