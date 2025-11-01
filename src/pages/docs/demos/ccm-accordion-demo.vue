<template>
  <ccmSection>
    <div class="stack">
      <h2>Primary variant</h2>
      <ccmAccordion variant="primary" :content="structureContent" :name="structureGroupName" />
    </div>
  </ccmSection>

  <ccmSection>
    <div class="stack">
    <h2>Secondary variant</h2>
    <ccmAccordion variant="secondary" :content="structureContent" :name="structureGroupName" />
    </div>
  </ccmSection>
  
  <ccmSection>
    <div class="stack">
      <h2>Unstyled variant</h2>
      <ccmAccordion unstyled :content="structureContent" :name="structureGroupName" />
    </div>
  </ccmSection>
</template>

<script setup lang="ts">
import {
  computed,
  h,
  markRaw,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type ComponentPublicInstance
} from 'vue'

definePageMeta({
  layout: 'default',
  hero: {
    brow: 'Component demos',
    title: 'Accordion demos',
    tagline: 'Interactive coverage of the component API',
    size: 'l'
  }
})

const structureExclusive = ref(true)
const structureGroupName = computed(() => (structureExclusive.value ? 'accordion-structure-demo' : null))

const structureContent = [
  {
    id: 'defaults',
    summary: 'Defaults',
    content: 'The accordion renders strings directly and evenly spaces panels.'
  },
  {
    id: 'naming',
    summary: 'Shared group name',
    content:
      'Provide a name when you want only one panel open at a time. Leave it empty for multi-open behavior.'
  },
  {
    id: 'fallbacks',
    summary: 'Auto content fallback',
    content: 'Items without ids still render; keys fall back to array index.'
  }
]

const RichSummary = markRaw(() =>
  h('div', { class: 'stack', 'data-space': '4xs' }, [
    h('strong', null, 'Rich summary content'),
    h('span', null, 'Use components or render functions to supply advanced markup.')
  ])
)

const RichPanel = markRaw(() =>
  h('div', { class: 'stack', 'data-space': '3xs' }, [
    h('p', null, 'Render bulleted lists, cards, or even nested accordions when needed.'),
    h('ul', { class: 'stack', 'data-space': '3xs' }, [
      h('li', null, 'Keep panels focused on a single topic.'),
      h('li', null, 'Use semantic tokens for inline theming.'),
      h('li', null, 'Avoid excessive nesting for readability.')
    ])
  ])
)

const contentItems = [
  {
    id: 'baseline',
    summary: 'Baseline strings',
    content: 'Simple strings are supported out of the box.'
  },
  {
    id: 'rich',
    summary: RichSummary,
    content: RichPanel
  },
  {
    id: 'callout',
    summary: 'Guide readers',
    content: 'Reference related docs or slot overrides to tailor the experience.'
  }
]

const visualVariants = ['primary', 'secondary'] as const
const visualSizes = ['s', 'm', 'l', 'xl'] as const
const visualIconOptions = [
  { label: 'Auto', value: 'auto' },
  { label: 'Chevron', value: 'chevron' },
  { label: 'Plus/Minus', value: 'plus-minus' },
  { label: 'None', value: 'none' },
  { label: 'Custom', value: 'custom' }
] as const
const visualIconPositions = ['start', 'end'] as const
const visualSurfacePresets = [
  { label: 'Neutral', value: 'neutral' },
  { label: 'Card', value: 'card' },
  { label: 'Contrast', value: 'contrast' }
] as const

const visualVariant = ref<(typeof visualVariants)[number]>('secondary')
const visualSize = ref<(typeof visualSizes)[number]>('m')
const visualIconPreset = ref<(typeof visualIconOptions)[number]['value']>('auto')
const visualIconPosition = ref<(typeof visualIconPositions)[number]>('start')
const visualSurfacePreset = ref<(typeof visualSurfacePresets)[number]['value']>('neutral')
const visualUnstyled = ref(false)

const visualContent = [
  {
    id: 'theme',
    summary: 'Theme aware',
    content: 'Variants and tokens cascade through CSS variables without extra CSS.'
  },
  {
    id: 'spacing',
    summary: 'Responsive spacing',
    content: 'Size presets map to the space scale to adjust padding, gap, and icon sizing.'
  },
  {
    id: 'icons',
    summary: 'Icon presets',
    content: 'Switch between chevrons, plus/minus glyphs, or inject your own Material Symbol names.'
  }
]

const visualIconProps = computed(() => {
  if (visualIconPreset.value === 'auto') return {}
  if (visualIconPreset.value === 'custom') {
    return {
      iconClosed: 'keyboard_arrow_right',
      iconOpen: 'expand_more'
    }
  }
  if (visualIconPreset.value === 'none') {
    return {
      icon: 'none'
    }
  }
  return {
    icon: visualIconPreset.value
  }
})

