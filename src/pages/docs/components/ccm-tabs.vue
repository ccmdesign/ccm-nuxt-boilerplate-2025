<template>
  <!-- Basic Example -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Example</h2>
        <p class="description">Default tabbed interface with horizontal tabs</p>

        <ccmTabs>
          <template #tabs>
            <ccmTab>Profile</ccmTab>
            <ccmTab>Settings</ccmTab>
            <ccmTab>Notifications</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <h3>User Profile</h3>
              <p>Manage your personal information and public profile.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h3>Account Settings</h3>
              <p>Configure your account preferences and security options.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h3>Notification Settings</h3>
              <p>Control how and when you receive notifications.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Sizes -->
    <ccmSection>
      <div class="stack">
        <h2>Sizes</h2>
        <p class="description">Available size variants: s, m, l, xl</p>

        <h3>Small</h3>
        <ccmTabs size="s">
          <template #tabs>
            <ccmTab>Tab 1</ccmTab>
            <ccmTab>Tab 2</ccmTab>
            <ccmTab>Tab 3</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Small tab content with reduced padding and font size.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>This size works well for compact interfaces.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Perfect for sidebars or constrained spaces.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Medium (Default)</h3>
        <ccmTabs size="m">
          <template #tabs>
            <ccmTab>Tab 1</ccmTab>
            <ccmTab>Tab 2</ccmTab>
            <ccmTab>Tab 3</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Default size provides balanced spacing and readability.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Most common choice for general-purpose interfaces.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Works well in most contexts and screen sizes.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Large</h3>
        <ccmTabs size="l">
          <template #tabs>
            <ccmTab>Tab 1</ccmTab>
            <ccmTab>Tab 2</ccmTab>
            <ccmTab>Tab 3</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Large tabs provide more prominence and touch-friendly targets.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Good for primary navigation or mobile interfaces.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Increased spacing improves accessibility.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Extra Large</h3>
        <ccmTabs size="xl">
          <template #tabs>
            <ccmTab>Tab 1</ccmTab>
            <ccmTab>Tab 2</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Extra large tabs make a strong visual statement.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Best for high-impact sections or hero areas.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Variants -->
    <ccmSection>
      <div class="stack">
        <h2>Variants</h2>

        <h3>Default</h3>
        <p class="description">Underline style with border bottom indicator</p>
        <ccmTabs variant="default">
          <template #tabs>
            <ccmTab>Overview</ccmTab>
            <ccmTab>Details</ccmTab>
            <ccmTab>Related</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Default variant uses a simple underline to indicate active tab.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Clean and minimal design that works in most contexts.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Good for content-heavy interfaces.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Pills</h3>
        <p class="description">Rounded pill-style tabs with background fill</p>
        <ccmTabs variant="pills">
          <template #tabs>
            <ccmTab>Home</ccmTab>
            <ccmTab>About</ccmTab>
            <ccmTab>Contact</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Pill variant features rounded tabs with filled backgrounds.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>More prominent and playful design.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Works well for navigation or categories.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Minimal</h3>
        <p class="description">Text-only tabs without borders or backgrounds</p>
        <ccmTabs variant="minimal">
          <template #tabs>
            <ccmTab>One</ccmTab>
            <ccmTab>Two</ccmTab>
            <ccmTab>Three</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Minimal variant removes all borders and backgrounds.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Ultra-clean look for sophisticated interfaces.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Perfect for editorial or content-focused designs.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Enclosed</h3>
        <p class="description">Tabs with borders that connect to panel container</p>
        <ccmTabs variant="enclosed">
          <template #tabs>
            <ccmTab>Files</ccmTab>
            <ccmTab>Code</ccmTab>
            <ccmTab>Preview</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Enclosed variant creates a card-like appearance.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Active tab connects visually to the content area.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Common in file explorers and code editors.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Orientations -->
    <ccmSection>
      <div class="stack">
        <h2>Orientations</h2>

        <h3>Horizontal (Default)</h3>
        <p class="description">Tabs arranged in a horizontal row</p>
        <ccmTabs orientation="horizontal">
          <template #tabs>
            <ccmTab>Dashboard</ccmTab>
            <ccmTab>Analytics</ccmTab>
            <ccmTab>Reports</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Horizontal tabs are the most common orientation.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Natural reading flow from left to right.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Works well on wide screens.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Vertical</h3>
        <p class="description">Tabs arranged in a vertical column (use left/right arrow keys)</p>
        <ccmTabs orientation="vertical">
          <template #tabs>
            <ccmTab>General</ccmTab>
            <ccmTab>Privacy</ccmTab>
            <ccmTab>Security</ccmTab>
            <ccmTab>Advanced</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>Vertical tabs work well for settings pages or sidebars.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Good for many tabs or narrow layouts.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Keyboard navigation uses up/down arrow keys.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Provides more space for tab labels.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- States -->
    <ccmSection>
      <div class="stack">
        <h2>States</h2>

        <h3>Disabled Tabs</h3>
        <p class="description">Tabs can be individually disabled</p>
        <ccmTabs>
          <template #tabs>
            <ccmTab>Available</ccmTab>
            <ccmTab :disabled="true">Disabled</ccmTab>
            <ccmTab>Available</ccmTab>
            <ccmTab :disabled="true">Disabled</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>This tab is available and can be selected.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>This content is associated with a disabled tab.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Another available tab with accessible content.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>This panel is also behind a disabled tab.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Controlled Tabs -->
    <ccmSection>
      <div class="stack">
        <h2>Controlled Tabs</h2>
        <p class="description">Tabs with external control via v-model</p>

        <div class="cluster margin-block:m">
          <ccmButton size="s" @click="activeTab = 0">Go to Tab 1</ccmButton>
          <ccmButton size="s" @click="activeTab = 1">Go to Tab 2</ccmButton>
          <ccmButton size="s" @click="activeTab = 2">Go to Tab 3</ccmButton>
        </div>

        <ccmTabs v-model="activeTab">
          <template #tabs>
            <ccmTab>Tab 1</ccmTab>
            <ccmTab>Tab 2</ccmTab>
            <ccmTab>Tab 3</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>You can control which tab is active programmatically.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Use v-model to bind to a reactive variable.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Great for wizards, multi-step forms, or programmatic navigation.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Manual Activation -->
    <ccmSection>
      <div class="stack">
        <h2>Manual Activation Mode</h2>
        <p class="description">Tabs require explicit activation with Enter or Space key</p>

        <ccmTabs :manual="true">
          <template #tabs>
            <ccmTab>Manual 1</ccmTab>
            <ccmTab>Manual 2</ccmTab>
            <ccmTab>Manual 3</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <p>In manual mode, arrow keys move focus without changing tabs.</p>
              <p>Press Enter or Space to activate the focused tab.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Useful when tab panels load expensive content.</p>
              <p>Users can navigate without triggering panel changes.</p>
            </ccmTabPanel>
            <ccmTabPanel>
              <p>Meets WCAG guidelines for some complex interfaces.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Real-World Use Cases -->
    <ccmSection>
      <div class="stack">
        <h2>Real-World Use Cases</h2>

        <h3>Product Details</h3>
        <ccmTabs>
          <template #tabs>
            <ccmTab>Description</ccmTab>
            <ccmTab>Specifications</ccmTab>
            <ccmTab>Reviews</ccmTab>
            <ccmTab>Shipping</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <h4>Product Description</h4>
              <p>Premium wireless headphones with active noise cancellation.</p>
              <p>Features 30-hour battery life and premium comfort design.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Technical Specifications</h4>
              <ul>
                <li>Driver Size: 40mm</li>
                <li>Frequency Response: 20Hz - 20kHz</li>
                <li>Bluetooth: 5.0</li>
                <li>Battery Life: 30 hours</li>
              </ul>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Customer Reviews</h4>
              <p>⭐⭐⭐⭐⭐ (4.8/5 stars from 234 reviews)</p>
              <p>"Best headphones I've ever owned!" - Sarah M.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Shipping Information</h4>
              <p>Free shipping on orders over $50</p>
              <p>Standard delivery: 3-5 business days</p>
              <p>Express delivery: 1-2 business days</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Dashboard Navigation</h3>
        <ccmTabs variant="pills" size="l">
          <template #tabs>
            <ccmTab>Overview</ccmTab>
            <ccmTab>Analytics</ccmTab>
            <ccmTab>Reports</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <h4>Dashboard Overview</h4>
              <p>Welcome back! Here's your dashboard at a glance.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Analytics</h4>
              <p>Detailed metrics and insights about your account.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Reports</h4>
              <p>Generate and download custom reports.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>

        <h3>Account Settings</h3>
        <ccmTabs orientation="vertical" variant="minimal">
          <template #tabs>
            <ccmTab>Profile</ccmTab>
            <ccmTab>Account</ccmTab>
            <ccmTab>Privacy</ccmTab>
            <ccmTab>Notifications</ccmTab>
            <ccmTab>Billing</ccmTab>
          </template>

          <template #panels>
            <ccmTabPanel>
              <h4>Profile Settings</h4>
              <p>Update your display name, photo, and bio.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Account Settings</h4>
              <p>Manage your email, password, and authentication methods.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Privacy Settings</h4>
              <p>Control who can see your content and activity.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Notification Preferences</h4>
              <p>Choose what notifications you receive and how.</p>
            </ccmTabPanel>

            <ccmTabPanel>
              <h4>Billing & Subscription</h4>
              <p>Manage your payment methods and subscription plan.</p>
            </ccmTabPanel>
          </template>
        </ccmTabs>
      </div>
    </ccmSection>

    <!-- Accessibility Features -->
    <ccmSection>
      <div class="stack">
        <h2>Accessibility Features</h2>
        <div class="background-color:primary-tint-95 padding-block:m padding-inline:l border-radius:m">
          <h3>Keyboard Navigation</h3>
          <ul>
            <li><strong>Arrow Keys:</strong> Navigate between tabs (horizontal: left/right, vertical: up/down)</li>
            <li><strong>Home:</strong> Move to first tab</li>
            <li><strong>End:</strong> Move to last tab</li>
            <li><strong>Tab:</strong> Move focus from tablist to active panel content</li>
            <li><strong>Enter/Space:</strong> Activate focused tab (in manual mode)</li>
          </ul>

          <h3>Screen Reader Support</h3>
          <ul>
            <li>Proper ARIA roles: <code>tablist</code>, <code>tab</code>, <code>tabpanel</code></li>
            <li><code>aria-selected</code> indicates active tab</li>
            <li><code>aria-controls</code> links tabs to their panels</li>
            <li><code>aria-labelledby</code> associates panels with tabs</li>
            <li>Disabled tabs are properly announced</li>
          </ul>

          <h3>Focus Management</h3>
          <ul>
            <li>Only active tab is in tab order (<code>tabindex="0"</code>)</li>
            <li>Inactive tabs have <code>tabindex="-1"</code></li>
            <li>Focus indicators clearly visible</li>
            <li>Focus wraps from last to first tab</li>
          </ul>
        </div>
      </div>
    </ccmSection>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({
  layout: 'demo'
})

// State for controlled tabs example
const activeTab = ref(0)
</script>

<style scoped>
/* Custom styles for this demo page */
.description {
  color: var(--color-base-tint-30);
  font-size: var(--size--1);
}

h3 {
  margin-block: var(--space-l) var(--space-xs);
}

h4 {
  margin-block-end: var(--space-xs);
}

code {
  background-color: var(--color-base-tint-95);
  padding: var(--space-3xs) var(--space-2xs);
  border-radius: var(--radius-s);
  font-family: monospace;
  font-size: 0.9em;
}

ul {
  margin-block-start: var(--space-xs);
  padding-inline-start: var(--space-l);
}

li {
  margin-block-end: var(--space-2xs);
}
</style>
