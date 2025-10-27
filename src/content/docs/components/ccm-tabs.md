---
title: ccmTabs
description: Accessible tabbed interface component with keyboard navigation and ARIA support based on inclusive design principles.
published: true
status: Ready
priority: High
category: Navigation
hasDocs: true
hero:
  brow: Components
  title: ccmTabs
  tagline: Inclusive tabbed interface with full keyboard support
---

## ccmTabs.vue

**Files**: `components/ds/ccmTabs.vue`, `components/ds/ccmTab.vue`, `components/ds/ccmTabPanel.vue`

**Purpose**: A fully accessible tabbed interface component following WCAG guidelines and inclusive design principles. Enables content organization with proper ARIA semantics, keyboard navigation, and screen reader support.

---

## When to Use This Component

### ��� Use ccmTabs for:

**1. Content Organization**
- Product details (Description, Specs, Reviews)
- User settings and preferences
- Dashboard sections (Overview, Analytics, Reports)
- Documentation with multiple sections
- Multi-step content that doesn't require sequential progression

**2. Feature Comparisons**
- Pricing tier comparisons
- Product variant details
- Service offering breakdowns
- Plan feature matrices

**3. Data Views**
- Different chart/graph visualizations
- Table data with multiple views
- Report sections
- Analytics breakdowns

**4. Navigation Patterns**
- Account settings sections
- Profile management areas
- Content filters (but consider ccmChip for simple filters)
- Category browsing

### ❌ Don't Use ccmTabs for:

**Sequential Workflows**
- Use a stepper/wizard component for multi-step forms
- Tabs don't enforce sequential progression
- Users can jump between tabs freely

**Simple Toggles**
- Use `ccmToggleButton` for binary state changes
- Use `ccmChip` with `interactive` for simple filters
- Tabs add unnecessary complexity for on/off states

**Long Lists of Options**
- Use `ccmMenu` or `ccmSelect` for 10+ options
- Tabs become unwieldy with many items
- Consider accordion or menu patterns instead

**Primary Site Navigation**
- Use `ccmTopbar` and `ccmMenu` for main navigation
- Tabs are for content sections, not site structure
- Top-level navigation requires different patterns

**Page-Level Navigation**
- Use actual routing (Nuxt pages) for separate pages
- Tabs are for client-side content switching
- Don't use tabs as a workaround for poor IA

---

## Why Use This Component

### Design Benefits

**Inclusive Design Foundation**
- Based on Heydon Pickering's inclusive components research
- Follows WAI-ARIA Authoring Practices Guide
- Keyboard navigation that makes sense ("Tab is not for tabs")
- Proper focus management without keyboard traps

**Visual Consistency**
- Follows CUBE CSS methodology
- Integrates with design token system
- Maintains consistent spacing, colors, and typography
- Multiple variants for different contexts

**Accessibility First**
- Full ARIA support (`tablist`, `tab`, `tabpanel` roles)
- Proper `aria-selected`, `aria-controls`, `aria-labelledby`
- Keyboard navigation (Arrow keys, Home, End)
- Screen reader announcements
- Focus indicators and management

### Developer Experience

**Simple API**
- Straightforward component composition
- Slot-based content organization
- v-model support for controlled state
- Event-driven interactions

**Flexible Configuration**
- Horizontal and vertical orientations
- Multiple visual variants
- Size options (s, m, l, xl)
- Manual and automatic activation modes

**Framework Integration**
- Works seamlessly with Nuxt 3 and Vue 3
- Provide/inject pattern for parent-child communication
- Reactive state management
- Type-safe props

---

## How to Use This Component

### Basic Usage Pattern

The component uses three parts: `ccmTabs` (parent), `ccmTab` (buttons), and `ccmTabPanel` (content):

```vue
<template>
  <ccmTabs>
    <template #tabs>
      <ccmTab>Tab 1</ccmTab>
      <ccmTab>Tab 2</ccmTab>
      <ccmTab>Tab 3</ccmTab>
    </template>

    <template #panels>
      <ccmTabPanel>
        <p>Content for tab 1</p>
      </ccmTabPanel>

      <ccmTabPanel>
        <p>Content for tab 2</p>
      </ccmTabPanel>

      <ccmTabPanel>
        <p>Content for tab 3</p>
      </ccmTabPanel>
    </template>
  </ccmTabs>
</template>
```

