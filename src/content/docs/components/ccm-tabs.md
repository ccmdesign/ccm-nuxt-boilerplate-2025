---
title: ccmTabs
description: Style-agnostic accessible tabbed interface with automatic mapping and full keyboard navigation.
published: true
priority: High
category: Navigation
hasDocs: false
hasDemo: false
hasComponent: true
component_type: organism
hero:
  brow: Components
  title: ccmTabs
  tagline: Style-agnostic tabs with automatic mapping and accessibility
---

## ccmTabs.vue

**File**: `components/ds/ccmTabs.vue`

**Purpose**: A style-agnostic, accessible tabbed interface component that automatically maps navigation items to content sections. Features include automatic tab/panel mapping, external link detection, full keyboard navigation, and comprehensive ARIA support without imposing visual styling.

---

## When to Use This Component

### ✅ Use ccmTabs for:

**Content Organization**
- Product details (Description, Specs, Reviews)
- User settings and preferences
- Dashboard sections (Overview, Analytics, Reports)
- Documentation with multiple sections
- Multi-step content that doesn't require sequential progression

**Feature Comparisons**
- Pricing tier comparisons
- Product variant details
- Service offering breakdowns
- Plan feature matrices

**Data Views**
- Different chart/graph visualizations
- Table data with multiple views
- Report sections
- Analytics breakdowns

**Navigation Patterns**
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

**Style-Agnostic Architecture**
- No visual styling imposed - integrates with any design system
- Automatic tab/panel mapping eliminates manual ID management
- External link detection handles mixed navigation scenarios
- Clean separation of structure and presentation

**Accessibility First**
- Full ARIA support (`tablist`, `tab`, `tabpanel` roles)
- Proper `aria-selected`, `aria-controls`, `aria-labelledby`
- Complete keyboard navigation (Arrow keys, Home, End, Tab)
- Screen reader announcements and focus management
- Follows inclusive design principles

**Automatic Mapping**
- Navigation items automatically mapped to content sections
- No need to manage IDs or data attributes
- External links detected and handled appropriately
- Dynamic content support with reactive updates

### Developer Experience

**Simple API**
- Slot-based content organization (`#navigation`, `#content`)
- Minimal props - most functionality is automatic
- Event-driven interactions with `@change`
- Controlled state via `:default-tab` prop

**Zero Configuration**
- Works out of the box with semantic HTML structure
- Automatic accessibility attribute generation
- No child components required - uses native HTML elements
- External links work without special handling

**Framework Integration**
- Works seamlessly with Nuxt 3 and Vue 3
- Reactive state management
- Type-safe props and events
- SSR compatible

---

## How to Use This Component

### Basic Usage Pattern

The component uses two slots: `#navigation` for tab items and `#content` for tab panels:

```vue
<template>
  <ccmTabs>
    <template #navigation>
      <li>Tab 1</li>
      <li>Tab 2</li>
      <li>Tab 3</li>
    </template>

    <template #content>
      <section>
        <p>Content for tab 1</p>
      </section>

      <section>
        <p>Content for tab 2</p>
      </section>

      <section>
        <p>Content for tab 3</p>
      </section>
    </template>
  </ccmTabs>
</template>
```

**Key Points:**
- Navigation uses `<li>` elements, content uses `<section>` elements
- Items are automatically mapped by position (first li → first section)
- First tab is active by default
- External links are detected and handled automatically

### External Links Support

Mix regular tabs with external navigation links:

```vue
<template>
  <ccmTabs>
    <template #navigation>
      <li>Documentation</li>
      <li><a href="https://github.com" target="_blank">GitHub</a></li>
      <li>Support</li>
    </template>

    <template #content>
      <section>
        <p>View the complete documentation.</p>
      </section>

      <section>
        <p>Get help and support.</p>
      </section>
    </template>
  </ccmTabs>
</template>
```

**How it works:**
- External links (anchors with href starting with "http") are automatically detected
- External links maintain default link behavior and are excluded from tab functionality
- Regular navigation items are mapped to content sections as usual

### Controlled Tabs

Control which tab is active programmatically:

```vue
<template>
  <div>
    <!-- External controls -->
    <ccmButton @click="activeTab = 0">Go to Tab 1</ccmButton>
    <ccmButton @click="activeTab = 2">Go to Tab 3</ccmButton>

    <!-- Tabs with controlled state -->
    <ccmTabs :default-tab="activeTab" @change="handleTabChange">
      <template #navigation>
        <li>Profile</li>
        <li>Settings</li>
        <li>Billing</li>
      </template>

      <template #content>
        <section>
          <p>Profile content</p>
          <p>Current tab: {{ activeTab }}</p>
        </section>

        <section>
          <p>Settings content</p>
          <p>Current tab: {{ activeTab }}</p>
        </section>

        <section>
          <p>Billing content</p>
          <p>Current tab: {{ activeTab }}</p>
        </section>
      </template>
    </ccmTabs>
  </div>
</template>

<script setup>
const activeTab = ref(0)

const handleTabChange = (index) => {
  activeTab.value = index
  // Track analytics, load data, etc.
}
</script>
```

