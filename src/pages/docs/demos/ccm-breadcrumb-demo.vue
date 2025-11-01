<script setup lang="ts">
import { computed } from 'vue'

import ccmBreadcrumb from '~/components/ds/ccmBreadcrumb.vue'
import ccmSection from '~/components/ds/ccmSection.vue'

definePageMeta({
  layout: 'default',
  hero: {
    brow: 'Component demos',
    title: 'Breadcrumb demos',
    tagline: 'Interactive coverage of the component API',
    size: 'l'
  }
})

interface DemoBreadcrumbItem {
  label: string
  to?: string
  href?: string
  ariaLabel?: string
}

const defaultTrail: DemoBreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Docs', to: '/docs' },
  { label: 'Breadcrumb' }
]

const mixedTrail: DemoBreadcrumbItem[] = [
  { label: 'Store', to: '/store' },
  { label: 'Footwear', to: '/store/footwear', ariaLabel: 'Footwear category' },
  { label: 'Trail Runners', href: 'https://example.com/trail-runners' }
]

const wrapTrail: DemoBreadcrumbItem[] = [
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Service agreements', to: '/enterprise/sla' },
  { label: 'Region-specific compliance for global operations' }
]

const customSeparatorTrail: DemoBreadcrumbItem[] = [
  { label: 'Marketing', to: '/marketing' },
  { label: 'Campaigns', to: '/marketing/campaigns' },
  { label: 'Winter launch assets' }
]

const accessibilityTrail: DemoBreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Account', to: '/account', ariaLabel: 'Account dashboard' },
  { label: 'Billing preferences' }
]

const seoBaseUrl = 'https://ccm.design'

const seoTrail: DemoBreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Docs', to: '/docs' },
  { label: 'Components', to: '/docs/components' },
  { label: 'Breadcrumb' }
]

const resolveSeoUrl = (item: DemoBreadcrumbItem): string | undefined => {
  const raw = typeof item.href === 'string' ? item.href : typeof item.to === 'string' ? item.to : undefined
  if (!raw) return undefined
  if (/^https?:\/\//.test(raw)) return raw
  const base = seoBaseUrl.endsWith('/') ? seoBaseUrl.slice(0, -1) : seoBaseUrl
  const path = raw.startsWith('/') ? raw : `/${raw}`
  return `${base}${path}`
}

const seoJson = computed(() =>
  JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: seoTrail.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: resolveSeoUrl(item)
      }))
    },
    null,
    2
  )
)
</script>

