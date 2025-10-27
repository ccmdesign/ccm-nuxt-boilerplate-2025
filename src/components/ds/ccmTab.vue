<template>
  <ccmButton
    ref="tabRef"
    class="ccm-tab"
    :label="label"
    :size="computedSize"
    :variant="computedVariant"
    :disabled="disabled"
    :aria-label="computedAriaLabel || undefined"
    role="tab"
    :id="tabId"
    :aria-selected="isActive.toString()"
    :aria-controls="panelId"
    :tabindex="isActive ? 0 : -1"
    @click="handleClick"
  >
    <slot />
  </ccmButton>
</template>

<script setup>
import { ref, computed, inject, onBeforeMount, onBeforeUnmount, getCurrentInstance } from 'vue'
import ccmButton from './ccmButton.vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  label: { type: String, default: '' },

  // Visual props
  // Size and variant inherited from parent but can be overridden
  size: { type: String, default: null },
  variant: { type: String, default: null },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

// Get context from parent
const tabsContext = inject('ccmTabs', null)

if (!tabsContext) {
  console.warn('ccmTab must be used within a ccmTabs component')
}

// State
const tabRef = ref(null)
const tabIndex = ref(-1)
const _instance = getCurrentInstance()

// Generate unique IDs based on tab index
const tabId = computed(() => `tab-${tabIndex.value}`)
const panelId = computed(() => `panel-${tabIndex.value}`)

// Computed properties
const isActive = computed(() => {
  return tabsContext?.activeIndex?.value === tabIndex.value
})

const computedSize = computed(() => {
  return props.size || tabsContext?.size?.value || 'm'
})

const computedVariant = computed(() => {
  return props.variant || tabsContext?.variant?.value || 'default'
})

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return null
})

// Methods
const handleClick = () => {
  if (!props.disabled && tabsContext) {
    tabsContext.selectTab(tabIndex.value)
  }
}

const focus = () => {
  tabRef.value?.$el?.focus()
}

// Lifecycle - register with parent
const tabProxy = {
  $el: computed(() => tabRef.value?.$el),
  disabled: computed(() => props.disabled),
  focus
}

onBeforeMount(() => {
  if (tabsContext) {
    // Pass a reference to this component instance for focus management
    tabIndex.value = tabsContext.registerTab(tabProxy)
  }
})

onBeforeUnmount(() => {
  if (tabsContext) {
    tabsContext.unregisterTab(tabProxy)
  }
})

// Expose for parent
defineExpose({
  $el: computed(() => tabRef.value?.$el),
  disabled: computed(() => props.disabled),
  focus
})
</script>

<style scoped>
/*
 * Tab-specific styles
 * Base button styles inherited from ccmButton
 */

.ccm-tab {
  /* Override button defaults for tab appearance */
  color: var(--color-base-tint-30);
  background-color: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  font-weight: var(--font-weight-medium);
}

/* Remove button hover transform */
.ccm-tab:hover {
  transform: none;
  color: var(--color-primary);
  background-color: transparent;
  border-color: transparent;
}

/* Active tab state (selected) */
.ccm-tab[aria-selected='true'] {
  color: var(--color-primary);
  background-color: transparent;
  border-bottom-color: var(--color-primary);
  font-weight: var(--font-weight-bold);
}

/* High contrast mode support */
@media (prefers-contrast: more) {
  .ccm-tab[aria-selected='true'] {
    border-bottom-width: 3px;
  }
}

/* Variant: pills */
.ccm-tab[variant='pills'] {
  border: none;
  border-radius: var(--radius-m);
  background-color: var(--color-base-tint-95);
}

.ccm-tab[variant='pills']:hover {
  background-color: var(--color-base-tint-90);
  color: var(--color-base-tint-30);
}

.ccm-tab[variant='pills'][aria-selected='true'] {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.ccm-tab[variant='pills'][aria-selected='true']:hover {
  background-color: color-mix(in srgb, var(--color-primary) 90%, black 10%);
  color: var(--color-white);
}

/* Variant: minimal */
.ccm-tab[variant='minimal'] {
  border: none;
  padding-inline: var(--space-2xs);
  background-color: transparent;
}

.ccm-tab[variant='minimal']:hover {
  background-color: transparent;
}

.ccm-tab[variant='minimal'][aria-selected='true'] {
  color: var(--color-primary);
  background-color: transparent;
}

/* Variant: enclosed */
.ccm-tab[variant='enclosed'] {
  border: 1px solid var(--color-base-tint-80);
  border-bottom: none;
  border-radius: var(--radius-s) var(--radius-s) 0 0;
  margin-bottom: -2px;
  background-color: transparent;
}

.ccm-tab[variant='enclosed']:hover {
  background-color: var(--color-base-tint-98);
}

.ccm-tab[variant='enclosed'][aria-selected='true'] {
  background-color: var(--color-white);
  border-color: var(--color-base-tint-80);
  border-bottom-color: transparent;
}

.ccm-tab[variant='enclosed'][aria-selected='true']:hover {
  background-color: var(--color-white);
}
</style>
