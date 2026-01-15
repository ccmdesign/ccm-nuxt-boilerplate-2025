<template>
  <div>
    <!-- Date filters using tab buttons -->
    <ccm-section size="s">
      <div
        class="reel filter-scroll"
        data-space="xl"
        role="tablist"
        aria-label="Filter by date"
        @keydown="handleKeydown"
      >
        <ccm-tab-button
          v-for="filter in dateFilters"
          :key="filter.value"
          :ref="el => setFilterRef(filter.value, el)"
          :label="filter.label"
          :active="selectedFilter === filter.value"
          :tabindex="selectedFilter === filter.value ? 0 : -1"
          role="tab"
          @click="selectFilter(filter.value)"
        />
      </div>
    </ccm-section>

    <!-- List of projects (vertical stack) -->
    <ccm-section class="article-list">
      <TransitionGroup name="list" tag="div" class="project-list">
        <ccm-article-card
          v-for="(project, index) in filteredProjects"
          :key="project.path"
          :article="project"
          :style="{ '--i': index }"
        />
      </TransitionGroup>
      <p v-if="!filteredProjects?.length">No projects found.</p>
    </ccm-section>
  </div>
</template>

<style scoped>
.filter-scroll {
  /* Hide scrollbar but keep functionality */
  scrollbar-width: none;
  -ms-overflow-style: none;

  /* Touch optimization */
  -webkit-overflow-scrolling: touch;

  /* Scroll snap for natural feel */
  scroll-snap-type: x proximity;
  scroll-behavior: smooth;

  /* Vertical padding to accommodate scale(2) transform on active filter */
  padding-block: var(--space-l);
}

.filter-scroll::-webkit-scrollbar {
  display: none;
}

/* Edge padding for true centering of first/last items */
.filter-scroll::before,
.filter-scroll::after {
  content: '';
  flex: 0 0 50%;
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .filter-scroll {
    scroll-behavior: auto;
  }
}

/* Sequential fade-in from bottom animation */
.project-list {
  position: relative;
}

.project-list > * + * {
  margin-top: -2px;
}

.list-enter-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
  transition-delay: calc(var(--i, 0) * 0.08s);
}

.list-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
  position: absolute;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.list-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.list-move {
  transition: transform 0.3s ease;
}

/* Respect reduced motion preference for list animations */
@media (prefers-reduced-motion: reduce) {
  .list-enter-active,
  .list-leave-active {
    transition: opacity 0.2s ease;
    transition-delay: 0s;
  }

  .list-enter-from,
  .list-leave-to {
    transform: none;
  }
}
</style>

<script setup>
const route = useRoute()
const category = route.params.category

const selectedFilter = ref('all')

// Template refs for scroll centering
const filterRefs = ref({})

// Check for reduced motion preference
const prefersReducedMotion = ref(false)

onMounted(() => {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Center active filter on initial load (after data loads)
  nextTick(() => centerActiveFilter())
})

// Store refs for each filter button
function setFilterRef(value, el) {
  if (el) {
    filterRefs.value[value] = el
  }
}

// Center the active filter in the viewport
async function centerActiveFilter() {
  await nextTick()
  const activeEl = filterRefs.value[selectedFilter.value]
  if (activeEl?.$el) {
    activeEl.$el.scrollIntoView({
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest'
    })
  }
}

// Select a filter and center it
function selectFilter(value) {
  selectedFilter.value = value
  centerActiveFilter()
}

// Keyboard navigation with arrow keys
function handleKeydown(event) {
  const filters = dateFilters.value
  const currentIndex = filters.findIndex(f => f.value === selectedFilter.value)

  let newIndex = currentIndex

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      newIndex = Math.min(currentIndex + 1, filters.length - 1)
      break
    case 'ArrowLeft':
    case 'ArrowUp':
      newIndex = Math.max(currentIndex - 1, 0)
      break
    case 'Home':
      newIndex = 0
      break
    case 'End':
      newIndex = filters.length - 1
      break
    default:
      return
  }

  if (newIndex !== currentIndex) {
    event.preventDefault()
    const newFilter = filters[newIndex]
    selectedFilter.value = newFilter.value

    // Focus and center the new filter
    nextTick(() => {
      const el = filterRefs.value[newFilter.value]
      if (el?.$el) {
        el.$el.focus()
        centerActiveFilter()
      }
    })
  }
}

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
