# Accordion Component Specification

**Component Name**: `ccmAccordion.vue`
**Target Directory**: `src/components/ds/`
**Status**: Draft - Initial Specification
**Created**: 2025-10-23

---

## Overview

An **accessible accordion component** for collapsible sections, ideal for FAQs, documentation, and dense informational content. This implements inclusive design principles with proper semantic HTML, progressive enhancement, and full keyboard support.

### Philosophy

- ✅ **Semantic HTML first**: Use native `<button>` elements nested within headings
- ✅ **Progressive enhancement**: Content accessible without JavaScript
- ✅ **Keyboard accessible**: Full keyboard navigation and focus management
- ✅ **Screen reader friendly**: Proper ARIA attributes and state announcements
- ✅ **Flexible**: Single or multiple sections, controlled or uncontrolled state
- ✅ **Customizable**: Support for icons, variants, and design tokens

---

## Reference Guidance

Based on [Inclusive Components: Collapsible Sections](https://inclusive-components.design/collapsible-sections/)

### Key Accessibility Requirements

1. **Preserve heading semantics**: Nest `<button>` within heading, don't convert heading to button
2. **State communication**: Use `aria-expanded` on the button (not the content)
3. **Keyboard support**: Native button provides focus and activation automatically
4. **Visual affordance**: Plus/minus icons indicate expandable state (show what will happen)
5. **High contrast support**: Use `fill: currentColor` for SVG icons
6. **Progressive enhancement**: Content remains accessible when JavaScript fails
7. **URL tracking**: Optional support for deep linking via URL hashes

### Screen Reader Behavior

- **Collapsed section**: "My section, button, heading level 2, collapsed"
- **Expanded section**: "My section, button, heading level 2, expanded"
- **After activation**: State change announced automatically

---

## Component Architecture

### Single Component Approach

`ccmAccordion` wraps all accordion items and provides shared state management.

```vue
<ccmAccordion>
  <ccmAccordionItem title="What is CUBE CSS?" level="2">
    <p>CUBE CSS is a methodology for organizing and writing CSS...</p>
  </ccmAccordionItem>

  <ccmAccordionItem title="How do I use design tokens?" level="2">
    <p>Design tokens are defined in the tokens layer...</p>
  </ccmAccordionItem>

  <ccmAccordionItem title="What about accessibility?" level="2">
    <p>All components follow WCAG 2.1 Level AA standards...</p>
  </ccmAccordionItem>
</ccmAccordion>
```

---

## Component 1: `ccmAccordion` (Container)

### Props

```typescript
defineProps({
  // Behavior props
  multiple: { type: Boolean, default: false },
  // Allow multiple sections to be open simultaneously

  allowAllClosed: { type: Boolean, default: true },
  // If false, at least one section must remain open (radio-like behavior)

  defaultValue: { type: [String, Array], default: null },
  // Initial open section(s) - string for single, array for multiple

  modelValue: { type: [String, Array], default: null },
  // v-model support for controlled mode

  // Visual props
  variant: { type: String, default: 'default' },
  // Options: 'default', 'bordered', 'minimal', 'card'

  size: { type: String, default: 'm' },
  // Options: 's', 'm', 'l'

  spacing: { type: String, default: 'm' },
  // Gap between accordion items

  // Behavior
  collapsible: { type: Boolean, default: true },
  // If false, clicking open section does nothing

  // URL tracking
  trackInUrl: { type: Boolean, default: false }
  // Update URL hash when sections open
})
```

### Emits

```typescript
const emit = defineEmits(['update:modelValue', 'change'])
```

### Template Structure

```vue
<template>
  <div
    class="ccm-accordion"
    :variant="variant"
    :style="cssVars"
  >
    <slot />
  </div>
</template>
```

### Script Logic

```vue
<script setup>
import { ref, computed, provide, watch } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({ /* ... */ })
const emit = defineEmits(['update:modelValue', 'change'])

// State management
const openSections = ref(
  props.modelValue || props.defaultValue || (props.multiple ? [] : null)
)

// Controlled vs uncontrolled
const isControlled = computed(() => props.modelValue !== null)

const currentValue = computed(() => {
  return isControlled.value ? props.modelValue : openSections.value
})

// Toggle section
const toggleSection = (id) => {
  let newValue

  if (props.multiple) {
    // Multiple mode: array of open IDs
    const isOpen = currentValue.value?.includes(id)

    if (isOpen) {
      // Close section
      if (!props.collapsible && currentValue.value.length === 1) {
        return // Prevent closing last section
      }
      newValue = currentValue.value.filter(v => v !== id)
    } else {
      // Open section
      newValue = [...(currentValue.value || []), id]
    }
  } else {
    // Single mode: string ID or null
    const isOpen = currentValue.value === id

    if (isOpen) {
      // Close section
      if (!props.allowAllClosed) {
        return // Prevent closing
      }
      newValue = null
    } else {
      // Open section
      newValue = id
    }
  }

  // Update internal state if uncontrolled
  if (!isControlled.value) {
    openSections.value = newValue
  }

  // Emit events
  emit('update:modelValue', newValue)
  emit('change', newValue)

  // URL tracking
  if (props.trackInUrl && newValue) {
    updateUrlHash(newValue)
  }
}

// Check if section is open
const isSectionOpen = (id) => {
  if (props.multiple) {
    return currentValue.value?.includes(id) || false
  }
  return currentValue.value === id
}

// URL hash management
const updateUrlHash = (value) => {
  if (typeof window === 'undefined') return

  const hash = props.multiple ? value[value.length - 1] : value
  if (hash) {
    window.history.pushState(null, '', `#${hash}`)
  }
}

