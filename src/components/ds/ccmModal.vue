<template>
  <dialog
    ref="dialogRef"
    class="ccm-modal"
    :aria-labelledby="headingId"
    :aria-describedby="descriptionId"
    :style="cssVars"
    v-bind="$attrs"
    @close="onNativeClose"
    @cancel="onNativeCancel"
    @click="onBackdropClick"
  >
    <!-- Slot: default — Provide complete modal content to fully customize layout. Fallback form is used when slot is empty. -->
    <slot v-if="hasSlot" />

    <!-- Data-driven fallback layout -->
    <form v-else method="dialog" class="ccm-modal__content">
      <header v-if="title" class="ccm-modal__header">
        <h2 class="ccm-modal__heading" :id="headingId">{{ title }}</h2>
      </header>

      <div v-if="message" class="ccm-modal__body">
        <p class="ccm-modal__description" :id="descriptionId">{{ message }}</p>
      </div>

      <footer v-if="actions && actions.length" class="ccm-modal__footer">
        <ccmButtonGroup>
          <template v-for="(action, idx) in actions" :key="idx">
            <!-- Use native dialog submit to set returnValue; wire click for emit -->
            <ccmButton
              is="button"
              :type="'submit'"
              :value="action.value ?? action.label"
              :variant="action.variant || defaultVariant(idx)"
              :color="action.color || 'primary'"
              :aria-label="action.ariaLabel || null"
              @click="() => onAction(action)"
              >{{ action.label }}</ccmButton
            >
          </template>
        </ccmButtonGroup>
      </footer>

      <button
        v-if="showClose && !forceAction"
        class="ccm-modal__close"
        type="button"
        :aria-label="closeAriaLabel"
        @click="close()"
      >
        <span class="material-symbols-outlined">close</span>
      </button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useSlots, watch } from 'vue'
import type { PropType } from 'vue'

/**
 * Accessible modal built on the native <dialog> element.
 *
 * - Slot-first API: provide full custom content in the default slot
 * - Data-driven fallback via { title, message, actions }
 * - v-model:open controls visibility; also exposes open()/close()
 * - ESC/backdrop close with optional forced-action mode
 * - Style control through CSS variables: padding and box-shadow
 *
 * Reference: USWDS Modal guidance (focus handling, forced action)
 * https://designsystem.digital.gov/components/modal/
 *
 * @component ccmModal
 * @category molecule
 * @standards all-10
 *
 * @example Fallback Layout
 * <ccmModal
 *   v-model:open="isOpen"
 *   title="Confirm delete"
 *   message="Are you sure? This cannot be undone."
 *   :actions="[
 *     { label: 'Cancel', value: 'cancel', variant: 'secondary' },
 *     { label: 'Delete', value: 'delete', variant: 'primary', color: 'fail' }
 *   ]"
 * />
 *
 * @example Custom Slot Content
 * <ccmModal v-model:open="isOpen">
 *   <div style="padding: var(--space-m);">
 *     <h2>Custom Content</h2>
 *     <p>Place any markup here.</p>
 *   </div>
 * </ccmModal>
 */

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type ModalActionVariant = 'primary' | 'secondary' | 'ghost' | 'link' | 'unstyled'

interface ModalAction {
  label: string
  value?: string
  variant?: ModalActionVariant
  color?: string
  ariaLabel?: string
}

const props = defineProps({
  /** v-model for modal visibility */
  open: { type: Boolean, default: false },

  /** When true, prevent ESC/backdrop/close button from closing */
  forceAction: { type: Boolean, default: false },

  /** Show the floating close button in fallback layout */
  showClose: { type: Boolean, default: true },

  /** Accessible close label */
  closeLabel: { type: String, default: 'Close this window' },

  /** Fallback layout title */
  title: { type: String, default: '' },
  /** Fallback layout message */
  message: { type: String, default: '' },
  /** Fallback layout actions */
  actions: { type: Array as PropType<ModalAction[]>, default: () => [] },

  /** CSS shadow token or any CSS value (e.g., shadow-soft, 0 1rem 2rem rgba(...)) */
  boxShadow: { type: String, default: 'shadow-soft' },
  /** Padding scale token from space scale (e.g., s, m, l) or any CSS length */
  padding: { type: String, default: 'm' }
})

