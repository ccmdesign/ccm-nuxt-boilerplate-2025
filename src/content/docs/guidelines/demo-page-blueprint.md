---
title: Demo Page Blueprint
description: Standardized structure for interactive component demonstration pages using demo layout
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Demo Page Blueprint
  tagline: Standardized structure for interactive component demonstration pages
version: 2.0.0
last_updated: 2025-10-24
---

# Demo Page Blueprint

**Purpose**: This document defines the canonical structure for component demo pages in `src/pages/docs/`. Demo pages provide interactive, visual exploration of components with live examples and state management using the `demo` layout.

**Scope**: All component demo pages in `src/pages/docs/*-demo.vue` or `src/pages/docs/*.vue`

**Key Change (v2.0.0)**: Demo pages now use the `demo` Nuxt layout (`src/layouts/demo.vue`) for consistent hero structure and simplified implementation.

**Related Documents**:
- [Component Documentation Blueprint](./component-documentation-blueprint.md) - Companion documentation structure
- [Component Standards](./component-standards.md) - Implementation standards
- [Component Development Guide](./component-development-guide.md) - Development patterns
- [Demo Page Layout Blueprint](_process/spec-drafts/demo-page-layout-blueprint.md) - Layout implementation details

---

## Core Principles

### 1. Interactive First

Demo pages are for **hands-on exploration**, not reading documentation:
- Live examples with reactive state
- Interactive controls to toggle props
- Real-time updates as user interacts
- Visual feedback for all variants

### 2. Comprehensive Coverage

Show **all aspects** of the component:
- All prop combinations
- All variants and sizes
- Interactive states (hover, focus, disabled, active)
- Real-world usage patterns
- Edge cases and limitations

### 3. Self-Contained

Each demo page is **fully functional** without external dependencies:
- Includes all necessary state management
- Provides interactive examples
- No reliance on external data sources

### 4. Navigation Integration

Demo pages **connect to documentation**:
- Link to official documentation page
- Link from documentation to demo
- Breadcrumb navigation
- Clear relationship between docs and demos

---

## File Naming and Location

### File Structure

```
src/
├── layouts/
│   └── demo.vue              # Demo layout (handles hero)
│
├── pages/
│   └── docs/
│       ├── chips.vue         # ccmChip demo
│       ├── buttons.vue       # ccmButton demo (example)
│       └── cards.vue         # ccmCard demo (example)
│
└── content/
    └── docs/
        └── components/
            ├── ccmChip.md
            ├── ccmButton.md
            └── ccmCard.md
```

### Naming Convention

**Pattern**: `{descriptiveName}.vue` (simple, readable)

**Examples**:
- `chips.vue` → Demo for ccmChip
- `buttons.vue` → Demo for ccmButton
- `cards.vue` → Demo for ccmCard

**Rationale**:
- Simple, clean URLs (`/docs/chips` vs `/docs/ccmChip-demo`)
- User-friendly navigation
- Matches content structure pattern
- Easy to remember and share

### Route Structure

**URL Pattern**: `/docs/{plural-or-descriptive-name}`

**Examples**:
- `/docs/chips` → ccmChip demo
- `/docs/buttons` → ccmButton demo
- `/docs/cards` → ccmCard demo

---

## Standard Demo Page Structure

All demo pages MUST use the `demo` layout and follow this structure:

### Template Structure (Using Demo Layout)

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmComponentName"
    description="Brief one-sentence description from component docs"
    docs-path="/docs/components/ccmComponentName"
  >
    <!-- Demo sections go here -->
    <ccmSection>
      <div class="stack">
        <h2>Section Title</h2>
        <!-- Content -->
      </div>
    </ccmSection>
  </NuxtLayout>