const visualSurfaceProps = computed(() => {
  if (visualSurfacePreset.value === 'card') {
    return {
      backgroundColor: 'color-surface',
      borderWidth: '1px',
      borderColor: 'color-base-tint-85',
      separatorColor: 'color-base-tint-70'
    }
  }
  if (visualSurfacePreset.value === 'contrast') {
    return {
      backgroundColor: 'color-primary-tint-20',
      color: 'color-primary',
      borderWidth: 0,
      separatorColor: 'color-primary'
    }
  }
  return {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'color-base-tint-85',
    separatorColor: 'color-base-tint-85'
  }
})

const visualAccordionProps = computed(() => ({
  variant: visualVariant.value,
  size: visualSize.value,
  ...visualIconProps.value,
  ...visualSurfaceProps.value
}))

const behaviorStartModes = [
  { label: 'Honor item.open', value: 'none' },
  { label: 'Open first', value: 'first' },
  { label: 'Open index 1', value: 'index1' }
] as const

type BehaviorStartMode = (typeof behaviorStartModes)[number]['value']

const behaviorStartMode = ref<BehaviorStartMode>('first')
const behaviorExclusive = ref(true)

const behaviorContent = ref([
  {
    id: 'start-open',
    summary: 'startOpened demo',
    content: 'Set startOpened to true or an index to auto-open a panel.'
  },
  {
    id: 'index',
    summary: 'Numeric control',
    content: 'Pass a number to startOpened to target a zero-based index.'
  },
  {
    id: 'per-item',
    summary: 'Per-item open flag',
    content: 'Use the open property on an item to persist expanded state.',
    open: true
  }
])

const behaviorStartOpenedValue = computed(() => {
  if (behaviorStartMode.value === 'first') return true
  if (behaviorStartMode.value === 'index1') return 1
  return false
})

const behaviorGroupName = computed(() => (behaviorExclusive.value ? 'accordion-behavior-demo' : null))

interface BehaviorEventItem {
  summary: string
  open: boolean
  timestamp: number
}

const behaviorEventFeed = ref<BehaviorEventItem[]>([])
const behaviorEventItems = computed(() =>
  behaviorEventFeed.value.map(item => ({
    text: `${new Date(item.timestamp).toLocaleTimeString([], {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })} — ${item.summary} ${item.open ? 'opened' : 'closed'}`
  }))
)

watch([behaviorStartMode, behaviorExclusive], () => {
  behaviorEventFeed.value = []
})

const behaviorAccordionRef = ref<ComponentPublicInstance | null>(null)
let behaviorAccordionRoot: HTMLElement | null = null

function handleBehaviorToggle(event: Event) {
  const details = event.target as HTMLDetailsElement | null
  if (!details) return
  const summaryText = details.querySelector('summary')?.textContent?.replace(/\s+/g, ' ').trim() || 'Untitled panel'
  behaviorEventFeed.value = [
    { summary: summaryText, open: details.open, timestamp: Date.now() },
    ...behaviorEventFeed.value
  ].slice(0, 5)
}

function bindBehaviorToggleListener() {
  const instance = behaviorAccordionRef.value
  const el = (instance?.$el ?? null) as HTMLElement | null
  if (!el || el === behaviorAccordionRoot) return
  if (behaviorAccordionRoot) {
    behaviorAccordionRoot.removeEventListener('toggle', handleBehaviorToggle)
  }
  behaviorAccordionRoot = el
  behaviorAccordionRoot.addEventListener('toggle', handleBehaviorToggle)
}

onMounted(() => {
  nextTick(() => {
    bindBehaviorToggleListener()
  })
})

watch(behaviorAccordionRef, () => {
  nextTick(() => {
    bindBehaviorToggleListener()
  })
})

onBeforeUnmount(() => {
  if (behaviorAccordionRoot) {
    behaviorAccordionRoot.removeEventListener('toggle', handleBehaviorToggle)
    behaviorAccordionRoot = null
  }
})

const a11yLabel = ref('Workflow steps accordion')
const computedA11yLabel = computed(() => {
  const trimmed = a11yLabel.value.trim()
  return trimmed.length > 0 ? trimmed : null
})

const a11yTag = computed(() => (computedA11yLabel.value ? 'section' : 'div'))

const a11yContent = [
  {
    id: 'step1',
    summary: 'Pick an accessible label',
    content: 'Use aria-label when no visible heading introduces the accordion.'
  },
  {
    id: 'step2',
    summary: 'Keep headings meaningful',
    content: 'Summaries should describe the content they reveal.'
  }
]

function onA11yInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (!target) return
  a11yLabel.value = target.value
}
</script>