const emit = defineEmits<{
  /** Emits when an action button is clicked (before native close) */
  (e: 'action', action: ModalAction): void
  /** Emits when the dialog closes for any reason with the native returnValue */
  (e: 'close', returnValue: string | null): void
  /** v-model sync */
  (e: 'update:open', value: boolean): void
}>()

const slots = useSlots()
const hasSlot = computed(() => !!slots.default && slots.default().length > 0)

const dialogRef = ref<HTMLDialogElement | null>(null)
const headingId = `ccm-modal-heading-${Math.random().toString(36).slice(2)}`
const descriptionId = `ccm-modal-desc-${Math.random().toString(36).slice(2)}`

const cssVars = computed(() => {
  const p = props.padding
  const paddingValue = /^(2?xs|s|m|l|xl)$/.test(p) ? `var(--space-${p})` : p
  const shadow = props.boxShadow
  const shadowValue = /^(?:shadow-(?:soft|elevated|hard)|elev(?:1|2|3))$/.test(shadow)
    ? `var(--${shadow})`
    : shadow

  return {
    '--_ccm-modal-padding': paddingValue,
    '--_ccm-modal-shadow': shadowValue
  } as Record<string, string>
})

const closeAriaLabel = computed(() => props.closeLabel)

function defaultVariant(idx: number): ModalActionVariant {
  return idx === 0 ? 'primary' : 'secondary'
}

function open() {
  const el = dialogRef.value
  if (!el || typeof el.showModal !== 'function') return
  if (!el.open) el.showModal()
  // Focus the first actionable element after mount
  nextTick(() => {
    const auto = el.querySelector<HTMLElement>('[autofocus], button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    auto?.focus()
  })
  emit('update:open', true)
}

function close(returnValue?: string) {
  const el = dialogRef.value
  if (!el) return
  if (typeof returnValue === 'string') el.returnValue = returnValue
  if (el.open) el.close()
  emit('update:open', false)
}

function onAction(action: ModalAction) {
  emit('action', action)
}

function onNativeClose() {
  const el = dialogRef.value
  const value = el ? el.returnValue || null : null
  emit('update:open', false)
  emit('close', value)
}

function onNativeCancel(e: Event) {
  if (props.forceAction) {
    e.preventDefault()
    return
  }
  // Allow default ESC behavior which closes dialog
}

function onBackdropClick(e: MouseEvent) {
  const el = dialogRef.value
  if (!el || props.forceAction) return
  if (e.target === el) {
    // Click occurred on <dialog> backdrop area
    close()
  }
}

watch(
  () => props.open,
  isOpen => {
    const el = dialogRef.value
    if (!el) return
    if (isOpen) {
      if (!el.open) open()
    } else if (el.open) {
      el.close()
    }
  },
  { immediate: true }
)

onMounted(() => {
  // SSR safety already handled by onMounted; sync initial state
  if (props.open) open()
})

defineExpose({ open, close, dialogEl: dialogRef })
</script>

<style scoped>
.ccm-modal {
  /* Defaults */
  --_ccm-modal-padding: var(--space-m);
  --_ccm-modal-shadow: var(--shadow-soft);

  border: none;
  padding: 0; /* Use inner wrapper for spacing so backdrop clicks work */
  background: transparent;
  max-inline-size: min(92vw, 56rem);
}

.ccm-modal::backdrop {
  background: color-mix(in oklab, black 60%, transparent);
}

.ccm-modal__content {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--space-s);
  padding: var(--_ccm-modal-padding);
  background: var(--surface-base, white);
  color: var(--color-base);
  border-radius: var(--radius-l);
  box-shadow: var(--_ccm-modal-shadow);
  position: relative;
}

.ccm-modal__header {
  margin: 0;
}

.ccm-modal__heading {
  font: inherit;
  font-weight: var(--font-weight-bold);
  font-size: var(--size-2);
  margin: 0;
}

.ccm-modal__body {
  margin: 0;
}

.ccm-modal__description {
  margin: 0;
}

.ccm-modal__footer {
  display: flex;
  justify-content: flex-end;
}

.ccm-modal__close {
  position: absolute;
  inset-inline-end: var(--space-s);
  inset-block-start: var(--space-s);
  background: transparent;
  border: none;
  padding: var(--space-3xs);
  cursor: pointer;
  border-radius: var(--radius-s);
}

.ccm-modal__close:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>

