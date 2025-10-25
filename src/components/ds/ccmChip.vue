<template>
  <component
    :is="componentTag"
    class="ccm-chip"
    :variant="variant"
    :color="color"
    :size="size"
    :disabled="disabled || null"
    :interactive="interactive || null"
    :dismissible="dismissible || null"
    :style="cssVars"
    :aria-label="computedAriaLabel"
    :to="to"
    @click="handleClick"
  >
    <!-- Icon before label -->
    <span v-if="iconBefore || $slots['icon-before']" class="ccm-chip__icon">
      <slot name="icon-before">{{ iconBefore }}</slot>
    </span>

    <!-- Label content -->
    <span class="ccm-chip__label">
      <slot>{{ label }}</slot>
    </span>

    <!-- Icon after label / Dismiss button -->
    <span v-if="dismissible || iconAfter || $slots['icon-after']" class="ccm-chip__icon">
      <slot name="icon-after">
        <button
          v-if="dismissible"
          class="ccm-chip__dismiss"
          type="button"
          :aria-label="`Remove ${computedAriaLabel}`"
          @click.stop="handleDismiss"
        >
          ×
        </button>
        <span v-else>{{ iconAfter }}</span>
      </slot>
    </span>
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
  is: { type: String, default: 'span' },
  to: { type: String, default: null },

  // Content props
  label: { type: String, default: '' },
  iconBefore: { type: String, default: '' },
  iconAfter: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'filled' },
  color: { type: String, default: 'neutral' },
  customColor: { type: String, default: null },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  dismissible: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  interactive: { type: Boolean, default: false }
})

const emit = defineEmits(['dismiss', 'click'])

// Computed component tag (span, button, or NuxtLink)
const componentTag = computed(() => {
  if (props.to) return 'NuxtLink'
  if (props.interactive || props.dismissible) return 'button'
  return props.is
})

// Size mapping with proper token references
const sizeMap = {
  xs: { paddingBlock: '3xs', paddingInline: 'xs', fontSize: '--size--2', icon: '10' },
  s: { paddingBlock: '3xs', paddingInline: 'xs', fontSize: '--size--1', icon: '12' },
  m: { paddingBlock: '2xs', paddingInline: 's', fontSize: '--size-0', icon: '16' }
}

// Color mapping based on variant (text=full color, bg=10% tint)
const colorMap = {
  filled: {
    neutral: { bg: 'color-neutral-tint-10', color: 'color-neutral' },
    primary: { bg: 'color-primary-tint-10', color: 'color-primary' },
    success: { bg: 'color-success-tint-10', color: 'color-success' },
    warning: { bg: 'color-warning-tint-10', color: 'color-warning' },
    error: { bg: 'color-error-tint-10', color: 'color-error' },
    info: { bg: 'color-info-tint-10', color: 'color-info' }
  },
  outlined: {
    neutral: { bg: 'transparent', color: 'color-neutral', border: 'color-neutral' },
    primary: { bg: 'transparent', color: 'color-primary', border: 'color-primary' },
    success: { bg: 'transparent', color: 'color-success', border: 'color-success' },
    warning: { bg: 'transparent', color: 'color-warning', border: 'color-warning' },
    error: { bg: 'transparent', color: 'color-error', border: 'color-error' },
    info: { bg: 'transparent', color: 'color-info', border: 'color-info' }
  },
  minimal: {
    neutral: { bg: 'transparent', color: 'color-neutral' },
    primary: { bg: 'transparent', color: 'color-primary' },
    success: { bg: 'transparent', color: 'color-success' },
    warning: { bg: 'transparent', color: 'color-warning' },
    error: { bg: 'transparent', color: 'color-error' },
    info: { bg: 'transparent', color: 'color-info' }
  }
}

// CSS Variables
const cssVars = computed(() => {
  const currentSize = sizeMap[props.size] || sizeMap.m
  const currentColors = props.customColor
    ? { bg: props.customColor, color: 'color-neutral-tint-100' }
    : colorMap[props.variant]?.[props.color] || colorMap.filled.neutral

  return {
    '--_ccm-chip-padding-block': `var(--space-${currentSize.paddingBlock})`,
    '--_ccm-chip-padding-inline': `var(--space-${currentSize.paddingInline})`,
    '--_ccm-chip-font-size': `var(${currentSize.fontSize})`,
    '--_ccm-chip-icon-size': `${currentSize.icon}px`,
    '--_ccm-chip-background-color': `var(--${currentColors.bg})`,
    '--_ccm-chip-color': `var(--${currentColors.color})`,
    '--_ccm-chip-border-color': currentColors.border ? `var(--${currentColors.border})` : 'transparent'
  }
})

