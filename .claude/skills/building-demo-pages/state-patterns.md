# Interactive State Patterns

Common patterns for interactive demo examples.

## Toggle Active State

```vue
<script setup>
const activeItems = ref(new Set())

const toggleActive = (id) => {
  if (activeItems.value.has(id)) {
    activeItems.value.delete(id)
  } else {
    activeItems.value.add(id)
  }
}

const isActive = (id) => activeItems.value.has(id)
</script>

<template>
  <ccmComponent
    v-for="item in items"
    :key="item.id"
    :variant="isActive(item.id) ? 'active' : 'default'"
    @click="toggleActive(item.id)"
  />
</template>
```

## Filter/Multi-Select

```vue
<script setup>
const filters = ref([
  { id: 1, name: 'Vue.js', active: false },
  { id: 2, name: 'TypeScript', active: false },
  { id: 3, name: 'Nuxt', active: false }
])

const toggleFilter = (id) => {
  const filter = filters.value.find(f => f.id === id)
  if (filter) filter.active = !filter.active
}

const activeFiltersText = computed(() => {
  const active = filters.value.filter(f => f.active)
  return active.length > 0
    ? active.map(f => f.name).join(', ')
    : 'None'
})
</script>

<template>
  <div class="cluster">
    <ccmChip
      v-for="filter in filters"
      :key="filter.id"
      :label="filter.name"
      :variant="filter.active ? 'filled' : 'outlined'"
      @click="toggleFilter(filter.id)"
    />
  </div>

  <p class="active-filters">
    Active: {{ activeFiltersText }}
  </p>
</template>
```

## Counter/Increment

```vue
<script setup>
const count = ref(0)

const increment = () => count.value++
const decrement = () => {
  if (count.value > 0) count.value--
}
const reset = () => count.value = 0
</script>
```

## Single Selection

```vue
<script setup>
const selected = ref(null)

const selectItem = (id) => {
  selected.value = id
}
</script>
```

## Loading State

```vue
<script setup>
const isLoading = ref(false)
const data = ref(null)

const loadData = async () => {
  isLoading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    data.value = 'Loaded'
  } finally {
    isLoading.value = false
  }
}
</script>
```