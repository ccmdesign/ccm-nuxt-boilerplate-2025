<script setup lang="ts">
import type { ComponentDoc } from '~/utils/parseComponentDocs'

const route = useRoute()
const componentName = route.params.component as string

// Fetch component docs from API
const { data: metadata, error: fetchError, pending: loading } = await useFetch<ComponentDoc>(
  `/api/component-docs/${componentName}`
)

const error = computed(() => fetchError.value?.message || null)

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
  if (metadata.value.props.length > 0) {
    tabs.push({
      id: 'docs',
      label: 'Docs'
    })
  }

  // Example tab
  if (metadata.value.examples.length > 0) {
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
        <div class="docs-breadcrumb">
          <NuxtLink to="/docs">Documentation</NuxtLink>
          <span class="separator">/</span>
          <NuxtLink to="/docs/components">Components</NuxtLink>
        </div>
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
          <h4>{{ metadata.tags.category }} {{ metadata.tags.standards ? '• ' + metadata.tags.standards : '' }}</h4>
          <h2>{{ metadata.displayName }}</h2>
          <p v-if="metadata.description">{{ metadata.description }}</p>
        </hgroup>

        <template #bottom>
          <div class="docs-meta">
            <ccmChip v-if="metadata.tags.category" color="primary" variant="filled" size="xs">
              {{ metadata.tags.category }}
            </ccmChip>
            <ccmChip v-if="metadata.tags.standards" color="success" variant="filled" size="xs">
              {{ metadata.tags.standards }}
            </ccmChip>
          </div>
        </template>
      </ccmHero>

      <ccm-section size="xs">
        <div class="docs-breadcrumb">
          <NuxtLink to="/docs">Documentation</NuxtLink>
          <span class="separator">/</span>
          <NuxtLink to="/docs/components">Components</NuxtLink>
          <span class="separator">/</span>
          <span class="current">{{ metadata.displayName }}</span>
        </div>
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
              <ComponentSource :name="componentName" />
            </section>
            
            <!-- Docs Tab -->
            <section v-else-if="activeTab === 1 && metadata.props.length > 0" role="tabpanel" class="docs-content">
              <h3>Props</h3>
              <PropsTable :props="metadata.props" />
            </section>
            
            <!-- Example Tab -->
            <section v-else-if="activeTab === (metadata.props.length > 0 ? 2 : 1) && metadata.examples.length > 0" role="tabpanel" class="examples-content">
              <div v-for="(example, index) in metadata.examples" :key="index" class="example">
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
