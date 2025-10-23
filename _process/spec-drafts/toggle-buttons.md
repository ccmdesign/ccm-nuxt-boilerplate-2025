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
- ✅ **Design system integration**: Uses `.icon` utility for Material Symbols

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
  <span class="icon" data-icon="check_circle"></span>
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
<div class="ccm-toggle-button-wrapper">
  <span id="toggle-123" class="ccm-toggle-button__label">Dark mode</span>
  <button
    type="button"
    role="switch"
    aria-checked="true"
    aria-labelledby="toggle-123"
    class="ccm-toggle-button"
    mode="switch"
  >
    <span class="ccm-toggle-button__state ccm-toggle-button__state--on">
      <span class="icon" data-icon="check_circle">check_circle</span>
    </span>
    <span class="ccm-toggle-button__state ccm-toggle-button__state--off">
      <span class="icon" data-icon="cancel">cancel</span>
    </span>
    <span class="ccm-toggle-button__indicator" aria-hidden="true"></span>
  </button>
</div>
```

**Screen reader announces:** "Dark mode, switch, on"

### 2. **Icon System Integration**

The component uses the existing `.icon` utility class (Material Symbols Outlined) for visual indicators:

- **Default icons**: `check_circle` (on), `cancel` (off)
- **Customizable**: Props `onIcon` and `offIcon` accept any Material Symbol name
- **Accessibility**: Icons are aria-hidden, state communicated via ARIA attributes
- **Consistent styling**: Inherits design system icon sizing and weight

### 3. **State vs Label Separation**

Following accessibility best practices, the component keeps label and state changes separate:

- Label text remains constant
- State changes are communicated via ARIA attributes
- Visual state indicators use icons (Material Symbols)
- Never changes the button label based on state

### 4. **Color Independence**

The component NEVER relies solely on color to indicate state:

- Provides visible icon changes (check_circle vs cancel)
- Uses position/movement (sliding toggle visual in switch mode)
- Includes text labels (on/off) as option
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
  onIcon: { type: String, default: 'check_circle' },   // Material Symbol name
  offIcon: { type: String, default: 'cancel' },        // Material Symbol name

  // State props
  pressed: { type: Boolean, default: false },    // For mode="pressed"
  checked: { type: Boolean, default: false },    // For mode="switch"
  modelValue: { type: Boolean, default: null },  // v-model support

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  showStateLabels: { type: Boolean, default: false }, // Show "on"/"off" text in switch mode
  showIcon: { type: Boolean, default: true },         // Show icons
  iconPosition: { type: String, default: 'before' },  // 'none', 'before', 'after'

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

const currentIcon = computed(() => {
  return computedState.value ? props.onIcon : props.offIcon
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
    <!-- Icon before (default) -->
    <span
      v-if="showIcon && iconPosition === 'before'"
      class="icon"
      :data-icon="currentIcon"
      aria-hidden="true"
    >
      {{ currentIcon }}
    </span>

    <!-- Label content -->
    <span class="ccm-toggle-button__label-text">
      <slot>{{ label }}</slot>
    </span>

    <!-- Icon after -->
    <span
      v-if="showIcon && iconPosition === 'after'"
      class="icon"
      :data-icon="currentIcon"
      aria-hidden="true"
    >
      {{ currentIcon }}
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
      class="ccm-toggle-button__label"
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
      <!-- On state indicator -->
      <span
        class="ccm-toggle-button__state ccm-toggle-button__state--on"
        aria-hidden="true"
      >
        <span v-if="showIcon" class="icon" :data-icon="onIcon">{{ onIcon }}</span>
        <span v-if="showStateLabels" class="ccm-toggle-button__state-text">{{ onLabel }}</span>
      </span>

      <!-- Off state indicator -->
      <span
        class="ccm-toggle-button__state ccm-toggle-button__state--off"
        aria-hidden="true"
      >
        <span v-if="showIcon" class="icon" :data-icon="offIcon">{{ offIcon }}</span>
        <span v-if="showStateLabels" class="ccm-toggle-button__state-text">{{ offLabel }}</span>
      </span>

      <!-- Visual toggle indicator (sliding element) -->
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
  onIcon: { type: String, default: 'check_circle' },
  offIcon: { type: String, default: 'cancel' },

  // State props
  pressed: { type: Boolean, default: false },
  checked: { type: Boolean, default: false },
  modelValue: { type: Boolean, default: null },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  showStateLabels: { type: Boolean, default: false },
  showIcon: { type: Boolean, default: true },
  iconPosition: { type: String, default: 'before' },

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

// Compute current icon based on state
const currentIcon = computed(() => {
  return computedState.value ? props.onIcon : props.offIcon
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
    's': { padding: '2xs', fontSize: '-1', gap: '3xs', indicatorSize: '2xs' },
    'm': { padding: 'xs', fontSize: '0', gap: '2xs', indicatorSize: 'xs' },
    'l': { padding: 's', fontSize: '1', gap: 'xs', indicatorSize: 's' },
    'xl': { padding: 'm', fontSize: '2', gap: 's', indicatorSize: 'm' }
  }

  const size = sizeMap[props.size] || sizeMap.m

  return {
    '--_ccm-toggle-button-padding-block': `var(--space-${size.padding})`,
    '--_ccm-toggle-button-padding-inline': `var(--space-${size.padding})`,
    '--_ccm-toggle-button-gap': `var(--space-${size.gap})`,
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
  --_ccm-toggle-button-padding-block: var(--space-xs);
  --_ccm-toggle-button-padding-inline: var(--space-xs);
  --_ccm-toggle-button-gap: var(--space-2xs);

  /* Typography */
  --_ccm-toggle-button-font-size: var(--size-0);
  --_ccm-toggle-button-font-weight: var(--font-weight-medium);

  /* Colors - Default state */
  --_ccm-toggle-button-background-color: var(--color-surface);
  --_ccm-toggle-button-text-color: var(--color-text);
  --_ccm-toggle-button-border-color: var(--color-border);
  --_ccm-toggle-button-icon-color: var(--color-text-secondary);

  /* Colors - Active state */
  --_ccm-toggle-button-active-background-color: var(--color-primary);
  --_ccm-toggle-button-active-text-color: var(--color-on-primary);
  --_ccm-toggle-button-active-border-color: var(--color-primary);
  --_ccm-toggle-button-active-icon-color: var(--color-on-primary);

  /* Indicator (for switch mode) */
  --_ccm-toggle-button-indicator-size: var(--space-xs);
  --_ccm-toggle-button-indicator-color: var(--color-on-primary);
  --_ccm-toggle-button-track-width: calc(var(--_ccm-toggle-button-indicator-size) * 3);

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
  /* CSS variables */
  --_ccm-toggle-button-padding-block: var(--space-xs);
  --_ccm-toggle-button-padding-inline: var(--space-xs);
  --_ccm-toggle-button-gap: var(--space-2xs);
  --_ccm-toggle-button-font-size: var(--size-0);
  --_ccm-toggle-button-font-weight: var(--font-weight-medium);
  --_ccm-toggle-button-background-color: var(--color-surface);
  --_ccm-toggle-button-text-color: var(--color-text);
  --_ccm-toggle-button-border-color: var(--color-border);
  --_ccm-toggle-button-icon-color: var(--color-text-secondary);
  --_ccm-toggle-button-active-background-color: var(--color-primary);
  --_ccm-toggle-button-active-text-color: var(--color-on-primary);
  --_ccm-toggle-button-active-border-color: var(--color-primary);
  --_ccm-toggle-button-active-icon-color: var(--color-on-primary);
  --_ccm-toggle-button-indicator-size: var(--space-xs);
  --_ccm-toggle-button-indicator-color: var(--color-on-primary);
  --_ccm-toggle-button-track-width: calc(var(--_ccm-toggle-button-indicator-size) * 3);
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

/* Icon color in default state */
.ccm-toggle-button .icon {
  color: var(--_ccm-toggle-button-icon-color);
  transition: color var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
}

/* Pressed state (mode="pressed") */
.ccm-toggle-button[aria-pressed="true"] {
  background-color: var(--_ccm-toggle-button-active-background-color);
  color: var(--_ccm-toggle-button-active-text-color);
  border-color: var(--_ccm-toggle-button-active-border-color);
}

.ccm-toggle-button[aria-pressed="true"] .icon {
  color: var(--_ccm-toggle-button-active-icon-color);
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
  min-width: var(--_ccm-toggle-button-track-width);
  padding: calc(var(--_ccm-toggle-button-padding-block) / 2);
  border-radius: var(--border-radius-pill);
  justify-content: center;
  gap: var(--space-3xs);
}

.ccm-toggle-button[mode="switch"][aria-checked="true"] {
  background-color: var(--_ccm-toggle-button-active-background-color);
  border-color: var(--_ccm-toggle-button-active-border-color);
}

/* Toggle indicator (sliding circle) */
.ccm-toggle-button__indicator {
  position: absolute;
  left: calc(var(--_ccm-toggle-button-padding-block) / 2);
  width: var(--_ccm-toggle-button-indicator-size);
  height: var(--_ccm-toggle-button-indicator-size);
  background-color: var(--_ccm-toggle-button-indicator-color);
  border-radius: 50%;
  transition: transform var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
  pointer-events: none;
}

.ccm-toggle-button[aria-checked="true"] .ccm-toggle-button__indicator {
  transform: translateX(calc(var(--_ccm-toggle-button-track-width) - var(--_ccm-toggle-button-indicator-size) - var(--_ccm-toggle-button-padding-block)));
}

/* State containers (on/off) */
.ccm-toggle-button__state {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3xs);
  opacity: 0;
  transition: opacity var(--_ccm-toggle-button-transition-duration) var(--_ccm-toggle-button-transition-easing);
  font-size: calc(var(--_ccm-toggle-button-font-size) * 0.875);
}

/* Show appropriate state based on checked value */
.ccm-toggle-button[aria-checked="true"] .ccm-toggle-button__state--on,
.ccm-toggle-button[aria-checked="false"] .ccm-toggle-button__state--off {
  opacity: 1;
}

.ccm-toggle-button[aria-checked="true"] .ccm-toggle-button__state .icon,
.ccm-toggle-button[mode="switch"] .icon {
  color: var(--_ccm-toggle-button-active-icon-color);
}

/* State text labels */
.ccm-toggle-button__state-text {
  text-transform: uppercase;
  font-weight: var(--font-weight-bold);
  font-size: calc(var(--_ccm-toggle-button-font-size) * 0.75);
}

/* External label (for switch mode) */
.ccm-toggle-button__label {
  display: inline-block;
  font-size: var(--_ccm-toggle-button-font-size);
  font-weight: var(--_ccm-toggle-button-font-weight);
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

.ccm-toggle-button[variant="minimal"][aria-pressed="true"] .icon {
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

.ccm-toggle-button[variant="outline"][aria-pressed="true"] .icon {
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
  <span class="icon" data-icon="cancel" aria-hidden="true">cancel</span>
  Notify by email
</button>
```