</template>
```

### Layout Props

**Required**:
- `component-name`: Exact component name (e.g., `"ccmChip"`)
- `description`: One-sentence description (from component documentation)

**Optional**:
- `docs-path`: Path to documentation page (e.g., `"/docs/components/ccmChip"`)
  - If provided, automatically adds "📖 View Documentation" link in hero

### What the Layout Handles

The `demo` layout automatically provides:
- ✅ Hero section with standardized structure
- ✅ "Component Demo" brow text
- ✅ Component name as h1
- ✅ Description as tagline
- ✅ Documentation link (if `docs-path` provided)
- ✅ Consistent styling and spacing

### What Your Page Handles

Your demo page focuses only on:
- ✅ Demo sections content
- ✅ Interactive state management
- ✅ Component examples
- ✅ Section structure and ordering

---

## Required Sections (In Order)

### Section 1: Basic Examples (Required)

**Purpose**: Show simplest usage with default props

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>Basic Examples</h2>
    <p class="description">Default component with minimal configuration</p>
    <div class="cluster">
      <!-- Simple examples here -->
    </div>
  </div>
</ccmSection>
```

**Guidelines**:
- Show 3-5 basic examples
- Use default props where possible
- No complex state or interactions
- Focus on "getting started" usage

---

### Section 2: Sizes (Required if component has `size` prop)

**Purpose**: Demonstrate all available size variants

**Structure**:
```vue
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
```

**Requirements**:
- Show all documented sizes
- Label each example clearly
- Use consistent other props across sizes
- `.cluster` provides automatic horizontal wrapping

---

### Section 3: Variants (Required if component has `variant` prop)

**Purpose**: Demonstrate all available variants

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>Variants</h2>

    <h3>Variant Name</h3>
    <p class="description">When to use this variant</p>
    <div class="cluster">
      <!-- Variant examples -->
    </div>
  </div>
</ccmSection>
```

**Requirements**:
- Group by variant type using `<h3>` subsections
- Describe when to use each variant
- Show variant with all applicable colors/states
- Use `.stack` for vertical spacing, `.cluster` for component arrangement

**Example** (from chips.vue):
```vue
<ccmSection>
  <div class="stack">
    <h2>Variants</h2>

    <h3>Filled</h3>
    <div class="cluster">
      <ccmChip label="Neutral" variant="filled" color="neutral" />
      <ccmChip label="Primary" variant="filled" color="primary" />
      <ccmChip label="Success" variant="filled" color="success" />
    </div>

    <h3>Outlined</h3>
    <div class="cluster">
      <ccmChip label="Neutral" variant="outlined" color="neutral" />
      <ccmChip label="Primary" variant="outlined" color="primary" />
    </div>
  </div>
</ccmSection>
```

---

### Section 4: Interactive Examples (Required if component has interactive features)

**Purpose**: Demonstrate interactive behavior with live state

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>Interactive {{ featureName }}</h2>
    <p class="description">{{ interactionDescription }}</p>

    <div class="cluster">
      <ccmComponent
        v-for="item in items"
        :key="item.id"
        v-bind="item.props"
        @event="handleEvent"
      />
    </div>

    <!-- Optional: Show current state -->
    <p class="active-filters">
      Current state: {{ currentState }}
    </p>
  </div>
</ccmSection>
```

**Requirements**:
- Use reactive state (`ref`, `reactive`)
- Show clear visual feedback for interactions
- Display current state using simple paragraph or div
- Keep state display minimal and semantic

**Example** (from chips.vue):
```vue
<ccmSection>
  <div class="stack">
    <h2>Interactive Filter Chips</h2>
    <p class="description">Click to toggle active state</p>

    <div class="cluster">
      <ccmChip
        v-for="filter in filters"
        :key="filter.id"
        :label="filter.name"
        :color="filter.active ? 'primary' : 'neutral'"
        :variant="filter.active ? 'filled' : 'outlined'"
        interactive
        @click="toggleFilter(filter.id)"
      />
    </div>

    <p class="active-filters">
      Active filters: {{ activeFiltersText }}
    </p>
  </div>
</ccmSection>
```

---

### Section 5: States (Required if component has states)

**Purpose**: Show disabled, loading, error, and other states

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>States</h2>

    <h3>Disabled State</h3>
    <div class="cluster">
      <ccmComponent disabled label="Disabled" />
      <ccmComponent disabled variant="primary" label="Disabled Primary" />
    </div>

    <h3>Loading State</h3>
    <div class="cluster">
      <ccmComponent loading label="Loading" />
    </div>
  </div>