<template>
  <div class="stack" data-space="l">
    <ccmSection size="l">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Default usage</h2>
          <p>Ordered navigation landmark with automatic current page text label.</p>
        </div>

        <ccmBreadcrumb :items="defaultTrail" />
      </div>
    </ccmSection>

    <ccmSection size="l" background-color="color-surface-subtle">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Root element</h2>
          <p>Switch the wrapper tag via <code>is</code> while keeping ordered list semantics.</p>
        </div>

        <div class="stack" data-space="2xs">
          <div class="stack" data-space="4xs">
            <strong>nav (default landmark)</strong>
            <ccmBreadcrumb :items="defaultTrail" />
          </div>

          <div class="stack" data-space="4xs">
            <strong>div (embedded inside an existing nav)</strong>
            <ccmBreadcrumb is="div" :items="defaultTrail" />
          </div>
        </div>
      </div>
    </ccmSection>

    <ccmSection size="l">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Item content</h2>
          <p>Combine <code>to</code>, <code>href</code>, and per-link <code>ariaLabel</code>.</p>
        </div>

        <ccmBreadcrumb :items="mixedTrail" />
      </div>
    </ccmSection>

    <ccmSection size="l" background-color="color-surface-subtle">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Visual controls</h2>
          <p><code>size</code>, <code>variant</code>, and <code>itemPaddingInline</code> map to spacing tokens.</p>
        </div>

        <div class="stack" data-space="2xs">
          <strong>Size</strong>
          <div class="stack" data-space="3xs">
            <ccmBreadcrumb size="s" :items="defaultTrail" />
            <ccmBreadcrumb size="m" item-padding-inline="s" :items="defaultTrail" />
          </div>
        </div>

        <div class="stack" data-space="2xs">
          <strong>Wrap variant</strong>
          <ccmBreadcrumb variant="wrap" :items="wrapTrail" />
        </div>
      </div>
    </ccmSection>

    <ccmSection size="l">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Separators</h2>
          <p>Pick built-in separators or swap in the <code>#separator</code> slot.</p>
        </div>

        <div class="stack" data-space="2xs">
          <strong>Chevron with custom icon</strong>
          <ccmBreadcrumb :items="defaultTrail" separator="chevron" icon-name="navigate_next" />
        </div>

        <div class="stack" data-space="2xs">
          <strong>Slash</strong>
          <ccmBreadcrumb :items="defaultTrail" separator="slash" />
        </div>

        <div class="stack" data-space="2xs">
          <strong>Custom slot</strong>
          <ccmBreadcrumb :items="customSeparatorTrail" separator="custom">
            <template #separator>
              <span aria-hidden="true">|</span>
            </template>
          </ccmBreadcrumb>
        </div>
      </div>
    </ccmSection>

    <ccmSection size="l" background-color="color-surface-subtle">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Accessibility</h2>
          <p>Override landmark labels and use item-level <code>ariaLabel</code> when needed.</p>
        </div>

        <ccmBreadcrumb :items="accessibilityTrail" aria-label="Account management trail" />
      </div>
    </ccmSection>

    <ccmSection size="l">
      <div class="stack" data-space="m">
        <div class="stack" data-space="3xs">
          <h2>Behavior &amp; SEO</h2>
          <p>Emit schema.org JSON-LD with <code>includeJsonLd</code> and canonical URLs via <code>baseUrl</code>.</p>
        </div>

        <div class="stack" data-space="4xs">
          <strong>JSON-LD enabled</strong>
          <ccmBreadcrumb :items="seoTrail" :include-json-ld="true" :base-url="seoBaseUrl" />
        </div>

        <div class="stack" data-space="4xs">
          <strong>JSON-LD disabled</strong>
          <ccmBreadcrumb :items="seoTrail" :include-json-ld="false" :base-url="seoBaseUrl" />
        </div>

        <div class="box" data-padding="s" data-border="subtle">
          <p><strong>Resolved JSON-LD preview</strong></p>
          <pre><code>{{ seoJson }}</code></pre>
        </div>
      </div>
    </ccmSection>

    <ccmSection size="l" background-color="color-surface-subtle">
      <div class="stack" data-space="m">
        <h2>Documentation</h2>

        <div class="stack" data-space="2xs">
          <h3>Component</h3>
          <pre><code class="language-text">/**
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
 * &lt;ccmBreadcrumb :items="[
 *   { label: 'Home', to: '/' },
 *   { label: 'Docs', to: '/docs' },
 *   { label: 'Components' }
 * ]" /&gt;
 *
 * @example Custom Separator
 * &lt;ccmBreadcrumb
 *   separator="custom"
 *   :items="[
 *     { label: 'Home', to: '/' },
 *     { label: 'Library', to: '/library' },
 *     { label: 'Breadcrumb' }
 *   ]"
 * &gt;
 *   &lt;template #separator&gt;
 *     &lt;span class="icon"&gt;arrow_right_alt&lt;/span&gt;
 *   &lt;/template&gt;
 * &lt;/ccmBreadcrumb&gt;
 */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: is</h3>
          <pre><code class="language-text">/** Root element tag (navigation landmark recommended). */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: items</h3>
          <pre><code class="language-text">/** Ordered list of breadcrumb items. Last item is treated as current page. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: size</h3>
          <pre><code class="language-text">/** Control link size; forwarded to ccmButton. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: variant</h3>
          <pre><code class="language-text">/** Visual variant: default (no wrap) or wrap (allow line wrap). */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: separator</h3>
          <pre><code class="language-text">/** Separator style: chevron, slash, or custom via #separator slot. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: iconName</h3>
          <pre><code class="language-text">/** Icon name for chevron separator, used with .icon utility. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: itemPaddingInline</h3>
          <pre><code class="language-text">/** Inline padding for link items (space token key). */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: ariaLabel</h3>
          <pre><code class="language-text">/** Aria-label for the nav landmark. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: includeJsonLd</h3>
          <pre><code class="language-text">/** Include schema.org JSON-LD BreadcrumbList in document head. */</code></pre>
        </div>

        <div class="stack" data-space="2xs">
          <h3>Prop: baseUrl</h3>
          <pre><code class="language-text">/** Absolute base URL for JSON-LD items (e.g., https://example.com). */</code></pre>
        </div>
      </div>
    </ccmSection>
  </div>
</template>