// Provide to children
provide('accordion', {
  toggleSection,
  isSectionOpen,
  variant: computed(() => props.variant),
  size: computed(() => props.size)
})

// CSS variables
const cssVars = computed(() => ({
  '--_ccm-accordion-spacing': `var(--space-${props.spacing})`
}))
</script>
```

---

## Component 2: `ccmAccordionItem`

### Props

```typescript
defineProps({
  // Content props
  title: { type: String, required: true },
  level: { type: [String, Number], default: '3' },
  // Heading level (h2, h3, h4, etc.)

  id: { type: String, default: null },
  // Unique identifier for this section (auto-generated if not provided)

  // Visual props
  icon: { type: Boolean, default: true },
  // Show expand/collapse icon

  iconPosition: { type: String, default: 'right' },
  // Options: 'left', 'right'

  // Behavior props
  disabled: { type: Boolean, default: false },

  // Initial state (for standalone use without parent accordion)
  defaultOpen: { type: Boolean, default: false }
})
```

### Template Structure

```vue
<template>
  <div
    class="ccm-accordion-item"
    :data-state="isOpen ? 'open' : 'closed'"
    :data-disabled="disabled"
  >
    <!-- Heading with nested button -->
    <component
      :is="`h${level}`"
      class="ccm-accordion-item__header"
    >
      <button
        :id="`${sectionId}-trigger`"
        type="button"
        class="ccm-accordion-item__trigger"
        :aria-expanded="isOpen"
        :aria-controls="`${sectionId}-panel`"
        :disabled="disabled"
        @click="handleToggle"
      >
        <!-- Icon slot (left position) -->
        <span
          v-if="icon && iconPosition === 'left'"
          class="ccm-accordion-item__icon"
          aria-hidden="true"
        >
          <slot name="icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                v-if="isOpen"
                d="M4 8h8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                v-else
                d="M8 4v8M4 8h8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </slot>
        </span>

        <!-- Title content -->
        <span class="ccm-accordion-item__title">
          <slot name="title">{{ title }}</slot>
        </span>

        <!-- Icon slot (right position) -->
        <span
          v-if="icon && iconPosition === 'right'"
          class="ccm-accordion-item__icon"
          aria-hidden="true"
        >
          <slot name="icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                v-if="isOpen"
                d="M4 8h8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                v-else
                d="M8 4v8M4 8h8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </slot>
        </span>
      </button>
    </component>

    <!-- Content panel -->
    <div
      :id="`${sectionId}-panel`"
      role="region"
      :aria-labelledby="`${sectionId}-trigger`"
      :hidden="!isOpen"
      class="ccm-accordion-item__panel"
    >
      <div class="ccm-accordion-item__content">
        <slot />
      </div>
    </div>
  </div>
</template>
```

### Script Logic

```vue
<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { useId } from '#app'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({ /* ... */ })

// Get context from parent accordion (if exists)
const accordion = inject('accordion', null)

// Generate unique ID
const sectionId = computed(() => {
  return props.id || `accordion-item-${useId()}`
})

// Determine if section is open
const isOpen = computed(() => {
  if (accordion) {
    return accordion.isSectionOpen(sectionId.value)
  }
  // Standalone mode: manage own state
  return standaloneOpen.value
})

