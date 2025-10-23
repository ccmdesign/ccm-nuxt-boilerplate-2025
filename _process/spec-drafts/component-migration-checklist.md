# Component Migration Checklist

Instructions for migrating existing `src/components/ds/` components to comply with [Component Standards](../../src/content/docs/components/component-standards.md).

---

## Migration Overview

**Objective:** Ensure all 8 components in `src/components/ds/` comply with all 8 component standards.

**Approach:** Migrate components in grouped phases for efficiency.

**Components to Migrate:**
1. ccmButton.vue
2. ccmCard.vue
3. ccmSection.vue
4. ccmPostHero.vue
5. ccmHero.vue
6. ccmByLine.vue
7. ccmTopbar.vue
8. ccmFooter.vue

---

## Phase 1: CSS Variable Naming (Standard 1)

**Goal:** Normalize all CSS variable names to `--_ccm-{component}-*` pattern.

### Components Requiring Changes:
- **ccmButton.vue**: `--_button-*` → `--_ccm-button-*`
- **ccmCard.vue**: `--_card-*` → `--_ccm-card-*`

### Migration Instructions:

For each component:

1. **Find all CSS variable declarations** matching `--_{component}-*`
2. **Rename to** `--_ccm-{component}-*`
3. **Update all references** in:
   - CSS property values
   - Template `:style` bindings
   - `cssVars` computed properties

### Validation Checklist:

Per component:
- [ ] All CSS variables follow `--_ccm-{component}-*` pattern
- [ ] No old-style variable names remain (`--_button-`, `--_card-`)
- [ ] All variable references updated
- [ ] Component renders without visual regression
- [ ] Browser dev tools show correct variable names

### Example:

**Before (ccmButton.vue):**
```css
.button {
  --_button-padding-block: var(--space-m);
  --_button-color: var(--color-primary);

  padding-block: var(--_button-padding-block);
  color: var(--_button-color);
}
```

**After (ccmButton.vue):**
```css
.ccm-button {
  --_ccm-button-padding-block: var(--space-m);
  --_ccm-button-color: var(--color-primary);

  padding-block: var(--_ccm-button-padding-block);
  color: var(--_ccm-button-color);
}
```

---

## Phase 2: Core Structure (Standards 2, 3, 6, 7)

**Goal:** Implement style binding, inheritAttrs, prop organization, and remove unused props.

### Migration Instructions:

For EACH component, follow these steps in order:

#### Step 1: Add inheritAttrs (Standard 3)
```vue
<script setup>
import { computed } from 'vue'

// Add this immediately after <script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // existing props...
})
</script>
```

#### Step 2: Organize Props (Standard 6)

Reorganize `defineProps` with category comments:
```vue
const props = defineProps({
  // Structural props
  is: { type: String, default: 'div' },
  to: { type: [String, Object], default: null },

  // Content props
  label: { type: String, default: '' },
  title: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  backgroundColor: { type: String, default: 'transparent' },
  variant: { type: String, default: 'default' },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
```

#### Step 3: Implement/Remove Unused Props (Standard 7)

1. **Review each prop**: Is it used in template or `cssVars`?
2. **If unused**: Either implement functionality OR remove the prop
3. **Common unused props**:
   - `ccmButton.backgroundColor`: Implement in cssVars OR remove
   - `ccmFooter.backgroundColor`: Implement binding OR remove
   - `ccmHero.size`: Implement OR remove

**Decision matrix:**
- If prop should work → Implement it
- If prop serves no purpose → Remove it

#### Step 4: Implement Style Binding (Standard 2)

1. **Create or update `cssVars` computed**:
```vue
const cssVars = computed(() => ({
  '--_ccm-{component}-padding': `var(--space-${props.size})`,
  '--_ccm-{component}-background-color': `var(--${props.backgroundColor})`,
  // Map ALL visual props to CSS variables
}))
```

2. **Update template to bind styles**:
```vue
<template>
  <div
    class="ccm-{component}"
    :variant="variant"
    :style="cssVars"
  >
    <slot />
  </div>
</template>
```

3. **Keep variant/semantic attributes**, remove token props from attributes:
```vue
<!-- KEEP these as attributes -->
:variant="variant"
:disabled="disabled || null"

<!-- REMOVE from attributes (handled by :style) -->
<!-- DON'T: :size="size" :background-color="backgroundColor" -->
```

### Per-Component Checklist:

For each component, verify:
- [ ] `defineOptions({ inheritAttrs: ... })` added
- [ ] Props organized with category comments
- [ ] All unused props either implemented or removed
- [ ] `cssVars` computed maps all visual props to CSS variables
- [ ] Template uses `:style="cssVars"`
- [ ] Only semantic/variant props remain as attributes
- [ ] Component renders correctly in dev and production

