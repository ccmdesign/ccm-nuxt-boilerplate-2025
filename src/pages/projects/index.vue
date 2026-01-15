<template>
  <div>
    <ccm-section>
      <div class="stack" data-space="s">
        <ccm-button to="/projects/ccmdesign">CCM Design</ccm-button>
        <ccm-button to="/projects/rezende-goncalves">Rezende Goncalves</ccm-button>
      </div>
    </ccm-section>
  </div>
</template>

<script setup>
const selectedFilter = ref('all')

// Fetch all projects
const { data: allProjects } = await useAsyncData('projects', () => {
  return queryCollection('projects')
    .select('path', 'title', 'excerpt', 'category', 'status', 'created_at')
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
    filters.push({ label: date, value: date })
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
