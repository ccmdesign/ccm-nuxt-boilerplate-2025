<template>
  <!-- Wrapper for switch mode with external label -->
  <div v-if="mode === 'switch'" class="ccm-toggle-button-wrapper" :style="cssVars">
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
      :aria-checked="computedState"
      :aria-labelledby="label ? generatedId : undefined"
      :aria-label="!label ? (computedAriaLabel || undefined) : undefined"
      :aria-describedby="ariaDescribedBy || undefined"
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

  <!-- Pressed mode -->
  <button
    v-else
    type="button"
    class="ccm-toggle-button"
    :mode="mode"
    :variant="variant"
    :style="cssVars"
    :aria-pressed="computedState"
    :aria-label="computedAriaLabel || undefined"
    :aria-describedby="ariaDescribedBy || undefined"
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

    <!-- Slot: default — Text label content for pressed mode. Falls back to `label` prop. -->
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

<script setup lang="ts">
import { computed } from 'vue'

/**
 * Toggle button supporting pressed and switch modes with a11y.
 *
 * Provides ARIA `pressed` or `checked` state based on mode. Emits `toggle` and
 * supports v-model via `modelValue`. Visuals controlled by tokens and variants.
 *
 * @component ccmToggleButton
 * @category atom
 * @standards all-10
 *
 * @example Pressed Mode
 * <ccmToggleButton mode="pressed" label="Bold" />
 *
 * @example Switch Mode with External Label
 * <ccmToggleButton mode="switch" label="Enable feature" />
 */

// Environment-based inheritAttrs
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  mode: {
    type: String,
    default: 'pressed',
    validator: (value: unknown) => ['pressed', 'switch'].includes(value as string)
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
  size: { type: String as PropType<'s' | 'm' | 'l' | 'xl'>, default: 'm' },
  variant: { type: String, default: 'default' },
  showStateLabels: { type: Boolean, default: false },
  showIcon: { type: Boolean, default: true },
  iconPosition: { type: String as PropType<'before' | 'after'>, default: 'before' },

  // Accessibility props
  ariaLabel: { type: String, default: null },
  ariaDescribedBy: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

/**
 * @event toggle Emits the toggled boolean state
 * @event update:modelValue v-model sync (boolean)
 */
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

  const size = sizeMap[props.size as keyof typeof sizeMap] || sizeMap.m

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