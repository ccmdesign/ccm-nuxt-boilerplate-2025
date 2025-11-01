<template>
  <div
    class="ccm-radio"
    :style="cssVars"
    :size="size"
    :data-state="isChecked ? 'checked' : 'unchecked'"
    :aria-disabled="disabled || null"
    @click="onWrapperClick"
  >
    <!-- Top slot: place content above the control. Parent FormField should own labels/messages. -->
    <slot name="top" />

    <input
      ref="inputEl"
      class="ccm-radio__input"
      type="radio"
      :id="computedId"
      :name="computedName"
      :value="value as any"
      :checked="isChecked"
      :disabled="disabled"
      :required="required"
      :readonly="readonly || null"
      :aria-label="computedAriaLabel"
      :aria-describedby="ariaDescribedBy || null"
      v-bind="attrs"
      @change="onChange"
    />

    <!-- Visual indicator using Material Symbols -->
    <span class="ccm-radio__icon" aria-hidden="true" />

    <!-- Default slot: optional inline content (avoid redundant label when inside ccmFormField) -->
    <slot />

    <!-- Bottom slot: reserved for composition; parent handles messages -->
    <slot name="bottom" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'
import type { PropType } from 'vue'

/**
 * Accessible radio with Material Symbols indicator and v-model support.
 *
 * Optimized for composition inside `ccmFormField`. Provide a shared `name` across
 * radios and unique `value` for each. Indicator icons come from
 * Material Symbols: `radio_button_unchecked` and `radio_button_checked`.
 *
 * @component ccmRadio
 * @category ds-form
 * @standards all-10
 *
 * @example Basic group
 * <ccmRadio name="plan" :model-value="'free'" value="'free'" />
 * <ccmRadio name="plan" :model-value="'free'" value="'pro'" />
 *
 * @example Sizes
 * <ccmRadio name="size" :model-value="'m'" value="'s'" size="s" />
 * <ccmRadio name="size" :model-value="'m'" value="'m'" size="m" />
 * <ccmRadio name="size" :model-value="'m'" value="'l'" size="l" />
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type RadioModel = string | number | boolean | null

interface RadioContent {
  label?: string
  description?: string
}

const props = defineProps({
  // Structural
  /** Optional id for input. Auto-generated when omitted. */
  id: { type: String, default: null },
  /** Shared group name. Radios with the same name form an exclusive group. */
  name: { type: String, default: null },
  /** Option value for this radio. */
  value: { type: [String, Number, Boolean] as PropType<string | number | boolean>, required: true },

  // Content
  /** Display content: label and optional description. */
  content: { type: Object as PropType<RadioContent>, default: () => ({}) },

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
  /** v-model for the radio group (string | number | boolean | null). */
  modelValue: { type: [String, Number, Boolean, null] as any, default: null },
  disabled: { type: Boolean, default: false },
  required: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false }
})

const emit = defineEmits<{
  /** Fired when the value changes. Payload is the new model value. */
  (e: 'update:modelValue', value: RadioModel): void
  /** Convenience change event with normalized state. */
  (e: 'change', payload: { checked: boolean, value: string | number | boolean, model: RadioModel }): void
}>()

const inputEl = ref<HTMLInputElement | null>(null)
const attrs = useAttrs()

const computedId = computed(() => props.id || `rad-${Math.random().toString(36).slice(2, 9)}`)
const computedName = computed(() => props.name || `radio-${computedId.value}`)

const isChecked = computed<boolean>(() => props.modelValue === props.value)

const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.content?.label) return null
  return 'radio'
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
    '--_ccm-radio-icon-size': `var(--space-${s.icon})`,
    '--_ccm-radio-gap': `var(--space-${s.gap})`,
    '--_ccm-radio-font-size': `var(--size-${s.font})`,
    '--_ccm-radio-active-color': `var(--color-${props.color})`
  }
})

function onChange(event: Event) {
  if (props.disabled || props.readonly) return
  const target = event.target as HTMLInputElement
  if (target.checked) {
    const next = props.value as RadioModel
    emit('update:modelValue', next)
    emit('change', { checked: true, value: props.value as any, model: next })
  }
}

function onWrapperClick(e: MouseEvent) {
  if (props.disabled || props.readonly) return
  const target = e.target as HTMLElement
  if (target && target.closest('input') === inputEl.value) return
  inputEl.value?.click()
}
</script>

<style scoped>
.ccm-radio {
  /* Defaults */
  --_ccm-radio-icon-size: var(--space-s);
  --_ccm-radio-gap: var(--space-2xs);
  --_ccm-radio-font-size: var(--size-0);
  --_ccm-radio-active-color: var(--color-primary);
  --_ccm-radio-inactive-color: var(--color-base-tint-30);

  display: inline-flex;
  align-items: center;
  gap: var(--_ccm-radio-gap);
  cursor: pointer;
  user-select: none;
  font-size: var(--_ccm-radio-font-size);
}

.ccm-radio[aria-disabled="true"] {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Visually hidden input */
.ccm-radio__input {
  position: absolute;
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
.ccm-radio__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--_ccm-radio-icon-size);
  block-size: var(--_ccm-radio-icon-size);
  line-height: 1;
  font-family: 'Material Symbols Outlined', sans-serif;
  font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  color: var(--_ccm-radio-inactive-color);
}

.ccm-radio__icon::before {
  content: 'radio_button_unchecked';
}

.ccm-radio[data-state='checked'] .ccm-radio__icon {
  color: var(--_ccm-radio-active-color);
}
.ccm-radio[data-state='checked'] .ccm-radio__icon::before {
  content: 'radio_button_checked';
}

/* Inline content slot styling, if used */
.ccm-radio > :deep(*) { line-height: 1.4 }

/* Focus ring on wrapper when input is focused */
.ccm-radio:has(.ccm-radio__input:focus-visible) .ccm-radio__icon {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--border-radius-2xs);
}
</style>