**Key Points:**
- Tabs and panels must match in count and order
- First tab is active by default
- Tabs automatically handle IDs and ARIA attributes

### Controlled Tabs (v-model)

Control which tab is active programmatically:

```vue
<template>
  <div>
    <!-- External controls -->
    <ccmButton @click="currentTab = 0">Go to Tab 1</ccmButton>
    <ccmButton @click="currentTab = 2">Go to Tab 3</ccmButton>

    <!-- Tabs with v-model -->
    <ccmTabs v-model="currentTab">
      <template #tabs>
        <ccmTab>Profile</ccmTab>
        <ccmTab>Settings</ccmTab>
        <ccmTab>Billing</ccmTab>
      </template>

      <template #panels>
        <ccmTabPanel>Profile content</ccmTabPanel>
        <ccmTabPanel>Settings content</ccmTabPanel>
        <ccmTabPanel>Billing content</ccmTabPanel>
      </template>
    </ccmTabs>
  </div>
</template>

<script setup>
const currentTab = ref(0)
</script>
```

**When to use:**
- Wizard-style forms with "Next" buttons
- Deep linking to specific tabs via URL
- Programmatic navigation based on user actions
- Analytics tracking of tab interactions

### Vertical Orientation

For sidebars or settings pages:

```vue
<template>
  <ccmTabs orientation="vertical">
    <template #tabs>
      <ccmTab>General</ccmTab>
      <ccmTab>Privacy</ccmTab>
      <ccmTab>Security</ccmTab>
      <ccmTab>Notifications</ccmTab>
    </template>

    <template #panels>
      <ccmTabPanel>General settings</ccmTabPanel>
      <ccmTabPanel>Privacy settings</ccmTabPanel>
      <ccmTabPanel>Security settings</ccmTabPanel>
      <ccmTabPanel>Notification settings</ccmTabPanel>
    </template>
  </ccmTabs>
</template>
```

**When to use:**
- Settings pages with many options
- Side navigation patterns
- Narrow layouts where horizontal tabs don't fit
- Designs that need vertical visual rhythm

**Note:** Keyboard navigation automatically adapts (Up/Down instead of Left/Right)

### Disabled Tabs

Prevent access to specific tabs:

```vue
<template>
  <ccmTabs>
    <template #tabs>
      <ccmTab>Available</ccmTab>
      <ccmTab :disabled="true">Coming Soon</ccmTab>
      <ccmTab :disabled="!isPremium">Premium Only</ccmTab>
    </template>

    <template #panels>
      <ccmTabPanel>Available content</ccmTabPanel>
      <ccmTabPanel>This content is locked</ccmTabPanel>
      <ccmTabPanel>Premium feature</ccmTabPanel>
    </template>
  </ccmTabs>
</template>

<script setup>
const isPremium = ref(false)
</script>
```

**When to use:**
- Feature gating (premium features)
- Incomplete sections ("Coming Soon")
- Conditional access based on user permissions
- Progressive disclosure patterns

### Manual Activation Mode

Separate focus from activation:

```vue
<template>
  <ccmTabs :manual="true">
    <template #tabs>
      <ccmTab>Tab 1</ccmTab>
      <ccmTab>Tab 2</ccmTab>
      <ccmTab>Tab 3</ccmTab>
    </template>

    <template #panels>
      <ccmTabPanel>Content 1</ccmTabPanel>
      <ccmTabPanel>Content 2</ccmTabPanel>
      <ccmTabPanel>Content 3</ccmTabPanel>
    </template>
  </ccmTabs>
</template>
```

**Behavior:**
- Arrow keys move focus without activating tabs
- User must press Enter or Space to activate focused tab
- Useful when panels load expensive content or data

**When to use:**
- Tabs that trigger network requests
- Heavy computational operations on panel display
- Large media or image galleries
- Compliance with specific WCAG guidelines

---

## Best Practices

### Content Guidelines

**Keep Tab Labels Short**
- ✅ "Overview", "Details", "Settings"
- ❌ "Complete overview of all features and capabilities"
- Aim for 1-2 words maximum
- 3 words acceptable for clarity