</ccmSection>
```

**Common states to demonstrate**:
- `disabled`: Non-interactive state
- `loading`: Processing/waiting state
- `error`: Error state
- `active` / `pressed`: Active/selected state
- `focused`: Keyboard focus state

---

### Section 6: Real-World Use Cases (Required)

**Purpose**: Show practical, production-ready examples

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>Real-World Use Cases</h2>

    <h3>{{ useCaseName }}</h3>
    <div class="cluster">
      <!-- Realistic composition of components -->
    </div>
  </div>
</ccmSection>
```

**Requirements**:
- Show 3-5 real-world scenarios
- Use realistic data and labels
- Compose with other components when appropriate
- Demonstrate best practices

**Example** (from chips.vue):
```vue
<ccmSection>
  <div class="stack">
    <h2>Real-World Use Cases</h2>

    <h3>Blog Post Tags</h3>
    <div class="cluster">
      <ccmChip label="Vue.js" color="success" size="s" />
      <ccmChip label="TypeScript" color="primary" size="s" />
      <ccmChip label="Nuxt" color="info" size="s" />
    </div>

    <h3>Status Indicators</h3>
    <div class="cluster">
      <ccmChip icon-before="✓" label="Published" color="success" variant="filled" size="s" />
      <ccmChip icon-before="•" label="Draft" color="warning" variant="outlined" size="s" />
    </div>
  </div>
</ccmSection>
```

---

### Section 7: Comparison Grid (Optional but Recommended)

**Purpose**: Visual comparison of multiple prop combinations

**Structure**:
```vue
<ccmSection>
  <div class="stack">
    <h2>Size × Variant Comparison</h2>
    <div class="stack">
      <div class="cluster">
        <div class="grid-label">Small</div>
        <ccmComponent size="s" variant="filled" label="Filled" />
        <ccmComponent size="s" variant="outlined" label="Outlined" />
        <ccmComponent size="s" variant="minimal" label="Minimal" />
      </div>
      <div class="cluster">
        <div class="grid-label">Medium</div>
        <ccmComponent size="m" variant="filled" label="Filled" />
        <ccmComponent size="m" variant="outlined" label="Outlined" />
        <ccmComponent size="m" variant="minimal" label="Minimal" />
      </div>
    </div>
  </div>
</ccmSection>
```

**Use when**:
- Component has multiple size variants
- Component has multiple visual variants
- Useful to see side-by-side comparison

**Note**: Use nested `.stack` for rows, `.cluster` for horizontal arrangement within each row.

---

## CUBE CSS Layout Utilities

All demo pages use CUBE CSS layout utilities (**no custom CSS required in pages**):

### `.stack` - Vertical Spacing

**Purpose**: Provides automatic vertical spacing between child elements

**Usage**: Wrap section content to create vertical rhythm

```vue
<div class="stack">
  <h2>Section Title</h2>
  <p class="description">Description text</p>
  <div class="cluster"><!-- components --></div>
</div>
```

**What it does**:
- Automatically adds spacing between children
- No need to manage margins manually
- Maintains consistent vertical rhythm

---

### `.cluster` - Horizontal Auto-Wrapping

**Purpose**: Horizontal layout that automatically wraps to new lines

**Usage**: Arrange component examples side-by-side

```vue
<div class="cluster">
  <ccmChip label="Example 1" />
  <ccmChip label="Example 2" />
  <ccmChip label="Example 3" />
</div>
```

**What it does**:
- Displays items horizontally with gap spacing
- Automatically wraps to next line when needed
- Responsive by default

---

### Typography Classes

**`.brow`** - Eyebrow text (small, uppercase, above heading)
```vue
<p class="brow">Component Demo</p>
```

**`.tagline`** - Subtitle below main heading
```vue
<p class="tagline">Brief description of component</p>
```

**`.description`** - Explanatory text for sections
```vue
<p class="description">Section description here</p>
```

---