---

## Phase 3: Scoped Styles (Standard 4)

**Goal:** Ensure all components use scoped styles with proper class names.

### Components Requiring Changes:
- **ccmButton.vue**: Change from global `.button` to scoped `.ccm-button`

### Migration Instructions:

#### For ccmButton.vue:

1. **Add `scoped` to style tag**:
```vue
<style scoped>  /* Add scoped */
```

2. **Update root class name**:
```vue
<!-- Template -->
<button class="ccm-button">  /* Was: class="button" */

/* CSS */
.ccm-button {  /* Was: .button */
  /* styles */
}
```

3. **Update all CSS selectors**:
```css
/* Before */
.button[size='m'] { }
.button:hover { }
.button[disabled] { }

/* After */
.ccm-button[size='m'] { }
.ccm-button:hover { }
.ccm-button[disabled] { }
```

#### For all other components:

1. **Verify `scoped` attribute exists** on `<style>` tag
2. **Verify root class** matches `.ccm-{component}` pattern

### Validation Checklist:

Per component:
- [ ] `<style scoped>` is present
- [ ] Root element has class `.ccm-{component}`
- [ ] All CSS selectors updated to use `.ccm-{component}`
- [ ] No style leakage to global scope
- [ ] Component styles don't affect other components
- [ ] Visual regression test passes

---

## Phase 4: Accessibility (Standard 5)

**Goal:** Implement appropriate ARIA attributes for all components.

### Migration Instructions by Component Type:

#### Interactive Components (ccmButton, ccmCard)

**Required ARIA attributes:**
- `aria-label` with computed fallback
- `aria-disabled` for disabled states
- `aria-pressed` for toggle buttons (if applicable)
- `aria-expanded` for expandable controls (if applicable)

**Implementation:**
```vue
<script setup>
const props = defineProps({
  // ... existing props
  ariaLabel: { type: String, default: null },
  isPressed: { type: Boolean, default: null },
  isExpanded: { type: Boolean, default: null }
})

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  // Provide intelligent fallback
  return null
})

const computedAriaPressed = computed(() => {
  return props.isPressed === null ? null : props.isPressed
})
</script>

<template>
  <button
    :aria-label="computedAriaLabel"
    :aria-disabled="disabled || null"
    :aria-pressed="computedAriaPressed"
  >
    <slot />
  </button>
</template>
```

#### Landmark Components (ccmHero, ccmPostHero, ccmTopbar, ccmFooter)

**Required landmark roles:**
- ccmHero/ccmPostHero → `role="banner"` (if used as page header)
- ccmTopbar → `role="navigation"`
- ccmFooter → `role="contentinfo"`

**Implementation:**
```vue
<template>
  <!-- ccmHero -->
  <header class="ccm-hero" role="banner">
    <!-- content -->
  </header>

  <!-- ccmTopbar -->
  <nav class="topbar" role="navigation">
    <!-- content -->
  </nav>

  <!-- ccmFooter -->
  <footer class="ccm-footer" role="contentinfo">
    <!-- content -->
  </footer>
</template>
```

#### Content Components (ccmSection)

**Optional enhancements:**
- Consider `role="region"` with `aria-label` for major sections
- Only add if semantically appropriate

### Per-Component ARIA Requirements:

**ccmButton:**
- [x] Already comprehensive (reference implementation)
- [ ] Verify all patterns are correct

**ccmCard:**
- [ ] Has `aria-label` and `aria-describedby`
- [ ] Add focus-visible styles
- [ ] Verify keyboard navigation

**ccmHero/ccmPostHero:**
- [ ] Add `role="banner"` to `<header>`
- [ ] Verify heading hierarchy

**ccmTopbar:**
- [ ] Add `role="navigation"` to `<nav>`
- [ ] Add `aria-current="page"` for active links
- [ ] Verify keyboard navigation

**ccmFooter:**
- [ ] Add `role="contentinfo"` to `<footer>`

**ccmSection:**
- [ ] Evaluate if `role="region"` needed
- [ ] Add `aria-label` if using region role

**ccmByLine:**
- [ ] No ARIA required (presentational)

### Validation Checklist:

Per component:
- [ ] Interactive elements have `aria-label`
- [ ] Disabled states use `aria-disabled`
- [ ] Landmark components have appropriate roles
- [ ] Keyboard navigation works
- [ ] Focus indicators are visible
- [ ] Screen reader testing passes (manual)
- [ ] axe DevTools reports zero violations

---

## Phase 5: Default Values (Standard 8)

**Goal:** Replace placeholder text with production-ready defaults.

### Components Requiring Changes:

