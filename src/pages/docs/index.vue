<template>
  <ccm-section>
    <div class="stack">
      <h2>Documentation</h2>
      <p>Component and utility documentation for our design system.</p>
    </div>
  </ccm-section>

  <!-- Component Examples Section -->
  <ccm-section v-if="examplePages.length">
    <div class="stack">
      <h3>Component Examples</h3>
      <div class="grid" data-gap="s" data-min-width="l">
        <ccm-card
          v-for="page in examplePages"
          :key="page.path"
          :to="page.path"
          size="s"
        >
          <h4>{{ page.category }}</h4>
          <h3>{{ page.title }}</h3>
          <p>{{ page.description }}</p>
        </ccm-card>
      </div>
    </div>
  </ccm-section>

  <!-- Markdown Documentation Sections -->
  <ccm-section>
    <div class="stack" data-space="l">
      <section v-for="section in sections" :key="section.title" class="stack">
        <h3>{{ section.title }}</h3>
        <div class="grid" data-gap="s" data-min-width="l">
          <ccm-card
            v-for="doc in section.items"
            :key="doc._path"
            :to="doc._path"
            size="s"
          >
            <h4>{{ doc.hero?.brow || section.title }}</h4>
            <h3>{{ doc.title || doc._path }}</h3>
            <p>{{ doc.description }}</p>
          </ccm-card>
        </div>
      </section>
    </div>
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

// Component example pages (hardcoded Vue pages)
const examplePages = [
  {
    path: '/docs/form-field',
    category: 'Examples',
    title: 'Form Field',
    description: 'Comprehensive examples of ccmFormField component with all variants and use cases'
  }
]

// Query markdown documentation
const { data: docs } = await useAsyncData('docs-index', () => {
  return queryCollection('docs').where({ published: true }).order('order').all()
})

// Organize docs by category
const sections = computed(() => {
  const all = docs.value || []
  const tokens = all.filter(d => d._path?.includes('/docs/tokens/'))
  const components = all.filter(d => d._path?.includes('/docs/components/'))
  const utilities = all.filter(d => d._path?.includes('/docs/utilities/'))
  const foundations = all.filter(d => d._path?.includes('/docs/foundations/'))
  const patterns = all.filter(d => d._path?.includes('/docs/patterns/'))
  const guides = all.filter(d => d._path?.includes('/docs/guides/'))

  return [
    { title: 'Design Tokens', items: tokens },
    { title: 'Components', items: components },
    { title: 'Utilities', items: utilities },
    { title: 'Foundations', items: foundations },
    { title: 'Patterns', items: patterns },
    { title: 'Guides', items: guides }
  ].filter(s => s.items.length)
})
</script>

<style scoped>

</style>