### Semantic Classes (Use sparingly)

**`.active-filters`** - Display active state information
```vue
<p class="active-filters">Active: {{ activeCount }}</p>
```

**`.grid-label`** - Labels in comparison grids
```vue
<div class="grid-label">Small</div>
```

---

### Custom Styling (Only if needed)

Demo pages should **rarely need custom styles**. If you must add custom CSS:

```vue
<style scoped>
/* Only component-specific adjustments */
.active-filters {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}
</style>
```

**✅ Rely on CUBE CSS**: The layout utilities handle 95% of styling needs
**❌ Avoid custom classes**: Don't recreate what CUBE CSS provides

---

## Complete Template

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmComponentName"
    description="Brief one-sentence description from component docs"
    docs-path="/docs/components/ccmComponentName"
  >
    <!-- Basic Examples -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <p class="description">Default component with minimal configuration</p>
        <div class="cluster">
          <ccmComponentName label="Example 1" />
          <ccmComponentName label="Example 2" />
          <ccmComponentName label="Example 3" />
        </div>
      </div>
    </ccmSection>

    <!-- Sizes (if applicable) -->
    <ccmSection>
      <div class="stack">
        <h2>Sizes</h2>
        <div class="cluster">
          <ccmComponentName size="s" label="Small" />
          <ccmComponentName size="m" label="Medium" />
          <ccmComponentName size="l" label="Large" />
        </div>
      </div>
    </ccmSection>

    <!-- Variants -->
    <ccmSection>
      <div class="stack">
        <h2>Variants</h2>

        <h3>Filled</h3>
        <div class="cluster">
          <ccmComponentName variant="filled" color="neutral" label="Neutral" />
          <ccmComponentName variant="filled" color="primary" label="Primary" />
        </div>

        <h3>Outlined</h3>
        <div class="cluster">
          <ccmComponentName variant="outlined" color="neutral" label="Neutral" />
          <ccmComponentName variant="outlined" color="primary" label="Primary" />
        </div>
      </div>
    </ccmSection>

    <!-- Interactive Examples (if applicable) -->
    <ccmSection>
      <div class="stack">
        <h2>Interactive Examples</h2>
        <p class="description">Click to interact with the component</p>

        <div class="cluster">
          <ccmComponentName
            v-for="item in items"
            :key="item.id"
            v-bind="item.props"
            @click="handleClick(item.id)"
          />
        </div>

        <p class="active-filters">
          Last clicked: {{ lastClicked || 'None' }}
        </p>
      </div>
    </ccmSection>

    <!-- States -->
    <ccmSection>
      <div class="stack">
        <h2>States</h2>

        <h3>Disabled State</h3>
        <div class="cluster">
          <ccmComponentName disabled label="Disabled" />
          <ccmComponentName disabled variant="primary" label="Disabled Primary" />
        </div>
      </div>
    </ccmSection>

    <!-- Real-World Use Cases -->
    <ccmSection>
      <div class="stack">
        <h2>Real-World Use Cases</h2>

        <h3>Use Case 1</h3>
        <div class="cluster">
          <ccmComponentName label="Realistic Example 1" />
          <ccmComponentName label="Realistic Example 2" />
        </div>

        <h3>Use Case 2</h3>
        <div class="cluster">
          <ccmComponentName label="Another Example" />
        </div>
      </div>
    </ccmSection>

    <!-- Comparison Grid (optional) -->
    <ccmSection>
      <div class="stack">
        <h2>Size × Variant Comparison</h2>
        <div class="stack">
          <div class="cluster">
            <div class="grid-label">Small</div>
            <ccmComponentName size="s" variant="filled" label="Filled" />
            <ccmComponentName size="s" variant="outlined" label="Outlined" />
          </div>
          <div class="cluster">
            <div class="grid-label">Medium</div>
            <ccmComponentName size="m" variant="filled" label="Filled" />
            <ccmComponentName size="m" variant="outlined" label="Outlined" />
          </div>
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>

<script setup>
import { ref } from 'vue'

