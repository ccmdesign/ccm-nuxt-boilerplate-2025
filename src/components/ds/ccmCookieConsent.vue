<template>
  <div
    v-if="isVisible"
    class="ccm-cookie-consent"
    role="region"
    :aria-label="ariaLabel"
    :style="cssVars"
  >
    <div class="ccm-cookie-consent__content">
      <div class="ccm-cookie-consent__title" role="heading" aria-level="4">
        {{ content.title }}
      </div>
      <p class="ccm-cookie-consent__message">{{ content.message }}</p>
    </div>
    <div class="ccm-cookie-consent__actions">
      <ccmButton
        variant="ghost"
        color="success"
        size="m"
        :aria-label="content.actions?.yesAria || 'Accept cookies'"
        @click="onAccept"
      >
        <ccmIcon :name="content.actions?.yesIcon || 'check'" />
      </ccmButton>
      <ccmButton
        variant="ghost"
        color="fail"
        size="m"
        :aria-label="content.actions?.noAria || 'Reject cookies'"
        @click="onReject"
      >
        <ccmIcon :name="content.actions?.noIcon || 'close'" />
      </ccmButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import ccmButton from './ccmButton.vue'
import ccmIcon from './ccmIcon.vue'
import { useCookie } from '#app'

/**
 * Cookie consent banner with accept/reject actions and persistence.
 *
 * Renders a fixed banner near the bottom of the viewport until the user chooses
 * accept or reject. Choice is persisted via Nuxt `useCookie`. A11y-friendly with
 * clear roles, labels, and distinct buttons. Style via CSS variables.
 *
 * @component ccmCookieConsent
 * @category molecule
 * @standards all-10
 *
 * @example Basic
 * <ccmCookieConsent :content="{ title: 'Cookies', message: 'We use cookies for analytics.' }" />
 *
 * @example Custom Icons and Labels
 * <ccmCookieConsent
 *   :content="{ title: 'Cookies', message: 'Pick your preference', actions: { yesIcon: 'done', noIcon: 'close', yesAria: 'Allow cookies', noAria: 'Disallow cookies' } }"
 * />
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type ActionsConfig = {
  yesIcon?: string
  noIcon?: string
  yesAria?: string
  noAria?: string
}

type ContentConfig = {
  title: string
  message: string
  actions?: ActionsConfig
}

const props = defineProps({
  content: { type: Object as () => ContentConfig, required: true },
  answered: { type: Boolean, default: null },
  cookieKey: { type: String, default: 'cookie-consent' },
  cookieMaxAge: { type: Number, default: 31536000 },
  inset: { type: [String, Number], default: '16px' },
  offset: { type: [String, Number], default: '16px' },
  zIndex: { type: Number, default: 1000 },
  ariaLabel: { type: String, default: 'Cookie consent' }
})

const emit = defineEmits<{
  (e: 'accept'): void
  (e: 'reject'): void
  (e: 'answer', value: 'accept' | 'reject'): void
  (e: 'update:answered', value: boolean): void
}>()

const consent = useCookie<string | null>(props.cookieKey, {
  maxAge: props.cookieMaxAge,
  sameSite: 'lax'
})

const internalHidden = ref(false)

const isAnsweredExternally = computed(() => props.answered === true)
const isAnsweredByCookie = computed(() => !!consent.value)

const isVisible = computed(() => {
  if (isAnsweredExternally.value) return false
  if (isAnsweredByCookie.value) return false
  if (internalHidden.value) return false
  return true
})

watch(
  () => props.answered,
  (val) => {
    if (val === true) internalHidden.value = true
  }
)

function normalizeUnit(value: string | number): string {
  if (typeof value === 'number') return `${value}px`
  return value
}

const cssVars = computed(() => ({
  '--_ccm-cookie-consent-inset-inline': normalizeUnit(props.inset),
  '--_ccm-cookie-consent-offset-block': normalizeUnit(props.offset),
  '--_ccm-cookie-consent-z-index': String(props.zIndex)
}))

function finalize(answer: 'accept' | 'reject') {
  consent.value = answer
  emit('answer', answer)
  if (answer === 'accept') emit('accept')
  else emit('reject')
  emit('update:answered', true)
  internalHidden.value = true
}

function onAccept() {
  finalize('accept')
}

function onReject() {
  finalize('reject')
}
</script>

<style scoped>
.ccm-cookie-consent {
  --_ccm-cookie-consent-background-color: var(--surface-elevated, var(--color-white));
  --_ccm-cookie-consent-text-color: var(--color-base);
  --_ccm-cookie-consent-border-radius: var(--radius-m);
  --_ccm-cookie-consent-shadow: var(--shadow-m);
  --_ccm-cookie-consent-padding-block: var(--space-s);
  --_ccm-cookie-consent-padding-inline: var(--space-m);
  --_ccm-cookie-consent-grid-template-columns: 1fr auto;
  --_ccm-cookie-consent-gap: var(--space-s);
  --_ccm-cookie-consent-align-items: center;
  --_ccm-cookie-consent-action-gap: var(--space-xs);
  --_ccm-cookie-consent-title-margin-block-end: var(--space-3xs);
  --_ccm-cookie-consent-title-font-size: var(--size-1);
  --_ccm-cookie-consent-title-font-weight: var(--font-weight-bold);
  --_ccm-cookie-consent-message-font-size: var(--size-0);
  --_ccm-cookie-consent-inset-inline: 16px;
  --_ccm-cookie-consent-offset-block: 16px;
  --_ccm-cookie-consent-z-index: 1000;
}

.ccm-cookie-consent {
  position: fixed;
  inset-inline-start: var(--_ccm-cookie-consent-inset-inline);
  inset-inline-end: var(--_ccm-cookie-consent-inset-inline);
  inset-block-end: var(--_ccm-cookie-consent-offset-block);
  z-index: var(--_ccm-cookie-consent-z-index);
  background: var(--_ccm-cookie-consent-background-color);
  color: var(--_ccm-cookie-consent-text-color);
  border-radius: var(--_ccm-cookie-consent-border-radius);
  box-shadow: var(--_ccm-cookie-consent-shadow);
  padding-block: var(--_ccm-cookie-consent-padding-block);
  padding-inline: var(--_ccm-cookie-consent-padding-inline);
  display: grid;
  grid-template-columns: var(--_ccm-cookie-consent-grid-template-columns);
  gap: var(--_ccm-cookie-consent-gap);
  align-items: var(--_ccm-cookie-consent-align-items);
}

.ccm-cookie-consent__title {
  font-size: var(--_ccm-cookie-consent-title-font-size);
  font-weight: var(--_ccm-cookie-consent-title-font-weight);
  margin: 0 0 var(--_ccm-cookie-consent-title-margin-block-end) 0;
}

.ccm-cookie-consent__message {
  margin: 0;
  font-size: var(--_ccm-cookie-consent-message-font-size);
}

.ccm-cookie-consent__actions {
  display: inline-flex;
  gap: var(--_ccm-cookie-consent-action-gap);
}
</style>
