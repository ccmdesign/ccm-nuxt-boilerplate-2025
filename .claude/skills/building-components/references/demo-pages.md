# Demo Page Structure

Create demo pages at `src/pages/docs/{name}.vue` for DS components.

## Required Sections

1. **Basic Examples** (always)
2. **Sizes** (if has `size` prop)
3. **Variants** (if has `variant` prop)
4. **Interactive Examples** (if emits events)
5. **States** (if has disabled, loading, etc.)
6. **Real-World Use Cases** (always)

## Template

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmComponentName"
    description="One-sentence description"
    docs-path="/docs/components/ccmComponentName"
  >
    <!-- Basic Examples -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <p class="description">Default component with minimal configuration</p>
        <div class="cluster">
          <ccmComponent label="Example 1" />
          <ccmComponent label="Example 2" />
        </div>
      </div>
    </ccmSection>

    <!-- Sizes -->
    <ccmSection>
      <div class="stack">
        <h2>Sizes</h2>
        <div class="cluster">
          <ccmComponent size="s" label="Small" />
          <ccmComponent size="m" label="Medium" />
          <ccmComponent size="l" label="Large" />
        </div>
      </div>
    </ccmSection>

    <!-- Real-World Use Cases -->
    <ccmSection>
      <div class="stack">
        <h2>Real-World Use Cases</h2>

        <h3>Use Case 1</h3>
        <div class="cluster">
          <!-- Realistic examples -->
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>

<script setup>
import { ref } from 'vue'

// Interactive state if needed
const items = ref([...])
</script>
```

## CUBE CSS Layout

Use `.stack` and `.cluster`, no custom CSS:

```vue
<div class="stack">        <!-- Vertical spacing -->
  <h2>Section Title</h2>
  <div class="cluster">    <!-- Horizontal wrapping -->
    <ccmComponent />
  </div>
</div>
```

## Interactive State Patterns

**Toggle:**
```vue
const activeItems = ref(new Set())
const toggleActive = (id) => {
  if (activeItems.value.has(id)) {
    activeItems.value.delete(id)
  } else {
    activeItems.value.add(id)
  }
}
```

**Filter:**
```vue
const filters = ref([
  { id: 1, name: 'Vue.js', active: false }
])

const toggleFilter = (id) => {
  const filter = filters.value.find(f => f.id === id)
  if (filter) filter.active = !filter.active
}
```

## Best Practices

- Use realistic labels (not "Button 1", "Button 2")
- Show all documented sizes/variants
- Include interactive state display
- 3-5 real-world use cases minimum