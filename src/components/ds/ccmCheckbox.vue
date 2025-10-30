<template>
  <div
    class="ccm-checkbox"
    :style="cssVars"
    :size="size"
    :data-state="computedState"
    :aria-disabled="disabled || null"
    @click="onWrapperClick"
  >
    <!-- Top slot: place content above the control (e.g., section label). Parent FormField should own visible labels. -->
    <slot name="top" />

    <input
      ref="inputEl"
      class="ccm-checkbox__input"
      type="checkbox"
      :id="computedId"
      :name="name || undefined"
      :value="value as any"
      :checked="isChecked"
      :disabled="disabled"
      :required="required"
      :readonly="readonly || null"
      :aria-label="computedAriaLabel"
      :aria-describedby="ariaDescribedBy || null"
      :indeterminate.prop="indeterminate"
      v-bind="attrs"
      @change="onChange"
    />

    <!-- Visual indicator using Material Symbols -->
    <span class="ccm-checkbox__icon" aria-hidden="true" />

    <!-- Default slot: optional inline content (avoid visible labels when used inside ccmFormField) -->
    <slot />

    <!-- Bottom slot: reserved for composition; do not render messages here → parent handles them -->
    <slot name="bottom" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, toRefs, useAttrs } from 'vue'
import type { PropType } from 'vue'

/**
 * Accessible checkbox with Material Symbols indicator and v-model support.
 *
 * Optimized for composition inside `ccmFormField`; this component does not render
 * its own label or messages. Supports boolean and array v-models (toggle membership
 * via `value`). Indicator icons come from
 * Material Symbols: `check_box`, `check_box_outline_blank`, and optionally
 * `indeterminate_check_box` when `indeterminate` is true.
 *
 * @component ccmCheckbox
 * @category ds-form
 * @standards all-10
 *
 * @example Basic
 * <ccmCheckbox :model-value="true" />
 *
 * @example With description and size
 * <ccmCheckbox
 *   :model-value="false"
 *   size="l"
 * />
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type CheckboxModel = boolean | Array<string | number>

interface CheckboxContent {
  label?: string
  description?: string
}

const props = defineProps({
  // Structural
  /** Optional id for the input element. Auto-generated when omitted. */
  id: { type: String, default: null },
  /** Group name for form submission or grouping. */
  name: { type: String, default: null },
  /** Value used when modelValue is an array. */
  value: { type: [String, Number] as PropType<string | number>, default: undefined },

  // Content (single object pattern)
  /** Display content: label and optional description. */
  content: { type: Object as PropType<CheckboxContent>, default: () => ({}) },

  // Visual
  /** Control size scale: s | m | l | xl */
  size: { type: String as PropType<'s' | 'm' | 'l' | 'xl'>, default: 'm' },
  /** Semantic color token for checked state (e.g., primary, secondary). */
  color: { type: String, default: 'primary' },

  // Accessibility
  /** Aria-label when no visible label is provided. */
  ariaLabel: { type: String, default: null },
  /** Id(s) of helper text elements. */
  ariaDescribedBy: { type: String, default: null },

  // Behavior
  /** v-model for the checkbox: boolean, or array for group selection. */
  modelValue: { type: [Boolean, Array] as PropType<CheckboxModel>, default: false },
  /** Show indeterminate visual state (does not affect value). */
  indeterminate: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  required: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false }
})

const emit = defineEmits<{
  /** Fired when the value changes. Payload is the new model value. */
  (e: 'update:modelValue', value: CheckboxModel): void
  /** Convenience change event with normalized state. */
  (e: 'change', payload: { checked: boolean, value?: string | number, model: CheckboxModel }): void
}>()

const { modelValue } = toRefs(props)

const inputEl = ref<HTMLInputElement | null>(null)
const attrs = useAttrs()

const computedId = computed(() => props.id || `chk-${Math.random().toString(36).slice(2, 9)}`)

const isArrayModel = computed((): modelValue is any => Array.isArray(modelValue.value))

const isChecked = computed<boolean>(() => {
  if (Array.isArray(props.modelValue)) {
    if (props.value === undefined) return false
    return props.modelValue.includes(props.value)
  }
  return Boolean(props.modelValue)
})

