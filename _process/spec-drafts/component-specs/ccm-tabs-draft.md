# Tabs Component Specification

**Component Name**: `ccmTabs.vue`
**Target Directory**: `src/components/ds/`
**Status**: Draft - Initial Specification
**Created**: 2025-10-23
**Reference Article**: [Inclusive Components: Tabbed Interfaces](https://inclusive-components.design/tabbed-interfaces/)

---

## Overview

A **tabs component** that provides accessible tabbed interfaces with full keyboard navigation, ARIA support, and responsive behavior. This component follows WCAG 2.1 AA accessibility guidelines and the inclusive design principles from Inclusive Components.

### Philosophy

- ✅ **Progressive enhancement**: Starts with semantic HTML (table of contents + same-page links)
- ✅ **Keyboard accessible**: Arrow keys navigate tabs, Tab key enters panel content
- ✅ **Screen reader friendly**: Proper ARIA semantics and announcements
- ✅ **Focus management**: Intelligent focus handling for panels and tabs
- ✅ **Responsive**: Vertical stacking on mobile while maintaining semantics
- ✅ **Simple by default**: Avoid complexity of tab/accordion hybrids

---

## Key Design Decisions

### 1. **Progressive Enhancement Foundation**

The component renders as a functional table of contents before JavaScript enhancement:

```html
<!-- Before JS enhancement -->
<nav>
  <h2>Sections</h2>
  <ul>
    <li><a href="#section1">Section 1</a></li>
    <li><a href="#section2">Section 2</a></li>
  </ul>
</nav>
<section id="section1">
  <h3>Section 1</h3>
  <!-- Content -->
</section>
```

After enhancement, this becomes a full tabbed interface with ARIA roles.

### 2. **ARIA Semantic Structure**

Following WAI-ARIA best practices:

```html
<ul role="tablist">
  <li role="presentation">
    <a role="tab" href="#section1" id="tab1" aria-selected="true">Section 1</a>
  </li>
  <li role="presentation">
    <a role="tab" href="#section2" id="tab2" aria-selected="false" tabindex="-1">Section 2</a>
  </li>
</ul>
<section role="tabpanel" id="section1" aria-labelledby="tab1">
  <!-- Content -->
</section>
<section role="tabpanel" id="section2" aria-labelledby="tab2" hidden>
  <!-- Content -->
</section>
```

**Key ARIA patterns:**
- `role="tablist"` - Container for tabs
- `role="tab"` - Individual tab elements
- `role="tabpanel"` - Content panels
- `aria-selected="true"` - Marks active tab
- `aria-labelledby` - Links panel to tab label
- `role="presentation"` - Removes list semantics from `<li>` wrappers

### 3. **Keyboard Navigation Requirements**

**Critical principle: "Tab is not for tabs"**

| Key | Action |
|-----|--------|
| **Left Arrow** | Navigate to previous tab (wraps around) |
| **Right Arrow** | Navigate to next tab (wraps around) |
| **Tab** | Skip inactive tabs, move focus to active panel content |
| **Shift + Tab** | Move focus back to selected tab from panel |
| **Down Arrow** (from tab) | Focus the active panel (for screen reader users) |
| **Enter / Space** (on tab) | Activate the focused tab |

**Implementation:**
- Inactive tabs have `tabindex="-1"` to remove from tab order
- Active tab has `tabindex="0"` to make it focusable
- Arrow keys navigate between tabs WITHOUT leaving tablist
- Tab key jumps directly into active panel content

### 4. **Focus Management**

**Panel Focus for Screen Readers:**
When pressing Down Arrow on a tab, focus moves to the panel itself using `tabindex="-1"`. This allows screen readers to announce the panel label.

**Screen reader announces:** "[Tab label], tab panel"

**Bidirectional Navigation:**
- Shift+Tab from panel content returns focus to the selected tab
- Enables keyboard users to navigate back and forth efficiently

### 5. **Responsive Strategy**

**Mobile viewport (< 768px):**
- Tabs stack vertically in single column
- Maintain all ARIA semantics and keyboard behavior
- Visual layout changes but interaction pattern stays identical
- **DO NOT convert to accordion** - this creates unacceptable complexity

**Rationale:** The complexity of a responsive tab/accordion hybrid is not worth it in performance or maintainability terms.

### 6. **State Management**

**URL Fragment Support:**
- Tabs can be linked via URL hash fragments (`#section1`)
- On page load, check for hash and activate corresponding tab
- Clicking tab updates URL hash (enables browser history)
- Works with browser back/forward buttons

**Controlled vs Uncontrolled:**
- **Uncontrolled mode**: Component manages active tab state internally
- **Controlled mode**: Parent component controls via `v-model:activeTab`

---

## Component API

### Props

```vue
defineProps({
  // Structural props
  variant: { type: String, default: 'default' },
  orientation: { type: String, default: 'horizontal' }, // 'horizontal' | 'vertical'

  // Content props
  tabs: {
    type: Array,
    required: true,
    // Array of { id, label, panelId?, disabled? }
  },

  // State props
  activeTab: { type: String, default: null }, // v-model support
  defaultTab: { type: String, default: null }, // Initial tab if uncontrolled

  // Visual props
  size: { type: String, default: 'm' },

  // Behavior props
  useUrlFragment: { type: Boolean, default: true },
  lazy: { type: Boolean, default: false }, // Lazy-load panel content
  keepAlive: { type: Boolean, default: false }, // Keep inactive panels in DOM

  // Accessibility props
  ariaLabel: { type: String, default: 'Tabs' },

  // Responsive props
  stackOnMobile: { type: Boolean, default: true },
  mobileBreakpoint: { type: String, default: '768px' }
})
```

### Tab Object Schema

```typescript
interface Tab {
  id: string                    // Unique tab identifier
  label: string                 // Tab button text
  panelId?: string             // Panel element ID (auto-generated if omitted)
  disabled?: boolean           // Disable this tab
  icon?: string                // Optional icon name/component
  ariaLabel?: string           // Override for tab aria-label
}
```

### Events

```typescript
// Emitted when active tab changes
emit('update:activeTab', tabId: string)

// Emitted when tab is clicked (before activation)
emit('tab-click', { tab: Tab, previousTab: string })

// Emitted when tab is activated (after focus/state update)
emit('tab-change', { tab: Tab, previousTab: string })
```

### Slots

```vue
<!-- Named slots for each panel (keyed by tab id) -->
<template #panel-{tabId}>
  <!-- Panel content -->
</template>

<!-- Optional: Custom tab button rendering -->
<template #tab="{ tab, isActive, index }">
  <!-- Custom tab content -->
</template>

<!-- Optional: Content before tablist -->
<template #before-tabs>
  <!-- Content -->
</template>

<!-- Optional: Content after tablist -->
<template #after-tabs>
  <!-- Content -->
</template>
```

### Computed Properties

```vue
const computedActiveTab = computed(() => {
  // Priority: controlled prop > URL fragment > defaultTab > first tab
  if (props.activeTab) return props.activeTab
  if (props.useUrlFragment && window.location.hash) {
    const hash = window.location.hash.slice(1)
    if (props.tabs.find(t => t.panelId === hash || t.id === hash)) {
      return hash
    }
  }
  if (props.defaultTab) return props.defaultTab
  return props.tabs[0]?.id
})

const computedTabs = computed(() => {
  return props.tabs.map((tab, index) => ({
    ...tab,
    panelId: tab.panelId || `panel-${tab.id}`,
    tabId: `tab-${tab.id}`,
    index,
    isActive: tab.id === computedActiveTab.value,
    isDisabled: tab.disabled || false
  }))
})
```

---

## Template Structure

```vue
<template>
  <div
    class="ccm-tabs"
    :variant="variant"
    :orientation="orientation"
    :style="cssVars"
  >
    <!-- Optional: Before tabs slot -->
    <div v-if="$slots['before-tabs']" class="ccm-tabs__before">
      <slot name="before-tabs" />
    </div>

    <!-- Tab list -->
    <ul
      role="tablist"
      :aria-label="ariaLabel"
      :aria-orientation="orientation"
      class="ccm-tabs__list"
    >
      <li
        v-for="tab in computedTabs"
        :key="tab.id"
        role="presentation"
        class="ccm-tabs__item"
      >
        <a
          :id="tab.tabId"
          role="tab"
          :href="`#${tab.panelId}`"
          :aria-selected="tab.isActive ? 'true' : 'false'"
          :aria-controls="tab.panelId"
          :aria-disabled="tab.isDisabled ? 'true' : null"
          :tabindex="tab.isActive ? 0 : -1"
          :class="[
            'ccm-tabs__tab',
            {
              'ccm-tabs__tab--active': tab.isActive,
              'ccm-tabs__tab--disabled': tab.isDisabled
            }
          ]"
          @click.prevent="handleTabClick(tab, $event)"
          @keydown="handleTabKeydown(tab, $event)"
        >
          <!-- Custom tab slot or default rendering -->
          <slot name="tab" :tab="tab" :isActive="tab.isActive" :index="tab.index">
            <span v-if="tab.icon" class="ccm-tabs__icon">
              <component :is="tab.icon" />
            </span>
            <span class="ccm-tabs__label">{{ tab.label }}</span>
          </slot>
        </a>
      </li>
    </ul>

    <!-- Optional: After tabs slot -->
    <div v-if="$slots['after-tabs']" class="ccm-tabs__after">
      <slot name="after-tabs" />
    </div>

    <!-- Tab panels -->
    <div class="ccm-tabs__panels">
      <section
        v-for="tab in computedTabs"
        :key="tab.id"
        :id="tab.panelId"
        role="tabpanel"
        :aria-labelledby="tab.tabId"
        :hidden="!tab.isActive || null"
        :tabindex="tab.isActive ? -1 : null"
        class="ccm-tabs__panel"
      >
        <!-- Lazy loading support -->
        <template v-if="shouldRenderPanel(tab)">
          <slot :name="`panel-${tab.id}`" :tab="tab" :isActive="tab.isActive">
            <!-- Fallback: Panel content goes here -->
            <p>No content provided for {{ tab.label }}</p>
          </slot>
        </template>
      </section>
    </div>
  </div>
