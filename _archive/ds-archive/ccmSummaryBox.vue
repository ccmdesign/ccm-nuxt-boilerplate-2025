<template>
  <div
    class="ccm-summarybox"
    role="region"
    :aria-labelledby="headingId"
    :style="cssVars"
  >
    <div class="ccm-summarybox__body">
      <component
        :is="headingLevel"
        class="ccm-summarybox__heading"
        :id="headingId"
      >
        {{ heading }}
      </component>

      <div class="ccm-summarybox__text">
        <!-- If items provided, render as a short actionable list; otherwise use slot content -->
        <ul v-if="items?.length" class="ccm-summarybox__list">
          <li v-for="(item, idx) in items" :key="`i-${idx}`">
            <template v-if="item.href">
              <a class="ccm-summarybox__link" :href="item.href">{{ item.text }}</a>
            </template>
            <template v-else>
              {{ item.text }}
            </template>
          </li>
        </ul>
        <slot v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'
import { useSlugify } from '~/composables/useSlugify'

/**
 * Highlight key information from a longer page or display next steps.
 *
 * Accessible region with an internal heading and concise, actionable content.
 * Follows USWDS Summary box guidance while integrating our token system
 * and component standards (slots-first API, CSS custom properties).
 *
 * @component ccmSummaryBox
 * @category ds-component
 * @standards all-10
 *
 * @example Basic List
 * <ccmSummaryBox heading="Key information" :items="[
 *   { text: 'Find shelter right away', href: '#shelter' },
 *   { text: 'Sign up for your community’s warning system', href: '#alerts' },
 *   { text: 'Know frostbite and hypothermia basics', href: '#care' },
 *   { text: 'Gather supplies for home and car', href: '#supplies' }
 * ]" />
 *
 * @example Custom Content (slot)
 * <ccmSummaryBox heading="Key information" heading-level="h4">
 *   <p>Keep these in mind:</p>
 *   <ul>
 *     <li><a href="#shelter">Find shelter</a> right away</li>
 *     <li>Sign up for your community’s warning system</li>
 *   </ul>
 * </ccmSummaryBox>
 *
 * @example Theming via props
 * <ccmSummaryBox
 *   heading="Next steps"
 *   background-color="color-primary-super-light"
 *   border-color="color-primary"
 *   border-width="2px"
 *   border-radius="var(--border-radius-m)"
 *   link-color="color-link"
 *   text-color="color-text"
 * />
 */

defineOptions({
  inheritAttrs: (globalThis as any)?.process?.env?.NODE_ENV === 'production' ? false : true
})

type HeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

interface SummaryItem {
  text: string
  href?: string
}

const props = defineProps({
  /** Visible heading text inside the summary box. Used for aria-labelledby. */
  heading: { type: String, required: true },

  /** HTML heading level for the internal heading. */
  headingLevel: { type: String as PropType<HeadingLevel>, default: 'h3' },

  /** Optional short actionable list. Prefer ≤ 5 items. */
  items: { type: Array as PropType<SummaryItem[]>, default: () => [] },

  // Visual tokens
  /** Background color token (e.g., 'color-primary-super-light'). */
  backgroundColor: { type: String, default: 'color-base-super-light' },
  /** Border color token (e.g., 'color-primary'). */
  borderColor: { type: String, default: 'color-base' },
  /** Border width (e.g., '1px', '2px'). */
  borderWidth: { type: String, default: '1px' },
  /** Border radius (e.g., 'var(--border-radius-m)'). */
  borderRadius: { type: String, default: 'var(--border-radius-m)' },
  /** Text color token (e.g., 'color-text'). */
  textColor: { type: String, default: 'color-text' },
  /** Link color token (e.g., 'color-link'). */
  linkColor: { type: String, default: 'color-link' },
  /** Padding scale (s, m, l, xl). */
  size: { type: String, default: 'l' },
  /** Optional custom font-family variable token (e.g., 'font-sans'). */
  fontFamily: { type: String, default: '' }
})

const { slugify } = useSlugify()

const headingId = computed(() => `summary-box-${slugify(props.heading) || 'heading'}`)

const cssVars = computed(() => ({
  '--_ccm-summarybox-bg': `var(--${props.backgroundColor})`,
  '--_ccm-summarybox-border-color': `var(--${props.borderColor})`,
  '--_ccm-summarybox-border-width': props.borderWidth,
  '--_ccm-summarybox-border-radius': props.borderRadius,
  '--_ccm-summarybox-color': `var(--${props.textColor})`,
  '--_ccm-summarybox-link-color': `var(--${props.linkColor})`,
  '--_ccm-summarybox-padding': `var(--space-${props.size})`,
  ...(props.fontFamily ? { '--_ccm-summarybox-font-family': `var(--${props.fontFamily})` } : {})
}))
</script>

<style scoped>
.ccm-summarybox {
  /* Defaults */
  --_ccm-summarybox-bg: var(--color-base-super-light);
  --_ccm-summarybox-border-color: color-mix(in oklab, currentColor 20%, transparent);
  --_ccm-summarybox-border-width: 1px;
  --_ccm-summarybox-border-radius: var(--border-radius-m);
  --_ccm-summarybox-color: var(--color-text);
  --_ccm-summarybox-link-color: var(--color-link);
  --_ccm-summarybox-padding: var(--space-l);
  --_ccm-summarybox-font-family: inherit;
}

.ccm-summarybox {
  background-color: var(--_ccm-summarybox-bg);
  color: var(--_ccm-summarybox-color);
  border: var(--_ccm-summarybox-border-width) solid var(--_ccm-summarybox-border-color);
  border-radius: var(--_ccm-summarybox-border-radius);
  font-family: var(--_ccm-summarybox-font-family);
}

.ccm-summarybox__body {
  padding: var(--_ccm-summarybox-padding);
}

.ccm-summarybox__heading {
  margin: 0 0 var(--space-s) 0;
  font-weight: 600;
}

.ccm-summarybox__text {
  /* Ensure content inherits text color */
  color: inherit;
}

.ccm-summarybox__list {
  margin: 0;
  padding-left: 1.25rem;
  display: grid;
  gap: var(--space-xs);
}

.ccm-summarybox__list li {
  list-style: disc;
}

.ccm-summarybox__link {
  color: var(--_ccm-summarybox-link-color);
  text-decoration: underline;
}

.ccm-summarybox__link:focus-visible,
.ccm-summarybox__link:hover {
  text-decoration-thickness: 2px;
}
</style>


