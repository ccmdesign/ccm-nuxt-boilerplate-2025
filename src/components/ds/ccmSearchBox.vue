<template>
  <div class="ccm-search-box" :class="searchBoxClass">
    <div class="ccm-search-box__input-wrapper">
      <ccmIcon 
        v-if="showIcon"
        name="search"
        class="ccm-search-box__icon"
        :aria-label="iconAriaLabel"
      />
      
      <input
        ref="inputRef"
        v-model="searchValue"
        :type="inputType"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-label="ariaLabel"
        class="ccm-search-box__input"
        @keyup.enter="handleSearch"
        @keyup.esc="handleClear"
        @input="handleInput"
      />
      
      <ccmButton
        v-if="showClearButton && searchValue"
        variant="ghost"
        size="s"
        class="ccm-search-box__clear-button"
        :aria-label="clearButtonAriaLabel"
        @click="handleClear"
      >
        <ccmIcon name="close" size="s" />
      </ccmButton>
    </div>
    
    <ccmButton
      v-if="showSearchButton"
      :variant="searchButtonVariant"
      :size="searchButtonSize"
      :disabled="disabled || !searchValue"
      class="ccm-search-box__search-button"
      :aria-label="searchButtonAriaLabel"
      @click="handleSearch"
    >
      <ccmIcon v-if="searchButtonIcon" name="search" :size="searchButtonIconSize" />
      {{ searchButtonText }}
    </ccmButton>
  </div>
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
.ccm-search-box {
  --_ccm-search-box-gap: var(--space-s);
  --_ccm-search-box-border-radius: var(--radius-m);
  --_ccm-search-box-border-color: var(--color-base-tint-70);
  --_ccm-search-box-background-color: var(--color-base-tint-98);
  --_ccm-search-box-focus-border-color: var(--color-primary);
  
  display: flex;
  align-items: center;
  gap: var(--_ccm-search-box-gap);
}

.ccm-search-box__input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
}

.ccm-search-box__input {
  width: 100%;
  padding: var(--space-s) var(--space-m);
  border: 1px solid var(--_ccm-search-box-border-color);
  border-radius: var(--_ccm-search-box-border-radius);
  background: var(--_ccm-search-box-background-color);
  font-size: var(--size-0);
  line-height: 1.5;
  color: var(--color-base-shade-20);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.ccm-search-box__input:focus {
  outline: none;
  border-color: var(--_ccm-search-box-focus-border-color);
  box-shadow: 0 0 0 2px var(--color-primary-alpha-20);
}

.ccm-search-box__input::placeholder {
  color: var(--color-base-tint-50);
}

.ccm-search-box__input:disabled {
  background: var(--color-base-tint-95);
  color: var(--color-base-tint-40);
  cursor: not-allowed;
}

.ccm-search-box__icon {
  position: absolute;
  left: var(--space-s);
  color: var(--color-base-tint-50);
  pointer-events: none;
}

.ccm-search-box__input:has(+ .ccm-search-box__clear-button) {
  padding-right: calc(var(--space-m) + var(--size-2) + var(--space-xs));
}

.ccm-search-box__clear-button {
  position: absolute;
  right: var(--space-xs);
  color: var(--color-base-tint-50);
}

.ccm-search-box--compact .ccm-search-box__input {
  padding: var(--space-xs) var(--space-s);
}

.ccm-search-box--expanded {
  flex-direction: column;
  align-items: stretch;
}

.ccm-search-box--expanded .ccm-search-box__search-button {
  width: 100%;
}

.ccm-search-box--size-s .ccm-search-box__input {
  padding: var(--space-xs) var(--space-s);
  font-size: var(--size--1);
}

.ccm-search-box--size-l .ccm-search-box__input {
  padding: var(--space-m) var(--space-l);
  font-size: var(--size-1);
}

.ccm-search-box--with-icon .ccm-search-box__input {
  padding-left: calc(var(--space-s) + var(--size-2) + var(--space-xs));
}

.ccm-search-box--with-button .ccm-search-box__input-wrapper {
  max-width: 400px;
}

@media (max-width: 768px) {
  .ccm-search-box--with-button .ccm-search-box__input-wrapper {
    max-width: none;
  }
  
  .ccm-search-box {
    flex-direction: column;
  }
  
  .ccm-search-box__search-button {
    width: 100%;
  }
}
</style>