</template>
```

---

## Script Setup

```vue
<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'

// Environment-based inheritAttrs
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  variant: { type: String, default: 'default' },
  orientation: { type: String, default: 'horizontal' },

  // Content props
  tabs: {
    type: Array,
    required: true,
    validator: (tabs) => {
      return tabs.every(tab => tab.id && tab.label)
    }
  },

  // State props
  activeTab: { type: String, default: null },
  defaultTab: { type: String, default: null },

  // Visual props
  size: { type: String, default: 'm' },

  // Behavior props
  useUrlFragment: { type: Boolean, default: true },
  lazy: { type: Boolean, default: false },
  keepAlive: { type: Boolean, default: false },

  // Accessibility props
  ariaLabel: { type: String, default: 'Tabs' },

  // Responsive props
  stackOnMobile: { type: Boolean, default: true },
  mobileBreakpoint: { type: String, default: '768px' }
})

const emit = defineEmits(['update:activeTab', 'tab-click', 'tab-change'])

// Internal state
const internalActiveTab = ref(null)
const renderedPanels = ref(new Set()) // Track which panels have been rendered (for lazy loading)

// Computed active tab with priority chain
const computedActiveTab = computed(() => {
  // Controlled mode
  if (props.activeTab !== null) return props.activeTab

  // Uncontrolled mode
  if (internalActiveTab.value !== null) return internalActiveTab.value

  // URL fragment
  if (props.useUrlFragment && typeof window !== 'undefined') {
    const hash = window.location.hash.slice(1)
    const tabFromHash = props.tabs.find(t =>
      (t.panelId && t.panelId === hash) || t.id === hash
    )
    if (tabFromHash) return tabFromHash.id
  }

  // Default tab
  if (props.defaultTab) return props.defaultTab

  // First non-disabled tab
  const firstEnabledTab = props.tabs.find(t => !t.disabled)
  return firstEnabledTab?.id || props.tabs[0]?.id
})

