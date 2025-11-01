<template>
  <component
    :is="componentTag"
    ref="rootEl"
    class="ccm-accordion"
    :variant="variant"
    :unstyled="unstyled || null"
    :data-icon="effectiveIcon"
    :data-icon-position="iconPosition"
    :style="cssVars"
    :aria-label="ariaLabel || null"
  >
    <!-- Slot: default — Provide raw <details> children. Missing name is auto-filled for grouping. -->
    <slot v-if="hasSlot" />

    <!-- Data-driven fallback -->
    <template v-else>
      <details
        v-for="(item, idx) in content"
        :key="item.id || idx"
        :name="computedGroupName"
        :open="isOpenIndex(idx)"
      >
        <summary>
          <template v-if="isString(item.summary)">{{ item.summary }}</template>
          <component v-else :is="item.summary" />
        </summary>
        <div class="ccm-accordion__panel">
          <template v-if="isString(item.content)">
            {{ item.content as string }}
          </template>
          <component v-else :is="item.content" />
        </div>
      </details>
    </template>
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, useSlots } from 'vue'
import type { PropType, VNode } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

/**
 * Layout-first accordion using native <details>/<summary>.
 *
 * - Auto-assigns a shared `name` to child <details> for exclusive-open behavior
 * - Slot-first API; `content` prop populates items when slot is empty
 * - `[unstyled]` hides icons and keeps spacing minimal
 * - Variant aliases: `primary` (borders + plus/minus), `secondary` (separators + chevrons)
 * - Material Symbols are used for icons via pseudo-elements; custom glyphs supported
 *
 * @component ccmAccordion
 * @category ds-component
 * @standards all-10
 *
 * @example Unstyled (layout-only)
 * <ccmAccordion unstyled :content="[
 *   { summary: 'Section 1', content: 'Content 1' },
 *   { summary: 'Section 2', content: 'Content 2' }
 * ]" />
 *
 * @example Primary (borders + plus/minus, first open)
 * <ccmAccordion variant="primary" :start-opened="true" :content="[
 *   { summary: 'First', content: 'A' },
 *   { summary: 'Second', content: 'B' }
 * ]" />
 *
 * @example Secondary (chevrons, open second)
 * <ccmAccordion variant="secondary" :start-opened="1" :content="[
 *   { summary: 'Alpha', content: 'One' },
 *   { summary: 'Beta', content: 'Two' }
 * ]" />
 *
 * @example Custom icons (Material Symbols names)
 * <ccmAccordion iconClosed="keyboard_arrow_right" iconOpen="expand_more" :content="[
 *   { summary: 'A', content: '...' },
 *   { summary: 'B', content: '...' }
 * ]" />
 *
 * @example Slot usage
 * <ccmAccordion>
 *   <details>
 *     <summary><h3>Slot One</h3></summary>
 *     <p>Custom HTML inside.</p>
 *   </details>
 *   <details>
 *     <summary><h3>Slot Two</h3></summary>
 *     <p>Another panel.</p>
 *   </details>
 * </ccmAccordion>
 */

type AccordionRenderable = string | VNode | any

interface AccordionItem {
  id?: string
  summary: AccordionRenderable
  content: AccordionRenderable
  open?: boolean
}

const props = defineProps({
  // Structural / Data
  /** Data-driven items when slot is empty. Provides summary/content and optional open state. */
  content: {
    type: Array as PropType<AccordionItem[]>,
    default: () => []
  },
  /** Shared group name for native exclusive-open via details[name]. Auto when omitted. */
  name: { type: String, default: null },
  /** Accessible label for the accordion container. */
  ariaLabel: { type: String, default: null },

  // Visual
  /** Hides icons and keeps minimal spacing; layout-only mode. */
  unstyled: { type: Boolean, default: false },
  variant: {
    type: String as PropType<'primary' | 'secondary'>,
    default: 'secondary'
  },
  size: {
    type: String as PropType<'s' | 'm' | 'l' | 'xl'>,
    default: 'm'
  },
  /** Semantic text/icon color token key (e.g., color-base, color-primary). */
  color: { type: String, default: 'color-base' },
  /** Background token for container/panels. */
  backgroundColor: { type: String, default: 'transparent' },
  /** Outer border width (e.g., 1px). */
  borderWidth: { type: [String, Number], default: 0 },
  /** Outer border color token. */
  borderColor: { type: String, default: 'color-base-tint-85' },
  /** Separator width between details. */
  separatorWidth: { type: [String, Number], default: '1px' },
  /** Separator color token. */
  separatorColor: { type: String, default: 'color-base-tint-85' },

  // Icons
  /** Icon preset: chevron | plus-minus | none. Overridden by custom icon props. */
  icon: {
    type: String as PropType<'chevron' | 'plus-minus' | 'none'>,
    default: undefined
  },
  /** Closed-state Material Symbols glyph name (e.g., "keyboard_arrow_right"). */
  iconClosed: { type: String, default: null },
  /** Open-state Material Symbols glyph name (e.g., "expand_more"). */
  iconOpen: { type: String, default: null },
  iconPosition: {
    type: String as PropType<'start' | 'end'>,
    default: 'start'
  },

  // Behavior
  /** Initial open control: true → first; number N → index; false → honor per-item open. */
  startOpened: {
    type: [Boolean, Number] as PropType<boolean | number>,
    default: false
  }
})