// Interactive state
const items = ref([
  { id: 1, props: { label: 'Item 1' } },
  { id: 2, props: { label: 'Item 2' } },
  { id: 3, props: { label: 'Item 3' } }
])

const lastClicked = ref(null)

const handleClick = (id) => {
  lastClicked.value = id
}
</script>

<style scoped>
/* Optional: Only add custom styles if needed for specific features */
/* CUBE CSS handles 95% of layout - avoid recreating what it provides */
</style>
```

---

## Script Setup Patterns

### Basic State Management

```vue
<script setup>
import { ref, computed } from 'vue'

// Simple reactive state
const isActive = ref(false)
const counter = ref(0)

// Computed properties
const buttonLabel = computed(() =>
  isActive.value ? 'Active' : 'Inactive'
)

// Event handlers
const toggle = () => {
  isActive.value = !isActive.value
}

const increment = () => {
  counter.value++
}
</script>
```

### Interactive Collections

```vue
<script setup>
import { ref } from 'vue'

// Define initial data
const initialItems = [
  { id: 1, label: 'Item 1', color: 'primary' },
  { id: 2, label: 'Item 2', color: 'secondary' },
  { id: 3, label: 'Item 3', color: 'success' }
]

// Reactive collection
const items = ref([...initialItems])

// Manipulation methods
const removeItem = (id) => {
  items.value = items.value.filter(item => item.id !== id)
}

const resetItems = () => {
  items.value = [...initialItems]
}

const toggleItem = (id) => {
  const item = items.value.find(i => i.id === id)
  if (item) {
    item.active = !item.active
  }
}
</script>
```

### Form State

```vue
<script setup>
import { ref, computed } from 'vue'

// Form fields
const email = ref('')
const password = ref('')
const agreeToTerms = ref(false)

// Validation
const isValidEmail = computed(() =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
)

const isValidPassword = computed(() =>
  password.value.length >= 8
)

const canSubmit = computed(() =>
  isValidEmail.value && isValidPassword.value && agreeToTerms.value
)

// Submit handler
const handleSubmit = async () => {
  if (!canSubmit.value) return

  console.log('Submitting:', { email: email.value, password: password.value })
  // Handle submission
}
</script>
```

---

## Navigation Integration

### Link from Demo to Docs (Automatic)

**Using layout** - docs link is auto-generated:
```vue
<NuxtLayout
  name="demo"
  component-name="ccmButton"
  description="Clickable button component"
  docs-path="/docs/components/ccmButton"  <!-- Auto-creates link -->
>
```

The layout automatically adds a "📖 View Documentation" link in the hero.

### Custom Hero Actions (Optional)

If you need custom actions instead of the default docs link:
```vue
<NuxtLayout
  name="demo"
  component-name="ccmButton"
  description="Clickable button component"
>
  <template #hero-actions>
    <NuxtLink to="/docs/components/ccmButton">📖 Docs</NuxtLink>
    <NuxtLink to="/playground/button">🎮 Playground</NuxtLink>
  </template>

  <!-- Demo content -->
</NuxtLayout>
```

### Link from Docs to Demo

**In documentation page** (`ccmButton.md`):
```markdown
---
title: ccmButton
description: Clickable button component
demo_url: /docs/buttons  # Simple, user-friendly URL
---

# ccmButton

[🎨 View Live Demo](/docs/buttons)

<!-- Rest of documentation -->
```

---

## Best Practices

### 0. Interdependent Components - CRITICAL

**⚠️ IMPORTANT**: When creating demo pages for components that require multiple interdependent child components (parent + children pattern), the demo page MUST demonstrate all components working together.

**Common patterns**:
- **Tabs**: ccmTabs (parent) + ccmTab + ccmTabPanel (children)
- **Accordion**: ccmAccordion (parent) + ccmAccordionItem (children)
- **Menu**: ccmMenu (parent) + ccmMenuItem + ccmMenuButton (children)
- **Button Group**: ccmButtonGroup (parent) + buttons (children)

**Requirements**:
✅ **DO**: Show complete, working examples with parent + all children
```vue
<ccmSection>
  <div class="stack">
    <h2>Basic Usage</h2>
    <!-- Complete example showing ALL interdependent components -->
    <ccmTabs aria-label="Example tabs">
      <template #tabs>
        <ccmTab label="Tab 1" />
        <ccmTab label="Tab 2" />
        <ccmTab label="Tab 3" />
      </template>

      <template #panels>
        <ccmTabPanel><p>Panel 1 content</p></ccmTabPanel>
        <ccmTabPanel><p>Panel 2 content</p></ccmTabPanel>
        <ccmTabPanel><p>Panel 3 content</p></ccmTabPanel>
      </template>
    </ccmTabs>
  </div>
