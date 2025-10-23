<template>
  <ccm-section>
    <div class="stack">
      <h2>Documentation</h2>
      <p>Component and utility documentation for our design system.</p>
    </div>
  </ccm-section>

  <!-- Component Examples Section -->
  <ccm-section v-if="examplePages.length">
    <div class="stack">
      <h3>Component Examples</h3>
      <div class="grid" data-gap="s" data-min-width="l">
        <ccm-card
          v-for="page in examplePages"
          :key="page.path"
          :to="page.path"
          size="s"
        >
          <h4>{{ page.category }}</h4>
          <h3>{{ page.title }}</h3>
          <p>{{ page.description }}</p>
        </ccm-card>
      </div>
    </div>
  </ccm-section>

  <!-- Component Status Tracker -->
  <ccm-section v-if="componentsByStatus.length">
    <div class="stack" data-space="l">
      <div class="stack">
        <h3>Component Status Tracker</h3>
        <p>Track the development status and priority of all design system components.</p>
      </div>

      <section v-for="statusGroup in componentsByStatus" :key="statusGroup.status" class="stack">
        <div class="component-status-header">
          <h4>{{ statusGroup.status }} ({{ statusGroup.items.length }})</h4>
        </div>
        <ul class="doc-list">
          <li
            v-for="component in statusGroup.items"
            :key="component.path"
            class="doc-list-item"
          >
            <NuxtLink :to="component.path" class="doc-link">
              <div class="doc-info">
                <span class="doc-title">{{ component.title || component.path.split('/').pop() }}</span>
                <span v-if="component.description" class="doc-description">{{ component.description }}</span>
              </div>
              <div class="doc-meta">
                <span class="doc-category">{{ component.category || 'General' }}</span>
                <span
                  class="doc-priority"
                  :data-priority="component.priority?.toLowerCase()"
                >
                  {{ component.priority || 'Normal' }}
                </span>
                <span class="doc-status" :data-status="statusGroup.status.toLowerCase().replace(' ', '-')">
                  {{ statusGroup.status }}
                </span>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </ccm-section>

  <!-- Markdown Documentation Sections -->
  <ccm-section>
    <div class="stack" data-space="l">
      <section v-for="section in sections" :key="section.title" class="stack">
        <h3>{{ section.title }} ({{ section.items.length }})</h3>
        <ul class="doc-list">
          <li
            v-for="doc in section.items"
            :key="doc.path"
            class="doc-list-item"
          >
            <NuxtLink :to="doc.path" class="doc-link">
              <div class="doc-info">
                <span class="doc-title">{{ doc.title || doc.path.split('/').pop() }}</span>
                <span v-if="doc.description" class="doc-description">{{ doc.description }}</span>
              </div>
              <div class="doc-meta">
                <span v-if="doc.category" class="doc-category">{{ doc.category }}</span>
                <span
                  v-if="doc.priority"
                  class="doc-priority"
                  :data-priority="doc.priority?.toLowerCase()"
                >
                  {{ doc.priority }}
                </span>
                <span
                  v-if="doc.status"
                  class="doc-status"
                  :data-status="doc.status.toLowerCase().replace(' ', '-')"
                >
                  {{ doc.status }}
                </span>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </ccm-section>
</template>

<script setup>
definePageMeta({
  hero: {
    brow: 'Documentation',
    title: 'Documentation',
    tagline: 'Authoritative component and utility docs',
    size: 'l',
    hideTopbar: false
  }
})

// Component example pages (hardcoded Vue pages)
const examplePages = [
  {
    path: '/docs/form-field',
    category: 'Examples',
    title: 'Form Field',
    description: 'Comprehensive examples of ccmFormField component with all variants and use cases'
  },
  {
    path: '/docs/toggle',
    category: 'Examples',
    title: 'Toggle Button',
    description: 'Interactive examples of ccmToggleButton component variations'
  },
  {
    path: '/docs/test-menu',
    category: 'Examples',
    title: 'Menu Components',
    description: 'Test page for ccmMenuButton, ccmMenu, and ccmMenuItem components with keyboard navigation'
  },
  {
    path: '/docs/test',
    category: 'Examples',
    title: 'General Components',
    description: 'Test page showcasing ccmButton, ccmSection, and other core components'
  }
]

// Query markdown documentation
const { data: docs } = await useAsyncData('docs-index', () => {
  return queryCollection('docs').all()
})