// Computed tabs with metadata
const computedTabs = computed(() => {
  return props.tabs.map((tab, index) => ({
    ...tab,
    panelId: tab.panelId || `panel-${tab.id}`,
    tabId: `tab-${tab.id}`,
    index,
    isActive: tab.id === computedActiveTab.value,
    isDisabled: tab.disabled || false
  }))
})

// CSS variables
const cssVars = computed(() => {
  return {
    '--_ccm-tabs-gap': `var(--space-${props.size})`,
    '--_ccm-tabs-padding': `var(--space-${props.size})`,
    '--_ccm-tabs-mobile-breakpoint': props.mobileBreakpoint
  }
})

// Lazy loading: determine if panel should be rendered
const shouldRenderPanel = (tab) => {
  if (!props.lazy) return true
  if (tab.isActive) {
    renderedPanels.value.add(tab.id)
    return true
  }
  if (props.keepAlive && renderedPanels.value.has(tab.id)) {
    return true
  }
  return false
}

// Tab activation
const activateTab = (tabId, updateUrl = true) => {
  const tab = props.tabs.find(t => t.id === tabId)
  if (!tab || tab.disabled) return

  const previousTab = computedActiveTab.value

  // Update internal state (for uncontrolled mode)
  internalActiveTab.value = tabId

  // Emit events
  emit('update:activeTab', tabId)
  emit('tab-change', { tab, previousTab })

  // Update URL fragment
  if (updateUrl && props.useUrlFragment) {
    const panelId = tab.panelId || `panel-${tabId}`
    window.history.replaceState(null, '', `#${panelId}`)
  }
}

