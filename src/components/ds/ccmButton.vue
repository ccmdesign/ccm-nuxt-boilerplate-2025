<template>
  <component
    :is="componentTag"
    v-bind="componentProps"
    class="ccm-button"
    :style="cssVars"
    :aria-label="computedAriaLabel"
    :aria-pressed="computedAriaPressed"
    :aria-expanded="computedAriaExpanded"
    :aria-disabled="disabled || null"
    :variant="variant"
    :color="color"
    :size="size"
  >
    <slot>{{ label }}</slot>
  </component>
</template>

<script setup>
import { computed, resolveComponent } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  is: { type: String, default: 'button' },
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },

  // Content props
  label: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  color: { type: String, default: 'base' },
  backgroundColor: { type: String, default: 'transparent' },
  variant: { type: String, default: 'primary' },

  // Accessibility props
  ariaLabel: { type: String, default: null },
  isPressed: { type: Boolean, default: null },
  isExpanded: { type: Boolean, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})

const componentTag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return props.is
})

const componentProps = computed(() => {
  if (props.to) {
    return { to: props.to }
  }

  if (props.href) {
    return { href: props.href }
  }

  // button or custom element
  return { disabled: props.disabled }
})

const cssVars = computed(() => {
  const vars = {}

  // Only override background-color if explicitly provided and not 'transparent'
  if (props.backgroundColor && props.backgroundColor !== 'transparent') {
    vars['--_ccm-button-background-color'] = `var(--${props.backgroundColor})`
  }

  return vars
})

// Resolve the final URL (href or to)
const router = useRouter()
const resolvedHref = computed(() => {
  if (props.href) return props.href
  if (props.to) {
    if (typeof props.to === 'string') return props.to
    try {
      return router.resolve(props.to).href
    } catch {
      return null
    }
  }
  return null
})

function humanizeUrl(url) {
  try {
    const u = new URL(url, 'http://example.local')
    const path = u.pathname || ''
    const last = path.split('/').filter(Boolean).pop() || u.hostname || ''
    const text = decodeURIComponent((last || '').replace(/[-_]+/g, ' ').trim())
    if (!text) return 'link'
    return text.charAt(0).toUpperCase() + text.slice(1)
  } catch {
    const fallback = decodeURIComponent((url || '').replace(/[-_]+/g, ' ').trim())
    return fallback ? fallback.charAt(0).toUpperCase() + fallback.slice(1) : 'link'
  }
}

// Accessibility fallbacks
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  const url = resolvedHref.value
  return url ? `Go to ${humanizeUrl(url)}` : null
})

const computedAriaPressed = computed(() => {
  // Only set when explicitly provided; otherwise omit attribute
  return props.isPressed === null ? null : props.isPressed
})

const computedAriaExpanded = computed(() => {
  // Only set when explicitly provided; otherwise omit attribute
  return props.isExpanded === null ? null : props.isExpanded
})
</script>

<style scoped>
.ccm-button {
  /* Structure */
  display: inline-block;
  zoom: 1;
  line-height: 1;
  white-space: nowrap;
  vertical-align: middle;
  text-align: center;
  cursor: pointer;
  -webkit-user-drag: none;
  user-select: none;
  box-sizing: border-box;
  text-decoration: none;
  align-self: self-start;
  justify-self: flex-start;
  border: var(--_ccm-button-border-width) var(--_ccm-button-border-style) var(--_ccm-button-border-color);
  cursor: pointer;
}