// Standalone state (when not inside ccmAccordion)
const standaloneOpen = ref(props.defaultOpen)

// Handle toggle
const handleToggle = () => {
  if (props.disabled) return

  if (accordion) {
    accordion.toggleSection(sectionId.value)
  } else {
    // Standalone mode
    standaloneOpen.value = !standaloneOpen.value
  }
}

// URL hash tracking
onMounted(() => {
  if (typeof window === 'undefined') return

  // Open section if URL hash matches ID
  const hash = window.location.hash.slice(1)
  if (hash === sectionId.value && accordion) {
    accordion.toggleSection(sectionId.value)
  }
})
</script>
```

---

## Usage Examples

### Example 1: Basic FAQ Accordion

```vue
<template>
  <ccmAccordion>
    <ccmAccordionItem title="What is CUBE CSS?" level="2">
      <p>CUBE CSS is a methodology that organizes CSS into layers...</p>
    </ccmAccordionItem>

    <ccmAccordionItem title="How do I use design tokens?" level="2">
      <p>Design tokens are CSS custom properties defined in the tokens layer...</p>
    </ccmAccordionItem>

    <ccmAccordionItem title="What about accessibility?" level="2">
      <p>All components follow WCAG 2.1 Level AA standards with proper ARIA attributes...</p>
    </ccmAccordionItem>
  </ccmAccordion>
</template>
```

**Screen reader announces:**
- "What is CUBE CSS?, button, heading level 2, collapsed"
- After click: "What is CUBE CSS?, button, heading level 2, expanded"

### Example 2: Multiple Sections Open

```vue
<template>
  <ccmAccordion
    multiple
    :default-value="['features', 'pricing']"
  >
    <ccmAccordionItem id="features" title="Features" level="2">
      <ul>
        <li>Accessible by default</li>
        <li>Design token integration</li>
        <li>Responsive layouts</li>
      </ul>
    </ccmAccordionItem>

    <ccmAccordionItem id="pricing" title="Pricing" level="2">
      <p>Flexible pricing options for teams of all sizes...</p>
    </ccmAccordionItem>

    <ccmAccordionItem id="support" title="Support" level="2">
      <p>24/7 support via email and chat...</p>
    </ccmAccordionItem>
  </ccmAccordion>
</template>
```

### Example 3: Controlled Mode with v-model

```vue
<script setup>
import { ref } from 'vue'

const openSection = ref('getting-started')
</script>

<template>
  <div>
    <p>Currently open: {{ openSection }}</p>

    <ccmAccordion v-model="openSection">
      <ccmAccordionItem id="getting-started" title="Getting Started" level="2">
        <p>Welcome to the documentation...</p>
      </ccmAccordionItem>

      <ccmAccordionItem id="installation" title="Installation" level="2">
        <p>Install via npm or yarn...</p>
      </ccmAccordionItem>
    </ccmAccordion>
  </div>
</template>
```

### Example 4: Bordered Variant with Custom Icons

```vue
<template>
  <ccmAccordion variant="bordered" size="l">
    <ccmAccordionItem title="Custom Icon Example" level="2">
      <template #icon>
        <span>{{ isOpen ? '▼' : '▶' }}</span>
      </template>

      <p>This section uses a custom icon...</p>
    </ccmAccordionItem>
  </ccmAccordion>
</template>
```

### Example 5: URL Hash Tracking

```vue
<template>
  <ccmAccordion track-in-url>
    <ccmAccordionItem id="faq-1" title="How do I share a link?" level="2">
      <p>The URL will update with #faq-1 when this section opens...</p>
    </ccmAccordionItem>

    <ccmAccordionItem id="faq-2" title="Does it work with deep links?" level="2">
      <p>Yes! Users can share URLs that open specific sections.</p>
    </ccmAccordionItem>
  </ccmAccordion>
</template>
```

---

## Keyboard Interactions Reference

| Key | Action |
|-----|--------|
| Tab | Move focus to next accordion button |
| Shift + Tab | Move focus to previous accordion button |
| Enter / Space | Toggle section (expand/collapse) |
| Arrow Keys | _(Optional)_ Navigate between accordion buttons |

**Note:** Basic implementation uses native button focus (Tab only). Enhanced version can add arrow key navigation between buttons.

---

## ARIA Attributes Reference

### Accordion Container

```html
<div class="ccm-accordion">
  <!-- No specific ARIA role needed -->
