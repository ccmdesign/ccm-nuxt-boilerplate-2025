# Component Consistency Recommendations

> **Status:** SUPERSEDED
> **Superseded By:**
> - [Component Standards](../../src/content/docs/components/component-standards.md) - Canonical reference for all component development
> - [Component Migration Checklist](./component-migration-checklist.md) - Step-by-step migration instructions
>
> This document remains for historical context and detailed analysis of inconsistencies.

---

## Executive Summary

Analysis of 8 design system components in `src/components/ds/` reveals significant inconsistencies in configuration patterns, styling strategies, and implementation tactics. This document provides a comprehensive analysis and was used to create the Component Standards and Migration Checklist.

## Components Analyzed

1. **ccmButton.vue** - Polymorphic button (190 lines)
2. **ccmCard.vue** - Linked card component (107 lines)
3. **ccmSection.vue** - Section wrapper (47 lines)
4. **ccmPostHero.vue** - Blog post hero (73 lines)
5. **ccmHero.vue** - Generic hero (111 lines)
6. **ccmByLine.vue** - Simple byline (25 lines)
7. **ccmTopbar.vue** - Navigation topbar (42 lines)
8. **ccmFooter.vue** - Footer component (45 lines)

---

## Identified Inconsistencies

### 1. CSS Variable Naming (HIGH PRIORITY)

**Current State:**
- `ccmButton`: `--_button-*` (short prefix)
- `ccmCard`: `--_card-*` (short prefix)
- `ccmSection`: `--_ccm-section-*` (full prefix)
- `ccmHero`: `--_ccm-hero-*` (full prefix)
- `ccmFooter`: `--_ccm-footer-*` (full prefix)

**Issue:** Inconsistent namespacing reduces maintainability and increases collision risk.

### 2. Style Binding Strategy (HIGH PRIORITY)

**Current State:**
- **Inline `:style` bindings**: ccmCard, ccmSection, ccmHero
- **Attribute selectors only**: ccmButton, ccmFooter
- **Mixed approach**: ccmSection (uses both!)
- **No implementation**: ccmButton (cssVars computed is empty)

**Size Implementation Sub-issue:**
- **Approach A** (ccmButton, ccmFooter): Attribute selectors like `.button[size='s']`
- **Approach B** (ccmCard, ccmSection): Inline style binding like `:style="{ '--_card-padding': \`var(--space-${size})\` }"`

**Issue:** No clear pattern for applying dynamic styles to components; two completely different approaches to size implementation.

### 3. Props as HTML Attributes (MEDIUM PRIORITY)

**Current State:**
- **ccmSection**: Passes `:size`, `:full-width`, `:background-color` as HTML attributes
- **ccmHero**: Passes all props as attributes (`:variant`, `:size`, etc.)
- **ccmCard**: Passes `:image` as attribute
- **ccmButton**: Passes `:variant`, `:color`, `:size`, `:backgroundColor` as attributes

**Issue:** Props pollute the DOM with non-semantic attributes.

### 4. Scoped vs Global Styles (HIGH PRIORITY)

**Current State:**
- **ccmButton**: Unscoped (global `.button` class)
- **All others**: Scoped with component-specific classes

**Issue:** Button styles leak globally; inconsistent encapsulation strategy.

### 5. Accessibility Implementation (MEDIUM PRIORITY)

**Current State:**
- **ccmButton**: Comprehensive (`aria-label`, `aria-pressed`, `aria-expanded`, `aria-disabled`, humanized fallbacks)
- **ccmCard**: Minimal (`aria-label`, `aria-describedby`)
- **Others**: None to minimal

**Issue:** Inconsistent a11y coverage creates accessibility gaps.

### 6. Prop Organization (LOW PRIORITY)

**Current State:**
- **ccmButton**: Organized with comments (`// Structural props`, `// Visual props`, `// Accessibility props`)
- **All others**: No organization

**Issue:** Inconsistent developer experience when reading component APIs.

### 7. Unused Props (LOW PRIORITY)

**Current State:**
- **ccmButton**: `backgroundColor` prop defined but not used (cssVars commented out)
- **ccmFooter**: `backgroundColor` prop accepted but never applied
- **ccmHero**: `size` prop accepted but not applied