**Use Parallel Structure**
- ✅ "Create", "Edit", "Delete" (all verbs)
- ✅ "Profile", "Settings", "Security" (all nouns)
- ❌ "Creating", "Edit Profile", "Security Settings" (inconsistent)

**Provide Meaningful Labels**
- Describe the content, not the format
- ✅ "Product Details", "Customer Reviews"
- ❌ "Tab 1", "Section A"

**Order Logically**
- Most important or commonly used first
- Follow natural workflow (left to right, top to bottom)
- Consider user mental models

### Visual Guidelines

**Variant Selection**
- **Default**: Clean underline style for most contexts
- **Pills**: Prominent navigation, friendly interfaces
- **Minimal**: Editorial content, sophisticated designs
- **Enclosed**: Card-like appearance, file browsers

**Size Selection**
- **s**: Compact spaces, high density interfaces
- **m**: Default for most use cases (recommended)
- **l**: Prominent navigation, touch-friendly
- **xl**: Hero sections, marketing pages

**Orientation Selection**
- **Horizontal**: Default, natural reading flow, 2-7 tabs
- **Vertical**: Settings pages, 5+ tabs, narrow layouts

### Interaction Patterns

**Default Tab Selection**
```vue
<!-- First tab active by default -->
<ccmTabs>
  <!-- tabs -->
</ccmTabs>

<!-- Specific tab active on mount -->
<ccmTabs :default-tab="2">
  <!-- tabs -->
</ccmTabs>

<!-- Controlled externally -->
<ccmTabs v-model="activeTab">
  <!-- tabs -->
</ccmTabs>
```

**Event Handling**
```vue
<ccmTabs @change="handleTabChange">
  <template #tabs>
    <ccmTab>Tab 1</ccmTab>
    <ccmTab>Tab 2</ccmTab>
  </template>
  <!-- panels -->
</ccmTabs>

<script setup>
const handleTabChange = (index) => {
  console.log(`Switched to tab ${index}`)
  // Track analytics
  // Load data for new tab
  // Update URL
}
</script>
```

### Accessibility Considerations

**Keyboard Navigation (Automatic Mode - Default)**
- **Left/Right Arrow** (horizontal) or **Up/Down** (vertical): Navigate and activate tabs
- **Home**: Jump to first tab
- **End**: Jump to last tab
- **Tab**: Move focus from tablist to active panel

**Keyboard Navigation (Manual Mode)**
- **Arrow Keys**: Move focus without activation
- **Enter/Space**: Activate focused tab
- **Home/End**: Jump to first/last tab
- **Tab**: Move to active panel

**Screen Reader Support**
- Tab role announces "tab" and selection state
- Tabpanel role announces panel content
- `aria-controls` links tabs to panels
- `aria-labelledby` links panels to tabs
- Disabled tabs announce as "disabled"

**Focus Indicators**
- Visible focus outline on all tabs
- Only active tab in tab order (`tabindex="0"`)
- Inactive tabs have `tabindex="-1"`
- Panel receives focus when accessed via keyboard

---

## Props

### ccmTabs Props

#### Content Props
- **`modelValue`**: Number | default `0` — Currently active tab index (for v-model)
- **`defaultTab`**: Number | default `0` — Initial tab index when not controlled

#### Visual Props
- **`size`**: String | default `'m'` — Controls padding and font size: `'s'`, `'m'`, `'l'`, `'xl'`
- **`variant`**: String | default `'default'` — Visual style: `'default'`, `'pills'`, `'minimal'`, `'enclosed'`
- **`orientation`**: String | default `'horizontal'` — Layout direction: `'horizontal'`, `'vertical'`

#### Accessibility Props
- **`ariaLabel`**: String | default `'Tabs'` — Accessible label for the tablist

#### Behavior Props
- **`manual`**: Boolean | default `false` — Enables manual activation mode (focus ≠ activation)

### ccmTab Props

#### Content Props
- **`label`**: String | default `''` — Tab button text

#### Visual Props
- **`size`**: String | default `null` — Overrides parent size (inherits if not provided)
- **`variant`**: String | default `null` — Overrides parent variant (inherits if not provided)

