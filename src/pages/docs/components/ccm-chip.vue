<template>
<NuxtLayout
  name="demo"
  component-name="ccmChip"
  description="Compact, interactive elements for tags, labels, categories, and filters"
  docs-path="/docs/components/ccmChip"
>
  <ccmSection>
  <div class="stack">
    <h2>Basic Examples</h2>
    <p class="description">Default component with minimal configuration</p>
    <div class="cluster">
      <ccmChip label="Default" />
      <ccmChip label="Category" />
      <ccmChip label="Tag" />
    </div>
  </div>
</ccmSection>
<ccmSection>
  <div class="stack">
  <h2>Sizes</h2>
  <div class="cluster">
    <ccmChip label="Small" size="s" />
    <ccmChip label="Medium (Default)" size="m" />
  </div>
  </div>
</ccmSection>

<ccmSection>
  <div class="stack">
  <h2>Variants</h2>
  <h3>Filled</h3>
  <div class="cluster">
    <ccmChip label="Neutral" variant="filled" color="neutral" />
    <ccmChip label="Primary" variant="filled" color="primary" />
    <ccmChip label="Success" variant="filled" color="success" />
    <ccmChip label="Warning" variant="filled" color="warning" />
    <ccmChip label="Error" variant="filled" color="error" />
    <ccmChip label="Info" variant="filled" color="info" />
  </div>

  <h3>Outlined</h3>
  <div class="cluster">
    <ccmChip label="Neutral" variant="outlined" color="neutral" />
    <ccmChip label="Primary" variant="outlined" color="primary" />
    <ccmChip label="Success" variant="outlined" color="success" />
    <ccmChip label="Warning" variant="outlined" color="warning" />
    <ccmChip label="Error" variant="outlined" color="error" />
    <ccmChip label="Info" variant="outlined" color="info" />
  </div>

  <h3>Minimal</h3>
  <div class="cluster">
    <ccmChip label="Neutral" variant="minimal" color="neutral" />
    <ccmChip label="Primary" variant="minimal" color="primary" />
    <ccmChip label="Success" variant="minimal" color="success" />
    <ccmChip label="Warning" variant="minimal" color="warning" />
    <ccmChip label="Error" variant="minimal" color="error" />
    <ccmChip label="Info" variant="minimal" color="info" />
  </div>
  </div>
</ccmSection>

<ccmSection>
  <div class="stack">
    <h2>With Icons</h2>
    <h3>Icon Before</h3>
    <div class="cluster">
      <ccmChip icon-before="✓" label="Verified" color="success" />
      <ccmChip icon-before="★" label="Featured" color="warning" />
      <ccmChip icon-before="🏷" label="Tagged" color="primary" />
      <ccmChip icon-before="📁" label="Folder" color="info" />
    </div>

    <h3>Icon After</h3>
    <div class="cluster">
      <ccmChip label="Next" icon-after="→" color="primary" />
      <ccmChip label="External" icon-after="↗" color="info" />
      <ccmChip label="Download" icon-after="↓" color="success" />
    </div>

    <h3>Both Icons</h3>
    <div class="cluster">
      <ccmChip icon-before="←" label="Previous" icon-after="→" color="neutral" />
    </div>
  </div>
</ccmSection>

<ccmSection>
  <div class="stack">
    <h2>Dismissible Tags</h2>
    <p class="description">Click the close button to remove tags</p>
    <div class="cluster">
      <ccmChip
        v-for="tag in tags"
        :key="tag.id"
        :label="tag.name"
        :color="tag.color"
        dismissible
        @dismiss="removeTag(tag.id)"
      />
    </div>
  </div>
</ccmSection>

    <!-- Interactive Filters -->
<ccmSection>
  <div class="stack">
      <h2>Interactive Filter Chips</h2>
      <p class="description">Click to toggle active state</p>
      <div class="cluster">
        <ccmChip
          v-for="filter in filters"
          :key="filter.id"
          :label="filter.name"
          :color="filter.active ? 'primary' : 'neutral'"
          :variant="filter.active ? 'filled' : 'outlined'"
          interactive
          @click="toggleFilter(filter.id)"
        />
      </div>
      <p class="active-filters">
        Active filters: {{ activeFiltersText }}
      </p>
    </div>
</ccmSection>

<!-- Link Chips -->
<ccmSection>
  <div class="stack">
    <h2>Link Chips</h2>
    <p class="description">Navigable chips using NuxtLink</p>
    <!-- Disabled State -->
  
    <h2>Disabled State</h2>
    <div class="cluster">
      <ccmChip label="Disabled" disabled />
      <ccmChip label="Disabled Primary" color="primary" disabled />
      <ccmChip label="Disabled Interactive" interactive disabled />
      <ccmChip label="Disabled Dismissible" dismissible disabled />
    </div>
  </div>