**Issue:** Props create false API contracts; developer confusion.

### 8. Default Values Quality (LOW PRIORITY)

**Current State:**
- **Good**: `ccmButton` (sensible defaults like `'m'` for size)
- **Poor**: `ccmHero` (placeholder text: `'Brow'`, `'Hero'`, `'Tagline'`)
- **Mixed**: `ccmCard` (functional defaults but arbitrary values)

**Issue:** Placeholder defaults are inappropriate for production components.

---

## Recommended Standards

### Standard 1: CSS Variable Naming

**Rule:** Use `--_ccm-{component}-{property}` for all component-scoped CSS variables.

**Rationale:**
- Clear namespacing prevents collisions
- `_` prefix indicates private/internal variable
- `ccm-` prefix aligns with component naming
- Consistent pattern aids searchability

**Examples:**
```css
/* Button */
--_ccm-button-padding-block: var(--space-m);
--_ccm-button-background-color: var(--color-primary);

/* Card */
--_ccm-card-border-radius: var(--border-radius-l);
--_ccm-card-gap: var(--space-m);
```

### Standard 2: Style Binding Strategy

**Rule:** Use inline `:style` bindings for dynamic CSS variables that map to design tokens. Use attribute selectors only for true component variants.

**Rationale:**
- Inline styles are explicit and Vue-idiomatic
- Reduces CSS file size (no need for all token permutations)
- Attribute selectors for variants (primary/secondary/ghost) make semantic sense
- Clear separation: variants = attributes, tokens = inline styles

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
  backgroundColor: { type: String, default: 'color-primary' },
  variant: { type: String, default: 'default' }
})

const cssVars = computed(() => ({
  '--_ccm-component-padding': `var(--space-${props.size})`,
  '--_ccm-component-background-color': `var(--${props.backgroundColor})`
}))
</script>

<style scoped>
/* Variants use attribute selectors */
.ccm-component[variant='minimal'] { padding: 0; }
.ccm-component[variant='card'] { border: 1px solid; }
</style>
```

### Standard 3: Props as Attributes

**Rule:** Do NOT pass styling props as HTML attributes. Only pass semantic HTML attributes or ARIA attributes.

**Rationale:**
- Cleaner DOM
- Reduces attribute selector specificity
- Clear separation of concerns

**Anti-pattern:**
```vue
<!-- DON'T -->
<section :size="size" :background-color="backgroundColor">
```

**Correct pattern:**
```vue
<!-- DO -->
<section class="ccm-section" :style="cssVars">
```

### Standard 4: Scoped Styles

**Rule:** All components must use `<style scoped>` with a root class matching the component name.

**Rationale:**
- Prevents style leakage
- Improves maintainability
- Aligns with Vue best practices

**Pattern:**
```vue
<template>
  <button class="ccm-button">
    <slot />
  </button>
</template>

<style scoped>
.ccm-button {
  /* styles */
}
</style>
```

### Standard 5: Accessibility

**Rule:** Implement appropriate ARIA attributes for all interactive and semantic components.

**Minimum Requirements:**
- **Buttons/Links**: `aria-label` with humanized fallbacks
- **Interactive Elements**: `aria-disabled`, `aria-pressed`, `aria-expanded` where applicable
- **Landmark Regions**: `role` attributes for headers, footers, navs
- **Descriptive Elements**: `aria-describedby` for supplementary information

**Pattern:**
```vue
<script setup>
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  // Provide intelligent fallback
  return `Action for ${props.title || 'item'}`
})
</script>

<template>
  <button :aria-label="computedAriaLabel">
    <slot />
  </button>
</template>
```

### Standard 6: Prop Organization

**Rule:** Organize props with inline comments by category: Structural, Content, Visual, Accessibility, Behavior.

**Rationale:**
- Improves API discoverability
- Makes component intent clear
- Easier onboarding for new developers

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

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
</script>
```

### Standard 7: Prop Validation

**Rule:** All props must be used. Remove or implement unused props.

**Rationale:**
- Prevents false API contracts
- Reduces confusion
- Keeps component surface area minimal