#### Accessibility Props
- **`ariaLabel`**: String | default `null` — Custom accessible label (falls back to `label`)

#### Behavior Props
- **`disabled`**: Boolean | default `false` — Disables the tab

### ccmTabPanel Props

#### Visual Props
- **`padding`**: String | default `'m'` — Panel padding: `'none'`, `'s'`, `'m'`, `'l'`, `'xl'`

---

## CSS Custom Properties

### ccmTabs Variables

All variables follow the `--_ccm-tabs-*` pattern:

- `--_ccm-tabs-padding-block` — Vertical padding (computed from size)
- `--_ccm-tabs-padding-inline` — Horizontal padding (computed from size)
- `--_ccm-tabs-gap` — Space between tabs
- `--_ccm-tabs-font-size` — Tab text size
- `--_ccm-tabs-border-color` — Border color for tablist
- `--_ccm-tabs-active-border-color` — Active tab indicator color

### ccmTab Variables

All variables follow the `--_ccm-tab-*` pattern:

- `--_ccm-tab-padding-block` — Vertical padding
- `--_ccm-tab-padding-inline` — Horizontal padding
- `--_ccm-tab-font-size` — Font size
- `--_ccm-tab-font-weight` — Font weight
- `--_ccm-tab-color` — Default text color
- `--_ccm-tab-active-color` — Active tab text color
- `--_ccm-tab-border-color` — Default border color
- `--_ccm-tab-active-border-color` — Active border color
- `--_ccm-tab-background-color` — Default background
- `--_ccm-tab-active-background-color` — Active background

### ccmTabPanel Variables

All variables follow the `--_ccm-tab-panel-*` pattern:

- `--_ccm-tab-panel-padding` — Panel content padding

---

## Events

### ccmTabs Events

- **`update:modelValue`**: Emitted when active tab changes (for v-model)
  - **Payload**: `index` (Number) — New active tab index

- **`change`**: Emitted when active tab changes
  - **Payload**: `index` (Number) — New active tab index

**Example:**
```vue
<ccmTabs
  v-model="activeTab"
  @change="(index) => console.log('Tab changed to', index)"
>
  <!-- tabs and panels -->
</ccmTabs>
```

---

## Slots

### ccmTabs Slots

- **`tabs`**: Contains ccmTab components (required)
- **`panels`**: Contains ccmTabPanel components (required)

### ccmTab Slots

- **Default Slot**: Tab button content (falls back to `label` prop)

```vue
<ccmTab>
  <span class="icon">📁</span>
  Custom Content
</ccmTab>
```

### ccmTabPanel Slots

- **Default Slot**: Panel content

```vue
<ccmTabPanel>
  <h3>Panel Heading</h3>
  <p>Any content here</p>
</ccmTabPanel>
```

---

## Component Structure

### Template Pattern

**ccmTabs.vue:**
```vue
<template>
  <div class="ccm-tabs" :style="cssVars" :orientation="orientation">
    <div
      role="tablist"
      class="ccm-tabs__tablist"
      :aria-orientation="orientation"
      :aria-label="ariaLabel"
      @keydown="handleKeydown"
    >
      <slot name="tabs" />
    </div>

    <div class="ccm-tabs__panels">
      <slot name="panels" />
    </div>
  </div>
</template>
```

**ccmTab.vue:**
```vue
<template>
  <button
    type="button"
    role="tab"
    class="ccm-tab"
    :aria-selected="isActive.toString()"
    :aria-controls="panelId"
    :tabindex="isActive ? 0 : -1"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot>{{ label }}</slot>
  </button>
</template>
```

**ccmTabPanel.vue:**
```vue
<template>
  <div
    role="tabpanel"
    class="ccm-tab-panel"
    :aria-labelledby="tabId"
    :tabindex="isActive ? 0 : -1"
    :hidden="!isActive"
  >
    <slot />
  </div>
</template>
```

---

## Design Decisions

### "Tab is Not for Tabs"

Following inclusive design principles, the Tab key does NOT navigate between tabs. This is intentional:

**Why Arrow Keys Instead of Tab:**
- **Tab key purpose**: Move between major page sections
- **Tablist behavior**: Single tab stop, like a radio group
- **Focus management**: Only active tab has `tabindex="0"`
- **User expectation**: Tab moves to panel content, not next tab