### Switch Mode with Icons

```vue
<script setup>
import { ref } from 'vue'

const darkMode = ref(true)
</script>

<template>
  <ccmToggleButton
    mode="switch"
    label="Dark mode"
    on-icon="dark_mode"
    off-icon="light_mode"
    v-model="darkMode"
  />
</template>
```

### Switch Mode with Icons AND Text Labels

```vue
<ccmToggleButton
  mode="switch"
  label="Notifications"
  on-icon="notifications_active"
  off-icon="notifications_off"
  :show-state-labels="true"
  v-model="notifications"
/>
```

### Custom Material Symbols

```vue
<!-- Favorite toggle -->
<ccmToggleButton
  label="Favorite"
  on-icon="favorite"
  off-icon="favorite_border"
  v-model="isFavorite"
/>

<!-- Visibility toggle -->
<ccmToggleButton
  label="Visible"
  on-icon="visibility"
  off-icon="visibility_off"
  v-model="isVisible"
/>

<!-- Sound toggle -->
<ccmToggleButton
  label="Sound"
  on-icon="volume_up"
  off-icon="volume_off"
  v-model="soundEnabled"
/>

<!-- Lock toggle -->
<ccmToggleButton
  label="Lock"
  on-icon="lock"
  off-icon="lock_open"
  v-model="isLocked"
/>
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

### Icon Position

```vue
<ccmToggleButton label="Icon Before" icon-position="before" v-model="toggle1" />
<ccmToggleButton label="Icon After" icon-position="after" v-model="toggle2" />
<ccmToggleButton label="No Icon" :show-icon="false" v-model="toggle3" />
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