**Actions:**
- **ccmButton**: Implement or remove `backgroundColor`
- **ccmFooter**: Implement `backgroundColor` binding or remove prop
- **ccmHero**: Implement `size` handling or remove prop

### Standard 8: Default Values

**Rule:** Use production-ready defaults. Never use placeholder text.

**Rationale:**
- Components should work without configuration
- Placeholder text is never appropriate
- Empty strings or null for optional content

**Anti-pattern:**
```javascript
// DON'T
title: { type: String, default: 'Hero' }
brow: { type: String, default: 'Brow' }
```

**Correct pattern:**
```javascript
// DO
title: { type: String, default: '' }
brow: { type: String, default: '' }
```

---

## Implementation Plan

### Phase 1: CSS Variable Normalization (2-3 hours)

**Priority:** HIGH
**Risk:** LOW (internal change only)

1. **ccmButton.vue**
   - Rename `--_button-*` → `--_ccm-button-*`
   - Update all CSS references
   - Test all button variants

2. **ccmCard.vue**
   - Rename `--_card-*` → `--_ccm-card-*`
   - Update template bindings
   - Update CSS references

**Acceptance Criteria:**
- All components use `--_ccm-{component}-*` pattern
- No visual regressions
- All tests pass

---

### Phase 2: Style Binding Standardization (3-4 hours)

**Priority:** HIGH
**Risk:** MEDIUM (changes component APIs)

1. **ccmButton.vue**
   - Implement `cssVars` computed property
   - Bind to `:style` in template
   - Migrate size/color to use token bindings
   - Keep variant as attribute selector

2. **ccmFooter.vue**
   - Create `cssVars` computed for size
   - Bind to `:style` in template
   - Remove attribute selectors for size
   - Keep size variants as fallback

3. **All components**
   - Remove props from HTML attributes (except semantic ones)
   - Move styling concerns to `:style` bindings
   - Document which props are attributes vs styles

**Acceptance Criteria:**
- All components use `:style` for token mappings
- Attribute selectors only for true variants
- No props leaked to DOM as attributes
- Visual parity maintained

---

### Phase 3: Scoped Styles Migration (1-2 hours)

**Priority:** HIGH
**Risk:** LOW (isolated change)

1. **ccmButton.vue**
   - Add `scoped` to `<style>` tag
   - Ensure `.ccm-button` class is on root element
   - Update class name from `.button` to `.ccm-button`
   - Test for style leakage

**Acceptance Criteria:**
- All components use scoped styles
- No global style pollution
- Component styles fully encapsulated

---

### Phase 4: Prop Cleanup (1 hour)

**Priority:** MEDIUM
**Risk:** LOW (removing dead code)

1. **ccmButton.vue**
   - Uncomment and implement `backgroundColor` in `cssVars`
   - OR remove `backgroundColor` prop entirely
   - Document decision in code comments

2. **ccmFooter.vue**
   - Implement `backgroundColor` binding:
     ```javascript
     const cssVars = computed(() => ({
       '--_ccm-footer-background-color': `var(--${props.backgroundColor})`
     }))
     ```
   - OR remove prop if not needed

3. **ccmHero.vue**
   - Implement `size` prop handling
   - OR remove if not needed

4. **All components with placeholder defaults**
   - Replace with empty strings or appropriate nulls
   - Update component documentation

**Acceptance Criteria:**
- No unused props
- All defaults are production-ready
- API contracts match implementations

---

### Phase 5: Accessibility Enhancement (2-3 hours)

**Priority:** MEDIUM
**Risk:** LOW (pure addition)

1. **ccmCard.vue**
   - Already has `aria-label` and `aria-describedby`
   - Add focus-visible styles
   - Ensure keyboard navigation works

2. **ccmHero.vue**
   - Add `role="banner"` to header element
   - Ensure proper heading hierarchy

3. **ccmTopbar.vue**
   - Add `role="navigation"` to nav element
   - Ensure keyboard navigation for menu items
   - Add `aria-current` for active route

4. **ccmFooter.vue**
   - Add `role="contentinfo"` to footer element

