<template>
  <div
    class="ccm-combobox"
    :size="size"
    :disabled="disabled || null"
    :readonly="readonly || null"
    :style="cssVars"
  >
    <!-- Slot: top — Optional content rendered above the input (e.g., hint, badges). -->
    <slot name="top" />

    <div class="ccm-combobox__control" :data-open="isOpen ? 'true' : 'false'">
      <!-- Text input with ARIA combobox semantics -->
      <input
        ref="inputRef"
        v-model="inputValue"
        class="ccm-combobox__input"
        :id="computedId"
        :name="name || null"
        type="text"
        role="combobox"
        :placeholder="placeholder || null"
        :aria-label="computedAriaLabel"
        :aria-labelledby="ariaLabelledby || null"
        :aria-describedby="ariaDescribedBy || null"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        :aria-expanded="isOpen.toString()"
        :aria-controls="listboxId"
        :aria-activedescendant="activeDescendantId"
        :disabled="disabled"
        :readonly="readonly"
        v-bind="$attrs"
        @focus="onFocus"
        @blur="onBlur"
        @keydown="onKeydown"
        @input="onInput"
      />

      <!-- Toggle button -->
      <button
        type="button"
        class="ccm-combobox__button"
        :aria-label="toggleAriaLabel"
        :aria-expanded="isOpen.toString()"
        :aria-controls="listboxId"
        :disabled="disabled"
        @click="toggleList"
      >
        ▼
      </button>

      <!-- Clear button -->
      <button
        v-if="clearable && (selectedOption || inputValue) && !disabled && !readonly"
        type="button"
        class="ccm-combobox__clear"
        :aria-label="clearAriaLabel"
        @click="clearSelection"
      >
        ×
      </button>
    </div>

    <!-- Popup listbox -->
    <ul
      v-show="isOpen"
      ref="listboxRef"
      :id="listboxId"
      class="ccm-combobox__listbox"
      role="listbox"
      :aria-label="listAriaLabel || null"
      @mousedown.prevent
    >
      <li
        v-for="(opt, index) in filteredOptions"
        :key="optKey(opt, index)"
        class="ccm-combobox__option"
        role="option"
        :id="optionId(index)"
        :aria-selected="(index === highlightedIndex).toString()"
        :data-highlighted="index === highlightedIndex ? 'true' : 'false'"
        :data-selected="isSelected(opt) ? 'true' : 'false'"
        :aria-disabled="opt.disabled || null"
        @mouseenter="highlight(index)"
        @mousedown.prevent="select(index)"
      >
        <slot name="option" :option="opt" :highlighted="index === highlightedIndex" :selected="isSelected(opt)">
          {{ opt.label }}
        </slot>
      </li>

      <li
        v-if="filteredOptions.length === 0"
        class="ccm-combobox__no-results"
        aria-live="polite"
      >
        {{ noResultsText }}
      </li>
    </ul>

    <!-- Slot: default — Optional content area following the popup (e.g., helper text). -->
    <slot />

    <!-- Slot: bottom — Footer or additional controls below. -->
    <slot name="bottom" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch, nextTick } from 'vue'
import type { PropType } from 'vue'