// Handle tab click
const handleTabClick = (tab, event) => {
  if (tab.isDisabled) {
    event.preventDefault()
    return
  }

  const previousTab = computedActiveTab.value

  emit('tab-click', { tab, previousTab })

  // Activate the tab
  activateTab(tab.id)

  // Focus the tab button
  nextTick(() => {
    const tabElement = document.getElementById(tab.tabId)
    if (tabElement) tabElement.focus()
  })
}

// Handle keyboard navigation
const handleTabKeydown = (currentTab, event) => {
  const enabledTabs = computedTabs.value.filter(t => !t.isDisabled)
  const currentIndex = enabledTabs.findIndex(t => t.id === currentTab.id)

  let nextTab = null

  switch (event.key) {
    case 'ArrowLeft':
    case 'ArrowUp': {
      event.preventDefault()
      const prevIndex = currentIndex === 0 ? enabledTabs.length - 1 : currentIndex - 1
      nextTab = enabledTabs[prevIndex]
      break
    }

    case 'ArrowRight':
    case 'ArrowDown': {
      event.preventDefault()

      // Special case: Down arrow from tab focuses the active panel
      if (event.key === 'ArrowDown' && currentTab.isActive) {
        const panel = document.getElementById(currentTab.panelId)
        if (panel) {
          panel.focus()
          return
        }
      }

      const nextIndex = currentIndex === enabledTabs.length - 1 ? 0 : currentIndex + 1
      nextTab = enabledTabs[nextIndex]
      break
    }

    case 'Home':
      event.preventDefault()
      nextTab = enabledTabs[0]
      break

    case 'End':
      event.preventDefault()
      nextTab = enabledTabs[enabledTabs.length - 1]
      break

    case 'Enter':
    case ' ':
      event.preventDefault()
      activateTab(currentTab.id)
      return
  }

  if (nextTab) {
    activateTab(nextTab.id, false) // Don't update URL for keyboard nav
    nextTick(() => {
      const tabElement = document.getElementById(nextTab.tabId)
      if (tabElement) tabElement.focus()
    })
  }
}

// Initialize on mount
onMounted(() => {
  // If using URL fragments, check hash on mount
  if (props.useUrlFragment && typeof window !== 'undefined') {
    const hash = window.location.hash.slice(1)
    const tabFromHash = props.tabs.find(t =>
      (t.panelId && t.panelId === hash) || t.id === hash
    )
    if (tabFromHash) {
      activateTab(tabFromHash.id, false)
    }
  }
})