</div>
```

### Accordion Item Header

```html
<h2 class="ccm-accordion-item__header">
  <button
    id="section-1-trigger"
    aria-expanded="false"
    aria-controls="section-1-panel"
  >
    Section Title
  </button>
</h2>
```

### Accordion Item Panel

```html
<div
  id="section-1-panel"
  role="region"
  aria-labelledby="section-1-trigger"
  hidden
>
  <!-- Content -->
</div>
```

**Key Points:**
- `aria-expanded` on button communicates state
- `aria-controls` links button to content panel
- `role="region"` identifies content area
- `aria-labelledby` provides accessible name
- `hidden` attribute hides collapsed content from screen readers

---

## CSS Architecture

Following CUBE CSS and CCM component standards:

### CSS Variables

```css
.ccm-accordion {
  /* Spacing */
  --_ccm-accordion-spacing: var(--space-m);

  /* Container */
  display: flex;
  flex-direction: column;
  gap: var(--_ccm-accordion-spacing);
}

.ccm-accordion-item {
  /* Item container */
  --_ccm-accordion-item-border-color: var(--color-border);
  --_ccm-accordion-item-background: transparent;
  --_ccm-accordion-item-border-radius: var(--radius-s);

  /* Trigger button */
  --_ccm-accordion-trigger-padding-block: var(--space-s);
  --_ccm-accordion-trigger-padding-inline: var(--space-m);
  --_ccm-accordion-trigger-font-size: var(--size-1);
  --_ccm-accordion-trigger-font-weight: var(--font-weight-semibold);
  --_ccm-accordion-trigger-color: var(--color-text);
  --_ccm-accordion-trigger-background: transparent;

  /* Trigger states */
  --_ccm-accordion-trigger-hover-background: var(--color-surface-hover);
  --_ccm-accordion-trigger-focus-outline: var(--color-focus);

  /* Icon */
  --_ccm-accordion-icon-size: var(--space-m);
  --_ccm-accordion-icon-color: var(--color-text-subtle);

  /* Panel */
  --_ccm-accordion-panel-padding-block: var(--space-m);
  --_ccm-accordion-panel-padding-inline: var(--space-m);
  --_ccm-accordion-panel-background: transparent;
}
```

### Variant Styles

```css
/* Bordered variant */
.ccm-accordion[variant='bordered'] .ccm-accordion-item {
  border: 1px solid var(--_ccm-accordion-item-border-color);
  border-radius: var(--_ccm-accordion-item-border-radius);
}

/* Card variant */
.ccm-accordion[variant='card'] .ccm-accordion-item {
  background: var(--color-surface-elevated);
  border-radius: var(--_ccm-accordion-item-border-radius);
  box-shadow: var(--shadow-s);
}

/* Minimal variant */
.ccm-accordion[variant='minimal'] .ccm-accordion-item {
  border-bottom: 1px solid var(--_ccm-accordion-item-border-color);
}

.ccm-accordion[variant='minimal'] .ccm-accordion-item:last-child {
  border-bottom: none;
}
```

### Size Variants

```javascript
const sizeMap = {
  s: {
    triggerPaddingBlock: 'var(--space-xs)',
    triggerPaddingInline: 'var(--space-s)',
    triggerFontSize: 'var(--size-0)',
    panelPaddingBlock: 'var(--space-s)',
    panelPaddingInline: 'var(--space-s)'
  },
  m: {
    triggerPaddingBlock: 'var(--space-s)',
    triggerPaddingInline: 'var(--space-m)',
    triggerFontSize: 'var(--size-1)',
    panelPaddingBlock: 'var(--space-m)',
    panelPaddingInline: 'var(--space-m)'
  },
  l: {
    triggerPaddingBlock: 'var(--space-m)',
    triggerPaddingInline: 'var(--space-l)',
    triggerFontSize: 'var(--size-2)',
    panelPaddingBlock: 'var(--space-l)',
    panelPaddingInline: 'var(--space-l)'
  }
}
```

### Animation

```css
.ccm-accordion-item__panel {
  overflow: hidden;
  transition: height 200ms ease-out;
}

.ccm-accordion-item[data-state='open'] .ccm-accordion-item__panel {
  animation: slideDown 200ms ease-out;
}

.ccm-accordion-item[data-state='closed'] .ccm-accordion-item__panel {
  animation: slideUp 200ms ease-out;
}