**Benefits:**
- Faster keyboard navigation (fewer tab stops)
- Consistent with native OS tab controls
- Prevents keyboard trap scenarios
- Better screen reader experience

### Provide/Inject Architecture

The component uses Vue 3's provide/inject for parent-child communication:

**Benefits:**
- Automatic tab/panel registration
- Centralized state management
- No prop drilling
- Clean component API
- Flexible nesting support

**Context Provided:**
```javascript
provide('ccmTabs', {
  activeIndex,
  registerTab,
  registerPanel,
  selectTab,
  orientation,
  size,
  variant
})
```

### Automatic ID Generation

Tabs and panels automatically generate and link ARIA IDs:

```html
<!-- Generated HTML -->
<button role="tab" id="tab-0" aria-controls="panel-0">Tab 1</button>
<div role="tabpanel" id="panel-0" aria-labelledby="tab-0">Content</div>
```

**Benefits:**
- No manual ID management
- Guaranteed unique IDs
- Proper ARIA relationships
- Works with dynamic tabs

### Hidden Attribute for Accessibility

Panels use the `hidden` attribute for better accessibility:

**Why the hidden attribute:**
- Removes inactive panels from the accessibility tree completely
- Better screen reader experience (hidden content is truly hidden)
- Preserves panel state (form inputs, scroll position)
- Faster switching (no remounting)
- Follows inclusive design best practices

**Implementation:**
- Active panel: `hidden` attribute is removed
- Inactive panels: `hidden` attribute is added
- CSS ensures `[hidden]` panels have `display: none`
- All panels remain mounted in DOM

---

## Accessibility

### ARIA Roles and Attributes

**Tablist Container:**
- `role="tablist"` — Identifies tab container
- `aria-orientation` — Indicates horizontal/vertical layout
- `aria-label` — Provides accessible name

**Tab Buttons:**
- `role="tab"` — Identifies each tab
- `aria-selected` — Indicates active state ("true"/"false")
- `aria-controls` — Links to panel ID
- `aria-disabled` — Indicates disabled state
- `tabindex` — Manages focus (0 for active, -1 for inactive)

**Panels:**
- `role="tabpanel"` — Identifies content areas
- `aria-labelledby` — Links to tab ID
- `tabindex` — 0 for active panel, -1 for inactive
- `hidden` — Removes inactive panels from accessibility tree

### Keyboard Patterns

**Automatic Mode (Default):**
| Key | Action |
|-----|--------|
| **Left/Right Arrow** (horizontal) | Navigate to previous/next tab and activate |
| **Up/Down Arrow** (vertical) | Navigate to previous/next tab and activate |
| **Home** | Jump to first tab |
| **End** | Jump to last tab |
| **Tab** | Move focus from tablist to active panel |

**Manual Mode (`manual` prop):**
| Key | Action |
|-----|--------|
| **Arrow Keys** | Move focus without activation |
| **Enter/Space** | Activate focused tab |
| **Home/End** | Jump to first/last tab |
| **Tab** | Move to active panel |

### Screen Reader Experience

**Tab Announcement:**
```
"Profile, tab, 1 of 3, selected"
```

**Panel Announcement:**
```
"Profile, tab panel"
```

**Disabled Tab:**
```
"Settings, tab, 2 of 3, disabled"
```

---

## Usage Examples

### Basic Tabs
```vue
<ccmTabs>
  <template #tabs>
    <ccmTab>Tab 1</ccmTab>
    <ccmTab>Tab 2</ccmTab>
  </template>
  <template #panels>
    <ccmTabPanel>Content 1</ccmTabPanel>
    <ccmTabPanel>Content 2</ccmTabPanel>
  </template>
</ccmTabs>
```

### Product Details
```vue
<ccmTabs size="l">
  <template #tabs>
    <ccmTab>Description</ccmTab>
    <ccmTab>Specs</ccmTab>
    <ccmTab>Reviews</ccmTab>
  </template>
  <template #panels>
    <ccmTabPanel>
      <h3>Product Description</h3>
      <p>Detailed description...</p>
    </ccmTabPanel>
    <ccmTabPanel>
      <h3>Technical Specifications</h3>
      <ul><li>Spec 1</li></ul>
    </ccmTabPanel>
    <ccmTabPanel>
      <h3>Customer Reviews</h3>
      <p>★★★★★ (4.8/5)</p>
    </ccmTabPanel>
  </template>
</ccmTabs>
```

