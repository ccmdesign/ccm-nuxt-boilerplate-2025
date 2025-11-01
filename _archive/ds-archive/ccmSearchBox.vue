<template>
  <ccm-button-group class="ccm-search-box">
    <input type="search" v-model="searchValue" :placeholder="placeholder" />
    <ccm-button variant="primary">Search</ccm-button>
  </ccm-button-group>
</template>

<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'

/**
 * Search input with optional icon, clear, and submit button.
 *
 * Provides a controlled input via v-model, optional clear control, and
 * configurable submit button. Emits search, clear, and input lifecycle events.
 *
 * @component ccmSearchBox
 * @category molecule
 * @standards all-10
 *
 * @example Basic
 * <ccmSearchBox v-model="q" />
 *
 * @example With Submit Button
 * <ccmSearchBox v-model="q" :showSearchButton="true" searchButtonText="Go" />
 *
 * @example Compact Variant
 * <ccmSearchBox v-model="q" variant="compact" />
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Input props
  modelValue: {
    type: String,
    default: ''
  },
  
  placeholder: {
    type: String,
    default: 'Search...'
  },
  
  inputType: {
    type: String,
    default: 'text'
  },
  
  // Visual props
  size: {
    type: String,
    default: 'm',
    validator: (value) => ['s', 'm', 'l'].includes(value)
  },
  
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'compact', 'expanded'].includes(value)
  },
  
  // Feature props
  showIcon: {
    type: Boolean,
    default: true
  },
  
  showClearButton: {
    type: Boolean,
    default: true
  },
  
  showSearchButton: {
    type: Boolean,
    default: false
  },
  
  searchButtonVariant: {
    type: String,
    default: 'primary'
  },
  
  searchButtonSize: {
    type: String,
    default: 'm'
  },
  
  searchButtonText: {
    type: String,
    default: 'Search'
  },
  
  searchButtonIcon: {
    type: Boolean,
    default: false
  },
  
  searchButtonIconSize: {
    type: String,
    default: 's'
  },
  
  // Behavior props
  disabled: {
    type: Boolean,
    default: false
  },
  
  autofocus: {
    type: Boolean,
    default: false
  },
  
  // Accessibility props
  ariaLabel: {
    type: String,
    default: 'Search input'
  },
  
  iconAriaLabel: {
    type: String,
    default: 'Search'
  },
  
  clearButtonAriaLabel: {
    type: String,
    default: 'Clear search'
  },
  
  searchButtonAriaLabel: {
    type: String,
    default: 'Submit search'
  }
})

/**
 * @event update:modelValue Emits the updated input value (string)
 * @event search Fires when user submits search (payload: string)
 * @event clear Fires when input is cleared
 * @event input Fires on input events (payload: string)
 * @event focus Forwards focus event
 * @event blur Forwards blur event
 */
const emit = defineEmits([
  'update:modelValue',
  'search',
  'clear',
  'input',
  'focus',
  'blur'
])

const inputRef = ref(null)
const searchValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const searchBoxClass = computed(() => ({
  'ccm-search-box--compact': props.variant === 'compact',
  'ccm-search-box--expanded': props.variant === 'expanded',
  'ccm-search-box--with-button': props.showSearchButton,
  [`ccm-search-box--size-${props.size}`]: props.size !== 'm'
}))

// Event handlers
const handleSearch = () => {
  if (searchValue.value.trim()) {
    emit('search', searchValue.value.trim())
  }
}

const handleClear = () => {
  searchValue.value = ''
  emit('clear')
  nextTick(() => {
    inputRef.value?.focus()
  })
}

const handleInput = (event) => {
  emit('input', event.target.value)
}

const handleFocus = (event) => {
  emit('focus', event)
}

const handleBlur = (event) => {
  emit('blur', event)
}

// Auto-focus
if (props.autofocus) {
  nextTick(() => {
    inputRef.value?.focus()
  })
}
</script>

<style scoped>

</style>