const slots = useSlots()
const rootEl = ref<HTMLElement | null>(null)

const hasSlot = computed(() => !!slots.default && slots.default().length > 0)

const componentTag = computed(() => (props.ariaLabel ? 'section' : 'div'))

function hashString(input: string): string {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (h << 5) - h + input.charCodeAt(i)
  return 'acc-' + Math.abs(h >>> 0).toString(16)
}

const computedGroupName = computed(() => {
  if (props.name) return props.name
  if (!hasSlot.value) return hashString(JSON.stringify(props.content || []))
  // For slotted content we assign onMounted; return empty to avoid SSR attr
  return ''
})

const openIndex = computed<number | null>(() => {
  if (props.startOpened === true) return 0
  if (typeof props.startOpened === 'number') return props.startOpened
  return null
})

const effectiveIcon = computed(() => {
  if (props.unstyled) return 'none'
  if (props.iconClosed || props.iconOpen) return 'custom'
  if (props.icon) return props.icon
  return props.variant === 'primary' ? 'plus-minus' : 'chevron'
})

const sizeToSpace: Record<'s' | 'm' | 'l' | 'xl', string> = {
  s: 'xs',
  m: 's',
  l: 'm',
  xl: 'l'
}

function toPx(value: string | number): string {
  if (typeof value === 'number') return `${value}px`
  return value
}

const cssVars = computed(() => ({
  '--_ccm-accordion-gap': `var(--space-${sizeToSpace[props.size]})`,
  '--_ccm-accordion-summary-padding-block': `var(--space-${sizeToSpace[props.size]})`,
  '--_ccm-accordion-summary-padding-inline': `var(--space-${sizeToSpace[props.size]})`,
  '--_ccm-accordion-color': `var(--${props.color})`,
  '--_ccm-accordion-background-color': `var(--${props.backgroundColor})`,
  '--_ccm-accordion-border-width': toPx(props.borderWidth as any),
  '--_ccm-accordion-border-color': `var(--${props.borderColor})`,
  '--_ccm-accordion-separator-width': toPx(props.separatorWidth as any),
  '--_ccm-accordion-separator-color': `var(--${props.separatorColor})`,
  '--_ccm-accordion-icon-size': `var(--space-${sizeToSpace[props.size]})`,
  '--_ccm-accordion-icon-gap': `var(--space-${sizeToSpace[props.size]})`,
  ...(props.iconClosed
    ? { '--_ccm-accordion-icon-closed': `"${props.iconClosed}"` }
    : {}),
  ...(props.iconOpen
    ? { '--_ccm-accordion-icon-open': `"${props.iconOpen}"` }
    : {})
}))

function isString(v: any): v is string {
  return typeof v === 'string'
}

function isOpenIndex(idx: number): boolean {
  const oi = openIndex.value
  if (oi == null) return !!(props.content[idx] && props.content[idx].open)
  return oi === idx
}

onMounted(() => {
  const el = rootEl.value
  if (!el) return

  // Only needed for slotted children
  if (hasSlot.value) {
    const details: HTMLDetailsElement[] = []
    const children = (el.children || []) as unknown as HTMLCollection
    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement
      if (child && child.tagName && child.tagName.toLowerCase() === 'details') {
        details.push(child as HTMLDetailsElement)
      }
    }

    // Assign shared name to any missing
    const groupName = props.name || hashString(String(details.length))
    details.forEach(d => {
      if (!d.hasAttribute('name')) d.setAttribute('name', groupName)
    })

    // startOpened normalization
    const oi = openIndex.value
    if (oi != null && oi >= 0 && oi < details.length) {
      details.forEach((d, i) => {
        d.open = i === oi
      })
    } else if (props.startOpened === true && details.length > 0) {
      details.forEach((d, i) => {
        d.open = i === 0
      })
    }
  }
})
</script>

<style scoped>

.ccm-accordion {
  display: block;
}

.ccm-accordion {
  /* Defaults */
  --_ccm-accordion-gap: var(--space-xs);
  --_ccm-accordion-summary-padding-block: var(--space-2xs);
  --_ccm-accordion-summary-padding-inline: var(--space-s);
  --_ccm-accordion-color: currentColor;
  --_ccm-accordion-background-color: transparent;
  --_ccm-accordion-border-width: 0;
  --_ccm-accordion-border-color: transparent;
  --_ccm-accordion-separator-width: 1px;
  --_ccm-accordion-separator-color: color-mix(in oklab, currentColor 10%, transparent);
  --_ccm-accordion-icon-size: var(--space-s);
  --_ccm-accordion-icon-gap: var(--space-s);
}

