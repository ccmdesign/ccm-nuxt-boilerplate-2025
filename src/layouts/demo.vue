<template>
    <ccmHero>
      <hgroup>
        <h4>{{ heroAttrs.brow }}</h4>
        <h1>{{ heroAttrs.title }}</h1>
        <h3>{{ heroAttrs.tagline }}</h3>
      </hgroup>

      <template #bottom>
        <div class="hero-chips">
          <ccmChip :label="chipAttrs.status" :color="chipAttrs.status === 'To Do' ? 'warning' : 'neutral'" size="s" />
          <ccmChip :label="chipAttrs.priority" :color="chipAttrs.priority === 'High' ? 'error' : 'info'" size="s" />
          <ccmChip :label="chipAttrs.hasDocs ? 'Has Docs' : 'No Docs'" :color="chipAttrs.hasDocs ? 'success' : 'error'" size="s" />
          <ccmChip :label="chipAttrs.published ? 'Published' : 'Draft'" :color="chipAttrs.published ? 'success' : 'neutral'" size="s" />
        </div>
      </template>
    </ccmHero>

    <div class="layout-main-sidebar">
    <aside class="layout-main-sidebar__sidebar">
      <nav>
        <ul class="stack" data-space="s">
          <h2>Components</h2>
          <li v-for="component in components || []" :key="component.path">
            <ccm-button :to="component.path" variant="link" size="m">
              {{ component.title || component.path.split('/').pop() }}
            </ccm-button>
          </li>
        </ul>
      </nav>
    </aside>
    <main class="layout-main-sidebar__main">
      <div class="center">
        <!-- Demo Content -->
        <section class="demo-content">
          <h2>Interactive Demo</h2>
          <slot>
            <p>No demo content provided</p>
          </slot>
        </section>

        <!-- Documentation Content -->
        <section v-if="currentDoc" class="documentation-content | prose">
          <h2>Documentation</h2>
          <ContentRenderer :value="currentDoc" />
        </section>
        <section v-else class="documentation-content">
          <p>No documentation available for this component.</p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout-main-sidebar {
  display: flex;
}

.layout-main-sidebar__sidebar {
  width: 200px;
}

.layout-main-sidebar__main {
  flex: 1;
}

</style>

<script setup lang="ts">
// Get current route to derive docs path
const route = useRoute()
const docsPath = computed(() => route.path)

// Query all docs from the docs collection
const { data: allDocs } = await useAsyncData('demo-docs', () => {
  return queryCollection('docs').all()
})

// Filter for components
const components = computed(() => {
  // Filter docs that have component implementations
  return allDocs.value?.filter(doc => doc.hasComponent === true) || []
})

// Get current component doc based on route path
const { data: currentDoc } = await useAsyncData(`demo-current-${docsPath.value}`, () => {
  return queryCollection('docs').path(docsPath.value).first()
})

// Extract hero attributes from frontmatter
const heroAttrs = computed(() => {
  const doc = currentDoc.value as any // Type assertion for frontmatter access
  if (doc?.hero) {
    return {
      brow: doc.category || 'Components',
      title: doc.hero.title || 'Component',
      tagline: doc.hero.tagline || 'Component documentation and demos'
    }
  }
  return {
    brow: 'Components',
    title: 'Component',
    tagline: 'No documentation found'
  }
})

// Extract chip attributes from frontmatter
const chipAttrs = computed(() => {
  const doc = currentDoc.value as any
  return {
    status: doc?.status || 'Unknown',
    priority: doc?.priority || 'Unknown',
    hasDocs: doc?.hasDocs !== undefined ? doc.hasDocs : false,
    published: doc?.published !== undefined ? doc.published : false
  }
})

</script>

