<template>
  <div class="demo-page">
    <ccmHero>
      <template #top>
        <ccmTopbar />
      </template>

      <hgroup>
        <p class="brow">Component Demo</p>
        <h1>ccmChip</h1>
        <p class="tagline">Compact, interactive elements for tags, labels, categories, and filters</p>
      </hgroup>
    </ccmHero>

    <ccmSection>
      <div class="demo-container">
        <!-- Basic Chips -->
        <section class="demo-section">
          <h2>Basic Chips</h2>
          <div class="chip-group">
            <ccmChip label="Default" />
            <ccmChip label="Category" />
            <ccmChip label="Tag" />
          </div>
        </section>

        <!-- Sizes -->
        <section class="demo-section">
          <h2>Sizes</h2>
          <div class="chip-group">
            <ccmChip label="Small" size="s" />
            <ccmChip label="Medium (Default)" size="m" />
          </div>
        </section>

        <!-- Variants -->
        <section class="demo-section">
          <h2>Variants</h2>
          <h3>Filled</h3>
          <div class="chip-group">
            <ccmChip label="Neutral" variant="filled" color="neutral" />
            <ccmChip label="Primary" variant="filled" color="primary" />
            <ccmChip label="Success" variant="filled" color="success" />
            <ccmChip label="Warning" variant="filled" color="warning" />
            <ccmChip label="Error" variant="filled" color="error" />
            <ccmChip label="Info" variant="filled" color="info" />
          </div>

          <h3>Outlined</h3>
          <div class="chip-group">
            <ccmChip label="Neutral" variant="outlined" color="neutral" />
            <ccmChip label="Primary" variant="outlined" color="primary" />
            <ccmChip label="Success" variant="outlined" color="success" />
            <ccmChip label="Warning" variant="outlined" color="warning" />
            <ccmChip label="Error" variant="outlined" color="error" />
            <ccmChip label="Info" variant="outlined" color="info" />
          </div>

          <h3>Minimal</h3>
          <div class="chip-group">
            <ccmChip label="Neutral" variant="minimal" color="neutral" />
            <ccmChip label="Primary" variant="minimal" color="primary" />
            <ccmChip label="Success" variant="minimal" color="success" />
            <ccmChip label="Warning" variant="minimal" color="warning" />
            <ccmChip label="Error" variant="minimal" color="error" />
            <ccmChip label="Info" variant="minimal" color="info" />
          </div>
        </section>

        <!-- With Icons -->
        <section class="demo-section">
          <h2>With Icons</h2>
          <h3>Icon Before</h3>
          <div class="chip-group">
            <ccmChip icon-before="✓" label="Verified" color="success" />
            <ccmChip icon-before="★" label="Featured" color="warning" />
            <ccmChip icon-before="🏷" label="Tagged" color="primary" />
            <ccmChip icon-before="📁" label="Folder" color="info" />
          </div>

          <h3>Icon After</h3>
          <div class="chip-group">
            <ccmChip label="Next" icon-after="→" color="primary" />
            <ccmChip label="External" icon-after="↗" color="info" />
            <ccmChip label="Download" icon-after="↓" color="success" />
          </div>

          <h3>Both Icons</h3>
          <div class="chip-group">
            <ccmChip icon-before="←" label="Previous" icon-after="→" color="neutral" />
          </div>
        </section>

        <!-- Dismissible -->
        <section class="demo-section">
          <h2>Dismissible Tags</h2>
          <p class="description">Click the close button to remove tags</p>
          <div class="chip-group">
            <ccmChip
              v-for="tag in tags"
              :key="tag.id"
              :label="tag.name"
              :color="tag.color"
              dismissible
              @dismiss="removeTag(tag.id)"
            />
          </div>
          <button v-if="tags.length === 0" @click="resetTags" class="reset-button">
            Reset Tags
          </button>
        </section>

        <!-- Interactive Filters -->
        <section class="demo-section">
          <h2>Interactive Filter Chips</h2>
          <p class="description">Click to toggle active state</p>
          <div class="chip-group">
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
        </section>

        <!-- Link Chips -->
        <section class="demo-section">
          <h2>Link Chips</h2>
          <p class="description">Navigable chips using NuxtLink</p>
          <div class="chip-group">
            <ccmChip to="/docs" label="Documentation" icon-before="📖" variant="outlined" />
            <ccmChip to="/docs/components" label="Components" icon-before="🧩" variant="outlined" />
            <ccmChip to="/docs/guidelines" label="Guidelines" icon-before="📐" variant="outlined" />
          </div>
        </section>

        <!-- Disabled State -->
        <section class="demo-section">
          <h2>Disabled State</h2>
          <div class="chip-group">
            <ccmChip label="Disabled" disabled />
            <ccmChip label="Disabled Primary" color="primary" disabled />
            <ccmChip label="Disabled Interactive" interactive disabled />
            <ccmChip label="Disabled Dismissible" dismissible disabled />
          </div>
        </section>

        <!-- Custom Colors -->
        <section class="demo-section">
          <h2>Custom Colors</h2>
          <p class="description">Using customColor prop with design tokens</p>
          <div class="chip-group">
            <ccmChip label="Custom 1" custom-color="color-primary-tint-80" />
            <ccmChip label="Custom 2" custom-color="color-success-tint-80" />
            <ccmChip label="Custom 3" custom-color="color-warning-tint-80" />
          </div>
        </section>

        <!-- Real-World Examples -->
        <section class="demo-section">
          <h2>Real-World Use Cases</h2>

          <h3>Blog Post Tags</h3>
          <div class="chip-group">
            <ccmChip label="Vue.js" color="success" size="s" />
            <ccmChip label="TypeScript" color="primary" size="s" />
            <ccmChip label="Nuxt" color="info" size="s" />
            <ccmChip label="CUBE CSS" color="neutral" size="s" />
          </div>

          <h3>Status Indicators</h3>
          <div class="chip-group">
            <ccmChip icon-before="✓" label="Published" color="success" variant="filled" size="s" />
            <ccmChip icon-before="•" label="Draft" color="warning" variant="outlined" size="s" />
            <ccmChip icon-before="✕" label="Archived" color="error" variant="minimal" size="s" />
          </div>

          <h3>User-Selected Filters</h3>
          <div class="chip-group">
            <ccmChip label="JavaScript" color="primary" dismissible @dismiss="() => {}" />
            <ccmChip label="Remote" color="success" dismissible @dismiss="() => {}" />
            <ccmChip label="Full-time" color="info" dismissible @dismiss="() => {}" />
          </div>

          <h3>Category Navigation</h3>
          <div class="chip-group">
            <ccmChip to="/docs" icon-before="📚" label="All" variant="minimal" />
            <ccmChip to="/docs/components" icon-before="🧩" label="Components" variant="minimal" />
            <ccmChip to="/docs/guidelines" icon-before="📐" label="Guidelines" variant="minimal" />
            <ccmChip to="/docs/tokens" icon-before="🎨" label="Tokens" variant="minimal" />
          </div>
        </section>

        <!-- Size Comparison Grid -->
        <section class="demo-section">
          <h2>Size × Variant Comparison</h2>
          <div class="comparison-grid">
            <div class="grid-row">
              <div class="grid-label">Small</div>
              <ccmChip label="Filled" size="s" variant="filled" color="primary" />
              <ccmChip label="Outlined" size="s" variant="outlined" color="primary" />
              <ccmChip label="Minimal" size="s" variant="minimal" color="primary" />
            </div>
            <div class="grid-row">
              <div class="grid-label">Medium</div>
              <ccmChip label="Filled" size="m" variant="filled" color="primary" />
              <ccmChip label="Outlined" size="m" variant="outlined" color="primary" />
              <ccmChip label="Minimal" size="m" variant="minimal" color="primary" />
            </div>
          </div>
        </section>
      </div>
    </ccmSection>
  </div>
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

