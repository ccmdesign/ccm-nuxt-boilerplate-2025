<template>
  <component
    :is="componentTag"
    class="ccm-breadcrumb"
    :variant="variant"
    :style="cssVars"
    :aria-label="ariaLabel || 'Breadcrumbs'"
    role="navigation"
  >
    <ol class="ccm-breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="ccm-breadcrumb__item"
      >
        <template v-if="index < items.length - 1">
          <ccmButton
            variant="link"
            :size="size"
            :to="item.to"
            :href="item.href"
            :aria-label="item.ariaLabel || item.label"
            :style="{ '--_ccm-button-padding-inline': `var(--space-${itemPaddingInline})` }"
          >
            {{ item.label }}
          </ccmButton>

          <span class="ccm-breadcrumb__separator" aria-hidden="true">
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
import ccmButton from '~/components/ds/ccmButton.vue'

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
  white-space: nowrap;
}

.ccm-breadcrumb[variant='wrap'] {
  white-space: normal;
}

.ccm-breadcrumb__list {
  display: flex;
  align-items: center;
  gap: var(--_ccm-breadcrumb-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ccm-breadcrumb__item {
  display: inline-flex;
  align-items: center;
}

.ccm-breadcrumb__separator {
  display: inline-flex;
  align-items: center;
  color: var(--_ccm-breadcrumb-separator-color);
  margin-inline: var(--_ccm-breadcrumb-gap);
}

.ccm-breadcrumb__current {
  color: currentColor;
}
</style>


