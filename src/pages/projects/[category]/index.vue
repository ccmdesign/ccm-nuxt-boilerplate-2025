<template>
  <!-- Action buttons: right-aligned using cluster + split-left -->
  <ccm-section size="s">
    <div class="cluster" data-space="s">
      <span split-left></span>
      <ccm-button variant="ghost" size="s" to="/login">Login</ccm-button>
      <ccm-button variant="ghost" size="s" to="/logout">Logout</ccm-button>
      <ccm-button variant="secondary" size="s" to="/settings">Settings</ccm-button>
    </div>
  </ccm-section>

  <!-- Date filters using chips -->
  <ccm-section size="s">
    <div class="cluster" data-space="xs">
      <ccm-chip
        v-for="filter in dateFilters"
        :key="filter.value"
        :label="filter.label"
        :variant="selectedFilter === filter.value ? 'filled' : 'outlined'"
        :color="selectedFilter === filter.value ? 'primary' : 'neutral'"
        interactive
        @click="selectedFilter = filter.value"
      />
    </div>
  </ccm-section>

  <!-- List of projects (vertical stack) -->
  <ccm-section>
    <div class="stack" data-space="s">
      <article-card
        v-for="project in filteredProjects"
        :key="project.path"
        :article="project"
      />
      <p v-if="!filteredProjects?.length">No projects found.</p>
    </div>
  </ccm-section>
</template>

<script setup>
const route = useRoute()
const category = route.params.category

const dateFilters = [
  { label: 'All Time', value: 'all' },
  { label: 'This Year', value: 'year' },
  { label: 'Last 6 Months', value: '6months' },
  { label: 'Last Month', value: 'month' }
]

const selectedFilter = ref('all')

// Fetch projects for this category
const { data: allProjects } = await useAsyncData(`projects-${category}`, () => {
  return queryCollection('projects')
    .where('path', 'LIKE', `/projects/${category}/%`)
    .all()
})

// Filter by date
const filteredProjects = computed(() => {
  if (!allProjects.value) return []
  if (selectedFilter.value === 'all') return allProjects.value

  const now = new Date()
  const cutoff = new Date()

  if (selectedFilter.value === 'year') cutoff.setFullYear(now.getFullYear() - 1)
  else if (selectedFilter.value === '6months') cutoff.setMonth(now.getMonth() - 6)
  else if (selectedFilter.value === 'month') cutoff.setMonth(now.getMonth() - 1)

  return allProjects.value.filter(p => {
    if (!p.date) return true
    return new Date(p.date) >= cutoff
  })
})
</script>
