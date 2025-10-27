<template>
  <!-- JSON Props Example -->
  <ccmSection>
    <div class="stack">
      <h2>JSON Props Configuration</h2>
      <p class="description">Configure tabs entirely via props - no slots required</p>

      <div class="tabs-demo">
        <ccmTabs :tabs="jsonTabs" />
      </div>

      <div class="code-example">
        <pre><code>&lt;ccmTabs :tabs="[
  { label: 'Dashboard', content: '&lt;p&gt;Welcome to your dashboard&lt;/p&gt;' },
  { label: 'Analytics', content: '&lt;p&gt;View detailed analytics&lt;/p&gt;' },
  { label: 'Reports', content: '&lt;p&gt;Generate custom reports&lt;/p&gt;' }
]" /&gt;</code></pre>
      </div>
    </div>
  </ccmSection>

  <!-- Auto-Generated Navigation Example -->
  <ccmSection>
    <div class="stack">
      <h2>Auto-Generated Navigation</h2>
      <p class="description">Empty navigation slot automatically generates tabs from content sections</p>

      <div class="tabs-demo">
        <ccmTabs>
          <template #content>
            <section data-label="User Profile">
              <h3>User Profile</h3>
              <p>Manage your personal information and public profile.</p>
              <p>This tab uses a <code>data-label</code> attribute for the navigation label.</p>
            </section>

            <section id="account-settings">
              <h3>Account Settings</h3>
              <p>Configure your account preferences and security options.</p>
              <p>This tab uses an <code>id</code> attribute (humanized to "Account Settings").</p>
            </section>

            <section name="notifications">
              <h3>Notification Settings</h3>
              <p>Control how and when you receive notifications.</p>
              <p>This tab uses a <code>name</code> attribute for the navigation label.</p>
            </section>
          </template>
        </ccmTabs>
      </div>

      <div class="code-example">
        <pre><code>&lt;ccmTabs&gt;
  &lt;template #content&gt;
    &lt;section data-label="User Profile"&gt;...&lt;/section&gt;
    &lt;section id="account-settings"&gt;...&lt;/section&gt;
    &lt;section name="notifications"&gt;...&lt;/section&gt;
  &lt;/template&gt;