.ccm-accordion > details {
  color: var(--_ccm-accordion-color);
  background-color: var(--_ccm-accordion-background-color);  
  border-top: var(--_ccm-accordion-border-width) solid var(--_ccm-accordion-border-color);
  border-bottom: var(--_ccm-accordion-separator-width) solid var(--_ccm-accordion-separator-color);
  border-right: var(--_ccm-accordion-border-width) solid var(--_ccm-accordion-border-color);
  border-left: var(--_ccm-accordion-border-width) solid var(--_ccm-accordion-border-color);

  &:last-child { border-bottom: 0; }
}

.ccm-accordion > details {
  padding-block: var(--_ccm-accordion-summary-padding-block);
  padding-inline: var(--_ccm-accordion-summary-padding-inline);
  list-style: none;
  cursor: pointer;
}

.ccm-accordion > details > summary {
  padding-block: var(--_ccm-accordion-summary-padding-block);
  list-style: none;
  cursor: pointer;
}

/* Remove UA markers when we manage icons */
.ccm-accordion:not([unstyled]):not([data-icon='none']) > details > summary::-webkit-details-marker { display: none; }
.ccm-accordion:not([unstyled]):not([data-icon='none']) > details > summary::marker { content: '' }

/* Pseudo icon base (Material Symbols) */
.ccm-accordion:not([unstyled]):not([data-icon='none'])[data-icon-position='start'] > details > summary::before,
.ccm-accordion:not([unstyled]):not([data-icon='none'])[data-icon-position='end'] > details > summary::after {
  display: inline-block;
  inline-size: var(--_ccm-accordion-icon-size);
  block-size: var(--_ccm-accordion-icon-size);
  margin-inline-end: var(--_ccm-accordion-icon-gap);
  vertical-align: middle;
  font-family: var(--_ccm-accordion-icon-font, 'Material Symbols Outlined');
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  line-height: 1;
  text-rendering: optimizeLegibility;
}

/* Variant aliases */
.ccm-accordion[variant='primary'] > details {
  --_ccm-accordion-border-width: 2px;
  --_ccm-accordion-separator-width: 2px;
  --_ccm-accordion-border-color: var(--color-primary);
  --_ccm-accordion-separator-color: var(--color-primary);
}

.ccm-accordion[variant='secondary'] > details {
  --_ccm-accordion-border-width: 1px;
  --_ccm-accordion-separator-width: 1px;
  --_ccm-accordion-border-color: none;
  --_ccm-accordion-separator-color: var(--color-primary-tint-20);
}

/* Unstyled: hide icons and icon gaps */
.ccm-accordion[unstyled] {
  --_ccm-accordion-icon-size: 0px;
  --_ccm-accordion-icon-gap: 0px;
}

.ccm-accordion__panel {
  padding-inline: calc(var(--_ccm-accordion-summary-padding-inline) *2);
  padding-block-end: var(--_ccm-accordion-summary-padding-block);
}


/* Remove extra gap when icon at end */
.ccm-accordion:not([unstyled]):not([data-icon='none'])[data-icon-position='end'] > details > summary::before { display: none }
.ccm-accordion:not([unstyled]):not([data-icon='none'])[data-icon-position='end'] > details > summary::after { margin-inline-start: var(--_ccm-accordion-icon-gap); margin-inline-end: 0 }

/* Custom Material icon names (from props) */
.ccm-accordion:not([unstyled])[data-icon='custom'] > details > summary::before,
.ccm-accordion:not([unstyled])[data-icon='custom'][data-icon-position='end'] > details > summary::after {
  content: var(--_ccm-accordion-icon-closed);
}
.ccm-accordion:not([unstyled])[data-icon='custom'] > details[open] > summary::before,
.ccm-accordion:not([unstyled])[data-icon='custom'][data-icon-position='end'] > details[open] > summary::after {
  content: var(--_ccm-accordion-icon-open);
}

/* Preset: chevron using Material Symbols */
.ccm-accordion:not([unstyled])[data-icon='chevron'] > details > summary::before,
.ccm-accordion:not([unstyled])[data-icon='chevron'][data-icon-position='end'] > details > summary::after {
  content: 'chevron_right';
}
.ccm-accordion:not([unstyled])[data-icon='chevron'] > details[open] > summary::before,
.ccm-accordion:not([unstyled])[data-icon='chevron'][data-icon-position='end'] > details[open] > summary::after {
  content: 'expand_more';
}

/* Preset: plus-minus (hide vertical bar when open) */
/* Preset: plus-minus using Material Symbols */
.ccm-accordion:not([unstyled])[data-icon='plus-minus'] > details > summary::before,
.ccm-accordion:not([unstyled])[data-icon='plus-minus'][data-icon-position='end'] > details > summary::after {
  content: 'add';
}
.ccm-accordion:not([unstyled])[data-icon='plus-minus'] > details[open] > summary::before,
.ccm-accordion:not([unstyled])[data-icon='plus-minus'][data-icon-position='end'] > details[open] > summary::after {
  content: 'remove';
}
</style>

