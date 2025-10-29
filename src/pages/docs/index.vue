<template>
  <div class="docs-index | stack" data-space="xl">
    <!-- Guidelines -->
    <ccm-section v-if="docsByCategory.guidelines.length > 0">
      <ul class="stack" data-space="xs">
        <h3>Guidelines ({{ docsByCategory.guidelines.length }})</h3>
        <p>Design system guidelines and component standards.</p>

        <li v-for="doc in docsByCategory.guidelines" :key="doc.path" class="component-card | box" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>
        </li>
      </ul>
    </ccm-section>

    <!-- Tokens -->
    <ccm-section v-if="docsByCategory.tokens.length > 0">
      <ul class="stack" data-space="xs">
        <h3>Design Tokens ({{ docsByCategory.tokens.length }})</h3>
        <p>CSS tokens, color system, and design token documentation.</p>

        <li v-for="doc in docsByCategory.tokens" :key="doc.path" class="component-card | box" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>
        </li>
      </ul>
    </ccm-section>

    <!-- Utilities -->
    <ccm-section v-if="docsByCategory.utilities.length > 0">
      <ul class="stack" data-space="xs">
        <h3>Utilities ({{ docsByCategory.utilities.length }})</h3>
        <p>Utility classes and layout patterns.</p>

        <li v-for="doc in docsByCategory.utilities" :key="doc.path" class="component-card | box" data-padding="s" data-border="none">
          <div class="doc-info | stack" data-space="3xs">
            <NuxtLink :to="doc.path" class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</NuxtLink>
            <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
          </div>
        </li>
      </ul>
    </ccm-section>
  </div>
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

// Extract category from path (e.g., /docs/guidelines/component-standards -> guidelines)
const getCategoryFromPath = (path) => {
  const segments = path?.split('/').filter(Boolean) || []
  const categoryIndex = segments.indexOf('docs')
  if (categoryIndex !== -1 && segments[categoryIndex + 1]) {
    return segments[categoryIndex + 1].toLowerCase()
  }
  return 'other'
}

// Organize docs by category
const docsByCategory = computed(() => {
  const all = docs.value || []
  
  const categories = {
    guidelines: [],
    tokens: [],
    utilities: [],
    other: []
  }
  
  all.forEach(doc => {
    const category = getCategoryFromPath(doc.path)
    if (categories[category]) {
      categories[category].push(doc)
    } else {
      categories.other.push(doc)
    }
  })
  
  // Sort each category by title
  Object.keys(categories).forEach(category => {
    categories[category].sort((a, b) => {
      const titleA = a.title || a.path?.split('/').pop() || ''
      const titleB = b.title || b.path?.split('/').pop() || ''
      return titleA.localeCompare(titleB)
    })
  })
  
  return categories
})


</script>

<style scoped>
li {
  display: flex;
}

.doc-info {
  flex: 1;
}
</style>

