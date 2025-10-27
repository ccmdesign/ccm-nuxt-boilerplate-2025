<template>
  <NuxtLayout 
    name="enhanced-hybrid"
    hero-title="ccmChip"
    hero-description="Compact, interactive element for tags, labels, categories, and filters"
    hero-brow="Components"
    content-slug="ccm-chip"
    show-sidebar
  >
    <!-- Demo Section -->
    <template #demo>
      <div class="stack">
        <h2>Interactive Demo</h2>
        <p class="description">Try the chip component with different configurations</p>

        <!-- Basic Examples -->
        <ccmSection>
          <div class="stack">
            <h3>Basic Chips</h3>
            <div class="cluster">
              <ccmChip label="Default" @click="handleClick('default')" />
              <ccmChip label="Category" @click="handleClick('category')" />
              <ccmChip label="Tag" @click="handleClick('tag')" />
            </div>
            <p class="active-filters">Last clicked: {{ lastClicked || 'None' }}</p>
          </div>
        </ccmSection>

        <!-- Size Variants -->
        <ccmSection>
          <div class="stack">
            <h3>Size Variants</h3>
            <div class="cluster">
              <ccmChip label="Small" size="s" @click="handleClick('small')" />
              <ccmChip label="Medium" size="m" @click="handleClick('medium')" />
            </div>
          </div>
        </ccmSection>

        <!-- Interactive Filter Chips -->
        <ccmSection>
          <div class="stack">
            <h3>Interactive Filter Chips</h3>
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

        <!-- Dismissible Chips -->
        <ccmSection>
          <div class="stack">
            <h3>Dismissible Tags</h3>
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
            <ccmButton v-if="tags.length === 0" @click="resetTags" size="s">
              Reset Tags
            </ccmButton>
          </div>
        </ccmSection>
      </div>
    </template>

    <!-- Additional Content -->
    <template #additional>
      <ccmSection>
        <div class="stack">
          <h2>Real-world Use Cases</h2>
          
          <h3>Blog Post Tags</h3>
          <div class="cluster">
            <ccmChip label="Vue.js" color="success" size="s" />
            <ccmChip label="TypeScript" color="primary" size="s" />
            <ccmChip label="Nuxt" color="info" size="s" />
            <ccmChip label="Design System" color="warning" size="s" />
          </div>

          <h3>Status Indicators</h3>
          <div class="cluster">
            <ccmChip icon-before="✓" label="Published" color="success" variant="filled" size="s" />
            <ccmChip icon-before="•" label="Draft" color="warning" variant="outlined" size="s" />
            <ccmChip icon-before="🔄" label="In Review" color="info" variant="filled" size="s" />
          </div>

          <h3>User Roles</h3>
          <div class="cluster">
            <ccmChip label="Admin" color="error" variant="filled" />
            <ccmChip label="Editor" color="primary" variant="filled" />
            <ccmChip label="Viewer" color="neutral" variant="outlined" />
          </div>
        </div>
      </ccmSection>
    </template>
  </NuxtLayout>
</template>

<script setup>
import { ref, computed } from 'vue'

// Page meta
definePageMeta({
  layout: 'enhanced-hybrid'
})

// Demo state
const lastClicked = ref('')
const clickCount = ref(0)

// Interactive filters
const filters = ref([
  { id: 1, name: 'Frontend', active: false },
  { id: 2, name: 'Backend', active: false },
  { id: 3, name: 'Design', active: true },
  { id: 4, name: 'DevOps', active: false }
])

// Dismissible tags
const tags = ref([
  { id: 1, name: 'Vue.js', color: 'success' },
  { id: 2, name: 'Nuxt', color: 'primary' },
  { id: 3, name: 'TypeScript', color: 'info' },
  { id: 4, name: 'Tailwind', color: 'warning' }
])

// Computed properties
const activeFiltersText = computed(() => {
  const active = filters.value.filter(f => f.active)
  return active.length > 0 ? active.map(f => f.name).join(', ') : 'None'
})

// Event handlers
const handleClick = (action) => {
  lastClicked.value = action
  clickCount.value++
}

const toggleFilter = (id) => {
  const filter = filters.value.find(f => f.id === id)
  if (filter) {
    filter.active = !filter.active
  }
}

const removeTag = (id) => {
  tags.value = tags.value.filter(tag => tag.id !== id)
}

const resetTags = () => {
  tags.value = [
    { id: 1, name: 'Vue.js', color: 'success' },
    { id: 2, name: 'Nuxt', color: 'primary' },
    { id: 3, name: 'TypeScript', color: 'info' },
    { id: 4, name: 'Tailwind', color: 'warning' }
  ]
}

// SEO
useHead({
  title: 'ccmChip - Enhanced Documentation & Demo',
  meta: [
    { name: 'description', content: 'Interactive demo and comprehensive documentation for the ccmChip component' }
  ]
})
</script>

<style scoped>
.active-filters {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
  margin-top: var(--space-s);
}

h3 {
  margin-bottom: var(--space-s);
}

h4 {
  margin-bottom: var(--space-xs);
  color: var(--color-base-tint-20);
}
</style>