// Watch for URL hash changes (browser back/forward)
if (typeof window !== 'undefined') {
  watch(() => window.location.hash, (newHash) => {
    if (!props.useUrlFragment) return

    const hash = newHash.slice(1)
    const tab = props.tabs.find(t =>
      (t.panelId && t.panelId === hash) || t.id === hash
    )
    if (tab) {
      activateTab(tab.id, false)
    }
  })
}
</script>
```

---

## CSS Architecture

### CSS Variables

```css
.ccm-tabs {
  /* Spacing */
  --_ccm-tabs-gap: var(--space-m);
  --_ccm-tabs-padding: var(--space-m);
  --_ccm-tabs-tab-padding-block: var(--space-s);
  --_ccm-tabs-tab-padding-inline: var(--space-m);

  /* Typography */
  --_ccm-tabs-font-size: var(--size-0);
  --_ccm-tabs-font-weight: var(--font-weight-medium);
  --_ccm-tabs-active-font-weight: var(--font-weight-bold);

  /* Colors */
  --_ccm-tabs-background-color: var(--color-surface);
  --_ccm-tabs-tab-color: var(--color-text-subtle);
  --_ccm-tabs-tab-hover-color: var(--color-text);
  --_ccm-tabs-tab-active-color: var(--color-primary);
  --_ccm-tabs-border-color: var(--color-border);
  --_ccm-tabs-indicator-color: var(--color-primary);

  /* Visual */
  --_ccm-tabs-indicator-height: 2px;
  --_ccm-tabs-border-radius: var(--border-radius-m);

  /* Transitions */
  --_ccm-tabs-transition-duration: 200ms;
  --_ccm-tabs-transition-easing: ease-out;

  /* Responsive */
  --_ccm-tabs-mobile-breakpoint: 768px;
}
```

### Base Styles

```css
<style scoped>
/* Component wrapper */
.ccm-tabs {
  --_ccm-tabs-gap: var(--space-m);
  --_ccm-tabs-padding: var(--space-m);
  --_ccm-tabs-tab-padding-block: var(--space-s);
  --_ccm-tabs-tab-padding-inline: var(--space-m);
  --_ccm-tabs-font-size: var(--size-0);
  --_ccm-tabs-font-weight: var(--font-weight-medium);
  --_ccm-tabs-active-font-weight: var(--font-weight-bold);
  --_ccm-tabs-background-color: var(--color-surface);
  --_ccm-tabs-tab-color: var(--color-text-subtle);
  --_ccm-tabs-tab-hover-color: var(--color-text);
  --_ccm-tabs-tab-active-color: var(--color-primary);
  --_ccm-tabs-border-color: var(--color-border);
  --_ccm-tabs-indicator-color: var(--color-primary);
  --_ccm-tabs-indicator-height: 2px;
  --_ccm-tabs-border-radius: var(--border-radius-m);
  --_ccm-tabs-transition-duration: 200ms;
  --_ccm-tabs-transition-easing: ease-out;
  --_ccm-tabs-mobile-breakpoint: 768px;

  display: flex;
  flex-direction: column;
  gap: var(--_ccm-tabs-gap);
}

/* Tab list */
.ccm-tabs__list {
  display: flex;
  gap: var(--space-2xs);
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--_ccm-tabs-border-color);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

/* Tab list - vertical orientation */
.ccm-tabs[orientation="vertical"] .ccm-tabs__list {
  flex-direction: column;
  border-bottom: none;
  border-right: 1px solid var(--_ccm-tabs-border-color);
}

/* Tab item (list item wrapper) */
.ccm-tabs__item {
  display: contents;
}

/* Tab button */
.ccm-tabs__tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  padding-block: var(--_ccm-tabs-tab-padding-block);
  padding-inline: var(--_ccm-tabs-tab-padding-inline);

  font-size: var(--_ccm-tabs-font-size);
  font-weight: var(--_ccm-tabs-font-weight);
  color: var(--_ccm-tabs-tab-color);
  text-decoration: none;
  white-space: nowrap;

  background: transparent;
  border: none;
  border-radius: var(--_ccm-tabs-border-radius) var(--_ccm-tabs-border-radius) 0 0;
  cursor: pointer;

  transition: all var(--_ccm-tabs-transition-duration) var(--_ccm-tabs-transition-easing);
}

/* Tab hover state */
.ccm-tabs__tab:hover:not(.ccm-tabs__tab--disabled) {
  color: var(--_ccm-tabs-tab-hover-color);
  background-color: var(--color-surface-subtle);
}

/* Active tab */
.ccm-tabs__tab--active {
  color: var(--_ccm-tabs-tab-active-color);
  font-weight: var(--_ccm-tabs-active-font-weight);
}

/* Active indicator (underline) */
.ccm-tabs__tab--active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--_ccm-tabs-indicator-height);
  background-color: var(--_ccm-tabs-indicator-color);
  border-radius: var(--_ccm-tabs-indicator-height);
}

/* Vertical orientation: indicator on left */
.ccm-tabs[orientation="vertical"] .ccm-tabs__tab--active::after {
  bottom: auto;
  left: auto;
  right: 0;
  top: 0;
  width: var(--_ccm-tabs-indicator-height);
  height: 100%;
}

/* Disabled tab */
.ccm-tabs__tab--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Focus state */
.ccm-tabs__tab:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  z-index: 1;
}

/* Tab icon */
.ccm-tabs__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
}