// Accessibility
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return null
})

// Event handlers
const handleClick = (event) => {
  if (!props.disabled && (props.interactive || props.to)) {
    emit('click', event)
  }
}

const handleDismiss = (event) => {
  if (!props.disabled) {
    emit('dismiss', event)
  }
}
</script>

<style scoped>
.ccm-chip {
  /* Default CSS variable values */
  --_ccm-chip-padding-block: var(--space-2xs);
  --_ccm-chip-padding-inline: var(--space-s);
  --_ccm-chip-gap: var(--space-2xs);
  --_ccm-chip-border-radius: 999px;
  --_ccm-chip-font-family: var(--font-family-body);
  --_ccm-chip-font-size: var(--size-0);
  --_ccm-chip-font-weight: var(--font-weight-medium);
  --_ccm-chip-line-height: 1.2;
  --_ccm-chip-background-color: var(--color-neutral-tint-10);
  --_ccm-chip-color: var(--color-neutral);
  --_ccm-chip-border-color: transparent;
  --_ccm-chip-border-width: 1px;
  --_ccm-chip-icon-size: 16px;
  --_ccm-chip-disabled-opacity: 0.5;

  /* Layout */
  display: inline-flex;
  align-items: center;
  gap: var(--_ccm-chip-gap);
  padding-block: var(--_ccm-chip-padding-block);
  padding-inline: var(--_ccm-chip-padding-inline);
  border-radius: var(--_ccm-chip-border-radius);
  border: var(--_ccm-chip-border-width) solid var(--_ccm-chip-border-color);

  /* Typography */
  font-family: var(--_ccm-chip-font-family);
  font-size: var(--_ccm-chip-font-size);
  font-weight: var(--_ccm-chip-font-weight);
  line-height: var(--_ccm-chip-line-height);

  /* Colors */
  background-color: var(--_ccm-chip-background-color);
  color: var(--_ccm-chip-color);

  /* Behavior */
  white-space: nowrap;
  text-decoration: none;
  user-select: none;
  cursor: default;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

/* Interactive state */
.ccm-chip[interactive],
.ccm-chip[to] {
  cursor: pointer;
}

.ccm-chip[interactive]:hover,
.ccm-chip[to]:hover {
  filter: brightness(0.95);
}

.ccm-chip[interactive]:active,
.ccm-chip[to]:active {
  filter: brightness(0.9);
}

/* Disabled state */
.ccm-chip[disabled] {
  opacity: var(--_ccm-chip-disabled-opacity);
  cursor: not-allowed;
  pointer-events: none;
}

/* Icon */
.ccm-chip__icon {
  display: inline-flex;
  align-items: center;
  width: var(--_ccm-chip-icon-size);
  height: var(--_ccm-chip-icon-size);
  font-size: var(--_ccm-chip-icon-size);
  color: currentcolor;
}

/* Label */
.ccm-chip__label {
  display: inline-block;
}

/* Icon padding overrides - reduce padding on sides with icons */
.ccm-chip:has(.ccm-chip__icon:first-child) {
  padding-inline-start: var(--space-2xs);
}

.ccm-chip:has(.ccm-chip__icon:last-child) {
  padding-inline-end: var(--space-2xs);
}

/* Dismiss button */
.ccm-chip__dismiss {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--_ccm-chip-icon-size);
  height: var(--_ccm-chip-icon-size);
  padding: 0;
  margin-inline-start: calc(var(--_ccm-chip-gap) * -0.5);
  background: transparent;
  border: none;
  color: currentcolor;
  cursor: pointer;
  border-radius: 999px;
  transition: background-color 0.2s ease;
  font-family: var(--font-family-body);
  font-size: calc(var(--_ccm-chip-icon-size) * 0.9);
  font-weight: var(--font-weight-normal);
  line-height: 1;
}

.ccm-chip__dismiss:hover {
  background-color: rgb(0 0 0 / 10%);
}

.ccm-chip__dismiss:active {
  background-color: rgb(0 0 0 / 20%);
}

/* Variant: outlined */
.ccm-chip[variant='outlined'] {
  background-color: transparent;
}

/* Variant: minimal */
.ccm-chip[variant='minimal'] {
  background-color: transparent;
  border-color: transparent;
  padding-inline: var(--space-2xs);
}
</style>
