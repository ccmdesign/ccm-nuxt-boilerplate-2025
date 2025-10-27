<template>
  <div class="ccm-tabs" :style="cssVars" :orientation="orientation">
    <div
      ref="tablistRef"
      role="tablist"
      class="ccm-tabs__tablist"
      :aria-orientation="orientation"
      :aria-label="ariaLabel"
      @keydown="handleKeydown"
    >
      <slot name="tabs" />
    </div>

    <div class="ccm-tabs__panels">
      <slot name="panels" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, provide, readonly } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  modelValue: { type: Number, default: 0 },
  defaultTab: { type: Number, default: 0 },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  orientation: { type: String, default: 'horizontal' },

  // Accessibility props
  ariaLabel: { type: String, default: 'Tabs' },

  // Behavior props
  manual: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'change'])

// State
const tablistRef = ref(null)
const activeIndex = ref(props.modelValue ?? props.defaultTab)
const tabs = ref([])
const panels = ref([])

// Register tabs and panels
const registerTab = (tab) => {
  const index = tabs.value.length
  tabs.value.push(tab)
  return index
}

const registerPanel = (panel) => {
  const index = panels.value.length
  panels.value.push(panel)
  return index
}

const unregisterTab = (tab) => {
  const index = tabs.value.indexOf(tab)
  if (index > -1) {
    tabs.value.splice(index, 1)
  }
}

const unregisterPanel = (panel) => {
  const index = panels.value.indexOf(panel)
  if (index > -1) {
    panels.value.splice(index, 1)
  }
}

// Tab selection
const selectTab = (index) => {
  if (index >= 0 && index < tabs.value.length && !tabs.value[index].disabled) {
    activeIndex.value = index
    emit('update:modelValue', index)
    emit('change', index)
  }
}

// Focus management
const focusTab = (index) => {
  if (tabs.value[index] && !tabs.value[index].disabled) {
    tabs.value[index].focus()

    // In automatic mode, also select the tab
    if (!props.manual) {
      selectTab(index)
    }
  }
}

const getEnabledTabs = () => {
  return tabs.value
    .map((tab, index) => ({ tab, index }))
    .filter(({ tab }) => !tab.disabled)
}

const focusFirstTab = () => {
  const enabled = getEnabledTabs()
  if (enabled.length > 0) {
    focusTab(enabled[0].index)
  }
}

const focusLastTab = () => {
  const enabled = getEnabledTabs()
  if (enabled.length > 0) {
    focusTab(enabled[enabled.length - 1].index)
  }
}

const focusNextTab = (currentIndex) => {
  const enabled = getEnabledTabs()
  const currentPos = enabled.findIndex(({ index }) => index === currentIndex)

  if (currentPos < enabled.length - 1) {
    focusTab(enabled[currentPos + 1].index)
  } else {
    // Wrap to first
    focusTab(enabled[0].index)
  }
}

const focusPreviousTab = (currentIndex) => {
  const enabled = getEnabledTabs()
  const currentPos = enabled.findIndex(({ index }) => index === currentIndex)

  if (currentPos > 0) {
    focusTab(enabled[currentPos - 1].index)
  } else {
    // Wrap to last
    focusTab(enabled[enabled.length - 1].index)
  }
}

// Keyboard navigation
const handleKeydown = (event) => {
  const target = event.target
  const currentIndex = tabs.value.findIndex(tab => tab.$el === target)

  if (currentIndex === -1) return

  const isHorizontal = props.orientation === 'horizontal'
  const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown'
  const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp'

  switch (event.key) {
    case nextKey:
      event.preventDefault()
      focusNextTab(currentIndex)
      break

    case prevKey:
      event.preventDefault()
      focusPreviousTab(currentIndex)
      break

    case 'Home':
      event.preventDefault()
      focusFirstTab()
      break

    case 'End':
      event.preventDefault()
      focusLastTab()
      break

    case 'Enter':
    case ' ':
      // In manual mode, Enter/Space activates the focused tab
      if (props.manual) {
        event.preventDefault()
        selectTab(currentIndex)
      }
      break

    case 'Tab':
      // Allow default tab behavior to move focus to panel
      break
  }
}

// CSS variables
const cssVars = computed(() => {
  const sizeMap = {
    s: {
      padding: '2xs',
      gap: '3xs',
      fontSize: '-1'
    },
    m: {
      padding: 'xs',
      gap: '2xs',
      fontSize: '0'
    },
    l: {
      padding: 's',
      gap: 'xs',
      fontSize: '1'
    },
    xl: {
      padding: 'm',
      gap: 's',
      fontSize: '2'
    }
  }

  const size = sizeMap[props.size] || sizeMap.m

  return {
    '--_ccm-tabs-padding-block': `var(--space-${size.padding})`,
    '--_ccm-tabs-padding-inline': `var(--space-${size.padding})`,
    '--_ccm-tabs-gap': `var(--space-${size.gap})`,
    '--_ccm-tabs-font-size': `var(--size-${size.fontSize})`
  }
})

// Provide context to child components
provide('ccmTabs', readonly({
  activeIndex,
  registerTab,
  registerPanel,
  unregisterTab,
  unregisterPanel,
  selectTab,
  orientation: computed(() => props.orientation),
  size: computed(() => props.size),
  variant: computed(() => props.variant)
}))

// Expose methods
defineExpose({
  selectTab,
  focusTab,
  activeIndex: readonly(activeIndex)
})
</script>

<style scoped>
.ccm-tabs {
  /* CSS variables */
  --_ccm-tabs-padding-block: var(--space-xs);
  --_ccm-tabs-padding-inline: var(--space-xs);
  --_ccm-tabs-gap: var(--space-2xs);
  --_ccm-tabs-font-size: var(--size-0);
  --_ccm-tabs-border-color: var(--color-base-tint-80);
  --_ccm-tabs-active-border-color: var(--color-primary);

  /* Layout */
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
}

/* Horizontal orientation (default) */
.ccm-tabs[orientation='horizontal'] .ccm-tabs__tablist {
  display: flex;
  flex-direction: row;
  gap: var(--_ccm-tabs-gap);
  border-bottom: 2px solid var(--_ccm-tabs-border-color);
}

/* Vertical orientation */
.ccm-tabs[orientation='vertical'] {
  flex-direction: row;
}

.ccm-tabs[orientation='vertical'] .ccm-tabs__tablist {
  display: flex;
  flex-direction: column;
  gap: var(--_ccm-tabs-gap);
  border-right: 2px solid var(--_ccm-tabs-border-color);
  padding-right: var(--space-m);
}

.ccm-tabs[orientation='vertical'] .ccm-tabs__panels {
  flex: 1;
}

/* Panels container */
.ccm-tabs__panels {
  padding-block: var(--space-s);
}
</style>