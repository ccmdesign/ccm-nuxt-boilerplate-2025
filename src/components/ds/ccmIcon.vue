<template>
  <span 
    class="ccm-icon" 
    :class="iconClass"
    :style="cssVars"
    :aria-hidden="!ariaLabel"
    :aria-label="ariaLabel"
    role="img"
  >
    <!-- Slot: default — Override icon text/glyph rendering. Falls back to name-derived text. -->
    <slot>{{ iconText }}</slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * Token-driven icon renderer (Material Symbols by default).
 *
 * Displays an icon glyph derived from the `name` prop (camelCase → kebab-case).
 * Size and color map to design tokens; supports an override slot.
 *
 * @component ccmIcon
 * @category atom
 * @standards all-10
 *
 * @example Basic
 * <ccmIcon name="chevronRight" />
 *
 * @example With Slot Override
 * <ccmIcon><svg aria-hidden="true" /></ccmIcon>
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Icon identification
  name: {
    type: String,
    default: ''
  },
  
  // Visual props
  size: {
    type: String,
    default: 'm',
    validator: (value: unknown) => ['3xs', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl'].includes(value as string)
  },
  
  color: {
    type: String,
    default: 'base'
  },
  
  // Behavior props
  clickable: {
    type: Boolean,
    default: false
  },
  
  // Accessibility props
  ariaLabel: {
    type: String,
    default: null
  }
})

const cssVars = computed(() => ({
  '--_ccm-icon-size': `var(--size-${props.size})`,
  '--_ccm-icon-color': `var(--color-${props.color})`
}))

const iconClass = computed(() => ({
  'ccm-icon--clickable': props.clickable
}))

const iconText = computed(() => {
  if (!props.name) return ''
  // Handle Material Icons naming convention
  // Convert camelCase to kebab-case for Material Icons
  return String(props.name).replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
})
</script>

<style scoped>
.ccm-icon {
  --_ccm-icon-size: var(--size-m);
  --_ccm-icon-color: var(--color-base);
  
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Material Symbols Outlined', sans-serif;
  font-size: var(--_ccm-icon-size);
  font-weight: normal;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  color: var(--_ccm-icon-color);
  
  /* Support for Material Icons */
  font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.ccm-icon--clickable {
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.ccm-icon--clickable:hover {
  opacity: 0.7;
}

.ccm-icon--clickable:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--radius-s);
}

/* Size variants */
.ccm-icon[data-size="3xs"] {
  --_ccm-icon-size: var(--size--2);
}

.ccm-icon[data-size="2xs"] {
  --_ccm-icon-size: var(--size--1);
}

.ccm-icon[data-size="xs"] {
  --_ccm-icon-size: var(--size-0);
}

.ccm-icon[data-size="s"] {
  --_ccm-icon-size: var(--size-1);
}

.ccm-icon[data-size="m"] {
  --_ccm-icon-size: var(--size-2);
}

.ccm-icon[data-size="l"] {
  --_ccm-icon-size: var(--size-3);
}

.ccm-icon[data-size="xl"] {
  --_ccm-icon-size: var(--size-4);
}

.ccm-icon[data-size="2xl"] {
  --_ccm-icon-size: var(--size-5);
}

.ccm-icon[data-size="3xl"] {
  --_ccm-icon-size: var(--size-6);
}
</style>
