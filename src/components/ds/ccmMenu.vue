<template>
  <div
    ref="menuRef"
    role="menu"
    class="ccm-menu"
    :style="cssVars"
    :data-placement="placement"
    :size="size"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Behavior props
  onClose: { type: Function, default: null },
  onSelect: { type: Function, default: null },

  // Reference props
  buttonRef: { type: Object, default: null },

  // Visual props
  placement: { type: String, default: 'bottom-start' },
  size: { type: String, default: 'm' }
})

const menuRef = ref(null)
const currentFocusIndex = ref(0)

// Get all menu items
const getMenuItems = () => {
  return Array.from(
    menuRef.value?.querySelectorAll('[role^="menuitem"]') || []
  ).filter(item => !item.hasAttribute('disabled'))
}

// Focus management
const focusItem = (index) => {
  const items = getMenuItems()
  if (items[index]) {
    items[index].focus()
    currentFocusIndex.value = index
  }
}

const focusFirstItem = () => {
  focusItem(0)
}

const focusLastItem = () => {
  const items = getMenuItems()
  focusItem(items.length - 1)
}

const focusNextItem = () => {
  const items = getMenuItems()
  const nextIndex = (currentFocusIndex.value + 1) % items.length
  focusItem(nextIndex)
}

const focusPreviousItem = () => {
  const items = getMenuItems()
  const prevIndex =
    currentFocusIndex.value === 0
      ? items.length - 1
      : currentFocusIndex.value - 1
  focusItem(prevIndex)
}

// Keyboard navigation
const handleKeydown = (event) => {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      focusNextItem()
      break

    case 'ArrowUp':
      event.preventDefault()
      focusPreviousItem()
      break

    case 'Home':
      event.preventDefault()
      focusFirstItem()
      break

    case 'End':
      event.preventDefault()
      focusLastItem()
      break

    case 'Escape':
      event.preventDefault()
      props.onClose?.()
      break

    case 'Tab':
      // Tab exits menu entirely
      event.preventDefault()
      props.onClose?.()
      // Let default Tab behavior happen after close
      break
  }
}

// Focus first item when menu mounts
onMounted(() => {
  nextTick(() => {
    focusFirstItem()
  })
})

// Expose methods for parent components
defineExpose({
  focusFirstItem,
  focusLastItem,
  getMenuItems
})

const cssVars = computed(() => {
  const sizeMap = {
    s: {
      padding: 'var(--space-3xs)',
      itemPadding: 'var(--space-3xs)',
      fontSize: 'var(--size--1)',
      gap: 'var(--space-3xs)'
    },
    m: {
      padding: 'var(--space-2xs)',
      itemPadding: 'var(--space-2xs)',
      fontSize: 'var(--size-0)',
      gap: 'var(--space-2xs)'
    },
    l: {
      padding: 'var(--space-xs)',
      itemPadding: 'var(--space-xs)',
      fontSize: 'var(--size-1)',
      gap: 'var(--space-xs)'
    }
  }

  const size = sizeMap[props.size] || sizeMap.m

  return {
    '--_ccm-menu-padding': size.padding,
    '--_ccm-menu-item-padding': size.itemPadding,
    '--_ccm-menu-font-size': size.fontSize,
    '--_ccm-menu-gap': size.gap
  }
})
</script>

<style scoped>
.ccm-menu {
  /* Container defaults */
  --_ccm-menu-bg: var(--color-surface-elevated);
  --_ccm-menu-border: var(--color-border);
  --_ccm-menu-shadow: var(--shadow-m);
  --_ccm-menu-border-radius: var(--radius-s);
  --_ccm-menu-padding: var(--space-2xs);
  --_ccm-menu-gap: var(--space-2xs);
  --_ccm-menu-font-size: var(--size-0);

  /* Apply variables */
  background-color: var(--_ccm-menu-bg);
  border: 1px solid var(--_ccm-menu-border);
  border-radius: var(--_ccm-menu-border-radius);
  box-shadow: var(--_ccm-menu-shadow);
  padding: var(--_ccm-menu-padding);
  font-size: var(--_ccm-menu-font-size);

  /* Layout */
  display: flex;
  flex-direction: column;
  gap: var(--_ccm-menu-gap);
  min-width: 12rem;
  max-height: 24rem;
  overflow-y: auto;

  /* Positioning context */
  z-index: 1000;
}

/* Size variants */
.ccm-menu[size="s"] {
  min-width: 10rem;
  font-size: var(--size--1);
}

.ccm-menu[size="l"] {
  min-width: 14rem;
  font-size: var(--size-1);
}

/* Scrollbar styling (optional) */
.ccm-menu::-webkit-scrollbar {
  width: 8px;
}

.ccm-menu::-webkit-scrollbar-track {
  background: transparent;
}

.ccm-menu::-webkit-scrollbar-thumb {
  background-color: var(--color-border);
  border-radius: var(--radius-s);
}

.ccm-menu::-webkit-scrollbar-thumb:hover {
  background-color: var(--color-text-muted);
}
</style>