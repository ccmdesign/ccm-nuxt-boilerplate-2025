# Design System Component Standards

Canonical standards for all components in `src/components/ds/`. These rules MUST be followed for all new components and existing components MUST be migrated to comply.

---

## Standard 1: CSS Variable Naming

**Rule:** All component-scoped CSS variables MUST use the pattern `--_ccm-{component}-{property}`.

**Pattern:**
```css
--_ccm-button-padding-block: var(--space-m);
--_ccm-button-background-color: var(--color-primary);
--_ccm-card-border-radius: var(--border-radius-l);
```

**Rationale:**
- `_` prefix indicates private/internal variable
- `ccm-` namespace prevents collisions
- `{component}` matches component filename (e.g., `ccmButton` → `button`)
- Consistent pattern aids searchability and maintainability

**Examples:**
```vue
<style scoped>
.ccm-button {
  --_ccm-button-padding-block: var(--space-m);
  --_ccm-button-color: var(--color-primary);

  padding-block: var(--_ccm-button-padding-block);
  color: var(--_ccm-button-color);
}
</style>
```

---

## Standard 2: Style Binding Strategy

**Rule:** Use inline `:style` bindings with computed `cssVars` to map props to CSS custom properties. Use attribute selectors ONLY for semantic variants (primary/secondary/ghost) or boolean states.

**Pattern:**
```vue
<template>
  <div
    class="ccm-component"
    :variant="variant"
    :style="cssVars"
  >
    <slot />
  </div>
</template>

<script setup>
const props = defineProps({
  size: { type: String, default: 'm' },
  backgroundColor: { type: String, default: 'transparent' },
  variant: { type: String, default: 'default' }
})

const cssVars = computed(() => ({
  '--_ccm-component-padding': `var(--space-${props.size})`,
  '--_ccm-component-background-color': `var(--${props.backgroundColor})`
}))
</script>

<style scoped>
/* Apply CSS variables */
.ccm-component {
  padding: var(--_ccm-component-padding);
  background-color: var(--_ccm-component-background-color);
}

/* Semantic variants use attribute selectors */
.ccm-component[variant='minimal'] {
  padding: 0;
}

.ccm-component[variant='card'] {
  border: 1px solid var(--color-base);
}
</style>
```

**Rationale:**
- Inline styles are explicit and Vue-idiomatic
- Reduces CSS bloat (no need to enumerate all token permutations)
- Attribute selectors for variants provide semantic CSS targeting
- Clear separation: variants = attributes, tokens = inline styles

---

## Standard 3: Props as Attributes (inheritAttrs)

**Rule:** Use `inheritAttrs: false` in production, `true` in development for debugging visibility.

**Pattern:**
```vue
<script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  size: { type: String, default: 'm' },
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

**Development DOM:**
```html
<div
  class="ccm-component"
  size="xl"
  background-color="color-primary"
  style="--_ccm-component-padding: var(--space-xl); ..."
>
```

**Production DOM:**
```html
<div
  class="ccm-component"
  style="--_ccm-component-padding: var(--space-xl); ..."
>
```

**Rationale:**
- Developer experience: props visible as attributes during debugging
- Production cleanliness: reduced HTML payload
- No hydration issues (environment is consistent)

---

## Standard 4: Scoped Styles

**Rule:** All components MUST use `<style scoped>` with a root class matching the component name pattern `.ccm-{name}`.

**Pattern:**
```vue
<template>
  <button class="ccm-button">
    <slot />
  </button>
</template>

<style scoped>
.ccm-button {
  /* Component styles */
}

.ccm-button:hover {
  /* Hover state */
}
</style>
```

**Rationale:**
- Prevents style leakage to global scope
- Improves maintainability
- Aligns with Vue 3 best practices
- Reduces CSS specificity conflicts

---

## Standard 5: Accessibility

**Rule:** All interactive and semantic components MUST implement appropriate ARIA attributes with intelligent fallbacks.

**Minimum Requirements:**

### Interactive Elements (buttons, links)
- `aria-label` with humanized fallback
- `aria-disabled` for disabled states
- `aria-pressed` for toggle buttons
- `aria-expanded` for expandable controls

### Landmark Regions
- `role="banner"` for headers
- `role="navigation"` for nav elements
- `role="contentinfo"` for footers
- `role="region"` with `aria-label` for major sections

### Descriptive Elements
- `aria-describedby` for supplementary information
- Proper heading hierarchy in hero/header components

**Pattern:**
```vue
<script setup>
const props = defineProps({
  label: { type: String, default: '' },
  ariaLabel: { type: String, default: null },
  disabled: { type: Boolean, default: false },
  isPressed: { type: Boolean, default: null }
})

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  // Provide intelligent fallback
  return 'Action'
})