/**
 * Accessible single-select combobox with type-ahead filtering and full keyboard support.
 *
 * Implements WAI-ARIA combobox + listbox pattern with activedescendant, supports
 * arrow key navigation, Enter to select, Escape to close/clear, and Tab to move focus
 * without forcing selection (aligns with USWDS combo box guidance).
 *
 * @component ccmCombobox
 * @category ds-form
 * @standards all-10
 *
 * @example Basic
 * <ccmCombobox
 *   :options="[
 *     { value: 'apple', label: 'Apple' },
 *     { value: 'banana', label: 'Banana' },
 *     { value: 'cherry', label: 'Cherry' }
 *   ]"
 *   placeholder="Select a fruit"
 *   v-model="fruit"
 * />
 *
 * @example With Form Field Wrapper
 * <ccmFormField label="Select a fruit" v-slot="{ inputProps }">
 *   <ccmCombobox
 *     v-bind="inputProps"
 *     :options="options"
 *     v-model="fruit"
 *     clearable
 *   />
 * </ccmFormField>
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type Option = {
  value: string | number
  label: string
  disabled?: boolean
}

const props = defineProps({
  // Structural
  /** Input id. Auto-generated if omitted. Useful for external labels. */
  id: { type: String, default: null },
  /** Form field name. If present, a native input is submitted with selected label. */
  name: { type: String, default: null },

  // Data
  /** Options to display. Each option has a value and user-facing label. */
  options: { type: Array as PropType<Option[]>, required: true },
  /** Bound value (single select). Emits update on selection. */
  modelValue: { type: [String, Number] as PropType<string | number | null>, default: null },

  // Content
  /** Placeholder text when no value is selected or typed. */
  placeholder: { type: String, default: '' },
  /** Text displayed when no options match the current query. */
  noResultsText: { type: String, default: 'No results' },

  // Visual
  /** Size scale controlling paddings and type. Valid: s | m | l | xl */
  size: { type: String as PropType<'s'|'m'|'l'|'xl'>, default: 'm' },
  /** Max popup height (CSS length). */
  popupMaxHeight: { type: String, default: '16rem' },

  // Accessibility
  /** Custom aria-label when no external label association is present. */
  ariaLabel: { type: String, default: null },
  /** Supply id of external label element. Overrides ariaLabel when set. */
  ariaLabelledby: { type: String, default: null },
  /** Id(s) to wire descriptive help or validation messages. */
  ariaDescribedBy: { type: String, default: null },
  /** Accessible label for listbox region. Optional. */
  listAriaLabel: { type: String, default: null },

  // Behavior
  /** Open popup on input focus. */
  openOnFocus: { type: Boolean, default: true },
  /** Allow clearing the current selection via the clear button. */
  clearable: { type: Boolean, default: true },
  /** Allow entering values not in the options list. */
  allowCustomValue: { type: Boolean, default: false },
  /** Disable the input and all interactions. */
  disabled: { type: Boolean, default: false },
  /** Make the input read-only while still allowing focus. */
  readonly: { type: Boolean, default: false }
})

const emit = defineEmits<{
  /** Fired when the bound value changes via selection or (optionally) custom input. */
  (e: 'update:modelValue', value: string | number | null): void
  /** Fired when popup is opened. */
  (e: 'open'): void
  /** Fired when popup is closed. */
  (e: 'close'): void
  /** Fired on text input updates. Payload is the current query string. */
  (e: 'input', query: string): void
  /** Fired when the selection is cleared. */
  (e: 'clear'): void
  /** Fired when a concrete option is selected. Payload is the full option object. */
  (e: 'select', option: Option): void
}>()

// Refs and IDs
const inputRef = ref<HTMLInputElement | null>(null)
const listboxRef = ref<HTMLElement | null>(null)

const computedId = computed(() => props.id || `ccm-combobox-${Math.random().toString(36).slice(2, 9)}`)
const listboxId = computed(() => `${computedId.value}-listbox`)

// Internal state
const isOpen = ref(false)
const inputValue = ref('')
const highlightedIndex = ref(-1)

const normalizedOptions = computed<Option[]>(() => props.options || [])

const selectedOption = computed<Option | null>(() => {
  const idx = normalizedOptions.value.findIndex(o => o.value === props.modelValue)
  return idx >= 0 ? normalizedOptions.value[idx] : null
})

// Initialize input value from selected option
onMounted(() => {
  if (selectedOption.value) inputValue.value = selectedOption.value.label
})

watch(() => props.modelValue, () => {
  if (selectedOption.value) {
    inputValue.value = selectedOption.value.label
  } else if (!props.allowCustomValue) {
    inputValue.value = ''
  }
})

// Filtering
const filteredOptions = computed<Option[]>(() => {
  const query = inputValue.value.trim().toLowerCase()
  if (!query) return normalizedOptions.value
  return normalizedOptions.value.filter(o => o.label.toLowerCase().includes(query))
})

watch(filteredOptions, () => {
  // Reset highlight when options set changes
  highlightedIndex.value = filteredOptions.value.length > 0 ? 0 : -1
})

// A11y labels
const computedAriaLabel = computed(() => {
  if (props.ariaLabelledby) return null
  if (props.ariaLabel) return props.ariaLabel
  if (props.placeholder) return props.placeholder
  return 'Choose an option'
})