## Material Symbols Reference

### Recommended Icons for Toggle States

| Use Case | On Icon | Off Icon |
|----------|---------|----------|
| Generic toggle | `check_circle` | `cancel` |
| Favorite | `favorite` | `favorite_border` |
| Visibility | `visibility` | `visibility_off` |
| Sound/Volume | `volume_up` | `volume_off` |
| Notifications | `notifications_active` | `notifications_off` |
| Dark mode | `dark_mode` | `light_mode` |
| Lock | `lock` | `lock_open` |
| Bookmark | `bookmark` | `bookmark_border` |
| Star rating | `star` | `star_border` |
| Thumbs up | `thumb_up` | `thumb_up_off` |
| Power | `power_settings_new` | `power_off` |
| Wifi | `wifi` | `wifi_off` |
| Bluetooth | `bluetooth` | `bluetooth_disabled` |

View all Material Symbols: https://fonts.google.com/icons

---

## Accessibility Checklist

- [x] Uses semantic `<button>` element
- [x] Implements `aria-pressed` for pressed mode
- [x] Implements `role="switch"` and `aria-checked` for switch mode
- [x] Provides proper `aria-label` or `aria-labelledby`
- [x] Supports `aria-describedby` for additional context
- [x] Responds to keyboard (Space, Enter)
- [x] Provides visible focus indicator (`:focus-visible`)
- [x] Never relies on color alone for state (uses icons + position)
- [x] Announces state changes to screen readers
- [x] Disabled state prevents interaction
- [x] Uses `aria-hidden="true"` for decorative icons
- [x] Icons provide visual redundancy, not sole indicator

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
- [ ] Integrate `.icon` utility class
- [ ] Add label slot
- [ ] Implement v-model support
- [ ] Add size and variant props

