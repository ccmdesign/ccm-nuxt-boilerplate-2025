<template>
  <!-- Implemented Components -->
  <ccm-section>
      <ul class="stack" data-space="xs">
        <h3>Components with Implementation ({{ implementedDocs.length }})</h3>
        <p>Components that have Vue implementation files and documentation.</p>

        <li v-for="doc in implementedDocs" :key="doc.path" class="component-card | box | cluster" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>

          <span class="tag-grid" data-space="3xs">
            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Priority:</p>
              <ccm-chip v-if="doc.priority" :color="getPriorityColor(doc.priority)" size="xs">{{ doc.priority }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Component:</p>
              <ccm-chip v-if="doc.hasComponent" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Docs:</p>
              <ccm-chip v-if="doc.hasDocs" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Demo:</p>
              <ccm-chip v-if="doc.hasDemo" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
            </div>
          </span>
        </li>
      </ul>
  </ccm-section>

  <!-- Not Implemented Components -->
  <ccm-section>
      <ul class="stack" data-space="xs">
        <h3>Planned Components ({{ notImplementedDocs.length }})</h3>
        <p>Components that are planned but don't have Vue implementation files yet.</p>
        
        <li v-for="doc in notImplementedDocs" :key="doc.path" class="component-card | box | cluster" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink v-if="isImplemented(doc.path)" :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-else class="doc-title not-implemented">{{ doc.title || doc.path.split('/').pop() }}</span>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>

          <span class="tag-grid" data-space="3xs">
            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Priority:</p>
              <ccm-chip v-if="doc.priority" :color="getPriorityColor(doc.priority)" size="xs">{{ doc.priority }}</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Component:</p>
              <ccm-chip v-if="doc.hasComponent" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Docs:</p>
              <ccm-chip v-if="doc.hasDocs" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
            </div>

            <div class="stack" data-space="3xs">
              <p class="font-size:-2">Demo:</p>
              <ccm-chip v-if="doc.hasDemo" color="success" size="xs">Implemented</ccm-chip>
              <ccm-chip v-else color="error" size="xs">To Do</ccm-chip>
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



// Sort and organize all docs
const allDocs = computed(() => {
  const all = docs.value || []

  // Sort by priority first, then by category, then by title
  return all.sort((a, b) => {
    // Priority sorting: High > Medium > Low
    const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 }
    const priorityA = priorityOrder[a.priority] || 3
    const priorityB = priorityOrder[b.priority] || 3
    
    if (priorityA !== priorityB) {
      return priorityA - priorityB
    }

    // Then sort by category
    const categoryA = a.category || 'General'
    const categoryB = b.category || 'General'

    if (categoryA !== categoryB) {
      return categoryA.localeCompare(categoryB)
    }

    // Finally sort by title
    const titleA = a.title || a.path?.split('/').pop() || ''
    const titleB = b.title || b.path?.split('/').pop() || ''
    return titleA.localeCompare(titleB)
  })
})

// Separate implemented and not implemented docs
const implementedDocs = computed(() => {
  const all = docs.value || []
  const implemented = all.filter(doc => doc.hasComponent === true)
  
  // Sort implemented docs by priority first, then by title
  return implemented.sort((a, b) => {
    // Handle case-insensitive priority comparison
    const priorityA = a.priority?.toLowerCase()
    const priorityB = b.priority?.toLowerCase()
    
    // Priority order: high > medium > low (using numeric mapping for clarity)
    const priorityOrder = { 'high': 0, 'medium': 1, 'low': 2 }
    const priorityValueA = priorityOrder[priorityA] ?? 3
    const priorityValueB = priorityOrder[priorityB] ?? 3
    
    if (priorityValueA !== priorityValueB) {
      return priorityValueA - priorityValueB
    }
    
    // If priorities are the same or undefined, sort by title
    const titleA = a.title || a.path?.split('/').pop() || ''
    const titleB = b.title || b.path?.split('/').pop() || ''
    return titleA.localeCompare(titleB)
  })
})

const notImplementedDocs = computed(() => {
  const all = docs.value || []
  const notImplemented = all.filter(doc => doc.hasComponent === false)
  
  // Sort not implemented docs by priority first, then by title
  return notImplemented.sort((a, b) => {
    // Handle case-insensitive priority comparison
    const priorityA = a.priority?.toLowerCase()
    const priorityB = b.priority?.toLowerCase()
    
    // Priority order: high > medium > low (using numeric mapping for clarity)
    const priorityOrder = { 'high': 0, 'medium': 1, 'low': 2 }
    const priorityValueA = priorityOrder[priorityA] ?? 3
    const priorityValueB = priorityOrder[priorityB] ?? 3
    
    if (priorityValueA !== priorityValueB) {
      return priorityValueA - priorityValueB
    }
    
    // If priorities are the same or undefined, sort by title
    const titleA = a.title || a.path?.split('/').pop() || ''
    const titleB = b.title || b.path?.split('/').pop() || ''
    return titleA.localeCompare(titleB)
  })
})

// Check if a doc path corresponds to an implemented component
const isImplemented = (path) => {
  const doc = allDocs.value.find(d => d.path === path)
  return doc?.hasComponent || false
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
    'Medium': 'warning',
    'Low': 'info'
  }
  return priorityColors[priority] || 'neutral'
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
  width: 35%;
}

.doc-info {
  flex: 1;
}

.not-implemented {
  opacity: 0.4;
  color: gray;
}
</style>

