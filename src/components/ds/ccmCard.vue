<template>
  <nuxt-link
    class="ccm-card"
    :to="to"
    :aria-label="title"
    :aria-describedby="ctaId"
    :style="cssVars"
    >
    
  <slot name="image">
    <img class="ccm-card__image" v-if="image" :src="image" :alt="title" />
    <div v-else class="ccm-card__image"></div>
  </slot>

  <div class="ccm-card__text">
    <slot />
  </div>

  <span class="ccm-card__action" aria-hidden="true" :id="ctaId">
    <slot name="action">{{ action }}</slot>
  </span>
    
  </nuxt-link>
</template>

<script setup>
import { computed } from 'vue'
import { useSlugify } from '~/composables/useSlugify'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  to: {
    type: String,
    required: false
  },

  // Content props
  title: {
    type: String,
    required: false
  },
  image: {
    type: String,
    required: false
  },
  action: {
    type: String,
    default: ''
  },

  // Visual props
  size: {
    type: String,
    default: 'l'
  },
  backgroundColor: {
    type: String,
    default: 'color-primary-tint-20'
  }
})

const { slugify } = useSlugify()

const cssVars = computed(() => ({
  '--_ccm-card-padding': `var(--space-${props.size})`,
  '--_ccm-card-background-color': `var(--${props.backgroundColor})`
}))

const baseForId = computed(() => props.title || props.to || 'card')
const ctaId = computed(() => `desc-${slugify(baseForId.value)}`)
</script>

<style scoped>

.ccm-card {
  --_ccm-card-padding: var(--space-l);
  --_ccm-card-border-radius: var(--border-radius-l);
  --_ccm-card-gap: var(--space-m);
  --_ccm-card-background-color: var(--color-primary-tint-20);
  --_ccm-card-color: var(--color-primary-tint-80);
  --_ccm-card-border-width: 2px;
  --_ccm-card-border-style: solid;
}


.ccm-card {
  display: flex;
  flex-direction: column;
  border: var(--_ccm-card-border-width) var(--_ccm-card-border-style) var(--_ccm-card-color);
  overflow: hidden;
  gap: var(--_ccm-card-gap);
  text-decoration: none;
  color: var(--_ccm-card-color);
  border-radius: var(--_ccm-card-border-radius);
}

.ccm-card * {
  cursor: pointer;
}

.ccm-card__text {
  flex: 1;
  padding: 0 var(--_ccm-card-padding) var(--_ccm-card-padding);
}

.ccm-card__image {
  padding: var(--_ccm-card-padding);
  background-color: var(--_ccm-card-background-color);
  width: 100%;
  aspect-ratio: 16/9;
}

.ccm-card__action {
  padding: var(--_ccm-card-padding);
}

.ccm-card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
