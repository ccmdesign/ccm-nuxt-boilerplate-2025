<script setup lang="ts">
import { parseComponentDocs, type ComponentDoc } from '~/utils/parseComponentDocs'

const route = useRoute()
const componentName = route.params.component as string

// Parse component using vue-docgen-api
const metadata = ref<ComponentDoc | null>(null)
const error = ref<string | null>(null)
const loading = ref(true)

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

try {
  metadata.value = await parseComponentDocs(componentName)
} catch (err) {
  error.value = err instanceof Error ? err.message : 'Failed to load component documentation'
} finally {
  loading.value = false
}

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
      <template #top>
        <div class="docs-breadcrumb">
          <NuxtLink to="/docs">Documentation</NuxtLink>
          <span class="separator">/</span>
          <NuxtLink to="/docs/components">Components</NuxtLink>
        </div>
      </template>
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
        :title="metadata.displayName" 
        :tagline="metadata.description"
        :brow="`${metadata.tags.category} ${metadata.tags.standards ? '• ' + metadata.tags.standards : ''}`"
        backgroundColor="color-primary-tint-20"
      >
        <template #top>
          <div class="docs-breadcrumb">
            <NuxtLink to="/docs">Documentation</NuxtLink>
            <span class="separator">/</span>
            <NuxtLink to="/docs/components">Components</NuxtLink>
            <span class="separator">/</span>
            <span class="current">{{ metadata.displayName }}</span>
          </div>
        </template>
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

      <!-- Tabs -->
      <ccmSection size="l">
        <ccmTabs :default-tab="activeTab" @change="activeTab = $event">
          <!-- Tab Navigation -->
          <template #navigation>
            <ul class="ccm-tabs__navigation">
              <li v-for="tab in tabConfig" :key="tab.id" role="tab" :aria-selected="activeTab === tabConfig.indexOf(tab)">
                <ccmButton variant="link" @click="activeTab = tabConfig.indexOf(tab)">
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
.component-docs {
  max-width: 1200px;
  margin: 0 auto;
}

.docs-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
  font-size: var(--size--1);
  color: var(--color-secondary);
}

.separator {
  color: var(--color-base);
}

.current {
  color: var(--color-primary);
  font-weight: var(--font-weight-bold);
}

.docs-meta {
  display: flex;
  gap: var(--space-s);
  margin-top: var(--space-m);
}

/* Tab content styles */
:deep(.code-content h3),
:deep(.docs-content h3),
:deep(.examples-content h3) {
  font-size: var(--size-2);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--space-m);
  border-bottom: 2px solid var(--color-primary);
  padding-bottom: var(--space-2xs);
}

:deep(.examples-content) {
  display: grid;
  gap: var(--space-l);
}

:deep(.examples-content .example) {
  border: 1px solid var(--color-base);
  border-radius: var(--border-radius-md);
  padding: var(--space-m);
  background-color: var(--color-white);
}

:deep(.examples-content .example h3) {
  font-size: var(--size-1);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-2xs);
  color: var(--color-primary);
  border-bottom: none;
  padding-bottom: 0;
}

:deep(.examples-content .example-description) {
  margin-bottom: var(--space-s);
  color: var(--color-secondary);
}

:deep(.examples-content .demo-container) {
  margin: var(--space-s) 0;
  padding: var(--space-m);
  background-color: var(--color-background);
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-base);
}
</style>