**When to use:**
- Wizard-style forms with "Next" buttons
- Deep linking to specific tabs via URL
- Programmatic navigation based on user actions
- Analytics tracking of tab interactions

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
- **`defaultTab`**: Number | default `0` — Initial active tab index

#### Accessibility Props
- **`ariaLabel`**: String | default `'Tabs'` — Accessible label for the tablist

---

## CSS Custom Properties

The component is style-agnostic and uses minimal CSS variables for functionality only:

- No visual styling variables are provided
- Component relies on semantic HTML structure for accessibility
- Styling should be applied via utility classes or custom CSS
- Focus indicators are provided for accessibility compliance

---

## Events

### ccmTabs Events

- **`change`**: Emitted when active tab changes
  - **Payload**: `index` (Number) — New active tab index

**Example:**
```vue
<ccmTabs
  :default-tab="activeTab"
  @change="(index) => console.log('Tab changed to', index)"
>
  <!-- navigation and content -->
</ccmTabs>
```

---

## Slots

### ccmTabs Slots

- **`navigation`**: Contains `<li>` elements for tab navigation (required)
- **`content`**: Contains `<section>` elements for tab panels (required)

**Example:**
```vue
<ccmTabs>
  <template #navigation>
    <li>Tab 1</li>
    <li><a href="https://example.com">External Link</a></li>
    <li>Tab 3</li>
  </template>

  <template #content>
    <section>Content for tab 1</section>
    <section>Content for tab 3</section>
  </template>
</ccmTabs>
```

---

## Component Structure

### Template Pattern

**ccmTabs.vue:**
```vue
<template>
  <div class="ccm-tabs" :style="cssVars">
    <!-- Tab navigation -->
    <div
      ref="tablistRef"
      role="tablist"
      class="ccm-tabs__tablist"
      :aria-label="ariaLabel"
      @keydown="handleKeydown"
    >
      <ul class="ccm-tabs__navigation">
        <slot name="navigation" />
      </ul>
    </div>

    <!-- Tab content -->
    <div class="ccm-tabs__content">
      <slot name="content" />
    </div>
  </div>
</template>
```

**Key Implementation Details:**
- Uses `ref="tablistRef"` to access DOM for automatic mapping
- Navigation items are filtered to exclude external links
- ARIA attributes are automatically generated and managed
- Component is style-agnostic with minimal functional CSS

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

### Automatic Mapping Architecture

The component automatically maps navigation items to content sections by position:

**How it works:**
- First `<li>` element maps to first `<section>` element
- External links are detected and excluded from mapping
- ARIA attributes are automatically generated
- No manual ID management required

**Benefits:**
- Zero configuration required
- Works with dynamic content
- Eliminates mapping errors
- Clean, semantic HTML structure

### External Link Detection

Navigation items containing external links are automatically detected and handled:

**Detection Logic:**
- Checks for `<a>` elements with `href` attributes
- Identifies external URLs (starting with "http")
- Marks external links with `data-external-link="true"`
- Excludes external links from tab functionality

**Benefits:**
- Mixed navigation scenarios work out of the box
- External links maintain native behavior
- No special handling required
- Consistent user experience

### Style-Agnostic Design

The component deliberately avoids visual styling:

**Why style-agnostic:**
- Integrates with any design system
- No visual assumptions imposed
- Maximum flexibility for theming
- Separation of structure and presentation

**Implementation:**
- Minimal CSS for functionality only
- Focus indicators for accessibility
- No colors, spacing, or typography styling
- Relies on semantic HTML structure

---

## Accessibility

### ARIA Roles and Attributes

**Tablist Container:**
- `role="tablist"` — Identifies tab container
- `aria-label` — Provides accessible name

**Tab Navigation Items:**
- `role="tab"` — Automatically assigned to navigation `<li>` elements
- `aria-selected` — Indicates active state ("true"/"false")
- `aria-controls` — Links to panel ID (auto-generated)
- `tabindex` — Manages focus (0 for active, -1 for inactive)

**Tab Panels:**
- `role="tabpanel"` — Automatically assigned to content `<section>` elements
- `aria-labelledby` — Links to tab ID (auto-generated)
- `tabindex` — 0 for active panel, -1 for inactive
- `hidden` — Removes inactive panels from accessibility tree

