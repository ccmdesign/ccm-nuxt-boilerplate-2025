<template>
  <NuxtLayout
    name="demo"
    component-name="ccmButton"
    description="Primary button component for user actions and interactions"
    docs-path="/docs/components/ccm-button"
  >
    <!-- Basic Examples -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <p class="description">Default button configurations for common use cases</p>
        <div class="cluster">
          <ccmButton>Default Button</ccmButton>
          <ccmButton variant="secondary">Secondary Button</ccmButton>
          <ccmButton variant="ghost">Ghost Button</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Sizes -->
    <ccmSection>
      <div class="stack">
        <h2>Sizes</h2>
        <p class="description">Available size variants: s, m, l, xl</p>

        <h3>Primary Buttons</h3>
        <div class="cluster">
          <ccmButton size="s">Small</ccmButton>
          <ccmButton size="m">Medium (Default)</ccmButton>
          <ccmButton size="l">Large</ccmButton>
          <ccmButton size="xl">Extra Large</ccmButton>
        </div>

        <h3>Secondary Buttons</h3>
        <div class="cluster">
          <ccmButton variant="secondary" size="s">Small</ccmButton>
          <ccmButton variant="secondary" size="m">Medium</ccmButton>
          <ccmButton variant="secondary" size="l">Large</ccmButton>
          <ccmButton variant="secondary" size="xl">Extra Large</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Variants -->
    <ccmSection>
      <div class="stack">
        <h2>Variants</h2>

        <h3>Primary</h3>
        <p class="description">Highest priority actions (submit, save, confirm)</p>
        <div class="cluster">
          <ccmButton variant="primary">Primary Action</ccmButton>
          <ccmButton variant="primary" color="primary">Primary Color</ccmButton>
          <ccmButton variant="primary" color="success">Success Action</ccmButton>
          <ccmButton variant="primary" color="warning">Warning Action</ccmButton>
        </div>

        <h3>Secondary</h3>
        <p class="description">Medium priority actions (cancel, back, alternative actions)</p>
        <div class="cluster">
          <ccmButton variant="secondary">Secondary Action</ccmButton>
          <ccmButton variant="secondary" color="primary">Primary Color</ccmButton>
          <ccmButton variant="secondary" color="info">Info Action</ccmButton>
        </div>

        <h3>Ghost</h3>
        <p class="description">Low priority or inline actions</p>
        <div class="cluster">
          <ccmButton variant="ghost">Ghost Action</ccmButton>
          <ccmButton variant="ghost" size="s">Small Ghost</ccmButton>
          <ccmButton variant="ghost" size="l">Large Ghost</ccmButton>
        </div>

        <h3>Unstyled</h3>
        <p class="description">No default styling, for custom implementations</p>
        <div class="cluster">
          <ccmButton variant="unstyled">Unstyled Button</ccmButton>
          <ccmButton variant="unstyled" size="s">Small Unstyled</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Colors -->
    <ccmSection>
      <div class="stack">
        <h2>Colors</h2>

        <h3>Primary Variant Colors</h3>
        <div class="cluster">
          <ccmButton variant="primary" color="primary">Primary</ccmButton>
          <ccmButton variant="primary" color="secondary">Secondary</ccmButton>
          <ccmButton variant="primary" color="base">Base</ccmButton>
          <ccmButton variant="primary" color="accent">Accent</ccmButton>
          <ccmButton variant="primary" color="success">Success</ccmButton>
          <ccmButton variant="primary" color="fail">Fail</ccmButton>
          <ccmButton variant="primary" color="warning">Warning</ccmButton>
          <ccmButton variant="primary" color="info">Info</ccmButton>
        </div>

        <h3>Secondary Variant Colors</h3>
        <div class="cluster">
          <ccmButton variant="secondary" color="primary">Primary</ccmButton>
          <ccmButton variant="secondary" color="secondary">Secondary</ccmButton>
          <ccmButton variant="secondary" color="base">Base</ccmButton>
          <ccmButton variant="secondary" color="accent">Accent</ccmButton>
          <ccmButton variant="secondary" color="success">Success</ccmButton>
          <ccmButton variant="secondary" color="fail">Fail</ccmButton>
          <ccmButton variant="secondary" color="warning">Warning</ccmButton>
          <ccmButton variant="secondary" color="info">Info</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- States -->
    <ccmSection>
      <div class="stack">
        <h2>States</h2>

        <h3>Disabled State</h3>
        <div class="cluster">
          <ccmButton disabled>Disabled Primary</ccmButton>
          <ccmButton variant="secondary" disabled>Disabled Secondary</ccmButton>
          <ccmButton variant="ghost" disabled>Disabled Ghost</ccmButton>
          <ccmButton variant="primary" color="success" disabled>Disabled Success</ccmButton>
        </div>

        <h3>Disabled with Sizes</h3>
        <div class="cluster">
          <ccmButton size="s" disabled>Small Disabled</ccmButton>
          <ccmButton size="m" disabled>Medium Disabled</ccmButton>
          <ccmButton size="l" disabled>Large Disabled</ccmButton>
          <ccmButton size="xl" disabled>XL Disabled</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Links and Navigation -->
    <ccmSection>
      <div class="stack">
        <h2>Links and Navigation</h2>

        <h3>Internal Links (NuxtLink)</h3>
        <p class="description">Buttons that navigate using Vue Router</p>
        <div class="cluster">
          <ccmButton to="/">Home</ccmButton>
          <ccmButton to="/docs" variant="secondary">Documentation</ccmButton>
          <ccmButton to="/docs/chips" variant="ghost">Chips Demo</ccmButton>
        </div>

        <h3>External Links</h3>
        <p class="description">Buttons that link to external URLs</p>
        <div class="cluster">
          <ccmButton href="https://nuxt.com" variant="primary">Nuxt Website</ccmButton>
          <ccmButton href="https://vuejs.org" variant="secondary">Vue Website</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Real-World Use Cases -->
    <ccmSection>
      <div class="stack">
        <h2>Real-World Use Cases</h2>

        <h3>Form Actions</h3>
        <div class="cluster">
          <ccmButton variant="primary" color="success">Save Changes</ccmButton>
          <ccmButton variant="secondary">Cancel</ccmButton>
          <ccmButton variant="ghost">Reset Form</ccmButton>
        </div>

        <h3>Destructive Actions</h3>
        <div class="cluster">
          <ccmButton variant="primary" color="fail">Delete Account</ccmButton>
          <ccmButton variant="secondary" color="warning">Remove Item</ccmButton>
        </div>

        <h3>Call to Action</h3>
        <div class="cluster">
          <ccmButton variant="primary" color="accent" size="l">Get Started</ccmButton>
          <ccmButton variant="secondary" size="l">Learn More</ccmButton>
        </div>

        <h3>Navigation Actions</h3>
        <div class="cluster">
          <ccmButton to="/" size="s">← Back</ccmButton>
          <ccmButton to="/next" variant="primary" size="s">Next →</ccmButton>
        </div>

        <h3>Status Actions</h3>
        <div class="cluster">
          <ccmButton variant="primary" color="success" size="s">Approve</ccmButton>
          <ccmButton variant="secondary" color="warning" size="s">Pending</ccmButton>
          <ccmButton variant="secondary" color="fail" size="s">Reject</ccmButton>
          <ccmButton variant="ghost" color="info" size="s">Review</ccmButton>
        </div>
      </div>
    </ccmSection>

    <!-- Size × Variant Comparison -->
    <ccmSection>
      <div class="stack">
        <h2>Size × Variant Comparison</h2>
        <div class="stack">
          <div class="cluster">
            <div class="grid-label">Small</div>
            <ccmButton variant="primary" size="s">Primary</ccmButton>
            <ccmButton variant="secondary" size="s">Secondary</ccmButton>
            <ccmButton variant="ghost" size="s">Ghost</ccmButton>
          </div>
          <div class="cluster">
            <div class="grid-label">Medium</div>
            <ccmButton variant="primary" size="m">Primary</ccmButton>
            <ccmButton variant="secondary" size="m">Secondary</ccmButton>
            <ccmButton variant="ghost" size="m">Ghost</ccmButton>
          </div>
          <div class="cluster">
            <div class="grid-label">Large</div>
            <ccmButton variant="primary" size="l">Primary</ccmButton>
            <ccmButton variant="secondary" size="l">Secondary</ccmButton>
            <ccmButton variant="ghost" size="l">Ghost</ccmButton>
          </div>
          <div class="cluster">
            <div class="grid-label">Extra Large</div>
            <ccmButton variant="primary" size="xl">Primary</ccmButton>
            <ccmButton variant="secondary" size="xl">Secondary</ccmButton>
            <ccmButton variant="ghost" size="xl">Ghost</ccmButton>
          </div>
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>

<script setup>
// No state needed for static demo
</script>

<style scoped>
/* No custom styles needed - CUBE CSS handles all layout */
</style>