@keyframes slideDown {
  from {
    height: 0;
    opacity: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    height: var(--radix-accordion-content-height);
    opacity: 1;
  }
  to {
    height: 0;
    opacity: 0;
  }
}
```

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-xs`, `--space-s`, `--space-m`, `--space-l`

**Colors:**
- `--color-text`, `--color-text-subtle`
- `--color-border`
- `--color-surface-hover`, `--color-surface-elevated`
- `--color-focus`

**Typography:**
- `--size-0`, `--size-1`, `--size-2`
- `--font-weight-semibold`

**Shadows:**
- `--shadow-s`

**Radius:**
- `--radius-s`

---

## Implementation Roadmap

### Phase 1: Core Component ✅
- [ ] Create `ccmAccordion` container component
- [ ] Create `ccmAccordionItem` child component
- [ ] Implement single-open mode (default)
- [ ] Implement multiple-open mode
- [ ] Add `aria-expanded` state management
- [ ] Connect button to panel with `aria-controls`

### Phase 2: Accessibility 🎯
- [ ] Nest button inside heading (preserve semantics)
- [ ] Add `role="region"` to content panels
- [ ] Link panel to trigger with `aria-labelledby`
- [ ] Test with VoiceOver (macOS)
- [ ] Test with NVDA (Windows)
- [ ] Ensure keyboard navigation works
- [ ] Add focus visible styles

### Phase 3: Styling 🎨
- [ ] Implement CSS variable architecture
- [ ] Create default variant styles
- [ ] Add bordered variant
- [ ] Add card variant
- [ ] Add minimal variant
- [ ] Implement size variants (s, m, l)
- [ ] Add expand/collapse icons (SVG)
- [ ] Implement smooth animations
- [ ] Support icon position (left/right)

### Phase 4: Advanced Features 🚀
- [ ] URL hash tracking (`trackInUrl` prop)
- [ ] Controlled mode (v-model support)
- [ ] Standalone mode (without parent accordion)
- [ ] Custom icon slots
- [ ] Disabled state
- [ ] Allow/disallow all closed
- [ ] Deep link support (open on mount if hash matches)

### Phase 5: Testing & Documentation 📝
- [ ] Write unit tests (Vue Test Utils)
- [ ] Test keyboard navigation
- [ ] Test screen reader announcements
- [ ] Create documentation file following component guidelines
- [ ] Create demo page in docs/ section
- [ ] Include examples of all states and variants
- [ ] Accessibility audit
- [ ] Visual regression tests

---

## Testing Checklist

### Keyboard Navigation
- [ ] Tab moves focus between accordion buttons
- [ ] Enter/Space toggles section open/closed
- [ ] Focus visible indicator appears on keyboard focus
- [ ] Disabled buttons cannot be activated

### Screen Reader
- [ ] Heading level is announced correctly
- [ ] Button role is announced
- [ ] Expanded/collapsed state is announced
- [ ] Content is hidden when collapsed (not read by SR)
- [ ] Content is accessible when expanded
- [ ] Icons are hidden with `aria-hidden="true"`

### State Management
- [ ] Single mode: only one section open at a time
- [ ] Multiple mode: multiple sections can be open
- [ ] Controlled mode: v-model updates correctly
- [ ] Uncontrolled mode: internal state works
- [ ] URL hash updates when `trackInUrl` is true
- [ ] Deep links open correct section on mount

### Visual
- [ ] Icons show correct state (plus when closed, minus when open)
- [ ] Animations are smooth and performant
- [ ] Variants render correctly (default, bordered, card, minimal)
- [ ] Size variants affect spacing and typography
- [ ] High contrast mode works (SVG uses currentColor)
- [ ] Focus outline visible and accessible

### Props Validation
- [ ] All props are used (no dead code)
- [ ] Default values are production-ready
- [ ] Disabled state prevents interaction
- [ ] Icon position (left/right) works
- [ ] Custom icons via slots work

---

## Common Pitfalls to Avoid

### ❌ DON'T: Convert heading to button

```vue
<!-- WRONG: Heading semantics lost -->
<button role="heading" aria-level="2">
  Section Title
</button>
```

### ✅ DO: Nest button within heading

```vue
<!-- CORRECT: Preserves heading structure -->
<h2>
  <button>Section Title</button>
</h2>
```

### ❌ DON'T: Put aria-expanded on content

```vue
<!-- WRONG: State should be on control, not content -->
<div aria-expanded="false">
  Content
</div>
```