**ccmHero.vue:**
```vue
// BEFORE (placeholder text)
const props = defineProps({
  brow: { type: String, default: 'Brow' },
  title: { type: String, default: 'Hero' },
  tagline: { type: String, default: 'Tagline' }
})

// AFTER (production-ready)
const props = defineProps({
  brow: { type: String, default: '' },
  title: { type: String, default: '' },
  tagline: { type: String, default: '' }
})
```

**ccmCard.vue, ccmSection.vue (if needed):**
- Review all defaults
- Ensure they're functional (like `size: 'l'`) or empty (like `title: ''`)

### Migration Instructions:

1. **Find all props with placeholder text** (text that looks like dummy data)
2. **Replace with**:
   - Empty string `''` for optional content
   - `null` for optional objects/arrays
   - Meaningful defaults for configuration (like `size: 'm'`)

3. **Update template** to handle empty defaults:
```vue
<!-- Show content only if provided -->
<span v-if="brow">{{ brow }}</span>
<h1 v-if="title">{{ title }}</h1>
<p v-if="tagline">{{ tagline }}</p>
```

### Validation Checklist:

Per component:
- [ ] No placeholder text in prop defaults
- [ ] Content props use `''` or `null`
- [ ] Configuration props have meaningful defaults (`size: 'm'`)
- [ ] Template handles empty values gracefully (no empty tags)
- [ ] Component works without providing props

---

## Final Validation: All Standards

After completing all phases, verify EACH component against ALL 8 standards:

### Standard 1: CSS Variable Naming
- [ ] All CSS variables use `--_ccm-{component}-*` pattern

### Standard 2: Style Binding Strategy
- [ ] `cssVars` computed maps props to CSS variables
- [ ] Template uses `:style="cssVars"`
- [ ] Variants use attribute selectors

### Standard 3: Props as Attributes
- [ ] `defineOptions({ inheritAttrs: ... })` present
- [ ] Works in dev (attributes visible) and prod (attributes hidden)

### Standard 4: Scoped Styles
- [ ] `<style scoped>` present
- [ ] Root class is `.ccm-{component}`

### Standard 5: Accessibility
- [ ] Appropriate ARIA attributes implemented
- [ ] Keyboard navigation works
- [ ] Focus indicators visible

### Standard 6: Prop Organization
- [ ] Props organized with category comments
- [ ] Consistent order: Structural, Content, Visual, Accessibility, Behavior

### Standard 7: Prop Validation
- [ ] All props are used
- [ ] No unused/dead props

### Standard 8: Default Values
- [ ] No placeholder text
- [ ] Production-ready defaults

---

## Component Status Tracker

| Component | Phase 1 | Phase 2 | Phase 3 | Phase 4 | Phase 5 | Complete |
|-----------|---------|---------|---------|---------|---------|----------|
| ccmButton | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ccmCard | ✅ | ✅ | N/A | ✅ | N/A | ✅ |
| ccmSection | N/A | ✅ | N/A | N/A | N/A | ✅ |
| ccmPostHero | N/A | ✅ | N/A | ✅ | ✅ | ✅ |
| ccmHero | N/A | ✅ | N/A | ✅ | ✅ | ✅ |
| ccmByLine | N/A | ✅ | N/A | N/A | N/A | ✅ |
| ccmTopbar | N/A | ✅ | N/A | ✅ | N/A | ✅ |
| ccmFooter | N/A | ✅ | N/A | ✅ | N/A | ✅ |

---

## Testing Protocol

After migrating each component:

### Visual Regression Testing
1. Capture screenshots before migration
2. Migrate component
3. Capture screenshots after migration
4. Compare visually for regressions

### Functional Testing
1. Test all prop combinations
2. Test all variants
3. Test responsive behavior
4. Test in different browsers

### Accessibility Testing
1. Run axe DevTools
2. Test keyboard navigation
3. Test with screen reader (VoiceOver/NVDA)
4. Verify focus indicators

### Integration Testing
1. Test component in real page contexts
2. Verify no style leakage
3. Verify design token resolution
4. Test SSR/hydration (no mismatches)

---

## Migration Workflow

**For LLM executing this migration:**

1. **Read the [Component Standards](../../src/content/docs/components/component-standards.md)** thoroughly
2. **For each phase**:
   - Read phase instructions
   - Migrate ALL applicable components in the phase
   - Validate each component against phase checklist
   - Test for regressions
3. **Update status tracker** as you complete each phase per component
4. **Run final validation** when all phases complete
5. **Document any deviations** or issues encountered

**Output Format:**
- Report which components were migrated in each phase
- List any issues or exceptions
- Confirm validation checklist completion
- Provide status tracker update

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status:** Migration Instructions
**Related:** [Component Standards](../../src/content/docs/components/component-standards.md)