### Phase 2: Switch Mode 🎨
- [ ] Add `role="switch"` template variant
- [ ] Implement `aria-checked` state management
- [ ] Add visual indicator (sliding toggle)
- [ ] Add on/off state icons
- [ ] Implement `aria-labelledby` pattern
- [ ] Add optional text labels

### Phase 3: Styling 🎨
- [ ] Define CSS variables
- [ ] Style default/pressed states
- [ ] Style switch mode with sliding animation
- [ ] Add focus and hover states
- [ ] Implement size variants
- [ ] Implement visual variants (minimal, outline)
- [ ] Style icon color transitions

### Phase 4: Enhancements 🚀
- [ ] Add icon position control (before/after)
- [ ] Add loading state (optional)
- [ ] Add custom colors support (optional)
- [ ] Optimize transitions and animations

### Phase 5: Testing & Documentation 📝
- [ ] Write unit tests
- [ ] Accessibility testing (screen reader, keyboard)
- [ ] Visual regression tests
- [ ] Component documentation
- [ ] Usage examples
- [ ] Material Symbols reference guide

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-3xs` to `--space-m` for padding, gaps, and indicator size

**Typography:**
- `--size--1` to `--size-2` for font sizes
- `--font-weight-medium` and `--font-weight-bold`

**Colors:**
- `--color-surface` (default background)
- `--color-surface-variant` (minimal variant active)
- `--color-text` (default text)
- `--color-text-secondary` (icon default color)
- `--color-border` (default border)
- `--color-primary` (active state)
- `--color-on-primary` (text/icon on primary)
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
4. **ccmThemeToggle**: Specialized theme switcher with dark_mode/light_mode icons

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
- Advanced visual feedback with icons required
- Vue reactivity integration wanted

---

## References

- [Inclusive Components: Toggle Button](https://inclusive-components.design/toggle-button/)
- [WAI-ARIA: Button Role](https://www.w3.org/TR/wai-aria-1.2/#button)
- [WAI-ARIA: Switch Role](https://www.w3.org/TR/wai-aria-1.2/#switch)
- [WAI-ARIA: aria-pressed](https://www.w3.org/TR/wai-aria-1.2/#aria-pressed)
- [WAI-ARIA: aria-checked](https://www.w3.org/TR/wai-aria-1.2/#aria-checked)
- [WCAG 2.0: Use of Color](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html)
- [Material Symbols](https://fonts.google.com/icons)

---

**Document Version:** 1.1
**Last Updated:** 2025-10-22
**Status:** Draft - Ready for Review
**Next Steps:** Review specification, gather feedback, begin Phase 1 implementation