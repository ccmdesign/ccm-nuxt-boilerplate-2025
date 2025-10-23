<template>
  <section
    class="ccm-section"
    :full-width="fullWidth"
    :style="cssVars"
    >

    <div :class="['ccm-section-container', { center: fullWidth === false }]">
      <slot />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Visual props
  size: {
    type: String,
    default: 'l'
  },
  backgroundColor: {
    type: String,
    default: 'transparent'
  },

  // Behavior props
  fullWidth: {
    type: Boolean,
    default: false
  }
})

const cssVars = computed(() => ({
  '--_ccm-section-background-color': `var(--${props.backgroundColor})`,
  '--_ccm-section-padding-block': `var(--space-${props.size})`
}))
</script>

<style scoped>
.ccm-section {
  --_ccm-section-padding-block: var(--space-l);
  --_ccm-section-background-color: transparent;
}

.ccm-section { 
  padding-block: var(--_ccm-section-padding-block);
  background-color: var(--_ccm-section-background-color); 
}
</style>
