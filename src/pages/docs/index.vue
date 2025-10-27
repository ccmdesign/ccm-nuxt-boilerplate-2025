<template>
  <!-- Implemented Components -->
  <ccm-section>
      <ul class="stack" data-space="xs">
        <h3>Implemented Components ({{ implementedDocs.length }})</h3>
        <p>Components that are currently available and ready to use.</p>

        <li v-for="doc in implementedDocs" :key="doc.path" class="component-card | box | cluster" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>

          <span class="tag-grid" data-space="3xs">
            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Category:</p>
              <ccm-chip v-if="doc.category" :color="getCategoryColor(doc.category)" size="xs">{{ doc.category }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Priority:</p>
              <ccm-chip v-if="doc.priority" :color="getPriorityColor(doc.priority)" size="xs">{{ doc.priority }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Status:</p>
              <ccm-chip v-if="doc.status" :color="getStatusColor(doc.status)" size="xs">{{ doc.status }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Implementation:</p>
              <ccm-chip color="success" size="xs">Implemented</ccm-chip>
            </div>
          </span>
        </li>
      </ul>
  </ccm-section>

  <!-- Not Implemented Components -->
  <ccm-section>
      <ul class="stack" data-space="xs">
        <h3>Not Implemented Components ({{ notImplementedDocs.length }})</h3>
        <p>Components that are planned but not yet implemented.</p>
        
        <li v-for="doc in notImplementedDocs" :key="doc.path" class="component-card | box | cluster" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink v-if="isImplemented(doc.path)" :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-else class="doc-title not-implemented">{{ doc.title || doc.path.split('/').pop() }}</span>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>

          <span class="tag-grid" data-space="3xs">
            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Category:</p>
              <ccm-chip v-if="doc.category" :color="getCategoryColor(doc.category)" size="xs">{{ doc.category }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Priority:</p>
              <ccm-chip v-if="doc.priority" :color="getPriorityColor(doc.priority)" size="xs">{{ doc.priority }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Status:</p>
              <ccm-chip v-if="doc.status" :color="getStatusColor(doc.status)" size="xs">{{ doc.status }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Implementation:</p>
              <ccm-chip color="error" size="xs">Not Implemented</ccm-chip>
            </div>
          </span>
        </li>
      </ul>
  </ccm-section>
</template>

<script setup>
definePageMeta({
  hero: {
    brow: 'Documentation',
    title: 'Documentation',
    tagline: 'Authoritative component and utility docs',
    size: 'l',
    hideTopbar: false
  }
})

// Query all documentation
const { data: docs } = await useAsyncData('docs-index', () => {
  return queryCollection('docs').all()
})

// List of implemented component paths for easy checking
const implementedComponentPaths = [
  '/docs/components/ccm-button',
  '/docs/components/ccm-button-group',
  '/docs/components/ccm-byline',
  '/docs/components/ccm-card',
  '/docs/components/ccm-chip',
  '/docs/components/ccm-footer',
  '/docs/components/ccm-form-field',
  '/docs/components/ccm-hero',
  '/docs/components/ccm-menu',
  '/docs/components/ccm-menu-button',
  '/docs/components/ccm-section',
  '/docs/components/ccm-tab-navigation',
  '/docs/components/ccm-toggle-button',
  '/docs/components/ccm-topbar'
]

// Sort and organize all docs
const allDocs = computed(() => {
  const all = docs.value || []

  // Sort by category, then by title
  return all.sort((a, b) => {
    const categoryA = a.category || 'General'
    const categoryB = b.category || 'General'

    if (categoryA !== categoryB) {
      return categoryA.localeCompare(categoryB)
    }

    const titleA = a.title || a.path?.split('/').pop() || ''
    const titleB = b.title || b.path?.split('/').pop() || ''
    return titleA.localeCompare(titleB)
  })
})

// Separate implemented and not implemented docs
const implementedDocs = computed(() => {
  return allDocs.value.filter(doc => isImplemented(doc.path))
})

const notImplementedDocs = computed(() => {
  return allDocs.value.filter(doc => !isImplemented(doc.path))
})

// Check if a doc path corresponds to an implemented component
const isImplemented = (path) => {
  return implementedComponentPaths.includes(path)
}

// Helper functions for chip colors
const getCategoryColor = (category) => {
  const categoryColors = {
    'Content Display': 'info',
    'Navigation': 'primary',
    'Forms': 'warning',
    'Layout': 'neutral',
    'Interactive': 'success',
    'General': 'neutral'
  }
  return categoryColors[category] || 'neutral'
}

const getPriorityColor = (priority) => {
  const priorityColors = {
    'High': 'error',
    'Normal': 'warning',
    'Low': 'info'
  }
  return priorityColors[priority] || 'neutral'
}

const getStatusColor = (status) => {
  const statusColors = {
    'To Do': 'warning',
    'Draft': 'neutral',
    'MVP': 'info',
    'Ready': 'success',
    'Implemented': 'success'
  }
  return statusColors[status] || 'neutral'
}
</script>

<style scoped>
li {
  display: flex;
}

.tag-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-3xs);
  margin-left: auto;
  width: 40%;
}

.doc-info {
  flex: 1;
}

.not-implemented {
  opacity: 0.4;
  color: gray;
}
</style>