**External Links:**
- `data-external-link="true"` — Marked on external navigation items
- Maintain default link behavior and accessibility

### Keyboard Navigation

**Arrow Key Navigation:**
| Key | Action |
|-----|--------|
| **Left/Right Arrow** | Navigate to previous/next tab and activate |
| **Up/Down Arrow** | Alternative navigation (same behavior) |
| **Home** | Jump to first tab |
| **End** | Jump to last tab |
| **Tab** | Move focus from tablist to active panel |
| **Enter/Space** | Activate focused tab (when focused via keyboard) |

**Focus Management:**
- Only active tab has `tabindex="0"`
- Inactive tabs have `tabindex="-1"`
- Focus moves to active panel content when Tab is pressed
- Proper focus indicators for all interactive states

### Screen Reader Experience

**Tab Announcement:**
```
"Profile, tab, 1 of 3, selected"
```

**Panel Announcement:**
```
"tab panel"
```

**External Link:**
```
"GitHub, link"
```

**Key Accessibility Features:**
- Automatic ID generation ensures proper ARIA relationships
- Hidden attribute completely removes inactive panels from accessibility tree
- Semantic HTML structure provides clear content hierarchy
- Focus management prevents keyboard traps

---

## Usage Examples

### Basic Tabs
```vue
<ccmTabs>
  <template #navigation>
    <li>Tab 1</li>
    <li>Tab 2</li>
  </template>
  <template #content>
    <section>Content 1</section>
    <section>Content 2</section>
  </template>
</ccmTabs>
```

### Product Details
```vue
<ccmTabs>
  <template #navigation>
    <li>Description</li>
    <li>Specs</li>
    <li>Reviews</li>
  </template>
  <template #content>
    <section>
      <h3>Product Description</h3>
      <p>Detailed description...</p>
    </section>
    <section>
      <h3>Technical Specifications</h3>
      <ul><li>Spec 1</li></ul>
    </section>
    <section>
      <h3>Customer Reviews</h3>
      <p>★★★★★ (4.8/5)</p>
    </section>
  </template>
</ccmTabs>
```

### Mixed Navigation (Tabs + External Links)
```vue
<ccmTabs>
  <template #navigation>
    <li>Overview</li>
    <li><a href="https://docs.example.com" target="_blank">Documentation</a></li>
    <li>Support</li>
    <li><a href="https://github.com" target="_blank">GitHub</a></li>
  </template>
  <template #content>
    <section>
      <h3>Overview</h3>
      <p>Product overview and key features.</p>
    </section>
    <section>
      <h3>Support</h3>
      <p>Get help and contact support.</p>
    </section>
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
  <ccmTabs :default-tab="activeTab" @change="index => activeTab = index">
    <template #navigation>
      <li>Step 1</li>
      <li>Step 2</li>
      <li>Step 3</li>
    </template>
    <template #content>
      <section>
        <p>First step</p>
        <ccmButton @click="nextTab">Next</ccmButton>
      </section>
      <section>
        <p>Second step</p>
        <ccmButton @click="nextTab">Next</ccmButton>
      </section>
      <section>
        <p>Final step</p>
      </section>
    </template>
  </ccmTabs>
</template>
```

---

## Component Checklist

Before considering this component complete, verify:

- [x] Automatic tab/panel mapping functionality
- [x] External link detection and handling
- [x] Full keyboard navigation support
- [x] Complete ARIA attribute implementation
- [x] Style-agnostic design with minimal CSS
- [x] Semantic HTML structure
- [x] Focus management and indicators
- [x] Screen reader compatibility
- [x] `hidden` attribute for panel visibility
- [x] Event emission for tab changes
- [x] Demo page created showing all features
- [x] Documentation updated to reflect actual implementation

---

## Related Components

- **ccmChip**: Simple toggleable filters (simpler than tabs)
- **ccmMenu**: Dropdown navigation for many options
- **ccmToggleButton**: Binary state toggles
- **ccmButton**: Primary actions within tab panels

---

**Document Version**: 2.0
**Last Updated**: 2025-10-27
**Status**: Production Ready - Updated for slot-based architecture
**Demo**: [View Live Examples](/docs/components/ccm-tabs)
**Related**: [Component Standards](../guidelines/component-standards.md)

**Recent Updates:**
- Complete rewrite for slot-based architecture (navigation/content slots)
- Removed child component dependencies (ccmTab, ccmTabPanel)
- Added automatic external link detection
- Updated to style-agnostic design
- Enhanced documentation with real implementation details
- Simplified API with minimal props