.ccm-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.ccm-button[disabled],
.ccm-button[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.ccm-button {
  --_ccm-button-border-width: 2px;
  --_ccm-button-border-style: solid;
  --_ccm-button-border-color: transparent;
  --_ccm-button-border-radius: 8px;
  --_ccm-button-font-family: var(--font-family-base);
  --_ccm-button-font-weight: var(--font-weight-bold);
  --_ccm-button-font-size: 100%;
  --_ccm-button-color: var(--_ccm-button-color);
  --_ccm-button-background-color: var(--_ccm-button-background-color);

  color: var(--_ccm-button-color);
  background-color: var(--_ccm-button-background-color);
  padding-block-start: var(--_ccm-button-padding-block-start);
  padding-block-end: var(--_ccm-button-padding-block-end);
  padding-inline: var(--_ccm-button-padding-inline);
  border-radius: var(--_ccm-button-border-radius, 8px);
  font-family: var(--_ccm-button-font-family);
  font-weight: var(--_ccm-button-font-weight);
  font-size: var(--_ccm-button-font-size, 100%);
  border-width: var(--_ccm-button-border-width);
  border-style: var(--_ccm-button-border-style);
  border-color: var(--_ccm-button-border-color);

  transition: all 0.2s ease-in-out;
}

.ccm-button:hover {
  background-color: color-mix(in srgb, var(--_ccm-button-color) 90%, black 10%);
  color: var(--_ccm-button-color);
  border-color: transparent;
  transform: scale(1.05);
}

/* Button size */
.ccm-button[size='s'] {
  --_ccm-button-font-size: var(--size--1);
  --_ccm-button-padding-block-start: calc(var(--space-3xs) - 1px);
  --_ccm-button-padding-block-end: calc(var(--space-3xs) + 1px);
  --_ccm-button-padding-inline: var(--space-2xs);
}

.ccm-button[size='m'],
.ccm-button {
  --_ccm-button-font-size: var(--size-0);
  --_ccm-button-padding-block-start: calc(var(--space-xs) - 1px);
  --_ccm-button-padding-block-end: calc(var(--space-xs) + 1px);
  --_ccm-button-padding-inline: var(--space-s);
}

.ccm-button[size='l'] {
  --_ccm-button-font-size: var(--size-1);
  --_ccm-button-padding-block-start: calc(var(--space-s) - 2px);
  --_ccm-button-padding-block-end: calc(var(--space-s) + 2px);
  --_ccm-button-padding-inline: var(--space-m);
}

.ccm-button[size='xl'] {
  --_ccm-button-font-size: var(--size-2);
  --_ccm-button-padding-block-start: calc(var(--space-m) - 3px);
  --_ccm-button-padding-block-end: calc(var(--space-m) + 3px);
  --_ccm-button-padding-inline: var(--space-l);
}

/* Variants */
.ccm-button[variant='primary'] {
  --_ccm-button-background-color: var(--_ccm-button-color);
  color: var(--color-white);
  border-color: var(--_ccm-button-border-color);
}

.ccm-button[data-variant='secondary'],
.ccm-button[variant='secondary'] {
  background-color: transparent;
  color: var(--_ccm-button-color);
  border-color: currentColor;
}

.ccm-button[variant='ghost'],
.ccm-button[variant='link'] {
  background-color: transparent;
  color: var(--_ccm-button-color);
  border-color: transparent;
}

.ccm-button[variant='ghost']:hover,
.ccm-button[variant='link']:hover {
  text-decoration: underline;
}

/* .ccm-button[variant='ghost']:hover,
.ccm-button[variant='link']:hover {
  background-color: color-mix(in srgb, var(--_ccm-button-color) 10%, transparent);
  color: var(--_ccm-button-color);
  border-color: transparent;
} */

.ccm-button[variant='unstyled'] { all: unset; }

.ccm-button[color='primary'] {
  --_ccm-button-color: var(--color-primary);
}
.ccm-button[color='secondary'] {
  --_ccm-button-color: var(--color-secondary);
}
.ccm-button[color='base'] {
  --_ccm-button-color: var(--color-base);
}
.ccm-button[color='accent'] {
  --_ccm-button-color: var(--color-accent);
}
.ccm-button[color='white'] {
  --_ccm-button-color: var(--color-white);
}
.ccm-button[color='success'] {
  --_ccm-button-color: var(--color-success);
}
.ccm-button[color='fail'] {
  --_ccm-button-color: var(--color-fail);
}
.ccm-button[color='warning'] {
  --_ccm-button-color: var(--color-warning);
}
.ccm-button[color='info'] {
  --_ccm-button-color: var(--color-info);
}


/* 
Colors (tokens)
- primary
- secondary
- tertiary
- accent
- white
- success
- fail
- warning
- info

Variants
- primary
- secondary
- link/ghost
- unstyled

Sizes (tokens)
- s
- m
- l
- xl

Icon 
- composability via main slot.
- treatment via :has()


*/
</style>