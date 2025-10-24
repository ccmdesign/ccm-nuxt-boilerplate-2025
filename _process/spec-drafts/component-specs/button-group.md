# Button Group Component Specification

**Component Name:** `ccmButtonGroup`
**Purpose:** Group related buttons together with proper visual treatment and spacing
**Reference:** [Web.dev Split Button Pattern](https://web.dev/patterns/components/split-buttons)
**Created:** 2025-10-23
**Status:** Draft

---

## Overview

The Button Group component provides a flexible container for grouping related action buttons. It supports two primary patterns:

1. **Standard Group**: Multiple related buttons with equal visual weight
2. **Split Button**: Primary action + dropdown trigger for secondary actions

This component handles spacing, visual cohesion, and responsive behavior for grouped buttons.

---

## Use Cases

### Standard Button Group
- Toolbar actions (Bold, Italic, Underline)
- Pagination controls (Previous, 1, 2, 3, Next)
- View switchers (Grid, List, Gallery)
- Filter toggles (All, Active, Completed)

### Split Button Pattern
- Primary action with related options (Save, Save As, Save & Close)
- Export with format selection (Export, PDF, CSV, JSON)
- Share with platform options (Share, Twitter, Facebook, Email)

---

## Component API

### Props

#### Structural Props
```typescript
{
  // Component tag
  is: { type: String, default: 'div' }
}
```

#### Visual Props
```typescript
{
  // Gap between buttons
  gap: { type: String, default: 's' },

  // Visual style variant
  variant: { type: String, default: 'default' },
  // Options: 'default', 'attached', 'split'

  // Alignment
  align: { type: String, default: 'start' },
  // Options: 'start', 'center', 'end', 'stretch'

  // Orientation
  orientation: { type: String, default: 'horizontal' }
  // Options: 'horizontal', 'vertical'
}
```

#### Accessibility Props
```typescript
{
  // ARIA role for group
  role: { type: String, default: 'group' },

  // ARIA label for group
  ariaLabel: { type: String, default: null }
}
```

### Slots

- **default**: Button elements to group
- **primary** (split variant only): Primary action button
- **secondary** (split variant only): Dropdown trigger button

---

## Variants

### `variant="default"`
Standard button group with gap spacing between buttons. Buttons maintain individual visual identity.

**CSS Variables:**
```css
--_ccm-button-group-gap: var(--space-s);
```

### `variant="attached"`
Buttons visually connected with no gap. Middle buttons lose border radius, creating seamless visual connection.

**CSS Variables:**
```css
--_ccm-button-group-gap: 0;
--_ccm-button-group-divider-width: 1px;
--_ccm-button-group-divider-color: var(--color-base-300);
```

**Visual Treatment:**
- First button: keeps left radius, loses right radius
- Middle buttons: no radius
- Last button: loses left radius, keeps right radius
- Dividers between buttons

### `variant="split"`
Two-part button: primary action + dropdown trigger. Uses `#primary` and `#secondary` slots.

**CSS Variables:**
```css
--_ccm-button-group-gap: 0;
--_ccm-button-group-divider-width: 1px;
--_ccm-button-group-divider-color: var(--color-base-300);
```

**Structure:**
```vue
<ccmButtonGroup variant="split">
  <template #primary>
    <ccmButton>Save</ccmButton>
  </template>
  <template #secondary>
    <ccmButton icon="chevron-down" aria-haspopup="true" />
  </template>
</ccmButtonGroup>
```

---

## CSS Variable Naming

Following Standard 1: `--_ccm-{component}-{property}` pattern

### Core Variables
```css
--_ccm-button-group-gap: var(--space-s);
--_ccm-button-group-justify-content: flex-start;
--_ccm-button-group-align-items: center;
--_ccm-button-group-flex-direction: row;
--_ccm-button-group-divider-width: 1px;
--_ccm-button-group-divider-color: var(--color-base-300);
```

### Mapped from Props
```css
--_ccm-button-group-gap: var(--space-${props.gap});
```

---

## Design Token Integration

### Spacing (Semantic → Primitive)
- `--space-2xs` (2px) - Minimal gap for compact toolbars
- `--space-xs` (4px) - Tight grouping
- `--space-s` (8px) - Default spacing
- `--space-m` (16px) - Loose grouping

### Colors (Semantic → Primitive)
- `--color-base-300` - Divider color for attached variant
- `--color-base-200` - Subtle divider (alternative)

### Border Radius (Semantic → Primitive)
- Component inherits radius from child buttons
- Modifies via `:first-child`, `:last-child`, `:not(:first-child):not(:last-child)`

---

## Accessibility Requirements

### ARIA Attributes
- `role="group"` - Identifies button collection
- `role="toolbar"` - For toolbar-style groups (alternative)
- `aria-label` - Descriptive label for group purpose
- `aria-orientation` - Matches visual orientation

### Keyboard Navigation
Parent component responsibility:
- Tab navigation between buttons
- Arrow keys for roving focus (optional, for toolbar pattern)

Child button responsibility:
- Individual button keyboard actions
- Popup/dropdown triggers (`aria-haspopup`, `aria-expanded`)

### Focus Management
- Standard tab order flows through buttons
- No additional focus trap needed
- Visual focus indicators from button components

---

## Implementation Checklist

### Component Structure
- [ ] Create `src/components/ds/ccmButtonGroup.vue`
- [ ] Use `<style scoped>` with `.ccm-button-group` root class
- [ ] Implement `defineOptions({ inheritAttrs: ... })` with env check
- [ ] Organize props by category (Structural, Visual, Accessibility)

### Style Binding
- [ ] Create computed `cssVars` mapping props to CSS variables
- [ ] Use `:style="cssVars"` for inline binding
- [ ] Use attribute selectors for variant styles
- [ ] Implement child selectors for attached/split variants

### Variants Implementation
- [ ] Default: Gap spacing, no special treatment
- [ ] Attached: Zero gap, dividers, modified border radius
- [ ] Split: Two-slot layout, visual connection

### Accessibility
- [ ] Default `role="group"`
- [ ] Support custom `ariaLabel` prop
- [ ] Computed `aria-orientation` based on orientation prop
- [ ] Ensure keyboard navigation works naturally

### Design Token Integration
- [ ] Reference semantic spacing tokens for gap
- [ ] Reference semantic color tokens for dividers
- [ ] Avoid hardcoded values

---

## Component Template Structure

```vue
<template>
  <component
    :is="is"
    class="ccm-button-group"
    :variant="variant"
    :orientation="orientation"
    :style="cssVars"
    :role="role"
    :aria-label="computedAriaLabel"
    :aria-orientation="orientation"
  >
    <template v-if="variant === 'split'">
      <div class="ccm-button-group__primary">
        <slot name="primary" />
      </div>
      <div class="ccm-button-group__divider"></div>
      <div class="ccm-button-group__secondary">
        <slot name="secondary" />
      </div>
    </template>

    <template v-else>
      <slot />
    </template>
  </component>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  is: { type: String, default: 'div' },

  // Visual props
  gap: { type: String, default: 's' },
  variant: { type: String, default: 'default' },
  align: { type: String, default: 'start' },
  orientation: { type: String, default: 'horizontal' },

  // Accessibility props
  role: { type: String, default: 'group' },
  ariaLabel: { type: String, default: null }
})

const cssVars = computed(() => {
  const justifyMap = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch'
  }

  const flexDirectionMap = {
    horizontal: 'row',
    vertical: 'column'
  }

  return {
    '--_ccm-button-group-gap': props.variant === 'attached' || props.variant === 'split'
      ? '0'
      : `var(--space-${props.gap})`,
    '--_ccm-button-group-justify-content': justifyMap[props.align] || 'flex-start',
    '--_ccm-button-group-flex-direction': flexDirectionMap[props.orientation] || 'row'
  }
})

const computedAriaLabel = computed(() => {
  return props.ariaLabel
})
</script>

<style scoped>
.ccm-button-group {
  /* Default values */
  --_ccm-button-group-gap: var(--space-s);
  --_ccm-button-group-justify-content: flex-start;
  --_ccm-button-group-align-items: center;
  --_ccm-button-group-flex-direction: row;
  --_ccm-button-group-divider-width: 1px;
  --_ccm-button-group-divider-color: var(--color-base-300);

  /* Layout */
  display: flex;
  gap: var(--_ccm-button-group-gap);
  justify-content: var(--_ccm-button-group-justify-content);
  align-items: var(--_ccm-button-group-align-items);
  flex-direction: var(--_ccm-button-group-flex-direction);
}

/* Attached variant: connected buttons */
.ccm-button-group[variant='attached'] {
  /* Remove border radius from middle buttons */
  & > :not(:first-child):not(:last-child) {
    border-radius: 0;
  }

  /* First button: keep left radius only */
  & > :first-child {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  /* Last button: keep right radius only */
  & > :last-child {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Dividers between buttons */
  & > * + * {
    border-inline-start: var(--_ccm-button-group-divider-width) solid var(--_ccm-button-group-divider-color);
  }
}

/* Split variant: primary + secondary layout */
.ccm-button-group[variant='split'] {
  .ccm-button-group__primary,
  .ccm-button-group__secondary {
    display: flex;
  }

  .ccm-button-group__primary > * {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  .ccm-button-group__secondary > * {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  .ccm-button-group__divider {
    inline-size: var(--_ccm-button-group-divider-width);
    background-color: var(--_ccm-button-group-divider-color);
  }
}

/* Vertical orientation adjustments */
.ccm-button-group[orientation='vertical'] {
  &[variant='attached'] {
    /* First button: keep top radius only */
    & > :first-child {
      border-end-start-radius: 0;
      border-end-end-radius: 0;
    }

    /* Last button: keep bottom radius only */
    & > :last-child {
      border-start-start-radius: 0;
      border-start-end-radius: 0;
    }

    /* Dividers */
    & > * + * {
      border-inline-start: none;
      border-block-start: var(--_ccm-button-group-divider-width) solid var(--_ccm-button-group-divider-color);
    }
  }
}
</style>
```

---

## Usage Examples

### Standard Button Group (Toolbar)
```vue
<ccmButtonGroup ariaLabel="Text formatting">
  <ccmButton variant="ghost" icon="bold" ariaLabel="Bold" />
  <ccmButton variant="ghost" icon="italic" ariaLabel="Italic" />
  <ccmButton variant="ghost" icon="underline" ariaLabel="Underline" />
</ccmButtonGroup>
```

### Attached Buttons (Pagination)
```vue
<ccmButtonGroup variant="attached" ariaLabel="Pagination">
  <ccmButton>Previous</ccmButton>
  <ccmButton>1</ccmButton>
  <ccmButton>2</ccmButton>
  <ccmButton>3</ccmButton>
  <ccmButton>Next</ccmButton>
</ccmButtonGroup>
```

### Split Button
```vue
<ccmButtonGroup variant="split" ariaLabel="Save actions">
  <template #primary>
    <ccmButton @click="save">Save</ccmButton>
  </template>
  <template #secondary>
    <ccmButton
      icon="chevron-down"
      ariaLabel="More save options"
      aria-haspopup="true"
      @click="toggleDropdown"
    />
  </template>
</ccmButtonGroup>
```

### Vertical Button Group
```vue
<ccmButtonGroup orientation="vertical" gap="xs">
  <ccmButton>Edit</ccmButton>
  <ccmButton>Duplicate</ccmButton>
  <ccmButton>Delete</ccmButton>
</ccmButtonGroup>
```

---

## Testing Requirements

### Visual Tests
- [ ] All gap sizes render correctly
- [ ] Attached variant removes gaps and adjusts borders
- [ ] Split variant creates two-part layout
- [ ] Vertical orientation works for all variants
- [ ] Responsive behavior on small screens

### Accessibility Tests
- [ ] Group has proper ARIA role
- [ ] aria-label is applied when provided
- [ ] aria-orientation matches visual orientation
- [ ] Tab navigation works naturally
- [ ] Screen reader announces group purpose

### Integration Tests
- [ ] Works with ccmButton component
- [ ] Custom button components work in slots
- [ ] Split variant slots render correctly
- [ ] Props map to CSS variables correctly

---

## Standards Compliance Checklist

- [ ] **Standard 1**: CSS variables use `--_ccm-button-group-*` pattern
- [ ] **Standard 2**: Props map to CSS vars via `:style` binding
- [ ] **Standard 3**: `defineOptions({ inheritAttrs })` with env check
- [ ] **Standard 4**: Uses `<style scoped>` with `.ccm-button-group` class
- [ ] **Standard 5**: ARIA attributes for accessibility
- [ ] **Standard 6**: Props organized by category with comments
- [ ] **Standard 7**: All defined props are used
- [ ] **Standard 8**: Defaults are production-ready (no placeholders)
- [ ] **Standard 9**: Slots have functional defaults (or work empty)
- [ ] **Standard 10**: Slots use positional naming where appropriate

---

## Open Questions

1. Should we provide a composable for managing split button dropdown state?
2. Do we need keyboard arrow navigation for toolbar patterns?
3. Should we support `role="toolbar"` as alternative to `role="group"`?
4. Do we need a `wrap` prop for responsive wrapping?

---

## Related Components

- `ccmButton` - Individual button component
- `ccmDropdown` - Dropdown menu for split button pattern
- `ccmMenu` - Menu component for button actions

---

**Status:** Ready for implementation
**Next Steps:** Create component file and begin implementation