&lt;/ccmTabs&gt;</code></pre>
      </div>
    </div>
  </ccmSection>

  <!-- Basic Example -->
  <ccmSection>
    <div class="stack">
      <h2>Traditional Slot-Based Usage</h2>
      <p class="description">Style-agnostic tabbed interface with automatic mapping</p>

      <div class="tabs-demo">
        <ccmTabs>
          <template #navigation>
            <li>Profile</li>
            <li>Settings</li>
            <li>Notifications</li>
          </template>

          <template #content>
            <section>
              <h3>User Profile</h3>
              <p>Manage your personal information and public profile.</p>
              <p>This is the default active tab when the component loads.</p>
            </section>

            <section>
              <h3>Account Settings</h3>
              <p>Configure your account preferences and security options.</p>
              <p>Click on this tab to see its content.</p>
            </section>

            <section>
              <h3>Notification Settings</h3>
              <p>Control how and when you receive notifications.</p>
              <p>Use keyboard arrows to navigate between tabs.</p>
            </section>
          </template>
        </ccmTabs>
      </div>
    </div>
  </ccmSection>

  <!-- External Links Example -->
  <ccmSection>
    <div class="stack">
      <h2>External Links Support</h2>
      <p class="description">Navigation items with external links are automatically detected and excluded from tab functionality</p>

      <div class="tabs-demo">
        <ccmTabs>
          <template #navigation>
            <li>Documentation</li>
            <li><a href="https://github.com" target="_blank">GitHub →</a></li>
            <li>Support</li>
            <li><a href="https://example.com" target="_blank">External Link →</a></li>
          </template>

          <template #content>
            <section>
              <h3>Documentation</h3>
              <p>View the complete documentation for this component.</p>
              <p>External links in navigation are automatically detected and maintain their default link behavior.</p>
            </section>

            <section>
              <h3>Support</h3>
              <p>Get help and support for using this component.</p>
              <p>Only non-external navigation items are mapped to content sections.</p>
            </section>
          </template>
        </ccmTabs>
      </div>
    </div>
  </ccmSection>

  <!-- Controlled Tabs -->
  <ccmSection>
    <div class="stack">
      <h2>Controlled Tabs</h2>
      <p class="description">Programmatically control which tab is active</p>

      <div class="cluster margin-block:m">
        <ccmButton size="s" @click="activeTab = 0">Go to Tab 1</ccmButton>
        <ccmButton size="s" @click="activeTab = 1">Go to Tab 2</ccmButton>
        <ccmButton size="s" @click="activeTab = 2">Go to Tab 3</ccmButton>
      </div>

      <div class="tabs-demo">
        <ccmTabs :default-tab="activeTab" @change="handleTabChange">
          <template #navigation>
            <li>Tab 1</li>
            <li>Tab 2</li>
            <li>Tab 3</li>
          </template>

          <template #content>
            <section>
              <p>You can control which tab is active programmatically.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
              <p>Use the buttons above to switch tabs programmatically.</p>
            </section>

            <section>
              <p>Use the :default-tab prop to bind to a reactive variable.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
              <p>The @change event updates the activeTab variable.</p>
            </section>

            <section>
              <p>Listen to the @change event to update your state.</p>
              <p>Current tab index: <strong>{{ activeTab }}</strong></p>
              <p>This enables programmatic control and state synchronization.</p>
            </section>
          </template>
        </ccmTabs>
      </div>
    </div>
  </ccmSection>

  <!-- Product Details Example -->
  <ccmSection>
    <div class="stack">
      <h2>Real-World Example: Product Details</h2>
      <p class="description">Common use case for e-commerce and product pages</p>

      <div class="tabs-demo">
        <ccmTabs>
          <template #navigation>
            <li>Description</li>
            <li>Specifications</li>
            <li>Reviews</li>
            <li><a href="https://example.com/manual" target="_blank">User Manual →</a></li>
          </template>

          <template #content>
            <section>
              <h3>Product Description</h3>
              <p>This premium product features cutting-edge technology and superior craftsmanship. Designed with the user in mind, it delivers exceptional performance and reliability.</p>
              <ul>
                <li>Premium materials and construction</li>
                <li>Advanced technology integration</li>
                <li>User-friendly interface</li>
                <li>Environmentally conscious design</li>
              </ul>
            </section>

            <section>
              <h3>Technical Specifications</h3>
              <table>
                <tbody>
                  <tr><td><strong>Dimensions:</strong></td><td>10" x 8" x 2"</td></tr>
                  <tr><td><strong>Weight:</strong></td><td>2.5 lbs</td></tr>
                  <tr><td><strong>Material:</strong></td><td>Aluminum alloy</td></tr>
                  <tr><td><strong>Connectivity:</strong></td><td>USB-C, Bluetooth 5.0</td></tr>
                  <tr><td><strong>Battery Life:</strong></td><td>12 hours</td></tr>
                </tbody>
              </table>
            </section>

            <section>
              <h3>Customer Reviews</h3>
              <div class="review-summary">
                <p><strong>★★★★★</strong> (4.8/5 based on 324 reviews)</p>
              </div>
              <blockquote>
                <p>"Excellent product! Exceeded my expectations in every way. Highly recommend."</p>
                <cite>– Sarah J.</cite>
              </blockquote>
              <blockquote>
                <p>"Great quality and fast shipping. The customer service was outstanding."</p>
                <cite>– Mike R.</cite>
              </blockquote>
            </section>
          </template>
        </ccmTabs>
      </div>
    </div>
  </ccmSection>

  <!-- Accessibility Features -->
  <ccmSection>
    <div class="stack">
      <h2>Accessibility Features</h2>
      <div class="accessibility-info background-color:primary-tint-95 padding-block:m padding-inline:l border-radius:m">
        <h3>Keyboard Navigation</h3>
        <ul>
          <li><strong>Arrow Keys:</strong> Navigate between tabs (left/right)</li>
          <li><strong>Home:</strong> Move to first tab</li>
          <li><strong>End:</strong> Move to last tab</li>
          <li><strong>Tab:</strong> Move focus from tablist to active panel</li>
          <li><strong>Enter/Space:</strong> Activate focused tab</li>
        </ul>

        <h3>Screen Reader Support</h3>
        <ul>
          <li>Proper ARIA roles: <code>tablist</code>, <code>tab</code>, <code>tabpanel</code></li>
          <li><code>aria-selected</code> indicates active tab</li>
          <li><code>aria-controls</code> links tabs to their panels</li>
          <li><code>aria-labelledby</code> associates panels with tabs</li>
          <li>Automatic ID generation for proper relationships</li>
        </ul>

        <h3>Automatic Mapping</h3>
        <ul>
          <li>No need to manage IDs or data attributes</li>
          <li>Navigation items automatically mapped to content sections</li>
          <li>External links detected and handled appropriately</li>
          <li>Focus management prevents keyboard traps</li>
        </ul>
      </div>
    </div>
  </ccmSection>

  <!-- Code Examples -->
  <ccmSection>
    <div class="stack">
      <h2>Code Examples</h2>
      
      <h3>Basic Usage</h3>
      <pre><code>&lt;ccmTabs&gt;
  &lt;template #navigation&gt;
    &lt;li&gt;Tab 1&lt;/li&gt;
    &lt;li&gt;Tab 2&lt;/li&gt;
  &lt;/template&gt;
  &lt;template #content&gt;
    &lt;section&gt;Content 1&lt;/section&gt;
    &lt;section&gt;Content 2&lt;/section&gt;
  &lt;/template&gt;
