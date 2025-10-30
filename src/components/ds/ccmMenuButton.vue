<template>
  <div
    ref="containerRef"
    class="ccm-menu-button"
    :style="cssVars"
  >
    <!-- Default slot: Provides full control over button and menu rendering. Receives scoped props: buttonProps, menuProps, isOpen, open, close, toggle -->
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
        <!-- Trigger slot: Custom content for the button trigger. Falls back to label prop if empty. -->
        <slot name="trigger">
          {{ label }}
        </slot>
        <!-- Icon slot: Custom icon displayed after trigger content. Defaults to dropdown arrow (▾). -->
        <span class="ccm-menu-button__icon" aria-hidden="true">
          <slot name="icon">▾</slot>
        </span>
      </button>

      <div
        v-if="isOpen"
        class="ccm-menu-button__menu-wrapper"
        :data-placement="placement"
      >
        <!-- Menu slot: Custom menu content. Receives menuProps (onClose, onSelect, placement, buttonRef, size). Typically contains ccmMenu and ccmMenuItem components. -->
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

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, provide, nextTick } from 'vue'

/**
 * Menu button component combining trigger button with dropdown menu functionality.
 *
 * A flexible menu button component that provides a button trigger with an associated
 * dropdown menu. Supports full keyboard navigation, ARIA attributes, and click-outside
 * closing behavior. Can be used with default slot for full control or named slots
 * (trigger, menu, icon) for customization.
 *
 * Works seamlessly with ccmMenu and ccmMenuItem components. Placement options allow
 * positioning the menu relative to the trigger button. Fully accessible with proper
 * focus management and keyboard support following WAI-ARIA patterns.
 *
 * @component ccmMenuButton
 * @category molecule
 * @standards all-10
 *
 * @example Basic Usage
 * <ccmMenuButton label="Actions">
 *   <template #menu>
 *     <ccmMenu>
 *       <ccmMenuItem>Edit</ccmMenuItem>
 *       <ccmMenuItem>Delete</ccmMenuItem>
 *       <ccmMenuItem>Share</ccmMenuItem>
 *     </ccmMenu>
 *   </template>
 * </ccmMenuButton>
 *
 * @example Variants
 * <ccmMenuButton variant="primary" label="Primary Menu" />
 * <ccmMenuButton variant="secondary" label="Secondary Menu" />
 * <ccmMenuButton variant="ghost" label="Ghost Menu" />
 *
 * @example Sizes
 * <ccmMenuButton size="s" label="Small" />
 * <ccmMenuButton size="m" label="Medium" />
 * <ccmMenuButton size="l" label="Large" />
 *
 * @example Custom Trigger Content
 * <ccmMenuButton>
 *   <template #trigger>
 *     <Icon name="more-vertical" />
 *     More Options
 *   </template>
 *   <template #menu>
 *     <ccmMenu>
 *       <ccmMenuItem>Option 1</ccmMenuItem>
 *       <ccmMenuItem>Option 2</ccmMenuItem>
 *     </ccmMenu>
 *   </template>
 * </ccmMenuButton>
 *
 * @example Placement Options
 * <ccmMenuButton placement="bottom-start" label="Bottom Start" />
 * <ccmMenuButton placement="bottom-end" label="Bottom End" />
 * <ccmMenuButton placement="top-start" label="Top Start" />
 * <ccmMenuButton placement="top-end" label="Top End" />
 *
 * @example With Custom Icon
 * <ccmMenuButton label="Menu">
 *   <template #icon>
 *     <Icon name="chevron-down" />
 *   </template>
 *   <template #menu>
 *     <ccmMenu>
 *       <ccmMenuItem>Item 1</ccmMenuItem>
 *     </ccmMenu>
 *   </template>
 * </ccmMenuButton>
 *
 * @example Default Open State
 * <ccmMenuButton default-open label="Always Open" />
 *
 * @example Keep Open on Select
 * <ccmMenuButton :close-on-select="false" label="Stay Open">
 *   <template #menu>
 *     <ccmMenu>
 *       <ccmMenuItem>Item 1</ccmMenuItem>
 *       <ccmMenuItem>Item 2</ccmMenuItem>
 *     </ccmMenu>
 *   </template>
 * </ccmMenuButton>
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  /** Button text label displayed in the trigger. Used as fallback when trigger slot is empty. */
  label: { type: String, default: 'Menu' },

  // Visual props
  /** Button size following the s/m/l scale. Controls padding, font size, and menu spacing. Valid values: s, m, l */
  size: { type: String, default: 'm' },
  /** Visual style variant for the button trigger. Valid values: default, primary, secondary, ghost */
  variant: { type: String, default: 'default' },
  /** Menu placement relative to the trigger button. Controls positioning via CSS. Valid values: bottom-start, bottom-end, top-start, top-end */
  placement: { type: String, default: 'bottom-start' },

  // Behavior props
  /** Whether to automatically close the menu when a menu item is selected. When false, menu remains open after selection. */
  closeOnSelect: { type: Boolean, default: true },
  /** Whether the menu starts in an open state when the component mounts. Useful for controlled menus or default-open scenarios. */
  defaultOpen: { type: Boolean, default: false },

  // Accessibility props
  /** ARIA label for the trigger button. Overrides label prop for screen readers. Falls back to label prop if not provided. */
  ariaLabel: { type: String, default: null }
})

/**
 * Events emitted by the component.
 * - open: Emitted when the menu opens
 * - close: Emitted when the menu closes
 * - select: Emitted when a menu item is selected (payload: selected value)
 */
const emit = defineEmits(['open', 'close', 'select'])

// State
const isOpen = ref(props.defaultOpen)
const buttonRef = ref<HTMLButtonElement | null>(null)
const containerRef = ref<HTMLDivElement | null>(null)
const _menuRef = ref<HTMLElement | null>(null)

// Methods
const open = () => {
  if (!isOpen.value) {
    isOpen.value = true
    emit('open')

    // Focus first menu item on next tick
    nextTick(() => {
      const firstItem = containerRef.value?.querySelector('[role^="menuitem"]') as HTMLElement | null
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
  if (isOpen.value) {
    close()
  } else {
    open()
  }
}

const handleSelect = (value: unknown) => {
  emit('select', value)
  if (props.closeOnSelect) {
    close()
  }
}

// Keyboard handling for button
const handleButtonKeydown = (event: KeyboardEvent) => {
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
          (containerRef.value?.querySelectorAll('[role^="menuitem"]') || []) as NodeListOf<HTMLElement>
        )
        items[items.length - 1]?.focus()
      })
      break
  }
}

// Click outside to close
const handleClickOutside = (event: MouseEvent) => {
  if (isOpen.value && containerRef.value && !containerRef.value.contains(event.target as Node)) {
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
  'aria-haspopup': true,
  'aria-expanded': isOpen.value,
  'aria-label': props.ariaLabel || props.label || undefined,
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

  const size = sizeMap[props.size as keyof typeof sizeMap] || sizeMap.m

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
  margin-block: 0 var(--space-3xs);
}

.ccm-menu-button__menu-wrapper[data-placement="top-end"] {
  inset-block-end: 100%;
  inset-inline-end: 0;
  margin-block: 0 var(--space-3xs);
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
  --_ccm-menu-button-border: currentcolor;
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