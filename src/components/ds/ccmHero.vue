<template>
  <header
    class="ccm-hero"
    role="banner"
    :variant="variant"
    :hide-top="hideTop"
    :hide-bottom="hideBottom"
    :style="cssVars"
  >
    <!-- Top section with dedicated topbar slot -->
    <div class="ccm-hero__top | center">
      <!-- Dedicated topbar slot -->
      <slot name="top-bar">
        <ccm-topbar />
      </slot>

      <!-- Generic top slot for navigation, breadcrumbs, back links, etc. -->
      <slot name="top" />
    </div>

    <!-- Main content slot: heading, tagline, etc. -->
    <div class="ccm-hero__main | center">
      <slot>
        <hgroup>
          <h4 v-if="brow">{{ brow }}</h4>
          <h1 v-if="title">{{ title }}</h1>
          <h3 v-if="tagline">{{ tagline }}</h3>
        </hgroup>
      </slot>
    </div>

    <!-- Bottom slot: metadata, bylines, CTAs, etc. -->
    <div v-if="!hideBottom" class="ccm-hero__bottom | center">
      <slot name="bottom" />
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  brow: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  tagline: {
    type: String,
    default: ''
  },

  // Visual props
  backgroundColor: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'l'
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'minimal', 'full-screen'].includes(value)
  },

  // Behavior props
  hideTop: {
    type: Boolean,
    default: false
  },
  hideBottom: {
    type: Boolean,
    default: true
  }
})

const cssVars = computed(() => {
  const vars = {}

  // Background color
  if (props.backgroundColor) {
    vars['--_ccm-hero-background-color'] = `var(--${props.backgroundColor})`
  }

  // Size-based padding
  vars['--_ccm-hero-padding-block'] = `var(--space-${props.size})`

  return vars
})
</script>

<style scoped>
/* ============================================
   CSS VARIABLES - DEFAULT VALUES
   ============================================ */
.ccm-hero {
  /* Layout */
  --_ccm-hero-aspect-ratio: 16 / 7;
  --_ccm-hero-padding-block: var(--space-l);
  --_ccm-hero-gap: var(--space-xs);

  /* Colors */
  --_ccm-hero-background-color: var(--color-primary-tint-20);
  --_ccm-hero-link-color: var(--link-color);
  --_ccm-hero-link-color-visited: var(--link-color-visited);

  /* Typography */
  --_ccm-hero-heading-font-family: inherit;
  --_ccm-hero-heading-font-weight: inherit;
  --_ccm-hero-heading-margin-block: initial;
  --_ccm-hero-link-font-size: var(--step-0);
}

/* ============================================
   BASE LAYOUT
   ============================================ */
.ccm-hero {
  background-color: var(--_ccm-hero-background-color);
  aspect-ratio: var(--_ccm-hero-aspect-ratio);
  display: flex;
  flex-direction: column;
}

.ccm-hero__top {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--_ccm-hero-gap);
}

.ccm-hero__main {
  width: 100%;
  display: flex;
  padding-block: var(--_ccm-hero-padding-block);
  align-items: center;
  flex: 1;
  text-wrap: balance;
}

.ccm-hero__bottom {
  padding-bottom: var(--_ccm-hero-padding-block);
}

/* Heading typography control */
.ccm-hero h1,
.ccm-hero h3,
.ccm-hero h4 {
  font-family: var(--_ccm-hero-heading-font-family);
  font-weight: var(--_ccm-hero-heading-font-weight);
  margin-block: var(--_ccm-hero-heading-margin-block);
}

/* Generic link styling for slotted content */
.ccm-hero a {
  color: var(--_ccm-hero-link-color);
  text-decoration: none;
  font-size: var(--_ccm-hero-link-font-size);
}

.ccm-hero a:hover {
  text-decoration: underline;
}

.ccm-hero a:visited {
  color: var(--_ccm-hero-link-color-visited);
}

/* ============================================
   VARIANT: MINIMAL
   ============================================ */
.ccm-hero[variant="minimal"] {
  --_ccm-hero-aspect-ratio: auto;
}

/* ============================================
   VARIANT: FULL-SCREEN
   ============================================ */
.ccm-hero[variant="full-screen"] {
  --_ccm-hero-aspect-ratio: auto;

  min-height: 100svh;
}

/* ============================================
   CONDITIONAL DISPLAY
   ============================================ */
.ccm-hero[hide-top="true"] .ccm-hero__top {
  display: none;
}

.ccm-hero[hide-bottom="true"] .ccm-hero__bottom {
  display: none;
}
</style>