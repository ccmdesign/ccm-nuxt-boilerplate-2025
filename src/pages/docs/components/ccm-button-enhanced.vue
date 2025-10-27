<template>
  <NuxtLayout name="enhanced-hybrid">
    <!-- Hero Configuration -->
    <template #hero>
      <ccmHero background-color="color-primary-tint-20" size="l">
        <hgroup>
          <p class="brow">Components</p>
          <h1>ccmButton</h1>
          <p class="tagline">Versatile button component with multiple variants and interactive states</p>
        </hgroup>

        <template #bottom>
          <div class="hero-actions">
            <ccmButton to="/docs/components/ccm-button" variant="ghost" size="s">
              📖 View Documentation
            </ccmButton>
            <ccmButton to="/docs/components/ccm-button" variant="ghost" size="s">
              🎨 Try Interactive Demo
            </ccmButton>
          </div>

          <div class="hero-chips">
            <ccmChip label="Ready" color="success" size="s" />
            <ccmChip label="High" color="error" size="s" />
            <ccmChip label="Interactive" color="primary" size="s" />
          </div>
        </template>
      </ccmHero>
    </template>

    <!-- Interactive Demo Section -->
    <template #demo>
      <div class="stack">
        <h2>Interactive Demo</h2>
        <p class="description">Try the button component with different configurations</p>

        <!-- Size Demo -->
        <ccmSection>
          <div class="stack">
            <h3>Size Variants</h3>
            <div class="cluster">
              <ccmButton size="s" @click="handleClick('small')">Small</ccmButton>
              <ccmButton size="m" @click="handleClick('medium')">Medium</ccmButton>
              <ccmButton size="l" @click="handleClick('large')">Large</ccmButton>
              <ccmButton size="xl" @click="handleClick('extra-large')">Extra Large</ccmButton>
            </div>
            <p class="active-filters">Last clicked: {{ lastClicked || 'None' }}</p>
          </div>
        </ccmSection>

        <!-- Variant Demo -->
        <ccmSection>
          <div class="stack">
            <h3>Visual Variants</h3>
            <div class="cluster">
              <ccmButton variant="primary" @click="handleClick('primary')">Primary</ccmButton>
              <ccmButton variant="secondary" @click="handleClick('secondary')">Secondary</ccmButton>
              <ccmButton variant="ghost" @click="handleClick('ghost')">Ghost</ccmButton>
            </div>
          </div>
        </ccmSection>

        <!-- Color Demo -->
        <ccmSection>
          <div class="stack">
            <h3>Color Variants</h3>
            <div class="cluster">
              <ccmButton color="primary" @click="handleClick('primary-color')">Primary</ccmButton>
              <ccmButton color="success" @click="handleClick('success')">Success</ccmButton>
              <ccmButton color="warning" @click="handleClick('warning')">Warning</ccmButton>
              <ccmButton color="error" @click="handleClick('error')">Error</ccmButton>
            </div>
          </div>
        </ccmSection>

        <!-- State Demo -->
        <ccmSection>
          <div class="stack">
            <h3>Interactive States</h3>
            <div class="cluster">
              <ccmButton :disabled="isDisabled" @click="toggleDisabled">
                {{ isDisabled ? 'Disabled' : 'Click to Disable' }}
              </ccmButton>
              <ccmButton :loading="isLoading" @click="simulateLoading">
                {{ isLoading ? 'Loading...' : 'Click to Load' }}
              </ccmButton>
              <ccmButton @click="resetDemo">Reset Demo</ccmButton>
            </div>
          </div>
        </ccmSection>

        <!-- Real-world Examples -->
        <ccmSection>
          <div class="stack">
            <h3>Real-world Examples</h3>
            
            <h4>Form Actions</h4>
            <div class="cluster">
              <ccmButton variant="primary" @click="handleClick('save')">Save Changes</ccmButton>
              <ccmButton variant="ghost" @click="handleClick('cancel')">Cancel</ccmButton>
            </div>

            <h4>Navigation Actions</h4>
            <div class="cluster">
              <ccmButton variant="secondary" to="/docs">← Back to Docs</ccmButton>
              <ccmButton variant="primary" to="/docs/components">Next Component →</ccmButton>
            </div>

            <h4>Destructive Actions</h4>
            <div class="cluster">
              <ccmButton color="error" variant="ghost" @click="handleClick('delete')">Delete Item</ccmButton>
              <ccmButton color="error" @click="handleClick('confirm')">Confirm Delete</ccmButton>
            </div>
          </div>
        </ccmSection>
      </div>
    </template>

    <!-- Additional Content Section -->
    <template #additional>
      <ccmSection>
        <div class="stack">
          <h2>Usage Guidelines</h2>
          
          <h3>When to Use ccmButton</h3>
          <div class="stack">
            <p>Use ccmButton for:</p>
            <ul>
              <li>Form submissions and actions</li>
              <li>Navigation between pages</li>
              <li>Triggering modals and dialogs</li>
              <li>Primary and secondary actions in interfaces</li>
            </ul>
          </div>

          <h3>Accessibility Guidelines</h3>
          <div class="stack">
            <p>Buttons should:</p>
            <ul>
              <li>Have descriptive text or aria-labels</li>
              <li>Be keyboard accessible</li>
              <li>Have proper focus states</li>
              <li>Include loading states for async actions</li>
            </ul>
          </div>

          <h3>Best Practices</h3>
          <div class="stack">
            <p>Follow these guidelines:</p>
            <ul>
              <li>Use primary variant for main actions</li>
              <li>Use secondary or ghost for secondary actions</li>
              <li>Provide clear feedback for disabled states</li>
              <li>Group related buttons together</li>
            </ul>
          </div>
        </div>
      </ccmSection>
    </template>
  </NuxtLayout>
</template>

<script setup>
import { useDemoState } from '@/composables/useEnhancedDocumentation'

// Page meta
definePageMeta({
  layout: 'enhanced-hybrid'
})

// Demo state management
const demoState = useDemoState({
  lastClicked: '',
  isDisabled: false,
  isLoading: false,
  clickCount: 0
})

// Extract reactive state
const lastClicked = computed(() => demoState.state.value.lastClicked)
const isDisabled = computed(() => demoState.state.value.isDisabled)
const isLoading = computed(() => demoState.state.value.isLoading)
const clickCount = computed(() => demoState.state.value.clickCount)

// Event handlers
const handleClick = (action) => {
  demoState.updateState({
    ...demoState.state.value,
    lastClicked: action,
    clickCount: clickCount.value + 1
  })
}

const toggleDisabled = () => {
  demoState.updateState({
    ...demoState.state.value,
    isDisabled: !isDisabled.value,
    lastClicked: isDisabled.value ? 'enabled' : 'disabled'
  })
}

const simulateLoading = async () => {
  demoState.updateState({
    ...demoState.state.value,
    isLoading: true,
    lastClicked: 'loading-started'
  })

  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 2000))

  demoState.updateState({
    ...demoState.state.value,
    isLoading: false,
    lastClicked: 'loading-completed'
  })
}

const resetDemo = () => {
  demoState.resetState()
}

// SEO
useHead({
  title: 'ccmButton - Enhanced Documentation & Demo',
  meta: [
    { name: 'description', content: 'Interactive demo and comprehensive documentation for the ccmButton component' }
  ]
})
</script>

<style scoped>
.hero-actions {
  display: flex;
  gap: var(--space-s);
  margin-bottom: var(--space-m);
}

.hero-chips {
  display: flex;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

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

ul {
  margin-bottom: var(--space-m);
}

li {
  margin-bottom: var(--space-2xs);
}
</style>