const computedAriaPressed = computed(() => {
  // Only set when explicitly provided
  return props.isPressed === null ? null : props.isPressed
})
</script>

<template>
  <button
    class="ccm-button"
    :aria-label="computedAriaLabel"
    :aria-disabled="disabled || null"
    :aria-pressed="computedAriaPressed"
  >
    <slot />
  </button>
</template>
```

**Rationale:**
- Ensures components are usable by assistive technologies
- Provides consistent accessibility across the design system
- Intelligent fallbacks prevent missing labels

---

## Standard 6: Prop Organization

**Rule:** Props MUST be organized with inline comments by category: Structural, Content, Visual, Accessibility, Behavior.

**Pattern:**
```vue
<script setup>
const props = defineProps({
  // Structural props
  is: { type: String, default: 'button' },
  to: { type: [String, Object], default: null },

  // Content props
  label: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'primary' },
  backgroundColor: { type: String, default: 'transparent' },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
</script>
```

**Rationale:**
- Improves API discoverability
- Makes component intent clear
- Easier onboarding for new developers
- Consistent structure across all components

---

## Standard 7: Prop Validation

**Rule:** All defined props MUST be used. Remove unused props or implement their functionality.

**Validation Checklist:**
- [ ] Every prop is referenced in template or script
- [ ] Props used in `cssVars` computed actually affect styling
- [ ] Boolean props have meaningful effect on component behavior
- [ ] No commented-out prop implementations

**Anti-pattern:**
```vue
// DON'T: Prop defined but never used
const props = defineProps({
  backgroundColor: { type: String, default: 'transparent' }
})

const cssVars = computed(() => ({
  // backgroundColor prop is ignored!
}))
```

**Correct pattern:**
```vue
// DO: All props are used
const props = defineProps({
  backgroundColor: { type: String, default: 'transparent' }
})

const cssVars = computed(() => ({
  '--_ccm-component-background-color': `var(--${props.backgroundColor})`
}))
```

**Rationale:**
- Prevents false API contracts
- Reduces confusion for component consumers
- Keeps component surface area minimal

---

## Standard 8: Default Values

**Rule:** All props MUST have production-ready defaults. NEVER use placeholder text.

**Anti-pattern:**
```vue
// DON'T: Placeholder text
const props = defineProps({
  title: { type: String, default: 'Hero' },
  brow: { type: String, default: 'Brow' },
  tagline: { type: String, default: 'Tagline' }
})
```

**Correct pattern:**
```vue
// DO: Empty strings or meaningful defaults
const props = defineProps({
  title: { type: String, default: '' },
  brow: { type: String, default: '' },
  tagline: { type: String, default: '' },
  size: { type: String, default: 'm' }  // Meaningful default
})
```

**Rationale:**
- Components should work correctly without configuration
- Placeholder text is inappropriate for production
- Empty strings/null clearly indicate optional content
- Meaningful defaults (like `size: 'm'`) improve DX

---

## Complete Component Template

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-{name}"
    :variant="variant"
    :style="cssVars"
    :aria-label="computedAriaLabel"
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
  // Structural props
  is: { type: String, default: 'div' },

  // Content props
  label: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  backgroundColor: { type: String, default: 'transparent' },
  variant: { type: String, default: 'default' },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

const componentTag = computed(() => {
  // Polymorphic component logic if needed
  return props.is
})

const cssVars = computed(() => ({
  '--_ccm-{name}-padding': `var(--space-${props.size})`,
  '--_ccm-{name}-background-color': `var(--${props.backgroundColor})`
}))

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return null
})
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

/* Variant attribute selectors */
.ccm-{name}[variant='minimal'] {
  padding: 0;
}

.ccm-{name}[variant='card'] {
  border: 1px solid var(--color-base);
}
</style>
```

---

## Enforcement

These standards apply to:
- ✅ All new components created in `src/components/ds/`
- ✅ All existing components during refactoring
- ✅ All component updates and maintenance

**Review Checklist:**
When reviewing component code, verify ALL 8 standards are met:
1. [ ] CSS variables use `--_ccm-{component}-*` pattern
2. [ ] Props map to CSS variables via `:style` binding
3. [ ] `defineOptions({ inheritAttrs: ... })` is present
4. [ ] `<style scoped>` is used with `.ccm-{name}` class
5. [ ] Appropriate ARIA attributes are implemented
6. [ ] Props are organized with category comments
7. [ ] All props are used (no dead code)
8. [ ] Defaults are production-ready (no placeholders)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status:** Canonical Reference
**Related:** [Component Design Decisions](./component-design-decisions.md)
