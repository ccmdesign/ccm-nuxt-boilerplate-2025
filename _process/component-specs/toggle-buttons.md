# Toggle Button Component Specification

**Component Name**: `ccmToggleButton.vue`
**Target Directory**: `src/components/ds/`
**Status**: Draft - Initial Specification
**Created**: 2025-10-22

---

## Overview

A **toggle button** component that provides accessible on/off state toggling. This component supports both single toggle buttons (using `aria-pressed`) and switch-style toggles (using `role="switch"`), following WCAG 2.0 accessibility guidelines and the inclusive design principles from [Inclusive Components: Toggle Button](https://inclusive-components.design/toggle-button/).

### Philosophy

- ✅ **Semantic HTML**: Use `<button>` element with proper ARIA attributes
- ✅ **Keyboard accessible**: Responds to Space, Enter, and touch
- ✅ **Screen reader friendly**: Clear state announcements
- ✅ **Visual clarity**: Never rely on color alone to indicate state
- ✅ **Progressive enhancement**: Works without complex JavaScript
- ✅ **Flexible patterns**: Support both pressed and switch semantics

---

## Key Design Decisions

### 1. **Two Toggle Patterns**

The component supports two semantic patterns based on the `mode` prop:

#### **Mode: "pressed" (Default)**
For single toggle states (like "notify me" or "favorite"):

```vue
<ccmToggleButton
  label="Notify by email"
  :pressed="emailNotifications"
  @toggle="emailNotifications = $event"
/>
```

**Renders:**
```html
<button type="button" aria-pressed="true" class="ccm-toggle-button">
  Notify by email
</button>
```

**Screen reader announces:** "Notify by email, toggle button, pressed"

#### **Mode: "switch"**
For explicit on/off controls with visual labels:

```vue
<ccmToggleButton
  mode="switch"
  label="Dark mode"
  :checked="darkMode"
  @toggle="darkMode = $event"
/>
```

**Renders:**
```html
<button type="button" role="switch" aria-checked="true" aria-labelledby="toggle-123" class="ccm-toggle-button">
  <span class="ccm-toggle-button__state ccm-toggle-button__state--on">on</span>
  <span class="ccm-toggle-button__state ccm-toggle-button__state--off">off</span>
</button>
<span id="toggle-123" class="ccm-toggle-button__label">Dark mode</span>
```

**Screen reader announces:** "Dark mode, switch, on"

### 2. **State vs Label Separation**

Following accessibility best practices, the component keeps label and state changes separate:

- Label text remains constant
- State changes are communicated via ARIA attributes
- Visual state indicators use explicit on/off text (for switch mode)
- Never changes the button label based on state

### 3. **Color Independence**

The component NEVER relies solely on color to indicate state:

- Provides visible text labels ("on"/"off" for switch mode)
- Uses position/movement (sliding toggle visual)
- Includes icon support for additional visual feedback
- Ensures WCAG 2.0 1.4.1 compliance

---

## Component API

### Props

```vue
defineProps({
  // Structural props
  mode: {
    type: String,
    default: 'pressed',
    validator: (value) => ['pressed', 'switch'].includes(value)
  },

  // Content props
  label: { type: String, default: '' },
  onLabel: { type: String, default: 'on' },
  offLabel: { type: String, default: 'off' },

  // State props
  pressed: { type: Boolean, default: false },    // For mode="pressed"
  checked: { type: Boolean, default: false },    // For mode="switch"
  modelValue: { type: Boolean, default: null },  // v-model support

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  showStateLabels: { type: Boolean, default: true }, // For switch mode
  iconPosition: { type: String, default: 'none' }, // 'none', 'before', 'after'

  // Accessibility props
  ariaLabel: { type: String, default: null },
  ariaDescribedBy: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
```

### Events

```typescript
// Emitted when toggle state changes
emit('toggle', newState: boolean)

// v-model support
emit('update:modelValue', newState: boolean)
```

### Computed Properties

```vue
const computedState = computed(() => {
  // Priority: modelValue > pressed/checked > default false
  if (props.modelValue !== null) return props.modelValue
  return props.mode === 'switch' ? props.checked : props.pressed
})

const computedAriaLabel = computed(() => {
  // For switch mode with external label, use aria-labelledby instead
  if (props.mode === 'switch' && props.label) return null

  // Fallback chain
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return 'Toggle'
})

const generatedId = computed(() => {
  return `toggle-${Math.random().toString(36).substr(2, 9)}`
})
```

---

## Template Structure

### Mode: "pressed"

```vue
<template>
  <button
    type="button"
    class="ccm-toggle-button"
    :mode="mode"
    :variant="variant"
    :style="cssVars"
    :aria-pressed="computedState.toString()"
    :aria-label="computedAriaLabel"
    :aria-describedby="ariaDescribedBy || null"
    :disabled="disabled"
    @click="handleToggle"
  >
    <!-- Optional icon before -->
    <span v-if="iconPosition === 'before'" class="ccm-toggle-button__icon">
      <slot name="icon-on" v-if="computedState">
        <slot name="icon">✓</slot>
      </slot>
      <slot name="icon-off" v-else>
        <slot name="icon">✕</slot>
      </slot>
    </span>

    <!-- Label content -->
    <span class="ccm-toggle-button__label-text">
      <slot>{{ label }}</slot>
    </span>

    <!-- Optional icon after -->
    <span v-if="iconPosition === 'after'" class="ccm-toggle-button__icon">
      <slot name="icon-on" v-if="computedState">
        <slot name="icon">✓</slot>
      </slot>
      <slot name="icon-off" v-else>
        <slot name="icon">✕</slot>
      </slot>
    </span>
  </button>
</template>
```

### Mode: "switch"

```vue
<template>
  <div class="ccm-toggle-button-wrapper" :style="cssVars">
    <!-- Visual label (referenced by aria-labelledby) -->
    <span
      v-if="label"
      :id="generatedId"
      class="ccm-toggle-button__external-label"
    >
      {{ label }}
    </span>

    <!-- Switch button -->
    <button
      type="button"
      role="switch"
      class="ccm-toggle-button"
      :mode="mode"
      :variant="variant"
      :aria-checked="computedState.toString()"
      :aria-labelledby="label ? generatedId : null"
      :aria-label="!label ? computedAriaLabel : null"
      :aria-describedby="ariaDescribedBy || null"
      :disabled="disabled"
      @click="handleToggle"
    >
      <!-- On/Off state labels -->
      <span
        v-if="showStateLabels"
        class="ccm-toggle-button__state ccm-toggle-button__state--on"
        aria-hidden="true"
      >
        {{ onLabel }}
      </span>
      <span
        v-if="showStateLabels"
        class="ccm-toggle-button__state ccm-toggle-button__state--off"
        aria-hidden="true"
      >
        {{ offLabel }}
      </span>

      <!-- Visual toggle indicator -->
      <span class="ccm-toggle-button__indicator" aria-hidden="true"></span>
    </button>
  </div>
</template>
```

---

## Script Setup

```vue
<script setup>
import { computed } from 'vue'

// Environment-based inheritAttrs
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  mode: {
    type: String,
    default: 'pressed',
    validator: (value) => ['pressed', 'switch'].includes(value)
  },

  // Content props
  label: { type: String, default: '' },
  onLabel: { type: String, default: 'on' },
  offLabel: { type: String, default: 'off' },

  // State props
  pressed: { type: Boolean, default: false },
  checked: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: null },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  showStateLabels: { type: Boolean, default: true },
  iconPosition: { type: String, default: 'none' },

  // Accessibility props
  ariaLabel: { type: String, default: null },
  ariaDescribedBy: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['toggle', 'update:modelValue'])

// Generate stable ID for aria-labelledby
const generatedId = computed(() => {
  return `toggle-${Math.random().toString(36).substr(2, 9)}`
})

// Compute current state
const computedState = computed(() => {
  if (props.modelValue !== null) return props.modelValue
  return props.mode === 'switch' ? props.checked : props.pressed
})

// Compute aria-label
const computedAriaLabel = computed(() => {
  // For switch mode with external label, don't set aria-label
  if (props.mode === 'switch' && props.label) return null

  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return 'Toggle'
})

// CSS variable bindings
const cssVars = computed(() => {
  const sizeMap = {
    's': { padding: 'xs', fontSize: '-1', indicatorSize: '2xs' },
    'm': { padding: 's', fontSize: '0', indicatorSize: 'xs' },
    'l': { padding: 'm', fontSize: '1', indicatorSize: 's' },
    'xl': { padding: 'l', fontSize: '2', indicatorSize: 'm' }
  }

  const size = sizeMap[props.size] || sizeMap.m

  return {
    '--_ccm-toggle-button-padding-block': `var(--space-${size.padding})`,
    '--_ccm-toggle-button-padding-inline': `var(--space-${size.padding})`,
    '--_ccm-toggle-button-font-size': `var(--size-${size.fontSize})`,
    '--_ccm-toggle-button-indicator-size': `var(--space-${size.indicatorSize})`
  }
})

// Handle toggle action
const handleToggle = () => {
  if (props.disabled) return

  const newState = !computedState.value

  emit('toggle', newState)
  emit('update:modelValue', newState)
}
</script>
```

---

## CSS Architecture

### CSS Variables

```css
.ccm-toggle-button {
  /* Spacing */
  --_ccm-toggle-button-padding-block: var(--space-s);
  --_ccm-toggle-button-padding-inline: var(--space-s);
  --_ccm-toggle-button-gap: var(--space-2xs);

  /* Typography */
  --_ccm-toggle-button-font-size: var(--size-0);
  --_ccm-toggle-button-font-weight: var(--font-weight-medium);

  /* Colors - Default state */
  --_ccm-toggle-button-background-color: var(--color-surface);
  --_ccm-toggle-button-text-color: var(--color-text);
  --_ccm-toggle-button-border-color: var(--color-border);

  /* Colors - Active state */
  --_ccm-toggle-button-active-background-color: var(--color-primary);
  --_ccm-toggle-button-active-text-color: var(--color-on-primary);
  --_ccm-toggle-button-active-border-color: var(--color-primary);

  /* Indicator (for switch mode) */
  --_ccm-toggle-button-indicator-size: var(--space-xs);
  --_ccm-toggle-button-indicator-color: var(--color-on-primary);
  --_ccm-toggle-button-track-width: calc(var(--_ccm-toggle-button-indicator-size) * 2.5);

  /* Transitions */
  --_ccm-toggle-button-transition-duration: 200ms;
  --_ccm-toggle-button-transition-easing: ease-out;
}
```

### Base Styles

```css
<style scoped>
/* Base button */
.ccm-toggle-button {
  --_ccm-toggle-button-padding-block: var(--space-s);
  --_ccm-toggle-button-padding-inline: var(--space-s);
  --_ccm-toggle-button-gap: var(--space-2xs);
  --_ccm-toggle-button-font-size: var(--size-0);
  --_ccm-toggle-button-font-weight: var(--font-weight-medium);
  --_ccm-toggle-button-background-color: var(--color-surface);
  --_ccm-toggle-button-text-color: var(--color-text);
  --_ccm-toggle-button-border-color: var(--color-border);
  --_ccm-toggle-button-active-background-color: var(--color-primary);
  --_ccm-toggle-button-active-text-color: var(--color-on-primary);
  --_ccm-toggle-button-active-border-color: var(--color-primary);
  --_ccm-toggle-button-indicator-size: var(--space-xs);
  --_ccm-toggle-button-indicator-color: var(--color-on-primary);
  --_ccm-toggle-button-track-width: calc(var(--_ccm-toggle-button-indicator-size) * 2.5);
  --_ccm-toggle-button-transition-duration: 200ms;
  --_ccm-toggle-button-transition-easing: ease-out;

  /* Base styles */
  display: inline-flex;
  align-items: center;
  gap: var(--_ccm-toggle-button-gap);
  padding-block: var(--_ccm-toggle-button-padding-block);
  padding-inline: var(--_ccm-toggle-button-padding-inline);

  font-size: var(--_ccm-toggle-button-font-size);
  font-weight: var(--_ccm-toggle-button-font-weight);

  background-color: var(--_ccm-toggle-button-background-color);
  color: var(--_ccm-toggle-button-text-color);
  border: 1px solid var(--_ccm-toggle-button-border-color);
  border-radius: var(--border-radius-m);

  cursor: pointer;
  transition: all var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
}

/* Pressed state (mode="pressed") */
.ccm-toggle-button[aria-pressed="true"] {
  background-color: var(--_ccm-toggle-button-active-background-color);
  color: var(--_ccm-toggle-button-active-text-color);
  border-color: var(--_ccm-toggle-button-active-border-color);
}

/* Focus state */
.ccm-toggle-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

/* Hover state */
.ccm-toggle-button:hover:not(:disabled) {
  filter: brightness(1.1);
}

/* Disabled state */
.ccm-toggle-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Switch mode styles */
.ccm-toggle-button[mode="switch"] {
  position: relative;
  width: var(--_ccm-toggle-button-track-width);
  padding: calc(var(--_ccm-toggle-button-padding-block) / 2);
  border-radius: var(--border-radius-pill);
  justify-content: flex-start;
}

.ccm-toggle-button[mode="switch"][aria-checked="true"] {
  background-color: var(--_ccm-toggle-button-active-background-color);
  border-color: var(--_ccm-toggle-button-active-border-color);
  justify-content: flex-end;
}

/* Toggle indicator (sliding circle) */
.ccm-toggle-button__indicator {
  display: block;
  width: var(--_ccm-toggle-button-indicator-size);
  height: var(--_ccm-toggle-button-indicator-size);
  background-color: var(--_ccm-toggle-button-indicator-color);
  border-radius: 50%;
  transition: transform var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
}

/* State labels (on/off text) */
.ccm-toggle-button__state {
  font-size: calc(var(--_ccm-toggle-button-font-size) * 0.75);
  text-transform: uppercase;
  font-weight: var(--font-weight-bold);
  opacity: 0;
  transition: opacity var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
}

.ccm-toggle-button[aria-checked="true"] .ccm-toggle-button__state--on,
.ccm-toggle-button[aria-checked="false"] .ccm-toggle-button__state--off {
  opacity: 1;
}

/* External label (for switch mode) */
.ccm-toggle-button__external-label {
  display: inline-block;
  margin-inline-end: var(--space-xs);
  font-size: var(--_ccm-toggle-button-font-size);
}

/* Icon styles */
.ccm-toggle-button__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Wrapper for switch mode */
.ccm-toggle-button-wrapper {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
}

/* Variant: minimal */
.ccm-toggle-button[variant="minimal"] {
  border: none;
  background-color: transparent;
}

.ccm-toggle-button[variant="minimal"][aria-pressed="true"] {
  background-color: var(--color-surface-variant);
  color: var(--color-primary);
}

/* Variant: outline */
.ccm-toggle-button[variant="outline"] {
  background-color: transparent;
}

.ccm-toggle-button[variant="outline"][aria-pressed="true"] {
  background-color: transparent;
  border-color: var(--_ccm-toggle-button-active-border-color);
  color: var(--_ccm-toggle-button-active-border-color);
}
</style>
```

---

## Usage Examples

### Basic Toggle (Pressed Mode)

```vue
<script setup>
import { ref } from 'vue'

const emailNotifications = ref(false)
</script>

<template>
  <ccmToggleButton
    label="Notify by email"
    v-model="emailNotifications"
  />
</template>
```

**Output:**
```html
<button type="button" aria-pressed="false" class="ccm-toggle-button">
  Notify by email
</button>
```

### Switch Mode with Visual Labels

```vue
<script setup>
import { ref } from 'vue'

const darkMode = ref(true)
</script>

<template>
  <ccmToggleButton
    mode="switch"
    label="Dark mode"
    v-model="darkMode"
  />
</template>
```

**Output:**
```html
<div class="ccm-toggle-button-wrapper">
  <span id="toggle-abc123" class="ccm-toggle-button__external-label">
    Dark mode
  </span>
  <button
    type="button"
    role="switch"
    aria-checked="true"
    aria-labelledby="toggle-abc123"
    class="ccm-toggle-button"
  >
    <span class="ccm-toggle-button__state ccm-toggle-button__state--on">on</span>
    <span class="ccm-toggle-button__state ccm-toggle-button__state--off">off</span>
    <span class="ccm-toggle-button__indicator"></span>
  </button>
</div>
```

### With Icons

```vue
<ccmToggleButton
  label="Favorite"
  icon-position="before"
  v-model="isFavorite"
>
  <template #icon-on>⭐</template>
  <template #icon-off>☆</template>
</ccmToggleButton>
```

### Size Variants

```vue
<ccmToggleButton label="Small" size="s" v-model="toggle1" />
<ccmToggleButton label="Medium" size="m" v-model="toggle2" />
<ccmToggleButton label="Large" size="l" v-model="toggle3" />
<ccmToggleButton label="Extra Large" size="xl" v-model="toggle4" />
```

### Visual Variants

```vue
<ccmToggleButton label="Default" variant="default" v-model="toggle1" />
<ccmToggleButton label="Minimal" variant="minimal" v-model="toggle2" />
<ccmToggleButton label="Outline" variant="outline" v-model="toggle3" />
```

### Event Handling

```vue
<script setup>
const handleToggle = (newState) => {
  console.log('Toggle state changed:', newState)
  // Perform side effects
  if (newState) {
    enableNotifications()
  } else {
    disableNotifications()
  }
}
</script>

<template>
  <ccmToggleButton
    label="Notifications"
    :pressed="notificationsEnabled"
    @toggle="handleToggle"
  />
</template>
```

---

## Accessibility Checklist

- [x] Uses semantic `<button>` element
- [x] Implements `aria-pressed` for pressed mode
- [x] Implements `role="switch"` and `aria-checked` for switch mode
- [x] Provides proper `aria-label` or `aria-labelledby`
- [x] Supports `aria-describedby` for additional context
- [x] Responds to keyboard (Space, Enter)
- [x] Provides visible focus indicator (`:focus-visible`)
- [x] Never relies on color alone for state (uses text labels)
- [x] Announces state changes to screen readers
- [x] Disabled state prevents interaction
- [x] Uses `aria-hidden="true"` for decorative state labels

### Screen Reader Announcements

| Mode | State | Announcement |
|------|-------|--------------|
| pressed | false | "Notify by email, toggle button, not pressed" |
| pressed | true | "Notify by email, toggle button, pressed" |
| switch | false | "Dark mode, switch, off" |
| switch | true | "Dark mode, switch, on" |

---

## Standards Compliance

### ✅ Standard 1: CSS Variable Naming
All variables use `--_ccm-toggle-button-*` pattern

### ✅ Standard 2: Style Binding Strategy
Props map to CSS variables via `:style="cssVars"`

### ✅ Standard 3: Props as Attributes
Uses `defineOptions({ inheritAttrs: import.meta.env.PROD ? false : true })`

### ✅ Standard 4: Scoped Styles
All styles use `<style scoped>` with `.ccm-toggle-button` class

### ✅ Standard 5: Accessibility
Implements proper ARIA attributes with intelligent fallbacks

### ✅ Standard 6: Prop Organization
Props organized by category (Structural, Content, State, Visual, Accessibility, Behavior)

### ✅ Standard 7: Prop Validation
All props are used in template or computeds

### ✅ Standard 8: Default Values
All defaults are production-ready (no placeholders)

### ✅ Standard 9: Graceful Degradation
Slot fallback provides functional default (label text)

---

## Implementation Roadmap

### Phase 1: Core Component (Pressed Mode) ✅
- [ ] Create base template with button element
- [ ] Implement `aria-pressed` state management
- [ ] Add label and icon slots
- [ ] Implement v-model support
- [ ] Add size and variant props

### Phase 2: Switch Mode 🎨
- [ ] Add `role="switch"` template variant
- [ ] Implement `aria-checked` state management
- [ ] Add visual indicator (sliding toggle)
- [ ] Add on/off state labels
- [ ] Implement `aria-labelledby` pattern

### Phase 3: Styling 🎨
- [ ] Define CSS variables
- [ ] Style default/pressed states
- [ ] Style switch mode with sliding animation
- [ ] Add focus and hover states
- [ ] Implement size variants
- [ ] Implement visual variants (minimal, outline)

### Phase 4: Enhancements 🚀
- [ ] Add icon support (before/after)
- [ ] Add loading state
- [ ] Add custom colors support
- [ ] Optimize transitions and animations

### Phase 5: Testing & Documentation 📝
- [ ] Write unit tests
- [ ] Accessibility testing (screen reader, keyboard)
- [ ] Visual regression tests
- [ ] Component documentation
- [ ] Usage examples

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-2xs` to `--space-l` for padding and gaps
- `--space-xs` to `--space-m` for indicator size

**Typography:**
- `--size--1` to `--size-2` for font sizes
- `--font-weight-medium` and `--font-weight-bold`

**Colors:**
- `--color-surface` (default background)
- `--color-text` (default text)
- `--color-border` (default border)
- `--color-primary` (active state)
- `--color-on-primary` (text on primary)
- `--color-surface-variant` (minimal variant active)
- `--color-focus` (focus outline)

**Border Radius:**
- `--border-radius-m` (default button)
- `--border-radius-pill` (switch track)

---

## Related Components

This component could be used as a foundation for:

1. **ccmCheckbox**: Checkbox with toggle-like styling
2. **ccmRadioGroup**: Radio button group with toggle buttons
3. **ccmSegmentedControl**: Multiple toggle buttons in a group
4. **ccmThemeToggle**: Specialized theme switcher

---

## Comparison: Native Checkbox vs Toggle Button

### When to Use Native Checkbox

```vue
<input type="checkbox" id="notify" name="notify" value="on">
<label for="notify">Notify by email</label>
```

**Use when:**
- Form submission is required
- Progressive enhancement is critical
- Simplicity is preferred
- JavaScript-free operation needed

### When to Use ccmToggleButton

```vue
<ccmToggleButton
  label="Notify by email"
  v-model="emailNotifications"
/>
```

**Use when:**
- Application state toggle (not form submission)
- Consistent design system styling needed
- Advanced visual feedback required
- Vue reactivity integration wanted

---

## References

- [Inclusive Components: Toggle Button](https://inclusive-components.design/toggle-button/)
- [WAI-ARIA: Button Role](https://www.w3.org/TR/wai-aria-1.2/#button)
- [WAI-ARIA: Switch Role](https://www.w3.org/TR/wai-aria-1.2/#switch)
- [WAI-ARIA: aria-pressed](https://www.w3.org/TR/wai-aria-1.2/#aria-pressed)
- [WAI-ARIA: aria-checked](https://www.w3.org/TR/wai-aria-1.2/#aria-checked)
- [WCAG 2.0: Use of Color](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status:** Draft - Awaiting Review
**Next Steps:** Review specification, gather feedback, begin Phase 1 implementation