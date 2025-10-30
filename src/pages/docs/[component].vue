<script setup lang="ts">
import type { ComponentDoc } from '~/utils/parseComponentDocs'

const route = useRoute()
const componentParam = route.params.component as string

const toComponentName = (value: string) => {
  if (!value) return ''
  if (!value.includes('-')) return value
  return value
    .split('-')
    .map((segment, index) => index === 0 ? segment : segment.charAt(0).toUpperCase() + segment.slice(1))
    .join('')
}

const fallbackComponentName = toComponentName(componentParam)
const resolvedComponentName = ref(fallbackComponentName)
const componentCandidates = Array.from(new Set([componentParam, fallbackComponentName].filter(Boolean)))

const fetchComponentDoc = async (): Promise<ComponentDoc> => {
  for (const name of componentCandidates) {
    try {
      const doc = await $fetch<ComponentDoc>(`/component-docs/${name}.json`)
      resolvedComponentName.value = doc?.tags?.component || name
      return doc
    } catch {}
  }

  for (const name of componentCandidates) {
    try {
      const doc = await $fetch<ComponentDoc>(`/api/component-docs/${name}`)
      resolvedComponentName.value = doc?.tags?.component || name
      return doc
    } catch {}
  }

  throw createError({
    statusCode: 404,
    statusMessage: `Component documentation not found for "${componentParam}"`
  })
}

const { data: metadata, error: fetchError, pending: loading } = await useAsyncData(
  `docs-component-${componentParam}`,
  fetchComponentDoc
)

const error = computed(() => fetchError.value?.message || null)
const currentComponentLabel = computed(() =>
  metadata.value?.displayName || resolvedComponentName.value || componentParam
)
const breadcrumbItems = computed(() => {
  const items = [
    {
      label: 'Documentation',
      to: '/docs'
    }
  ]

  const current = currentComponentLabel.value
  if (current) {
    items.push({ label: current })
  }

  return items
})

// Tab state
const activeTab = ref(0)

// Tab configuration
const tabConfig = computed(() => {
  if (!metadata.value) return []

  const tabs = []

  // Code tab
  tabs.push({
    id: 'code',
    label: 'Code'
  })

  // Docs tab
  if ((metadata.value.props?.length || 0) > 0) {
    tabs.push({
      id: 'docs',
      label: 'Docs'
    })
  }

  // Example tab
  if ((metadata.value.examples?.length || 0) > 0) {
    tabs.push({
      id: 'example',
      label: 'Example'
    })
  }

  return tabs
})

// SEO meta
useHead({
  title: () => metadata.value ? `${metadata.value.displayName} Documentation` : 'Component Documentation',
  meta: [
    {
      name: 'description',
      content: () => metadata.value?.description || ''
    }
  ]
})
</script>

<template>
  <div class="component-docs">
    <!-- Loading State -->
    <ccmHero v-if="loading" title="Loading..." tagline="Component documentation is loading">
      <hgroup>
        <h1>Loading...</h1>
        <p>Component documentation is loading</p>
      </hgroup>
    </ccmHero>

    <!-- Error State -->
    <ccmHero v-else-if="error" title="Error" tagline="Failed to load component documentation">
      <template #top>
        <ccmBreadcrumb :items="breadcrumbItems" size="xs" />
      </template>
      <template #bottom>
        <p>{{ error }}</p>
        <NuxtLink to="/docs">← Back to Documentation</NuxtLink>
      </template>
    </ccmHero>

    <!-- Documentation -->
    <template v-else-if="metadata">
      <!-- Hero Header -->
      <ccmHero 
        backgroundColor="color-primary-tint-20"
      >
        <hgroup>
          <h4>{{ metadata.tags?.category }} {{ metadata.tags?.standards ? '• ' + metadata.tags?.standards : '' }}</h4>
          <h2>{{ metadata.displayName }}</h2>
          <p v-if="metadata.description">{{ metadata.description }}</p>
        </hgroup>

        <template #bottom>
          <div class="docs-meta">
            <ccmChip v-if="metadata.tags?.category" color="primary" variant="filled" size="xs">
              {{ metadata.tags?.category }}
            </ccmChip>
            <ccmChip v-if="metadata.tags?.standards" color="success" variant="filled" size="xs">
              {{ metadata.tags?.standards }}
            </ccmChip>
          </div>
        </template>
      </ccmHero>

      <ccm-section size="xs" background-color="color-primary-tint-05">
        <ccmBreadcrumb :items="breadcrumbItems" />
      </ccm-section>

      <!-- Tabs -->
      <ccmSection size="l">
        <ccmTabs :default-tab="activeTab" @change="activeTab = $event">
          <!-- Tab Navigation -->
          <template #navigation>
            <ul class="ccm-tabs__navigation cluster">
              <li v-for="tab in tabConfig" :key="tab.id" role="tab" :aria-selected="activeTab === tabConfig.indexOf(tab)">
                <ccmButton :variant="activeTab === tabConfig.indexOf(tab) ? 'primary' : 'secondary'" @click="activeTab = tabConfig.indexOf(tab)">
                  {{ tab.label }}
                </ccmButton>
              </li>
            </ul>
          </template>
          
          <!-- Tab Content -->
          <template #content>
            <!-- Code Tab -->
            <section v-if="activeTab === 0" role="tabpanel" class="code-content">
              <h3>Component Source</h3>
              <ComponentSource :name="resolvedComponentName" />
            </section>
            
            <!-- Docs Tab -->
            <section v-else-if="activeTab === 1 && (metadata.props?.length || 0) > 0" role="tabpanel" class="docs-content">
              <h3>Props</h3>
              <PropsTable :props="metadata.props" />
            </section>
            
            <!-- Example Tab -->
            <section
              v-else-if="activeTab === ((metadata.props?.length || 0) > 0 ? 2 : 1) && (metadata.examples?.length || 0) > 0"
              role="tabpanel"
              class="examples-content"
            >
              <div v-for="(example, index) in metadata.examples || []" :key="index" class="example">
                <h3>{{ example.title }}</h3>
                <p v-if="example.description" class="example-description">{{ example.description }}</p>
                <div class="demo-container">
                  <LiveDemo :code="example.code" />
                </div>
              </div>
            </section>
          </template>
        </ccmTabs>
      </ccmSection>
    </template>
  </div>
</template>

<style scoped>

</style>
