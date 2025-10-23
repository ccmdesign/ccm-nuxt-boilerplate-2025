<template>
  <div
    ref="containerRef"
    class="ccm-menu-button"
    :style="cssVars"
  >
    <!-- Scoped slot for full control -->
    <slot
      :buttonProps="buttonProps"
      :menuProps="menuProps"
      :isOpen="isOpen"
      :open="open"
      :close="close"
      :toggle="toggle"
    >
      <!-- Default: button + menu wrapper -->
      <button
        ref="buttonRef"
        v-bind="buttonProps"
        class="ccm-menu-button__trigger"
        :variant="variant"
        :size="size"
      >
        <slot name="trigger">
          {{ label }}
        </slot>
        <span class="ccm-menu-button__icon" aria-hidden="true">
          <slot name="icon">▾</slot>
        </span>
      </button>

      <div
        v-if="isOpen"
        class="ccm-menu-button__menu-wrapper"
        :data-placement="placement"
      >
        <slot name="menu" v-bind="menuProps">
          <!-- Functional default: empty menu -->
          <div role="menu" class="ccm-menu">
            <button role="menuitem" tabindex="-1">Menu item</button>
          </div>
        </slot>
      </div>
    </slot>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, provide, nextTick } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  label: { type: String, default: 'Menu' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  placement: { type: String, default: 'bottom-start' },

  // Behavior props
  closeOnSelect: { type: Boolean, default: true },
  defaultOpen: { type: Boolean, default: false },

  // Accessibility props
  ariaLabel: { type: String, default: null }
})

const emit = defineEmits(['open', 'close', 'select'])

// State
const isOpen = ref(props.defaultOpen)
const buttonRef = ref(null)
const containerRef = ref(null)
const menuRef = ref(null)

// Methods
const open = () => {
  if (!isOpen.value) {
    isOpen.value = true
    emit('open')

    // Focus first menu item on next tick
    nextTick(() => {
      const firstItem = containerRef.value?.querySelector('[role^="menuitem"]')
      firstItem?.focus()
    })
  }
}

const close = () => {
  if (isOpen.value) {
    isOpen.value = false
    emit('close')

    // Return focus to button
    nextTick(() => {
      buttonRef.value?.focus()
    })
  }
}

const toggle = () => {
  isOpen.value ? close() : open()
}

const handleSelect = (value) => {
  emit('select', value)
  if (props.closeOnSelect) {
    close()
  }
}

// Keyboard handling for button
const handleButtonKeydown = (event) => {
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      open()
      break
    case 'ArrowDown':
      event.preventDefault()
      open()
      break
    case 'ArrowUp':
      event.preventDefault()
      open()
      // Focus last item
      nextTick(() => {
        const items = Array.from(
          containerRef.value?.querySelectorAll('[role^="menuitem"]') || []
        )
        items[items.length - 1]?.focus()
      })
      break
  }
}

