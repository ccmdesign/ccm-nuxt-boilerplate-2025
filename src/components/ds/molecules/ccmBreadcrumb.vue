<template>
  <component
    :is="componentTag"
    class="ccm-breadcrumb"
    :variant="variant"
    :style="cssVars"
    :aria-label="ariaLabel || 'Breadcrumbs'"
    role="navigation"
  >
    <ol class="cluster">
      <li v-for="(item, index) in items" :key="index">
        <template v-if="index < items.length - 1">
          <nuxt-link
            :to="item.to"
            :aria-label="item.ariaLabel || item.label"
          >
            {{ item.label }}
          </nuxt-link>

          <span aria-hidden="true">
            <!-- Slot: separator — Separator between items. Use chevron/slash via prop or provide custom content. -->
            <slot name="separator">
              <span v-if="separator === 'chevron'" class="icon">{{ iconName }}</span>
              <span v-else-if="separator === 'slash'">/</span>
            </slot>
          </span>

        </template>

        <template v-else>
          <span class="ccm-breadcrumb__current" aria-current="page">
            {{ item.label }}
          </span>
        </template>
      </li>
    </ol>
  </component>
  
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import ccmButton from '~/components/ds/molecules/ccmButton.vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

/**
 * Breadcrumb navigation showing current page location in site hierarchy.
 *
 * Uses an ordered list inside a navigation landmark, with separators hidden
 * from screen readers. Links are rendered with ccmButton[variant="link"].
 * Optionally injects JSON-LD (schema.org BreadcrumbList) for SEO.
 *
 * @component ccmBreadcrumb
 * @category navigation
 * @standards all-10
 *
 * @example Basic
 * <ccmBreadcrumb :items="[
 *   { label: 'Home', to: '/' },
 *   { label: 'Docs', to: '/docs' },
 *   { label: 'Components' }
 * ]" />
 *
 * @example Custom Separator
 * <ccmBreadcrumb
 *   separator="custom"
 *   :items="[
 *     { label: 'Home', to: '/' },
 *     { label: 'Library', to: '/library' },
 *     { label: 'Breadcrumb' }
 *   ]"
 * >
 *   <template #separator>
 *     <span class="icon">arrow_right_alt</span>
 *   </template>
 * </ccmBreadcrumb>
 */

interface BreadcrumbItem {
  label: string
  to?: string | RouteLocationRaw
  href?: string
  ariaLabel?: string
}

const props = defineProps({
  // Structural
  /** Root element tag (navigation landmark recommended). */
  is: { type: String, default: 'nav' },

  // Content
  /** Ordered list of breadcrumb items. Last item is treated as current page. */
  items: { type: Array as PropType<BreadcrumbItem[]>, default: () => [] },

  // Visual
  /** Control link size; forwarded to ccmButton. */
  size: { type: String as PropType<'s' | 'm'>, default: 's' },
  /** Visual variant: default (no wrap) or wrap (allow line wrap). */
  variant: { type: String as PropType<'default' | 'wrap'>, default: 'default' },
  /** Separator style: chevron, slash, or custom via #separator slot. */
  separator: { type: String as PropType<'chevron' | 'slash' | 'custom'>, default: 'chevron' },
  /** Icon name for chevron separator, used with .icon utility. */
  iconName: { type: String, default: 'chevron_right' },
  /** Inline padding for link items (space token key). */
  itemPaddingInline: { type: String, default: '2xs' },

  // Accessibility
  /** Aria-label for the nav landmark. */
  ariaLabel: { type: String, default: 'Breadcrumbs' },

  // Behavior/SEO
  /** Include schema.org JSON-LD BreadcrumbList in document head. */
  includeJsonLd: { type: Boolean, default: true },
  /** Absolute base URL for JSON-LD items (e.g., https://example.com). */
  baseUrl: { type: String as PropType<string | null>, default: null }
})

const componentTag = computed(() => props.is || 'nav')

const cssVars = computed(() => ({
  '--_ccm-breadcrumb-gap': `var(--space-${props.size === 's' ? '2xs' : 'xs'})`,
  '--_ccm-breadcrumb-separator-color': 'var(--color-base-tint-40)',
  '--_ccm-breadcrumb-item-padding-inline': `var(--space-${props.itemPaddingInline})`
}))

const absoluteUrl = (it: BreadcrumbItem): string | undefined => {
  const raw = typeof it.href === 'string' ? it.href : typeof it.to === 'string' ? it.to : undefined
  if (!raw) return undefined
  if (/^https?:\/\//.test(raw)) return raw
  if (props.baseUrl) {
    try {
      const base = props.baseUrl.endsWith('/') ? props.baseUrl.slice(0, -1) : props.baseUrl
      const path = raw.startsWith('/') ? raw : `/${raw}`
      return `${base}${path}`
    } catch {
      return raw
    }
  }
  return raw
}

const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: props.items.map((it, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: it.label,
    item: absoluteUrl(it)
  }))
}))

// Inject JSON-LD into head reactively (unconditional composable call)
useHead(() => ({
  script: props.includeJsonLd
    ? [
        {
          key: 'ccm-breadcrumb-jsonld',
          type: 'application/ld+json',
          children: JSON.stringify(jsonLd.value)
        }
      ]
    : []
}))
</script>

<style scoped>
.ccm-breadcrumb {
  display: block;
  color: var(--color-primary);
  padding-top: var(--space-2xs);
}

.cluster { 
  --_cluster-space: 0; 
  align-items: baseline !important;
}

.icon {
  vertical-align: middle;
  opacity: 0.5;
  transform: translateY(-2px);
}


li > a {
  text-decoration: none;
  &:hover { text-decoration: underline; }
  &:visited { color: var(--color-primary); }
}

.ccm-breadcrumb__current {
  font-weight: var(--font-weight-bold);
}
</style>


