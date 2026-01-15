<template>
  <div>
    <!-- Date filters using tab buttons -->
    <ccm-section size="s">
      <div class="cluster" data-space="xl">
        <ccm-tab-button
          v-for="filter in dateFilters"
          :key="filter.value"
          :label="filter.label"
          :active="selectedFilter === filter.value"
          @click="selectedFilter = filter.value"
        />
      </div>
    </ccm-section>

    <!-- List of projects (vertical stack) -->
    <ccm-section class="article-list">
      <ccm-article-card
        v-for="project in filteredProjects"
        :key="project.path"
        :article="project"
      />
      <p v-if="!filteredProjects?.length">No projects found.</p>
    </ccm-section>
  </div>
</template>

<style scoped>
.cluster {
  justify-content: center !important;
}
</style>

<script setup>
const route = useRoute()
const category = route.params.category

const selectedFilter = ref('all')

// Format date as "16 Jan"
const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

// Fetch projects for this category
const { data: allProjects } = await useAsyncData(`projects-${category}`, () => {
  return queryCollection('projects')
    .select('path', 'title', 'excerpt', 'category', 'status', 'created_at')
    .where('path', 'LIKE', `/projects/${category}/%`)
    .all()
})

// Extract unique dates from projects
const dateFilters = computed(() => {
  const filters = [{ label: 'All', value: 'all' }]
  if (!allProjects.value) return filters

  const uniqueDates = [...new Set(
    allProjects.value
      .map(p => p.created_at)
      .filter(Boolean)
  )].sort().reverse()

  uniqueDates.forEach(date => {
    filters.push({ label: formatDate(date), value: date })
  })

  return filters
})

// Filter by date
const filteredProjects = computed(() => {
  if (!allProjects.value) return []
  if (selectedFilter.value === 'all') return allProjects.value

  return allProjects.value.filter(p => p.created_at === selectedFilter.value)
})
</script>