### Settings Page (Vertical)
```vue
<ccmTabs orientation="vertical" variant="minimal">
  <template #tabs>
    <ccmTab>General</ccmTab>
    <ccmTab>Privacy</ccmTab>
    <ccmTab>Security</ccmTab>
    <ccmTab>Notifications</ccmTab>
  </template>
  <template #panels>
    <ccmTabPanel>General settings form</ccmTabPanel>
    <ccmTabPanel>Privacy settings form</ccmTabPanel>
    <ccmTabPanel>Security settings form</ccmTabPanel>
    <ccmTabPanel>Notification preferences</ccmTabPanel>
  </template>
</ccmTabs>
```

### Controlled Tabs
```vue
<script setup>
const activeTab = ref(0)
const nextTab = () => {
  if (activeTab.value < 2) activeTab.value++
}
</script>

<template>
  <ccmTabs v-model="activeTab">
    <template #tabs>
      <ccmTab>Step 1</ccmTab>
      <ccmTab>Step 2</ccmTab>
      <ccmTab>Step 3</ccmTab>
    </template>
    <template #panels>
      <ccmTabPanel>
        <p>First step</p>
        <ccmButton @click="nextTab">Next</ccmButton>
      </ccmTabPanel>
      <ccmTabPanel>
        <p>Second step</p>
        <ccmButton @click="nextTab">Next</ccmButton>
      </ccmTabPanel>
      <ccmTabPanel>
        <p>Final step</p>
      </ccmTabPanel>
    </template>
  </ccmTabs>
</template>
```

---

## Design Tokens Integration

The component references these design tokens:

### Spacing Tokens
- `--space-3xs`, `--space-2xs`, `--space-xs`, `--space-s`, `--space-m`, `--space-l`

### Color Tokens
- `--color-base-tint-80` (border)
- `--color-base-tint-30` (inactive tab text)
- `--color-primary` (active tab, borders, focus)
- `--color-white` (backgrounds)

### Typography Tokens
- `--font-family-body`
- `--size--1`, `--size-0`, `--size-1`, `--size-2`
- `--font-weight-medium`, `--font-weight-bold`

### Radius Tokens
- `--radius-s`, `--radius-m`

---

## Component Checklist

Before considering this component complete, verify:

- [x] All 10 component standards are met
- [x] CSS variables use `--_ccm-tabs-*` pattern
- [x] Props map to CSS variables via computed `cssVars`
- [x] `defineOptions({ inheritAttrs })` is implemented
- [x] `<style scoped>` with appropriate root classes
- [x] Proper ARIA attributes with fallbacks
- [x] Props organized by category with comments
- [x] All props are used (no dead code)
- [x] Production-ready defaults (no placeholders)
- [x] Functional slot fallbacks
- [x] Demo page created showing all variants, sizes, and orientations
- [x] Keyboard navigation fully functional
- [x] Integration with design token system validated
- [x] Based on inclusive design principles

---

## Related Components

- **ccmChip**: Simple toggleable filters (simpler than tabs)
- **ccmMenu**: Dropdown navigation for many options
- **ccmToggleButton**: Binary state toggles
- **ccmButton**: Primary actions within tab panels

---

**Document Version**: 1.1
**Last Updated**: 2025-10-25
**Status**: Production Ready - Enhanced with inclusive design improvements
**Demo**: [View Live Examples](/docs/components/ccmTabs-demo)
**Related**: [Component Standards](../guidelines/component-standards.md), [Inclusive Components: Collapsible Sections](https://inclusive-components.design/collapsible-sections/)

**Recent Updates:**
- Enhanced accessibility with `hidden` attribute instead of `v-show`
- Added `prefers-reduced-motion` support for animations
- Improved high contrast mode support with enhanced focus indicators
- Fixed prop shadowing issues in computed properties
- All panels now properly removed from accessibility tree when inactive