const computedState = computed<'checked' | 'indeterminate' | 'unchecked'>(() => {
  if (props.indeterminate) return 'indeterminate'
  return isChecked.value ? 'checked' : 'unchecked'
})

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.content?.label) return null
  return 'checkbox'
})

const cssVars = computed(() => {
  const sizeMap = {
    s: { icon: 'xs', gap: '3xs', font: '-1' },
    m: { icon: 's',  gap: '2xs', font: '0' },
    l: { icon: 'm',  gap: 'xs',  font: '1' },
    xl:{ icon: 'l',  gap: 's',   font: '2' }
  }
  const s = sizeMap[props.size] || sizeMap.m
  return {
    '--_ccm-checkbox-icon-size': `var(--space-${s.icon})`,
    '--_ccm-checkbox-gap': `var(--space-${s.gap})`,
    '--_ccm-checkbox-font-size': `var(--size-${s.font})`,
    '--_ccm-checkbox-active-color': `var(--color-${props.color})`
  }
})

function onChange(event: Event) {
  if (props.disabled || props.readonly) return
  const target = event.target as HTMLInputElement

  if (Array.isArray(props.modelValue)) {
    const current = props.modelValue.slice() as Array<string | number>
    const val = props.value
    if (val !== undefined) {
      const idx = current.indexOf(val)
      if (target.checked && idx === -1) current.push(val)
      if (!target.checked && idx !== -1) current.splice(idx, 1)
    }
    emit('update:modelValue', current)
    emit('change', { checked: target.checked, value: val, model: current })
  } else {
    const next = !!target.checked
    emit('update:modelValue', next)
    emit('change', { checked: next, value: props.value, model: next })
  }
}

function onWrapperClick(e: MouseEvent) {
  if (props.disabled || props.readonly) return
  const target = e.target as HTMLElement
  // Avoid duplicate toggles when clicking the actual input
  if (target && target.closest('input') === inputEl.value) return
  inputEl.value?.click()
}
</script>

<style scoped>
.ccm-checkbox {
  /* Defaults */
  --_ccm-checkbox-icon-size: var(--space-s);
  --_ccm-checkbox-gap: var(--space-2xs);
  --_ccm-checkbox-font-size: var(--size-0);
  --_ccm-checkbox-active-color: var(--color-primary);
  --_ccm-checkbox-inactive-color: var(--color-base-tint-30);

  display: inline-flex;
  align-items: center;
  gap: var(--_ccm-checkbox-gap);
  cursor: pointer;
  user-select: none;
  font-size: var(--_ccm-checkbox-font-size);
}

.ccm-checkbox[aria-disabled="true"] {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Visually hidden, still accessible */
.ccm-checkbox__input {
  position: absolute;
  inset: auto auto auto auto;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  overflow: hidden;
  white-space: nowrap;
}

/* Visual icon using Material Symbols */
.ccm-checkbox__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--_ccm-checkbox-icon-size);
  block-size: var(--_ccm-checkbox-icon-size);
  line-height: 1;
  font-family: 'Material Symbols Outlined', sans-serif;
  font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  color: var(--_ccm-checkbox-inactive-color);
}

.ccm-checkbox__icon::before {
  content: 'check_box_outline_blank';
}

.ccm-checkbox[data-state='checked'] .ccm-checkbox__icon {
  color: var(--_ccm-checkbox-active-color);
}
.ccm-checkbox[data-state='checked'] .ccm-checkbox__icon::before {
  content: 'check_box';
}

.ccm-checkbox[data-state='indeterminate'] .ccm-checkbox__icon {
  color: var(--_ccm-checkbox-active-color);
}
.ccm-checkbox[data-state='indeterminate'] .ccm-checkbox__icon::before {
  content: 'indeterminate_check_box';
}

/* Label text */
/* Inline content slot styling, if used */
.ccm-checkbox > :deep(*) {
  line-height: 1.4;
}

/* Focus ring on wrapper when input is focused */
.ccm-checkbox:has(.ccm-checkbox__input:focus-visible) .ccm-checkbox__icon {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--border-radius-2xs);
}
</style>