const toggleAriaLabel = computed(() => (isOpen.value ? 'Hide options' : 'Show options'))
const clearAriaLabel = computed(() => 'Clear selection')

// Active descendant id for highlighted option
const activeDescendantId = computed(() => (
  highlightedIndex.value >= 0 ? optionId(highlightedIndex.value) : undefined
))

function optionId (index: number): string {
  return `${listboxId.value}-opt-${index}`
}

function optKey (o: Option, i: number): string | number {
  return `${String(o.value)}-${i}`
}

function isSelected (o: Option): boolean {
  return selectedOption.value?.value === o.value
}

// Open/close logic
function openList () {
  if (props.disabled) return
  if (!isOpen.value) {
    isOpen.value = true
    emit('open')
    nextTick(() => {
      // Ensure highlight is in view
      if (highlightedIndex.value < 0 && filteredOptions.value.length) highlightedIndex.value = 0
    })
  }
}

function closeList () {
  if (isOpen.value) {
    isOpen.value = false
    emit('close')
  }
}

function toggleList () { (isOpen.value ? closeList : openList)() }

// Interaction handlers
function onFocus () {
  if (props.openOnFocus) openList()
}

function onBlur (e: FocusEvent) {
  // Defer close to allow option click via mousedown
  setTimeout(() => {
    if (!document.activeElement) return
    const root = (inputRef.value?.closest('.ccm-combobox')) as HTMLElement | null
    if (!root) return closeList()
    if (!root.contains(document.activeElement)) {
      // On blur, if user typed a non-matching value:
      if (!props.allowCustomValue) {
        if (selectedOption.value) inputValue.value = selectedOption.value.label
        else inputValue.value = ''
      }
      closeList()
    }
  }, 0)
}

function onInput (e: Event) {
  emit('input', (e.target as HTMLInputElement).value)
  if (!isOpen.value) openList()
}

function highlight (index: number) {
  if (index < 0 || index >= filteredOptions.value.length) return
  highlightedIndex.value = index
  // Keep focused input's activedescendant in sync
}

function select (index: number) {
  const opt = filteredOptions.value[index]
  if (!opt || opt.disabled) return
  inputValue.value = opt.label
  emit('update:modelValue', opt.value)
  emit('select', opt)
  closeList()
}

function clearSelection () {
  inputValue.value = ''
  emit('update:modelValue', null)
  emit('clear')
  nextTick(() => inputRef.value?.focus())
}

function moveHighlight (delta: number) {
  if (!filteredOptions.value.length) { highlightedIndex.value = -1; return }
  const len = filteredOptions.value.length
  let next = highlightedIndex.value
  if (next < 0) next = 0
  else next = (next + delta + len) % len
  highlightedIndex.value = next
}

function onKeydown (event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowDown': {
      event.preventDefault()
      if (!isOpen.value) openList()
      moveHighlight(1)
      break
    }
    case 'ArrowUp': {
      event.preventDefault()
      if (!isOpen.value) openList()
      moveHighlight(-1)
      break
    }
    case 'Home': {
      if (!isOpen.value) openList()
      event.preventDefault()
      highlight(0)
      break
    }
    case 'End': {
      if (!isOpen.value) openList()
      event.preventDefault()
      highlight(filteredOptions.value.length - 1)
      break
    }
    case 'Enter': {
      if (isOpen.value && highlightedIndex.value >= 0) {
        event.preventDefault()
        select(highlightedIndex.value)
      } else if (props.allowCustomValue) {
        // Commit custom value when allowed
        emit('update:modelValue', inputValue.value as any)
        closeList()
      }
      break
    }
    case 'Escape': {
      event.preventDefault()
      if (inputValue.value && !props.readonly) {
        // Clear current query on first Escape, then close on next
        inputValue.value = selectedOption.value?.label || ''
        closeList()
      } else {
        closeList()
      }
      break
    }
    case 'Tab': {
      // Allow focus to move away without forcing a selection (USWDS parity)
      closeList()
      break
    }
  }
}