</ccmSection>

    <!-- Custom Colors -->
  <ccmSection>
    <div class="stack">
    <h2>Custom Colors</h2>
    <p class="description">Using customColor prop with design tokens</p>
    <div class="cluster">
      <ccmChip label="Custom 1" custom-color="color-primary-tint-80" />
      <ccmChip label="Custom 2" custom-color="color-success-tint-80" />
      <ccmChip label="Custom 3" custom-color="color-warning-tint-80" />
    </div>
    </div>
  </ccmSection>

    <!-- Real-World Examples -->
  <ccmSection>
    <div class="stack">
    <h2>Real-World Use Cases</h2>

    <h3>Blog Post Tags</h3>
    <div class="cluster">
      <ccmChip label="Vue.js" color="success" size="s" />
      <ccmChip label="TypeScript" color="primary" size="s" />
      <ccmChip label="Nuxt" color="info" size="s" />
      <ccmChip label="CUBE CSS" color="neutral" size="s" />
    </div>

    <h3>Status Indicators</h3>
    <div class="cluster">
      <ccmChip icon-before="✓" label="Published" color="success" variant="filled" size="s" />
      <ccmChip icon-before="•" label="Draft" color="warning" variant="outlined" size="s" />
      <ccmChip icon-before="✕" label="Archived" color="error" variant="minimal" size="s" />
    </div>

    <h3>User-Selected Filters</h3>
    <div class="cluster">
      <ccmChip label="JavaScript" color="primary" dismissible @dismiss="() => {}" />
      <ccmChip label="Remote" color="success" dismissible @dismiss="() => {}" />
      <ccmChip label="Full-time" color="info" dismissible @dismiss="() => {}" />
    </div>

    <h3>Category Navigation</h3>
    <div class="cluster">
      <ccmChip to="/docs" icon-before="📚" label="All" variant="minimal" />
      <ccmChip to="/docs/components" icon-before="🧩" label="Components" variant="minimal" />
      <ccmChip to="/docs/guidelines" icon-before="📐" label="Guidelines" variant="minimal" />
      <ccmChip to="/docs/tokens" icon-before="🎨" label="Tokens" variant="minimal" />
    </div>
    </div>
  </ccmSection>

    <!-- Size Comparison Grid -->
  <ccmSection>
    <div class="stack">
    <h2>Size × Variant Comparison</h2>
    <div class="stack">
      <div class="cluster">
        <div class="grid-label">Small</div>
        <ccmChip label="Filled" size="s" variant="filled" color="primary" />
        <ccmChip label="Outlined" size="s" variant="outlined" color="primary" />
        <ccmChip label="Minimal" size="s" variant="minimal" color="primary" />
      </div>
      <div class="cluster">
        <div class="grid-label">Medium</div>
        <ccmChip label="Filled" size="m" variant="filled" color="primary" />
        <ccmChip label="Outlined" size="m" variant="outlined" color="primary" />
        <ccmChip label="Minimal" size="m" variant="minimal" color="primary" />
      </div>
    </div>
    </div>
  </ccmSection>
</NuxtLayout>
</template>

<script setup>
import { ref, computed } from 'vue'

// Dismissible tags demo
const initialTags = [
  { id: 1, name: 'Vue.js', color: 'success' },
  { id: 2, name: 'TypeScript', color: 'primary' },
  { id: 3, name: 'Nuxt', color: 'info' },
  { id: 4, name: 'Design System', color: 'warning' },
  { id: 5, name: 'CUBE CSS', color: 'neutral' }
]

const tags = ref([...initialTags])

const removeTag = (id) => {
  tags.value = tags.value.filter(t => t.id !== id)
}

const _resetTags = () => {
  tags.value = [...initialTags]
}

// Interactive filters demo
const filters = ref([
  { id: 1, name: 'All', active: true },
  { id: 2, name: 'Components', active: false },
  { id: 3, name: 'Guidelines', active: false },
  { id: 4, name: 'Tokens', active: false },
  { id: 5, name: 'Examples', active: false }
])

const toggleFilter = (id) => {
  const filter = filters.value.find(f => f.id === id)
  if (filter) {
    filter.active = !filter.active
  }
}

const activeFiltersText = computed(() => {
  const active = filters.value.filter(f => f.active).map(f => f.name)
  return active.length > 0 ? active.join(', ') : 'None'
})
</script>

<style scoped>

</style>