### ✅ DO: Put aria-expanded on button

```vue
<!-- CORRECT: State on the control element -->
<button aria-expanded="false">
  Toggle
</button>
```

### ❌ DON'T: Use display:none without hidden attribute

```vue
<!-- WRONG: Screen readers may still read content -->
<div style="display: none">
  Content
</div>
```

### ✅ DO: Use hidden attribute

```vue
<!-- CORRECT: Properly hides from assistive tech -->
<div hidden>
  Content
</div>
```

---

## Accessibility Benefits

1. **Semantic HTML**: Headings remain navigable via screen reader heading lists
2. **Keyboard accessible**: Native button provides full keyboard support
3. **State communication**: `aria-expanded` announces open/closed state
4. **Region landmark**: `role="region"` identifies content areas for navigation
5. **Progressive enhancement**: Content remains accessible without JavaScript
6. **High contrast support**: Icons adapt to user color preferences
7. **Focus management**: Clear visual focus indicators for keyboard users

---

## Post-Implementation Tasks

After implementing the accordion component, you MUST complete the following:

### 1. Component Documentation File

Create a comprehensive documentation file at `src/content/docs/components/ccm-accordion.md` following the [Component Documentation Blueprint](../../guidelines/component-documentation-blueprint.md).

**Required sections:**
- Component overview and use cases
- Props API reference
- Accessibility features
- Usage examples (all variants and states)
- Best practices and guidelines
- Related components

**Update existing file at:** [src/content/docs/components/ccm-accordion.md](../../../src/content/docs/components/ccm-accordion.md)

### 2. Demo Page

Create a demo page at `src/pages/docs/components/accordion-demo.vue` that showcases:

**Required demonstrations:**
- ✅ Basic accordion (single open)
- ✅ Multiple sections open
- ✅ All variants (default, bordered, card, minimal)
- ✅ All sizes (s, m, l)
- ✅ Controlled mode with v-model
- ✅ URL hash tracking
- ✅ Custom icons
- ✅ Disabled state
- ✅ Icon positions (left/right)
- ✅ Nested content (lists, images, code blocks)
- ✅ Standalone accordion items

**Demo page structure:**
```vue
<template>
  <div class="demo-page">
    <section class="demo-section">
      <h2>Basic Accordion</h2>
      <ccmAccordion>...</ccmAccordion>
    </section>

    <section class="demo-section">
      <h2>Multiple Open</h2>
      <ccmAccordion multiple>...</ccmAccordion>
    </section>

    <!-- Additional demo sections -->
  </div>
</template>
```

### 3. Component Standards Compliance

Verify the component meets ALL 10 standards from [Component Standards](../../../src/content/docs/guidelines/component-standards.md):

1. [ ] CSS variables use `--_ccm-accordion-*` pattern
2. [ ] Props map to CSS variables via `:style` binding
3. [ ] `defineOptions({ inheritAttrs: ... })` is present
4. [ ] `<style scoped>` is used
5. [ ] ARIA attributes implemented correctly
6. [ ] Props organized with category comments
7. [ ] All props are used (no dead code)
8. [ ] Defaults are production-ready
9. [ ] Slot fallbacks provide functional defaults
10. [ ] Layout slots use positional naming (if applicable)

---

## Success Criteria

Before marking this component complete, it MUST:

1. ✅ Pass all 10 component standards
2. ✅ Pass keyboard navigation tests
3. ✅ Pass screen reader testing (VoiceOver + NVDA)
4. ✅ Have complete documentation file in `src/content/docs/components/`
5. ✅ Have working demo page in `src/pages/docs/components/`
6. ✅ Use design tokens (no hardcoded values)
7. ✅ Work with all variants and sizes
8. ✅ Support both controlled and uncontrolled modes
9. ✅ Have unit test coverage
10. ✅ Follow inclusive design principles from reference article

---

## References

- [Inclusive Components: Collapsible Sections](https://inclusive-components.design/collapsible-sections/)
- [ARIA Authoring Practices: Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)
- [MDN: ARIA expanded attribute](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-expanded)
- [Component Standards](../../../src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](../../../src/content/docs/guidelines/component-design-decisions.md)
- [Component Documentation Blueprint](../../../src/content/docs/guidelines/component-documentation-blueprint.md)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-23
**Status:** Draft - Ready for Review
**Next Steps:** Review specification, begin implementation, create documentation and demo page