// Click outside to close
const handleClickOutside = (event) => {
  if (isOpen.value && containerRef.value && !containerRef.value.contains(event.target)) {
    close()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Provide onSelect to menu items
provide('menuOnSelect', handleSelect)

// Computed props for slots
const buttonProps = computed(() => ({
  'aria-haspopup': 'true',
  'aria-expanded': isOpen.value,
  'aria-label': props.ariaLabel || props.label || null,
  onClick: toggle,
  onKeydown: handleButtonKeydown
}))

const menuProps = computed(() => ({
  onClose: close,
  onSelect: handleSelect,
  placement: props.placement,
  buttonRef,
  size: props.size
}))

const cssVars = computed(() => {
  const sizeMap = {
    s: {
      fontSize: 'var(--size--1)',
      paddingBlock: 'var(--space-2xs)',
      paddingInline: 'var(--space-xs)',
      gap: 'var(--space-3xs)'
    },
    m: {
      fontSize: 'var(--size-0)',
      paddingBlock: 'var(--space-xs)',
      paddingInline: 'var(--space-s)',
      gap: 'var(--space-2xs)'
    },
    l: {
      fontSize: 'var(--size-1)',
      paddingBlock: 'var(--space-s)',
      paddingInline: 'var(--space-m)',
      gap: 'var(--space-xs)'
    }
  }

  const size = sizeMap[props.size] || sizeMap.m

  return {
    '--_ccm-menu-button-font-size': size.fontSize,
    '--_ccm-menu-button-padding-block': size.paddingBlock,
    '--_ccm-menu-button-padding-inline': size.paddingInline,
    '--_ccm-menu-button-gap': size.gap
  }
})
</script>

<style scoped>
.ccm-menu-button {
  /* Container */
  --_ccm-menu-button-font-size: var(--size-0);
  --_ccm-menu-button-padding-block: var(--space-xs);
  --_ccm-menu-button-padding-inline: var(--space-s);
  --_ccm-menu-button-gap: var(--space-2xs);

  /* Colors */
  --_ccm-menu-button-bg: var(--color-surface);
  --_ccm-menu-button-text: var(--color-text);
  --_ccm-menu-button-border: var(--color-border);
  --_ccm-menu-button-hover-bg: var(--color-surface-hover);
  --_ccm-menu-button-active-bg: var(--color-surface-active);
  --_ccm-menu-button-focus-outline: var(--color-primary);

  position: relative;
  display: inline-block;
}

.ccm-menu-button__trigger {
  /* Reset button styles */
  appearance: none;
  border: 1px solid var(--_ccm-menu-button-border);
  background: var(--_ccm-menu-button-bg);
  color: var(--_ccm-menu-button-text);
  cursor: pointer;
  font-family: inherit;

  /* Apply size variables */
  font-size: var(--_ccm-menu-button-font-size);
  padding-block: var(--_ccm-menu-button-padding-block);
  padding-inline: var(--_ccm-menu-button-padding-inline);
  gap: var(--_ccm-menu-button-gap);

  /* Layout */
  display: inline-flex;
  align-items: center;
  border-radius: var(--radius-s);

  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.ccm-menu-button__trigger:hover {
  background-color: var(--_ccm-menu-button-hover-bg);
}

.ccm-menu-button__trigger:focus-visible {
  outline: 2px solid var(--_ccm-menu-button-focus-outline);
  outline-offset: 2px;
}

.ccm-menu-button__trigger[aria-expanded="true"] {
  background-color: var(--_ccm-menu-button-active-bg);
}

.ccm-menu-button__icon {
  margin-inline-start: var(--_ccm-menu-button-gap);
  display: inline-flex;
  transition: transform 0.2s ease;
}

.ccm-menu-button__trigger[aria-expanded="true"] .ccm-menu-button__icon {
  transform: rotate(180deg);
}

.ccm-menu-button__menu-wrapper {
  position: absolute;
  z-index: 1000;
  margin-block-start: var(--space-3xs);
}

.ccm-menu-button__menu-wrapper[data-placement="bottom-start"] {
  inset-block-start: 100%;
  inset-inline-start: 0;
}

.ccm-menu-button__menu-wrapper[data-placement="bottom-end"] {
  inset-block-start: 100%;
  inset-inline-end: 0;
}

.ccm-menu-button__menu-wrapper[data-placement="top-start"] {
  inset-block-end: 100%;
  inset-inline-start: 0;
  margin-block-start: 0;
  margin-block-end: var(--space-3xs);
}

.ccm-menu-button__menu-wrapper[data-placement="top-end"] {
  inset-block-end: 100%;
  inset-inline-end: 0;
  margin-block-start: 0;
  margin-block-end: var(--space-3xs);
}

/* Variant support */
.ccm-menu-button__trigger[variant="primary"] {
  --_ccm-menu-button-bg: var(--color-primary);
  --_ccm-menu-button-text: var(--color-white);
  --_ccm-menu-button-border: var(--color-primary);
}

.ccm-menu-button__trigger[variant="secondary"] {
  --_ccm-menu-button-bg: transparent;
  --_ccm-menu-button-text: var(--color-text);
  --_ccm-menu-button-border: currentColor;
}

.ccm-menu-button__trigger[variant="ghost"] {
  --_ccm-menu-button-bg: transparent;
  --_ccm-menu-button-border: transparent;
}

/* Size variants via attribute selectors */
.ccm-menu-button__trigger[size="s"] {
  font-size: var(--size--1);
}

.ccm-menu-button__trigger[size="l"] {
  font-size: var(--size-1);
}
</style>