</ccmSection>
```

❌ **DON'T**: Show parent component in isolation without children
```vue
<!-- WRONG - doesn't show how components work together -->
<ccmTabs variant="pills" size="l" />
```

**Why this matters**:
- Users need to see how components compose
- Styling issues often only appear when components work together
- The demo page is the first place to visually verify the complete component system
- Documentation needs real, working examples to be useful

**When creating interdependent components**:
1. Create ALL child components first (or at same time)
2. Build demo page showing them working together
3. Verify visual styling and interactions in the browser
4. Fix any styling/integration issues before documenting
5. Use demo page as proof that the system works

### 1. Use Realistic Data

❌ **Don't**:
```vue
<ccmButton label="Button 1" />
<ccmButton label="Button 2" />
<ccmButton label="Button 3" />
```

✅ **Do**:
```vue
<ccmButton label="Save Changes" />
<ccmButton label="Cancel" />
<ccmButton label="Delete Account" />
```

### 2. Show Interactive Feedback

❌ **Don't**:
```vue
<ccmButton @click="console.log('clicked')" />
```

✅ **Do**:
```vue
<ccmButton @click="handleClick" />

<p class="active-filters">
  Last clicked: {{ lastClicked }}
</p>
```

### 3. Use CUBE CSS Utilities

❌ **Don't**: Create custom layout classes
```vue
<div class="my-custom-wrapper">
  <div class="my-custom-grid">
    <!-- components -->
  </div>
</div>
```

✅ **Do**: Use `.stack` and `.cluster`
```vue
<div class="stack">
  <h2>Title</h2>
  <div class="cluster">
    <!-- components -->
  </div>
</div>
```

### 4. Group Related Examples

❌ **Don't**: Mix different concepts in one section

✅ **Do**: Separate by concept with clear headings
```vue
<h3>Size Variants</h3>
<div class="cluster">
  <!-- All sizes -->
</div>

<h3>Color Variants</h3>
<div class="cluster">
  <!-- All colors -->
</div>
```

### 5. Document Edge Cases

Show what happens with:
- Empty/missing content
- Very long labels
- Disabled states
- Loading states
- Error states

---

## Validation Checklist

Before marking a demo page complete, verify:

### Content Completeness
- [ ] Hero section with component name and docs link
- [ ] Basic examples section
- [ ] All size variants shown (if applicable)
- [ ] All variants shown with descriptions
- [ ] Interactive examples with state (if applicable)
- [ ] All states demonstrated (disabled, loading, etc.)
- [ ] At least 3 real-world use cases
- [ ] Comparison grid (if applicable)

### Code Quality
- [ ] All standard CSS classes used
- [ ] Responsive styles included
- [ ] Interactive state properly managed
- [ ] Event handlers defined
- [ ] No console errors
- [ ] No TypeScript errors

### UX & Accessibility
- [ ] Link to documentation works
- [ ] All interactive elements have feedback
- [ ] Reset buttons work correctly
- [ ] Keyboard navigation works
- [ ] Screen reader friendly labels
- [ ] Mobile responsive

### Consistency
- [ ] Follows standard template structure
- [ ] Uses standard CSS classes
- [ ] Naming convention followed
- [ ] File in correct location
- [ ] Matches component documentation

---

## Common Patterns

### Toggle Active State

```vue
<script setup>
const activeItems = ref(new Set())

