<!--
  eslint-disable vue/no-deprecated-html-element-is
-->
<template>
  <div
    :is="is"
    class="ccm-button-group"
    :variant="variant"
    :style="cssVars"
    :role="role"
    :aria-label="computedAriaLabel"
    v-bind="$attrs"
  >
    <!-- Slot: default — primary action button(s) -->
    <div class="ccm-button-group__primary">
      <slot />
    </div>

    <!-- Split button trigger (if split variant) -->
    <button
      v-if="variant === 'split'"
      ref="triggerRef"
      class="ccm-button-group__trigger"
      type="button"
      :aria-haspopup="true"
      :aria-expanded="isExpanded"
      @click="togglePopup"
      @keydown.escape="closePopup"
    >
      <!-- Slot: trigger-icon — icon content for the split trigger button -->
      <slot name="trigger-icon">
        <span class="ccm-button-group__chevron material-symbols-outlined icon">expand_more</span>
      </slot>
    </button>

    <!-- Popup menu (if split variant) -->
    <ul
      v-if="variant === 'split'"
      ref="popupRef"
      class="ccm-button-group__popup"
      :class="{ 'is-expanded': isExpanded }"
      role="menu"
      @focusin="handlePopupFocusIn"
      @focusout="handlePopupFocusOut"
    >
      <!-- Slot: popup — menu content for split variant (rendered within <ul role="menu">) -->
      <slot name="popup"></slot>
    </ul>
  </div>
</template>

<script setup lang="ts">
/**
 * Flexible group container for related action buttons, including split-button and toolbar patterns.
 *
 * Provides layout, spacing, and optional split-trigger popup for secondary actions. Supports
 * horizontal/vertical orientations and multiple presentation variants (default, attached,
 * split, toolbar). Leverages design tokens for spacing, color, and radius.
 *
 * Use with `ccmButton` children. For split variant, place the primary action in the default slot
 * and menu content in the `popup` slot; an optional `trigger-icon` slot customizes the chevron.
 *
 * @component ccmButtonGroup
 * @category molecule
 * @standards all-10
 *
 * @example Basic Group
 * <ccmButtonGroup>
 *   <ccmButton>Primary</ccmButton>
 *   <ccmButton variant="secondary">Secondary</ccmButton>
 * </ccmButtonGroup>
 *
 * @example Split Button
 * <ccmButtonGroup variant="split" aria-label="Actions">
 *   <ccmButton>Run</ccmButton>
 *   <template #popup>
 *     <li role="menuitem"><button type="button">Run again</button></li>
 *     <li role="menuitem"><button type="button">Schedule</button></li>
 *   </template>
 * </ccmButtonGroup>
 */
import { ref, computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  /** Root element tag for the group container. Common: 'div', 'nav', 'section'. */
  is: { type: String, default: 'div' },

  // Visual props
  /** Padding scale for the split trigger; uses space tokens (e.g., 2xs, xs, s, m, l). */
  size: { type: String, default: 'm' },
  /** Presentation style: 'default' | 'attached' | 'split' | 'toolbar'. */
  variant: { type: String, default: 'default' },
  /** Layout direction: 'horizontal' or 'vertical'. */
  orientation: { type: String, default: 'horizontal' },
  /** Gap between grouped buttons; uses space tokens (e.g., 2xs, xs, s, m, l). */
  gap: { type: String, default: 'xs' },
  /** Background color token for container/trigger (e.g., surface-subtle, color-brand-500). */
  backgroundColor: { type: String, default: 'transparent' },
  /** Border radius token for outer corners (e.g., s, m, l, pill). */
  borderRadius: { type: String, default: 'm' },

  // Accessibility props
  /** Accessible label for the group when no visible label exists (recommended for toolbar/split). */
  ariaLabel: { type: String, default: null },
  /** ARIA role for the container. Common: 'group', 'toolbar'. */
  role: { type: String, default: null }
})

// Split button state
const isExpanded = ref(false)
const triggerRef = ref<HTMLButtonElement | null>(null)
const popupRef = ref<HTMLElement | null>(null)

const cssVars = computed(() => ({
  '--_ccm-button-group-gap': `var(--space-${props.gap})`,
  '--_ccm-button-group-padding': `var(--space-${props.size})`,
  '--_ccm-button-group-background-color': `var(--${props.backgroundColor})`,
  '--_ccm-button-group-border-radius': `var(--radius-${props.borderRadius})`
}))