const resetTags = () => {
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
.demo-page {
  min-height: 100vh;
}

.demo-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-xl) var(--space-m);
}

.demo-section {
  margin-block-end: var(--space-2xl);
}

.demo-section h2 {
  font-size: var(--font-size-xl);
  margin-block-end: var(--space-l);
  color: var(--color-neutral-shade-10);
}

.demo-section h3 {
  font-size: var(--font-size-l);
  margin-block-start: var(--space-l);
  margin-block-end: var(--space-m);
  color: var(--color-neutral-shade-30);
}

.description {
  margin-block-end: var(--space-m);
  color: var(--color-neutral-shade-30);
  font-size: var(--font-size-m);
}

.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);
  padding: var(--space-m);
  background-color: var(--color-neutral-tint-95);
  border-radius: var(--border-radius-m);
  border: 1px solid var(--color-neutral-tint-80);
}

.reset-button {
  margin-block-start: var(--space-m);
  padding: var(--space-s) var(--space-m);
  background-color: var(--color-primary);
  color: var(--color-neutral-tint-100);
  border: none;
  border-radius: var(--border-radius-m);
  font-family: var(--font-family-base);
  font-size: var(--font-size-s);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.reset-button:hover {
  background-color: var(--color-primary-shade-20);
}

.active-filters {
  margin-block-start: var(--space-m);
  padding: var(--space-s) var(--space-m);
  background-color: var(--color-neutral-tint-95);
  border-radius: var(--border-radius-s);
  font-size: var(--font-size-s);
  color: var(--color-neutral-shade-30);
}

.comparison-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
  padding: var(--space-m);
  background-color: var(--color-neutral-tint-95);
  border-radius: var(--border-radius-m);
  border: 1px solid var(--color-neutral-tint-80);
}

.grid-row {
  display: flex;
  align-items: center;
  gap: var(--space-m);
}

.grid-label {
  min-width: 80px;
  font-weight: var(--font-weight-medium);
  color: var(--color-neutral-shade-30);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .demo-container {
    padding: var(--space-l) var(--space-s);
  }

  .chip-group {
    padding: var(--space-s);
  }

  .grid-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .grid-label {
    min-width: auto;
  }
}
</style>
