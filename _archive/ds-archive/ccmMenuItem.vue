<template>
  <button
    :role="roleAttr"
    :aria-checked="type !== 'button' ? checked : undefined"
    :disabled="disabled"
    :tabindex="disabled ? undefined : -1"
    :data-type="type"
    :data-checked="checked || null"
    class="ccm-menu-item"
    :style="cssVars"
    @click="handleClick"
  >
    <!-- Checkmark indicator for radio/checkbox items -->
    <span
      v-if="type !== 'button'"
      class="ccm-menu-item__check"
      aria-hidden="true"
    >
      <!-- Slot: check-icon — Custom check indicator for non-button types. -->
      <slot name="check-icon">
        {{ checked ? '✓' : '' }}
      </slot>
    </span>

    <!-- Custom icon -->
    <span
      v-if="icon || $slots.icon"
      class="ccm-menu-item__icon"
      aria-hidden="true"
    >
      <!-- Slot: icon — Leading icon for the menu item. -->
      <slot name="icon">{{ icon }}</slot>
    </span>

    <!-- Label content -->
    <span class="ccm-menu-item__label">
      <!-- Slot: default — Menu item label. Falls back to `label` prop. -->
      <slot>{{ label }}</slot>
    </span>

    <!-- Keyboard shortcut -->
    <span
      v-if="shortcut || $slots.shortcut"
      class="ccm-menu-item__shortcut"
      aria-hidden="true"
    >
      <!-- Slot: shortcut — Keyboard shortcut hint (e.g., Ctrl+K). -->
      <slot name="shortcut">{{ shortcut }}</slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'

/**
 * Accessible menu item supporting button, radio, and checkbox types.
 *
 * Integrates with `ccmMenuButton` via injected `menuOnSelect`. Emits a `select`
 * event with item metadata. Slots allow custom check icon, leading icon, label,
 * and shortcut content.
 *
 * @component ccmMenuItem
 * @category molecule
 * @standards all-10
 *
 * @example Button Item
 * <ccmMenuItem label="Refresh" />
 *
 * @example Checkbox Item
 * <ccmMenuItem type="checkbox" name="showHidden" :checked="true" label="Show hidden" />
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  label: { type: String, default: '' },
  icon: { type: String, default: null },
  shortcut: { type: String, default: null },

  // Type props
  type: { type: String, default: 'button' },
  // Options: 'button', 'radio', 'checkbox'

  // State props
  name: { type: String, default: null },
  value: { type: [String, Number, Boolean], default: null },
  checked: { type: Boolean, default: false },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

/**
 * @event select Fires when item is selected
 * Payload: { type: 'button' | 'radio' | 'checkbox', name?: string, value?: any, checked?: boolean }
 */
const emit = defineEmits(['select'])

// Get onSelect from parent menu via provide/inject
const menuOnSelect = inject('menuOnSelect', null) as ((value: any) => void) | null

const roleAttr = computed(() => {
  if (props.type === 'radio') return 'menuitemradio'
  if (props.type === 'checkbox') return 'menuitemcheckbox'
  return 'menuitem'
})

const handleClick = () => {
  if (props.disabled) return

  const payload = {
    type: props.type,
    name: props.name,
    value: props.value,
    checked: props.type !== 'button' ? !props.checked : undefined
  }

  emit('select', payload)

  // Also call parent menu's onSelect
  menuOnSelect?.(props.value || payload)
}

const cssVars = computed(() => ({
  // Future: custom colors or size overrides
}))
</script>

<style scoped>
.ccm-menu-item {
  /* Item defaults */
  --_ccm-menu-item-padding-block: var(--space-2xs);
  --_ccm-menu-item-padding-inline: var(--space-xs);
  --_ccm-menu-item-gap: var(--space-2xs);
  --_ccm-menu-item-border-radius: var(--radius-2xs);

  /* Colors */
  --_ccm-menu-item-bg: transparent;
  --_ccm-menu-item-text: var(--color-text);
  --_ccm-menu-item-hover-bg: var(--color-surface-hover);
  --_ccm-menu-item-focus-bg: var(--color-surface-active);
  --_ccm-menu-item-active-bg: var(--color-primary-subtle);
  --_ccm-menu-item-check-color: var(--color-primary);
  --_ccm-menu-item-check-width: var(--space-m);

  /* Reset button styles */
  appearance: none;
  border: none;
  background: var(--_ccm-menu-item-bg);
  color: var(--_ccm-menu-item-text);
  cursor: pointer;
  font-family: inherit;
  font-size: inherit;
  text-align: start;
  width: 100%;

  /* Apply variables */
  padding-block: var(--_ccm-menu-item-padding-block);
  padding-inline: var(--_ccm-menu-item-padding-inline);
  border-radius: var(--_ccm-menu-item-border-radius);
  gap: var(--_ccm-menu-item-gap);

  /* Layout */
  display: flex;
  align-items: center;
  transition: background-color 0.15s ease;
}

.ccm-menu-item:hover {
  background-color: var(--_ccm-menu-item-hover-bg);
}

.ccm-menu-item:focus {
  outline: none;
  background-color: var(--_ccm-menu-item-focus-bg);
}

.ccm-menu-item:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.ccm-menu-item[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.ccm-menu-item[data-checked="true"] {
  background-color: var(--_ccm-menu-item-active-bg);
}

/* Check indicator */
.ccm-menu-item__check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--_ccm-menu-item-check-width);
  color: var(--_ccm-menu-item-check-color);
  font-weight: var(--font-weight-bold);
  flex-shrink: 0;
}

/* Icon */
.ccm-menu-item__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-inline-end: var(--_ccm-menu-item-gap);
}

/* Label */
.ccm-menu-item__label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Shortcut */
.ccm-menu-item__shortcut {
  margin-inline-start: var(--space-m);
  color: var(--color-text-muted);
  font-size: var(--size--1);
  opacity: 0.7;
  flex-shrink: 0;
}

/* Type variants */
.ccm-menu-item[data-type="radio"] .ccm-menu-item__check::before,
.ccm-menu-item[data-type="checkbox"] .ccm-menu-item__check::before {
  content: '';
  display: block;
  width: 1rem;
  height: 1rem;
  border: 2px solid currentcolor;
  border-radius: var(--radius-2xs);
}

.ccm-menu-item[data-type="radio"] .ccm-menu-item__check::before {
  border-radius: 50%;
}

.ccm-menu-item[data-type="radio"][data-checked="true"] .ccm-menu-item__check::before,
.ccm-menu-item[data-type="checkbox"][data-checked="true"] .ccm-menu-item__check::before {
  background-color: currentcolor;
  border-color: currentcolor;
}
</style>