const toggleActive = (id) => {
  if (activeItems.value.has(id)) {
    activeItems.value.delete(id)
  } else {
    activeItems.value.add(id)
  }
}

const isActive = (id) => activeItems.value.has(id)
</script>

<template>
  <ccmComponent
    v-for="item in items"
    :key="item.id"
    :variant="isActive(item.id) ? 'active' : 'default'"
    @click="toggleActive(item.id)"
  />
</template>
```

### Filter/Search State

```vue
<script setup>
const searchQuery = ref('')
const selectedFilters = ref(new Set())

const filteredItems = computed(() => {
  return items.value.filter(item => {
    const matchesSearch = item.label.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesFilters = selectedFilters.value.size === 0 ||
                          selectedFilters.value.has(item.category)
    return matchesSearch && matchesFilters
  })
})
</script>
```

### Loading/Async State

```vue
<script setup>
const isLoading = ref(false)
const error = ref(null)
const data = ref(null)

const loadData = async () => {
  isLoading.value = true
  error.value = null

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    data.value = 'Loaded data'
  } catch (e) {
    error.value = e.message
  } finally {
    isLoading.value = false
  }
}
</script>
```

---

## Migration Guide (v1.0 → v2.0)

### For Existing Demo Pages

**Old Pattern** (v1.0):
```vue
<template>
  <ccmHero>
    <hgroup>
      <p class="brow">Component Demo</p>
      <h1>ccmChip</h1>
      <p class="tagline">Description</p>
    </hgroup>
  </ccmHero>

  <ccmSection>
    <!-- content -->
  </ccmSection>
</template>
```

**New Pattern** (v2.0):
```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmChip"
    description="Description"
    docs-path="/docs/components/ccmChip"
  >
    <ccmSection>
      <!-- content -->
    </ccmSection>
  </NuxtLayout>
</template>
```

### Migration Steps

1. **Wrap in NuxtLayout**: Add `<NuxtLayout>` wrapper with `name="demo"`
2. **Extract hero props**: Move component name and description to layout props
3. **Add docs path**: Specify `docs-path` prop for auto-generated docs link
4. **Remove hero markup**: Delete `<ccmHero>` - handled by layout
5. **Update CSS classes**: Replace `.demo-section`, `.demo-group` with `.stack`, `.cluster`
6. **Remove custom styles**: Delete most `<style>` blocks - CUBE CSS handles it

### CSS Class Migration

| Old Class | New Class | Notes |
|-----------|-----------|-------|
| `.demo-section` | _(remove)_ | Use `.stack` inside `<ccmSection>` |
| `.demo-group` | `.cluster` | CUBE CSS utility |
| `.demo-section__description` | `.description` | Semantic class |
| `.demo-comparison-grid` | `.stack` (nested) | Use nested stacks |
| `.demo-comparison-row` | `.cluster` | CUBE CSS utility |
| `.demo-comparison-label` | `.grid-label` | Semantic class |
| `.demo-reset-button` | _(custom button)_ | Style as needed |
| `.demo-state` | `.active-filters` | Semantic class |

---

## Related Resources

### Internal Documentation
- [Component Documentation Blueprint](./component-documentation-blueprint.md) - Markdown documentation structure
- [Component Standards](./component-standards.md) - Implementation standards
- [Component Development Guide](./component-development-guide.md) - Development patterns
- [Demo Page Layout Blueprint](_process/spec-drafts/demo-page-layout-blueprint.md) - Layout implementation details

### Layout
- `src/layouts/demo.vue` - Demo page layout implementation

### Examples
- `src/pages/docs/chips.vue` - Comprehensive demo using v2.0 pattern (ccmChip)
- Use this as reference for new demo pages

---

**Document Status**: Canonical Blueprint (Updated for v2.0)
**Version**: 2.0.0
**Last Updated**: 2025-10-24
**Maintained By**: Design System Team
**Review Cycle**: Quarterly or when demo patterns change
**Changelog**:
- v2.0.0 (2025-10-24): Introduced `demo` layout, CUBE CSS utilities, simplified structure
- v1.0.0 (2025-10-24): Initial version with manual hero structure