&lt;/ccmTabs&gt;</code></pre>

      <h3>With External Links</h3>
      <pre><code>&lt;ccmTabs&gt;
  &lt;template #navigation&gt;
    &lt;li&gt;Documentation&lt;/li&gt;
    &lt;li&gt;&lt;a href="https://github.com" target="_blank"&gt;GitHub&lt;/a&gt;&lt;/li&gt;
    &lt;li&gt;Support&lt;/li&gt;
  &lt;/template&gt;
  &lt;template #content&gt;
    &lt;section&gt;Documentation content&lt;/section&gt;
    &lt;section&gt;Support content&lt;/section&gt;
  &lt;/template&gt;
&lt;/ccmTabs&gt;</code></pre>

      <h3>Controlled Component</h3>
      <pre><code>&lt;script setup&gt;
const activeTab = ref(0)
&lt;/script&gt;

&lt;template&gt;
  &lt;ccmTabs :default-tab="activeTab" @change="index => activeTab = index"&gt;
    &lt;template #navigation&gt;
      &lt;li&gt;Tab 1&lt;/li&gt;
      &lt;li&gt;Tab 2&lt;/li&gt;
    &lt;/template&gt;
    &lt;template #content&gt;
      &lt;section&gt;Content 1&lt;/section&gt;
      &lt;section&gt;Content 2&lt;/section&gt;
    &lt;/template&gt;
  &lt;/ccmTabs&gt;
&lt;/template&gt;</code></pre>
    </div>
  </ccmSection>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({
  layout: 'enhanced-hybrid'
})

// State for controlled tabs example
const activeTab = ref(0)

// JSON tabs data for props example
const jsonTabs = ref([
  {
    label: 'Dashboard',
    content: '<p>Welcome to your dashboard! This is the main landing page where you can see an overview of your account activity and quick access to important features.</p><p>Key metrics and recent updates are displayed here.</p>'
  },
  {
    label: 'Analytics',
    content: '<p>View detailed analytics and performance metrics for your account. Track user engagement, conversion rates, and other important KPIs.</p><p>Custom reports and data visualizations are available.</p>'
  },
  {
    label: 'Reports',
    content: '<p>Generate custom reports and export data in various formats. Schedule recurring reports and share them with your team.</p><p>Advanced filtering and sorting options available.</p>'
  }
])

const handleTabChange = (index) => {
  activeTab.value = index
}
</script>

<style scoped>
.code-example {
  margin-block-start: var(--space-m);
  background-color: var(--color-base-tint-95);
  padding: var(--space-m);
  border-radius: var(--border-radius-m);
}

.code-example pre {
  margin: 0;
  font-family: var(--font-family-mono);
  font-size: var(--size--1);
  line-height: 1.4;
  color: var(--color-base-shade-70);
}

.code-example code {
  display: block;
  white-space: pre-wrap;
  word-break: break-all;
}

.tabs-demo {
  margin-block-start: var(--space-m);
}
</style>