const computedAriaLabel = computed(() => {
  return props.ariaLabel
})

// Split button methods
const togglePopup = () => {
  isExpanded.value = !isExpanded.value
}

const closePopup = () => {
  isExpanded.value = false
  triggerRef.value?.focus()
}

const handlePopupFocusIn = () => {
  isExpanded.value = true
}

const handlePopupFocusOut = (event: FocusEvent) => {
  // Check if focus is moving outside the component
  const relatedTarget = event.relatedTarget as Node | null
  if (!popupRef.value?.contains(relatedTarget as Node) && relatedTarget !== triggerRef.value) {
    isExpanded.value = false
  }
}

// Expose methods for parent components
defineExpose({
  closePopup
})
</script>

<style scoped>
.ccm-button-group {
  /* Default CSS variable values */
  --_ccm-button-group-gap: var(--space-xs);
  --_ccm-button-group-padding: var(--space-m);
  --_ccm-button-group-background-color: transparent;
  --_ccm-button-group-border-radius: var(--radius-m);

  /* Layout */
  display: inline-flex;
  gap: var(--_ccm-button-group-gap);
  background-color: var(--_ccm-button-group-background-color);
  border-radius: var(--_ccm-button-group-border-radius);
}

/* Orientation variants */
.ccm-button-group[orientation='vertical'] {
  flex-direction: column;
}

.ccm-button-group[orientation='horizontal'] {
  flex-direction: row;
}

/* Variant: Default (simple grouping) */
.ccm-button-group[variant='default'] {
  gap: var(--_ccm-button-group-gap);
}

/* Variant: Attached (no gap, shared borders) */
.ccm-button-group[variant='attached'] {
  gap: 0;
}

.ccm-button-group[variant='attached'] > :deep(button:not(:first-child, :last-child)) {
  border-radius: 0;
}

.ccm-button-group[variant='attached'] > :deep(button:first-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.ccm-button-group[variant='attached'] > :deep(button:last-child) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

/* Variant: Split button */
.ccm-button-group[variant='split'] {
  position: relative;
  gap: 1px;
  background-color: var(--color-base);
}

.ccm-button-group__primary {
  display: contents;
}

.ccm-button-group__trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--_ccm-button-group-padding);
  background-color: var(--_ccm-button-group-background-color);
  border: none;
  border-radius: 0 var(--_ccm-button-group-border-radius) var(--_ccm-button-group-border-radius) 0;
  cursor: pointer;
  min-width: 2.5rem;
  transition: background-color 200ms ease;
}

.ccm-button-group__trigger:hover {
  background-color: color-mix(in srgb, var(--_ccm-button-group-background-color) 80%, black);
}

.ccm-button-group__trigger:focus-visible {
  outline: var(--outline-focus);
  outline-offset: 2px;
}

.ccm-button-group__chevron {
  transition: rotate 200ms ease;
}

.ccm-button-group__trigger[aria-expanded='true'] .ccm-button-group__chevron {
  rotate: 180deg;
}

/* Popup menu */
.ccm-button-group__popup {
  position: absolute;
  inset-block-end: calc(100% + var(--space-2xs));
  inset-inline-end: 0;
  min-width: 12rem;
  padding: var(--space-2xs);
  margin: 0;
  list-style: none;
  background-color: var(--surface-base, white);
  border: 1px solid var(--color-base);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-soft);
  z-index: 1000;

  /* Animation */
  opacity: 0;
  pointer-events: none;
  transform: translateY(0.5rem);
  transition: opacity 100ms ease, transform 100ms ease;
}

.ccm-button-group__popup.is-expanded {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
  transition: opacity 500ms ease, transform 500ms ease;
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .ccm-button-group__popup {
    transition: none;
  }

  .ccm-button-group__chevron {
    transition: none;
  }
}

/* Responsive: Mobile adjustments */
@media (width <= 400px) {
  .ccm-button-group__popup {
    inset-inline: 0 auto;
    min-width: 100%;
  }
}

/* Variant: Toolbar */
.ccm-button-group[variant='toolbar'] {
  padding: var(--space-2xs);
  background-color: var(--surface-subtle);
  border-radius: var(--radius-m);
}
</style>