5. **ccmSection.vue**
   - Consider `role="region"` with `aria-label` for major sections

**Acceptance Criteria:**
- All interactive components have appropriate ARIA attributes
- Keyboard navigation works throughout
- Screen reader testing passes
- Focus management is clear

---

### Phase 6: Prop Organization (1 hour)

**Priority:** LOW
**Risk:** NONE (documentation only)

1. **All components**
   - Add inline comments to organize props
   - Use categories: Structural, Content, Visual, Accessibility, Behavior
   - Order consistently across all components

**Acceptance Criteria:**
- All component props are organized with comments
- Consistent ordering across components
- Developer experience improved

---

## Testing Strategy

### Unit Tests
- Create/update tests for each component
- Test all prop combinations
- Test CSS variable applications
- Test accessibility attributes

### Visual Regression Tests
- Capture screenshots before changes
- Compare after each phase
- Document any intentional visual changes

### Accessibility Tests
- Run axe-core on all components
- Test keyboard navigation
- Test screen reader compatibility
- Verify ARIA attribute correctness

### Integration Tests
- Test components in real page contexts
- Verify no style leakage
- Verify design token resolution

---

## Migration Path for Consumers

### Breaking Changes
1. **ccmButton**: Class name changes from `.button` to `.ccm-button`
   - **Impact:** Any custom CSS targeting `.button` will break
   - **Migration:** Update selectors to `.ccm-button`

2. **All components**: Props no longer appear as HTML attributes
   - **Impact:** Any CSS using `[size="m"]` will need updating
   - **Migration:** Use component classes instead

### Non-Breaking Changes
- CSS variable renames are internal only
- Style binding strategy is transparent
- Accessibility additions are pure enhancements

### Deprecation Warnings
For any future API changes, add console warnings:
```javascript
if (props.oldPropName) {
  console.warn('oldPropName is deprecated, use newPropName instead')
}
```

---

## Documentation Requirements

### Component API Documentation
For each component, document:
1. Available props with types and defaults
2. Slot configurations
3. CSS variables that can be overridden
4. Accessibility considerations
5. Usage examples

### Style Guide Updates
1. Document the standard patterns
2. Provide code examples
3. Explain rationale for decisions
4. Create component templates for new additions

---

## Success Metrics

1. **Consistency**: 100% of components follow all 8 standards
2. **Performance**: No measurable performance regressions
3. **Accessibility**: All components pass axe-core with zero violations
4. **Developer Experience**: Reduced time to understand component APIs (subjective, measured by team feedback)
5. **Maintainability**: Reduced lines of CSS (via DRY token bindings)

---

## Risk Assessment

### LOW RISK
- CSS variable naming (internal only)
- Prop organization (documentation only)
- Accessibility additions (pure enhancements)

### MEDIUM RISK
- Style binding changes (requires testing)
- Prop cleanup (potential consumer impact)

### HIGH RISK
- Scoped styles for Button (breaking change for consumers with custom CSS)

---

## Timeline Estimate

- **Phase 1**: 2-3 hours
- **Phase 2**: 3-4 hours
- **Phase 3**: 1-2 hours
- **Phase 4**: 1 hour
- **Phase 5**: 2-3 hours
- **Phase 6**: 1 hour

**Total**: 10-14 hours (1.5-2 days)

---

## Appendix: Component Pattern Template

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-{name}"
    :variant="variant"
    :style="cssVars"
    v-bind="semanticAttrs"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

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
  // Polymorphic component logic
  return props.is
})

const cssVars = computed(() => ({
  '--_ccm-{name}-padding': `var(--space-${props.size})`,
  '--_ccm-{name}-background-color': `var(--${props.backgroundColor})`
}))

const semanticAttrs = computed(() => ({
  'aria-label': props.ariaLabel || props.label,
  'aria-disabled': props.disabled || null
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

## Next Steps

1. Review this document with the team
2. Prioritize phases based on immediate needs
3. Create tickets for each phase
4. Assign ownership
5. Begin Phase 1 implementation
6. Iterate based on learnings

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Author:** Claude (Analysis)
**Status:** Recommendation - Pending Review