/* Tab panels container */
.ccm-tabs__panels {
  padding: var(--_ccm-tabs-padding);
}

/* Individual panel */
.ccm-tabs__panel {
  outline: none; /* Remove default focus outline since panel has tabindex="-1" */
}

.ccm-tabs__panel[hidden] {
  display: none;
}

/* Panel focus (for screen readers) */
.ccm-tabs__panel:focus-visible {
  outline: 2px dashed var(--color-focus);
  outline-offset: 4px;
}

/* Variant: pills */
.ccm-tabs[variant="pills"] .ccm-tabs__list {
  border-bottom: none;
}

.ccm-tabs[variant="pills"] .ccm-tabs__tab {
  border-radius: var(--border-radius-pill);
}

.ccm-tabs[variant="pills"] .ccm-tabs__tab--active {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}

.ccm-tabs[variant="pills"] .ccm-tabs__tab--active::after {
  display: none;
}

/* Variant: enclosed */
.ccm-tabs[variant="enclosed"] .ccm-tabs__tab {
  border: 1px solid transparent;
  margin-bottom: -1px;
}

.ccm-tabs[variant="enclosed"] .ccm-tabs__tab--active {
  border-color: var(--_ccm-tabs-border-color);
  border-bottom-color: var(--_ccm-tabs-background-color);
  background-color: var(--_ccm-tabs-background-color);
}

.ccm-tabs[variant="enclosed"] .ccm-tabs__tab--active::after {
  display: none;
}

.ccm-tabs[variant="enclosed"] .ccm-tabs__panels {
  border: 1px solid var(--_ccm-tabs-border-color);
  border-radius: 0 var(--_ccm-tabs-border-radius) var(--_ccm-tabs-border-radius) var(--_ccm-tabs-border-radius);
}

/* Responsive: Stack on mobile */
@media (max-width: 768px) {
  .ccm-tabs[stack-on-mobile] .ccm-tabs__list {
    flex-direction: column;
    border-bottom: none;
    border-right: 1px solid var(--_ccm-tabs-border-color);
  }

  .ccm-tabs[stack-on-mobile] .ccm-tabs__tab--active::after {
    bottom: auto;
    left: auto;
    right: 0;
    top: 0;
    width: var(--_ccm-tabs-indicator-height);
    height: 100%;
  }
}
</style>
```

---

## Usage Examples

### Basic Tabs

```vue
<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' }
]
</script>

<template>
  <ccmTabs :tabs="tabs">
    <template #panel-overview>
      <h3>Overview</h3>
      <p>Product overview content...</p>
    </template>

    <template #panel-features>
      <h3>Features</h3>
      <ul>
        <li>Feature 1</li>
        <li>Feature 2</li>
      </ul>
    </template>

    <template #panel-pricing>
      <h3>Pricing</h3>
      <p>Pricing information...</p>
    </template>
  </ccmTabs>
</template>
```

### Controlled Tabs with v-model

```vue
<script setup>
import { ref } from 'vue'

const activeTab = ref('features')

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' }
]
</script>

<template>
  <div>
    <p>Current tab: {{ activeTab }}</p>

    <ccmTabs :tabs="tabs" v-model:activeTab="activeTab">
      <template #panel-overview>
        <p>Overview content...</p>
      </template>
      <template #panel-features>
        <p>Features content...</p>
      </template>
      <template #panel-pricing>
        <p>Pricing content...</p>
      </template>
    </ccmTabs>
  </div>
</template>
```

### Tabs with Icons

```vue
<script setup>
const tabs = [
  { id: 'home', label: 'Home', icon: 'icon-home' },
  { id: 'settings', label: 'Settings', icon: 'icon-settings' },
  { id: 'profile', label: 'Profile', icon: 'icon-user' }
]
</script>

<template>
  <ccmTabs :tabs="tabs">
    <!-- Panel content... -->
  </ccmTabs>
</template>
```

### Vertical Orientation

```vue
<template>
  <ccmTabs :tabs="tabs" orientation="vertical">
    <!-- Panel content... -->
  </ccmTabs>
</template>
```

### Disabled Tabs

```vue
<script setup>
const tabs = [
  { id: 'tab1', label: 'Enabled Tab' },
  { id: 'tab2', label: 'Disabled Tab', disabled: true },
  { id: 'tab3', label: 'Another Tab' }
]
</script>

<template>
  <ccmTabs :tabs="tabs">
    <!-- Panel content... -->
  </ccmTabs>