const cssVars = computed(() => {
  const sizeMap = {
    s: { padY: '2xs', padX: 'xs', font: '-1', gap: '2xs' },
    m: { padY: 'xs', padX: 's', font: '0', gap: 'xs' },
    l: { padY: 's', padX: 'm', font: '1', gap: 'xs' },
    xl: { padY: 'm', padX: 'l', font: '2', gap: 's' }
  } as const
  const s = sizeMap[props.size] || sizeMap.m
  return {
    '--_ccm-combobox-padding-block': `var(--space-${s.padY})`,
    '--_ccm-combobox-padding-inline': `var(--space-${s.padX})`,
    '--_ccm-combobox-font-size': `var(--size-${s.font})`,
    '--_ccm-combobox-gap': `var(--space-${s.gap})`,
    '--_ccm-combobox-popup-max-height': props.popupMaxHeight
  }
})
</script>

<style scoped>
.ccm-combobox {
  /* Variables */
  --_ccm-combobox-border-color: var(--color-base-tint-30);
  --_ccm-combobox-border-color-focus: var(--color-primary);
  --_ccm-combobox-bg: var(--color-white);
  --_ccm-combobox-color: var(--color-base);
  --_ccm-combobox-radius: var(--border-radius-m);
  --_ccm-combobox-shadow-focus: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent);

  display: inline-flex;
  flex-direction: column;
  gap: var(--_ccm-combobox-gap, var(--space-xs));
  width: 100%;
}

.ccm-combobox[disabled] { opacity: 0.6; cursor: not-allowed; }

.ccm-combobox__control {
  position: relative;
  display: flex;
  align-items: center;
}

.ccm-combobox__input {
  width: 100%;
  padding-block: var(--_ccm-combobox-padding-block, var(--space-xs));
  padding-inline: var(--_ccm-combobox-padding-inline, var(--space-s));
  font-size: var(--_ccm-combobox-font-size, var(--size-0));
  color: var(--_ccm-combobox-color);
  background: var(--_ccm-combobox-bg);
  border: 1px solid var(--_ccm-combobox-border-color);
  border-radius: var(--_ccm-combobox-radius);
}

.ccm-combobox__input:focus {
  outline: none;
  border-color: var(--_ccm-combobox-border-color-focus);
  box-shadow: var(--_ccm-combobox-shadow-focus);
}

/* Toggle button (chevron) */
.ccm-combobox__button {
  position: absolute;
  right: var(--space-2xs);
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: 0;
  cursor: pointer;
  line-height: 1;
  color: var(--color-base-tint-40);
}

.ccm-combobox__button:disabled { cursor: not-allowed; opacity: 0.5; }

/* Clear button */
.ccm-combobox__clear {
  position: absolute;
  right: calc(var(--space-2xs) + 1.5em);
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: 0;
  cursor: pointer;
  line-height: 1;
  color: var(--color-base-tint-40);
}

/* Popup listbox */
.ccm-combobox__listbox {
  position: absolute;
  z-index: 10;
  margin: 0;
  padding: var(--space-2xs) 0;
  list-style: none;
  width: 100%;
  max-height: var(--_ccm-combobox-popup-max-height);
  overflow: auto;
  background: var(--_ccm-combobox-bg);
  border: 1px solid var(--_ccm-combobox-border-color);
  border-radius: var(--_ccm-combobox-radius);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}

/* Position under control */
.ccm-combobox__control + .ccm-combobox__listbox {
  inset: auto 0 0 0;
  transform: translateY(4px);
}

.ccm-combobox__option {
  padding: var(--space-2xs) var(--space-s);
  cursor: pointer;
}

.ccm-combobox__option[data-highlighted='true'],
.ccm-combobox__option:focus,
.ccm-combobox__option:hover {
  background: color-mix(in srgb, var(--color-primary) 8%, transparent);
}

.ccm-combobox__option[data-selected='true']::after {
  content: '✓';
  float: right;
  color: var(--color-primary);
}

.ccm-combobox__no-results {
  padding: var(--space-2xs) var(--space-s);
  color: var(--color-base-tint-40);
}

/* Size variants via attribute */
.ccm-combobox[size='s'] { --_ccm-combobox-font-size: var(--size--1); }
.ccm-combobox[size='l'] { --_ccm-combobox-font-size: var(--size-1); }
.ccm-combobox[size='xl'] { --_ccm-combobox-font-size: var(--size-2); }
</style>