// Component status tracker - only component docs with status tracking
const componentsByStatus = computed(() => {
  const all = docs.value || []
  const componentsWithStatus = all.filter(d =>
    d.path?.includes('/docs/components/') &&
    d.status &&
    !d.path.includes('component-standards') &&
    !d.path.includes('component-design-decisions') &&
    !d.path.includes('component-development-guide') &&
    !d.path.includes('component-architecture')
  )

  const statusOrder = ['To Do', 'Draft', 'MVP', 'Ready']
  const grouped = statusOrder.map(status => ({
    status,
    items: componentsWithStatus
      .filter(c => c.status === status)
      .sort((a, b) => {
        // Sort by priority: High > Normal > Low
        const priorityOrder = { High: 0, Normal: 1, Low: 2 }
        const aPriority = priorityOrder[a.priority || 'Normal']
        const bPriority = priorityOrder[b.priority || 'Normal']
        return aPriority - bPriority
      })
  })).filter(g => g.items.length > 0)

  return grouped
})

// Organize all docs by directory (comprehensive listing)
const sections = computed(() => {
  const all = docs.value || []

  // Group docs by their directory structure
  const guidelines = all.filter(d => d.path?.includes('/docs/guidelines/'))
  const tokens = all.filter(d => d.path?.includes('/docs/tokens/'))
  const utilities = all.filter(d => d.path?.includes('/docs/utilities/'))

  // All components (excluding those already shown in status tracker)
  const allComponents = all.filter(d =>
    d.path?.includes('/docs/components/')
  )

  return [
    { title: 'Guidelines', items: guidelines },
    { title: 'Components', items: allComponents },
    { title: 'Design Tokens', items: tokens },
    { title: 'Utilities', items: utilities }
  ].filter(s => s.items.length > 0)
})
</script>

<style scoped>
.component-status-header {
  padding-bottom: var(--space-s);
  border-bottom: 2px solid var(--color-primary);
}

.doc-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.doc-list-item {
  border: 1px solid var(--color-neutral-tint-80);
  border-radius: var(--border-radius-s);
  transition: all 0.2s ease;
}

.doc-list-item:hover {
  border-color: var(--color-primary);
  background-color: var(--color-neutral-tint-95);
}

.doc-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-s) var(--space-m);
  text-decoration: none;
  color: inherit;
  gap: var(--space-m);
}

.doc-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  flex: 1;
  min-width: 0;
}

.doc-title {
  font-weight: 600;
  font-size: var(--font-size-m);
  color: var(--color-neutral-shade-10);
}

.doc-description {
  font-size: var(--font-size-s);
  color: var(--color-neutral-shade-40);
  line-height: 1.4;
}

.doc-meta {
  display: flex;
  gap: var(--space-xs);
  align-items: center;
  flex-shrink: 0;
}

.doc-category {
  padding: var(--space-2xs) var(--space-xs);
  background-color: var(--color-neutral-tint-90);
  border-radius: var(--border-radius-s);
  font-weight: 500;
  font-size: var(--font-size-xs);
  color: var(--color-neutral-shade-30);
}

.doc-priority {
  padding: var(--space-2xs) var(--space-xs);
  border-radius: var(--border-radius-s);
  font-weight: 600;
  text-transform: uppercase;
  font-size: var(--font-size-xs);
  letter-spacing: 0.05em;
}

.doc-priority[data-priority="high"] {
  background-color: var(--color-error-tint-90);
  color: var(--color-error-shade-30);
  border: 1px solid var(--color-error-tint-70);
}

.doc-priority[data-priority="normal"] {
  background-color: var(--color-primary-tint-90);
  color: var(--color-primary-shade-30);
  border: 1px solid var(--color-primary-tint-70);
}

.doc-priority[data-priority="low"] {
  background-color: var(--color-neutral-tint-90);
  color: var(--color-neutral-shade-40);
  border: 1px solid var(--color-neutral-tint-80);
}

.doc-status {
  padding: var(--space-2xs) var(--space-xs);
  border-radius: var(--border-radius-s);
  font-weight: 600;
  text-transform: uppercase;
  font-size: var(--font-size-xs);
  letter-spacing: 0.05em;
}

.doc-status[data-status="to-do"] {
  background-color: var(--color-neutral-tint-90);
  color: var(--color-neutral-shade-30);
  border: 1px solid var(--color-neutral-tint-80);
}

.doc-status[data-status="draft"] {
  background-color: #fff3cd;
  color: #856404;
  border: 1px solid #ffeaa7;
}

.doc-status[data-status="mvp"] {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 1px solid #bee5eb;
}

.doc-status[data-status="ready"] {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

@media (max-width: 768px) {
  .doc-link {
    flex-direction: column;
    align-items: flex-start;
  }

  .doc-meta {
    flex-wrap: wrap;
  }
}
</style>