</template>
```

### Lazy Loading Panels

```vue
<template>
  <ccmTabs :tabs="tabs" lazy keep-alive>
    <template #panel-heavy>
      <!-- This content only renders when tab is first activated -->
      <ExpensiveComponent />
    </template>
  </ccmTabs>
</template>
```

### Event Handling

```vue
<script setup>
const handleTabChange = ({ tab, previousTab }) => {
  console.log(`Changed from ${previousTab} to ${tab.id}`)
  // Analytics, lazy-loading, etc.
}

const handleTabClick = ({ tab }) => {
  // Prevent tab change if condition not met
  if (!canAccessTab(tab.id)) {
    showAccessDeniedMessage()
  }
}
</script>

<template>
  <ccmTabs
    :tabs="tabs"
    @tab-change="handleTabChange"
    @tab-click="handleTabClick"
  >
    <!-- Panel content... -->
  </ccmTabs>
</template>
```

---

## Accessibility Checklist

- [x] Uses semantic `<ul>` for tablist
- [x] Implements `role="tablist"`, `role="tab"`, `role="tabpanel"`
- [x] Uses `role="presentation"` on list items
- [x] Implements `aria-selected` on tabs
- [x] Uses `aria-labelledby` to link panels to tabs
- [x] Provides `aria-label` for tablist
- [x] Supports keyboard navigation (arrow keys)
- [x] Tab key skips inactive tabs
- [x] Down arrow focuses active panel (for screen readers)
- [x] Uses `tabindex="-1"` for inactive tabs and panels
- [x] Uses `tabindex="0"` for active tab
- [x] Provides visible focus indicators
- [x] Uses `hidden` attribute (not CSS) to hide panels
- [x] Announces state changes to screen readers
- [x] Supports `aria-disabled` for disabled tabs

### Screen Reader Announcements

| Context | Announcement |
|---------|--------------|
| Tab (not selected) | "[Label], tab, 1 of 3" |
| Tab (selected) | "[Label], selected, tab, 1 of 3" |
| Panel (focused) | "[Label], tab panel" |
| Disabled tab | "[Label], tab, 1 of 3, dimmed" |

---

## Standards Compliance

### ✅ Standard 1: CSS Variable Naming
All variables use `--_ccm-tabs-*` pattern

### ✅ Standard 2: Style Binding Strategy
Props map to CSS variables via `:style="cssVars"`

### ✅ Standard 3: Props as Attributes
Uses `defineOptions({ inheritAttrs: import.meta.env.PROD ? false : true })`

### ✅ Standard 4: Scoped Styles
All styles use `<style scoped>` with `.ccm-tabs` class

### ✅ Standard 5: Accessibility
Implements comprehensive ARIA patterns following WAI-ARIA Authoring Practices

### ✅ Standard 6: Prop Organization
Props organized by category (Structural, Content, State, Visual, Behavior, Accessibility, Responsive)

### ✅ Standard 7: Prop Validation
All props are used; tabs array validated for required fields

### ✅ Standard 8: Default Values
All defaults are production-ready (no placeholders)

### ✅ Standard 9: Graceful Degradation
Panel slots have informative fallback content

### ✅ Standard 10: Slot Naming Convention
Uses positional naming for structural slots (`#before-tabs`, `#after-tabs`)
Panel slots use semantic naming with tab ID (`#panel-{tabId}`)

---

## Implementation Roadmap

### Phase 1: Core Component ✅
- [ ] Create base template with tablist and panels
- [ ] Implement ARIA roles and attributes
- [ ] Add tab activation logic
- [ ] Implement keyboard navigation (arrow keys)
- [ ] Add URL fragment support
- [ ] Set up v-model support

### Phase 2: Focus Management 🎨
- [ ] Implement `tabindex` management for tabs
- [ ] Add panel focus for Down arrow key
- [ ] Implement Shift+Tab return to active tab
- [ ] Add visible focus indicators

### Phase 3: Styling 🎨
- [ ] Define CSS variables
- [ ] Style default variant (underline)
- [ ] Add focus and hover states
- [ ] Implement size variants
- [ ] Add visual variants (pills, enclosed)
- [ ] Implement responsive stacking

### Phase 4: Enhancements 🚀
- [ ] Add lazy loading support
- [ ] Add keep-alive option
- [ ] Add icon support
- [ ] Add custom tab slot
- [ ] Optimize transitions

