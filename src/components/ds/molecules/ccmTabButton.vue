<template>
  <button
    class="ccm-tab-button"
    :class="{ 'ccm-tab-button--active': active }"
    :aria-selected="active"
    :aria-label="ariaLabel || label"
    type="button"
    @click="$emit('click', $event)"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
/**
 * Tab button component for filter/navigation interfaces.
 *
 * A minimal button designed for tab-like selection interfaces where one option
 * is active at a time. Features a subtle underline indicator for the active state.
 *
 * @component ccmTabButton
 * @category atom
 *
 * @example Basic Usage
 * <ccmTabButton label="All" :active="true" />
 *
 * @example In a filter group
 * <div class="cluster">
 *   <ccmTabButton
 *     v-for="tab in tabs"
 *     :key="tab.value"
 *     :label="tab.label"
 *     :active="selectedTab === tab.value"
 *     @click="selectedTab = tab.value"
 *   />
 * </div>
 */

defineProps({
  /** Button text label. Falls back to slot content if not provided. */
  label: { type: String, default: '' },

  /** Whether this tab is currently active/selected. */
  active: { type: Boolean, default: false },

  /** Custom aria-label for screen readers. Falls back to label prop. */
  ariaLabel: { type: String, default: null }
})

defineEmits(['click'])
</script>

<style scoped>
.ccm-tab-button {
  /* Reset */
  appearance: none;
  background: transparent;
  border: none;
  margin: 0;
  font-size: var(--size-3);
  font-family: var(--font-family-display);
  transition: all 0.4s ease-in-out;
  color: var(--color-neutral-tint-30);
}

/* Active state */
.ccm-tab-button--active {
  transform: scale(2);
  transform-origin: center 1.75ex;
  transition: all 0.3s ease-in-out;
  color: var(--color-neutral-tint-60);
}


</style>
