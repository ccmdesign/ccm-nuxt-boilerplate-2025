<template>
  <div
    ref="panelRef"
    role="tabpanel"
    class="ccm-tab-panel"
    :style="cssVars"
    :id="panelId"
    :aria-labelledby="tabId"
    :tabindex="isActive ? 0 : -1"
    :hidden="!isActive"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref, computed, inject, onBeforeMount, onBeforeUnmount, getCurrentInstance } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Visual props
  padding: { type: String, default: 'm' }
})

// Get context from parent
const tabsContext = inject('ccmTabs', null)

if (!tabsContext) {
  console.warn('ccmTabPanel must be used within a ccmTabs component')
}

// State
const panelRef = ref(null)
const panelIndex = ref(-1)
const _instance = getCurrentInstance()

// Generate unique IDs
const tabId = computed(() => `tab-${panelIndex.value}`)
const panelId = computed(() => `panel-${panelIndex.value}`)

// Computed properties
const isActive = computed(() => {
  return tabsContext?.activeIndex?.value === panelIndex.value
})

// Lifecycle - register with parent
const panelProxy = {
  $el: computed(() => panelRef.value)
}

onBeforeMount(() => {
  if (tabsContext) {
    panelIndex.value = tabsContext.registerPanel(panelProxy)
  }
})

onBeforeUnmount(() => {
  if (tabsContext) {
    tabsContext.unregisterPanel(panelProxy)
  }
})

// CSS variables
const cssVars = computed(() => {
  const paddingMap = {
    none: '0',
    s: 'xs',
    m: 's',
    l: 'm',
    xl: 'l'
  }

  const padding = paddingMap[props.padding] || paddingMap.m

  return {
    '--_ccm-tab-panel-padding': padding === '0' ? '0' : `var(--space-${padding})`
  }
})

// Expose for parent
defineExpose({
  $el: panelRef,
  panelIndex: computed(() => panelIndex.value)
})
</script>

<style scoped>
.ccm-tab-panel {
  /* CSS variables */
  --_ccm-tab-panel-padding: var(--space-s);

  /* Base styles */
  padding: var(--_ccm-tab-panel-padding);

  /* Animation */
  animation: fade-in 0.2s ease-in-out;
}

/* Hidden panels should not be displayed */
.ccm-tab-panel[hidden] {
  display: none;
}

/* Fade in animation */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
  .ccm-tab-panel {
    animation: none;
  }
}

/* Focus styles for keyboard navigation */
.ccm-tab-panel:focus {
  outline: none;
}

.ccm-tab-panel:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