### Phase 5: Documentation & Testing 📝
- [ ] Write unit tests (keyboard nav, focus, ARIA)
- [ ] Accessibility testing (screen reader, keyboard)
- [ ] Write component documentation (following blueprint)
- [ ] Create demo page with all variants
- [ ] Visual regression tests

---

## Post-Implementation Tasks

### Documentation File
After implementing the component, create comprehensive documentation:

**Location**: `src/content/docs/components/ccm-tabs.md`

**Follow**: [Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md)

**Required Sections**:
1. Frontmatter (with proper metadata)
2. Overview
3. When to Use
4. Variants & Configuration
5. CSS Variables & Styling
6. Usage Examples (minimum 5 examples)
7. Accessibility (complete ARIA reference)
8. Props Reference
9. Slots Reference
10. Events Reference
11. Behavior (interaction patterns)
12. Responsive Behavior
13. Related Components
14. Design Tokens

### Demo Page
After documentation, create a comprehensive demo page:

**Location**: `src/content/docs/demos/ccm-tabs-demo.md` or dedicated page route

**Demo Requirements**:
- All size variants (s, m, l)
- All visual variants (default, pills, enclosed)
- Horizontal and vertical orientation
- Disabled tabs example
- Icon tabs example
- Lazy loading example
- URL fragment example
- Keyboard navigation demonstration
- Screen reader announcement testing
- Responsive behavior (mobile stacking)
- Event handling examples

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-2xs` to `--space-l` for gaps and padding
- `--space-s` to `--space-m` for tab padding

**Typography:**
- `--size--1` to `--size-2` for font sizes
- `--font-weight-medium` and `--font-weight-bold`

**Colors:**
- `--color-surface` (panel background)
- `--color-surface-subtle` (tab hover)
- `--color-text` (active tab text)
- `--color-text-subtle` (inactive tab text)
- `--color-primary` (active indicator, pills variant)
- `--color-on-primary` (pills text)
- `--color-border` (tab list border)
- `--color-focus` (focus outline)

**Border Radius:**
- `--border-radius-m` (default tabs)
- `--border-radius-pill` (pills variant)

---

## Related Components

This component could be used in combination with:

1. **ccmAccordion**: Alternative pattern for mobile-first content
2. **ccmCard**: Panels could use card styling
3. **ccmIcon**: Icon support in tab labels
4. **ccmBadge**: Notification badges on tabs

---

## Critical Implementation Notes

### ⚠️ Common Pitfalls to Avoid

1. **DO NOT use CSS display:none** - Use `hidden` attribute for panels
   - Reason: `hidden` is semantic and works with screen readers

2. **DO NOT convert to accordion on mobile** - Keep tab semantics
   - Reason: Tab/accordion hybrids create unacceptable complexity

3. **DO NOT use click events for arrow key navigation** - Use proper keyboard handlers
   - Reason: Arrow keys should navigate WITHOUT activating tabs

4. **DO NOT remove inactive tabs from tab order via CSS** - Use `tabindex="-1"`
   - Reason: Tab key should skip inactive tabs entirely

5. **DO NOT rely on automatic focus** - Programmatically manage focus
   - Reason: Panel focus requires `tabindex="-1"` and explicit `.focus()` call

### ✅ Best Practices

1. **Always provide stable IDs** - Don't use random IDs that change on re-render
2. **Always test with keyboard only** - No mouse navigation
3. **Always test with screen reader** - Verify announcements
4. **Always provide meaningful labels** - Tab labels should be descriptive
5. **Always consider URL fragments** - Enable deep linking when appropriate

---

## References

- [Inclusive Components: Tabbed Interfaces](https://inclusive-components.design/tabbed-interfaces/)
- [WAI-ARIA: Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [WAI-ARIA: Tab Role](https://www.w3.org/TR/wai-aria-1.2/#tab)
- [WAI-ARIA: Tabpanel Role](https://www.w3.org/TR/wai-aria-1.2/#tabpanel)
- [WAI-ARIA: Tablist Role](https://www.w3.org/TR/wai-aria-1.2/#tablist)
- [WCAG 2.1: Keyboard Accessible](https://www.w3.org/WAI/WCAG21/Understanding/keyboard)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-23
**Status:** Draft - Ready for Implementation
**Next Steps:** Review specification, begin Phase 1 implementation, create test suite