<!--
  Component Contract: Documentation Page Template

  Generic documentation page template at src/pages/docs/[component].vue
  Dynamically renders any component's documentation based on parsed metadata.
-->

<template>
  <div class="component-docs">
    <!-- Loading State -->
    <div v-if="loading" class="docs-loading">
      <p>Loading documentation...</p>
    </div>

    <!-- Error State: Component Not Found -->
    <div v-else-if="error" class="docs-error">
      <h1>Documentation not found</h1>
      <p>{{ error }}</p>
      <p>
        Add JSDoc comments to this component.
        <a href="/docs/guidelines/component-standards">View documentation guidelines</a>
      </p>
    </div>

    <!-- Success State: Documentation Content -->
    <div v-else-if="docs" class="docs-content">
      <!-- Header -->
      <header class="docs-header">
        <h1>{{ docs.displayName }}</h1>
        <p v-if="docs.description" class="docs-description">
          {{ docs.description }}
        </p>

        <!-- Metadata Badges -->
        <div class="docs-metadata">
          <span v-if="docs.tags?.category" class="badge">
            {{ getCategoryLabel(docs.tags.category) }}
          </span>
          <span v-if="docs.tags?.standards" class="badge">
            {{ getStandardsLabel(docs.tags.standards) }}
          </span>
        </div>
      </header>

      <!-- Parse Error Warning (if partial parse) -->
      <div v-if="docs.parseError" class="warning-banner">
        ⚠️ Parsing incomplete due to syntax errors. Some documentation may be missing.
      </div>

      <!-- Props Table -->
      <section v-if="docs.props && docs.props.length > 0" class="docs-section">
        <h2>Props</h2>
        <table class="props-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Required</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="prop in docs.props" :key="prop.name">
              <td><code>{{ prop.name }}</code></td>
              <td><code>{{ prop.type }}</code></td>
              <td>{{ prop.required ? 'Yes' : 'No' }}</td>
              <td><code v-if="prop.default !== null">{{ prop.default }}</code></td>
              <td>{{ prop.description }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Examples -->
      <section v-if="docs.examples && docs.examples.length > 0" class="docs-section">
        <h2>Examples</h2>
        <div v-for="(example, index) in docs.examples" :key="index" class="example-block">
          <h3>{{ example.title }}</h3>

          <!-- Live Preview (if compilable) -->
          <div v-if="example.compilable !== false" class="example-preview">
            <component :is="compileExample(example.code)" />
          </div>

          <!-- Syntax Error Warning -->
          <div v-else class="warning-banner">
            ⚠️ This example contains syntax errors and cannot be rendered
          </div>

          <!-- Code Block -->
          <details class="example-code">
            <summary>View Code</summary>
            <pre><code v-html="highlightCode(example.code, 'vue')"></code></pre>
          </details>
        </div>
      </section>

      <!-- Slots -->
      <section v-if="docs.slots && docs.slots.length > 0" class="docs-section">
        <h2>Slots</h2>
        <table class="slots-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="slot in docs.slots" :key="slot.name">
              <td><code>{{ slot.name }}</code></td>
              <td>{{ slot.description }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Events -->
      <section v-if="docs.events && docs.events.length > 0" class="docs-section">
        <h2>Events</h2>
        <table class="events-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="event in docs.events" :key="event.name">
              <td><code>{{ event.name }}</code></td>
              <td><code v-if="event.type">{{ event.type }}</code></td>
              <td>{{ event.description }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Full Source Code -->
      <section class="docs-section">
        <details class="source-code">
          <summary>View Full Source</summary>
          <pre><code v-html="highlightCode(fullSource, 'vue')"></code></pre>
        </details>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Documentation Page Logic
 *
 * Props:
 * - None (uses route params)
 *
 * Composables:
 * - useRoute() - Get component name from URL params
 * - useComponentDocs() - Fetch component metadata
 * - useExampleCompiler() - Compile @example templates
 * - useSyntaxHighlighter() - Highlight code blocks
 *
 * State:
 * - docs: ComponentMetadata - Parsed component documentation
 * - loading: boolean - Loading state
 * - error: string | null - Error state
 * - fullSource: string - Raw component source code
 *
 * Methods:
 * - getCategoryLabel() - Extract category from tags
 * - getStandardsLabel() - Extract standards from tags
 * - compileExample() - Compile Vue template string
 * - highlightCode() - Syntax highlight code block
 */

// Component name from route params
const route = useRoute()
const componentName = computed(() => route.params.component as string)

// Fetch component documentation
const { docs, loading, error } = useComponentDocs(componentName)

// Example compilation
const { compileExample } = useExampleCompiler()

// Syntax highlighting
const { highlightCode } = useSyntaxHighlighter()

// Full source code
const fullSource = computed(() => {
  if (!docs.value) return ''
  // TODO: Read full source from filePath
  return ''
})

// Helper: Extract category label
function getCategoryLabel(categoryTags: BlockTag[]): string {
  return categoryTags[0]?.content || 'Uncategorized'
}

// Helper: Extract standards label
function getStandardsLabel(standardsTags: BlockTag[]): string {
  const standards = standardsTags[0]?.content || ''
  const count = standards.split(',').filter(Boolean).length
  return `${count} Standard${count !== 1 ? 's' : ''}`
}
</script>

<!--
  Styling Notes:
  - Use existing CUBE CSS utilities for layout (padding-block:l, stack:m, etc.)
  - Use existing design tokens for colors (--color-primary, --color-surface-base)
  - No custom CSS unless absolutely necessary
  - Component examples render using component's own scoped styles
  - Syntax highlighting uses Shiki with github-light/github-dark themes
-->
