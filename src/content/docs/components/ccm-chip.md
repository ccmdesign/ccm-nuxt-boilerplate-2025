---
title: ccmChip
description: Compact, interactive element for tags, labels, categories, and filters.
published: true
priority: Normal
category: Content Display
hasDocs: false
hasDemo: false
hasComponent: true
component_type: atom
hero:
  brow: Components
  title: ccmChip
  tagline: Versatile chip component for tags and labels
---

## ccmChip.vue

**File**: `components/ds/ccmChip.vue`

**Purpose**: A compact, versatile component for displaying tags, labels, categories, filters, and other bite-sized pieces of information. Supports both static and interactive modes with optional dismiss functionality.

---

## When to Use This Component

### ✅ Use ccmChip for:

**1. Content Categorization**
- Blog post tags and categories
- Product labels and attributes
- Document metadata (author, date, category)
- File type indicators
- Content themes and topics

**2. Status Indicators**
- Item status (Published, Draft, Archived)
- User roles and permissions
- Account levels (Free, Pro, Enterprise)
- Workflow states (Pending, Approved, Rejected)
- Availability indicators (In Stock, Out of Stock)

**3. User Input & Filters**
- Multi-select filter chips (toggleable)
- Search refinement tags
- Selected options display (in search, forms)
- Dismissible user selections
- Quick filter toggles

**4. Navigation Elements**
- Category navigation pills
- Breadcrumb alternatives for short paths
- Quick links to related content
- Tab-like navigation for small option sets

**5. Metadata Display**
- Tech stack indicators
- Skills and competencies
- Language tags
- Location tags
- Price range indicators

### ❌ Don't Use ccmChip for:

**Primary Actions**
- Use `ccmButton` instead for critical actions
- Chips are for labeling and filtering, not primary CTAs

**Long Text Content**
- Chips are designed for short, bite-sized text
- Use `ccmCard` or text components for longer content

**Hierarchical Navigation**
- Use `ccmBreadcrumb` for showing navigation depth
- Use `ccmMenu` for complex navigation structures

**Form Inputs**
- Don't replace radio buttons or checkboxes with chips
- Use proper form controls for data entry

**Numerical Badges**
- Use `ccmBadge` (if available) for notification counts
- Chips are for text labels, not numerical indicators

---

## Why Use This Component

### Design Benefits

**Visual Consistency**
- Follows CUBE CSS methodology
- Integrates seamlessly with design token system
- Maintains consistent spacing, colors, and typography

**Accessibility First**
- Semantic HTML based on context (span, button, link)
- Proper ARIA labels and keyboard support
- Screen reader friendly with intelligent fallbacks

**Performance Optimized**
- No unnecessary DOM elements (conditional rendering)
- CSS variables for efficient theming
- Minimal JavaScript overhead

### Developer Experience

**Flexible API**
- Simple prop-based configuration
- Slot support for custom content
- Multiple variants and colors out of the box

**Type Safety**
- Defined prop types and defaults
- Predictable behavior across all states

**Composition Ready**
- Works with v-for loops for dynamic lists
- Easy integration with state management
- Event-driven interaction model

---

## How to Use This Component

### Basic Usage Patterns

#### 1. Static Display Tags
For non-interactive content labels:

```vue
<template>
  <article>
    <h2>Blog Post Title</h2>
    <div class="tags">
      <ccmChip label="Vue.js" color="success" size="s" />
      <ccmChip label="Tutorial" color="info" size="s" />
    </div>
  </article>
</template>
```

**When to use:**
- Blog post tags
- Product categories
- Metadata display
- Static labels

#### 2. Dismissible Tags
For user-removable selections:

```vue
<template>
  <div class="selected-filters">
    <ccmChip
      v-for="filter in selectedFilters"
      :key="filter.id"
      :label="filter.name"
      color="primary"
      dismissible
      @dismiss="removeFilter(filter.id)"
    />
  </div>
</template>

<script setup>
const selectedFilters = ref([
  { id: 1, name: 'JavaScript' },
  { id: 2, name: 'Remote' }
])

const removeFilter = (id) => {
  selectedFilters.value = selectedFilters.value.filter(f => f.id !== id)
}
</script>
```

**When to use:**
- Active search filters
- Selected tags in multi-select
- Removable user selections
- Shopping cart filters

#### 3. Interactive Filter Chips
For toggleable filter states:

```vue
<template>
  <div class="filters">
    <ccmChip
      v-for="category in categories"
      :key="category.id"
      :label="category.name"
      :color="category.active ? 'primary' : 'neutral'"
      :variant="category.active ? 'filled' : 'outlined'"
      interactive
      @click="toggleCategory(category.id)"
    />
  </div>
</template>

<script setup>
const categories = ref([
  { id: 1, name: 'All', active: true },
  { id: 2, name: 'Design', active: false },
  { id: 3, name: 'Development', active: false }
])

const toggleCategory = (id) => {
  const category = categories.value.find(c => c.id === id)
  if (category) category.active = !category.active
}
</script>
```

**When to use:**
- Filter toggles
- Multi-select options
- Category switchers
- View mode toggles

#### 4. Navigation Chips
For clickable navigation elements:

```vue
<template>
  <nav class="category-nav">
    <ccmChip
      v-for="section in sections"
      :key="section.path"
      :to="section.path"
      :label="section.name"
      :icon-before="section.icon"
      variant="minimal"
    />
  </nav>
</template>
```

**When to use:**
- Category navigation
- Quick links
- Related content links
- Tab-like navigation

#### 5. Status Indicators
For displaying states:

```vue
<template>
  <div class="status">
    <ccmChip
      :label="item.status"
      :color="getStatusColor(item.status)"
      :icon-before="getStatusIcon(item.status)"
      variant="filled"
      size="s"
    />
  </div>
</template>

<script setup>
const getStatusColor = (status) => {
  const colors = {
    published: 'success',
    draft: 'warning',
    archived: 'error'
  }
  return colors[status] || 'neutral'
}

const getStatusIcon = (status) => {
  const icons = {
    published: '✓',
    draft: '•',
    archived: '✕'
  }
  return icons[status] || ''
}
</script>
```

**When to use:**
- Item status display
- Workflow states
- User roles
- Account tiers

---

## Best Practices

### Content Guidelines

**Keep Labels Short**
- ✅ "JavaScript", "Remote", "Published"
- ❌ "This is a very long label that should not be in a chip"
- Aim for 1-3 words maximum

**Use Consistent Terminology**
- Match label text with user's mental model
- Use domain-specific language when appropriate
- Maintain consistency across similar contexts

**Icon Usage**
- Use icons to reinforce meaning, not replace labels
- Ensure icons are universally understood
- Test with users if icon meaning is unclear

### Visual Guidelines

**Color Selection**
- Use semantic colors to convey meaning:
  - `success`: positive states, verification, completion
  - `error`: errors, warnings, critical states
  - `warning`: caution, pending states, alerts
  - `info`: informational, neutral highlights
  - `primary`: selected, active, emphasized
  - `neutral`: default, inactive, standard

**Variant Selection**
- `filled`: High emphasis, primary selections, active states
- `outlined`: Medium emphasis, secondary selections, available options
- `minimal`: Low emphasis, navigation, subtle indicators

**Size Selection**
- `s`: Compact usage, inline tags, dense lists (small contexts)
- `m`: Standard usage, filters, categories (default for most use cases)

### Interaction Patterns

**Dismissible Chips**
```vue
<!-- Clear "Remove" action -->
<ccmChip dismissible @dismiss="handleRemove" />
```

**Interactive Chips**
```vue
<!-- Toggle selection state visually -->
<ccmChip
  :variant="isSelected ? 'filled' : 'outlined'"
  interactive
  @click="toggle"
/>
```

**Navigation Chips**
```vue
<!-- Use proper routing -->
<ccmChip to="/path" label="Navigate" />
```

### Accessibility Considerations

**Provide Clear Labels**
```vue
<!-- Good: Clear, descriptive label -->
<ccmChip label="JavaScript Tutorial" />

<!-- Better: With explicit aria-label for context -->
<ccmChip
  label="JS"
  aria-label="JavaScript Tutorial Category"
/>
```

**Keyboard Navigation**
- Interactive and dismissible chips are automatically keyboard accessible
- Use Tab to focus, Space/Enter to activate
- Dismiss buttons have separate tab stops

**Screen Reader Support**
- Labels are announced automatically
- Dismiss buttons announce "Remove {label}"
- Link chips announce as navigation elements

---

## Props

### Structural Props
- **`is`**: String | default `'span'` — Root element tag (`span` for static, `button` for interactive)
- **`to`**: String | optional — If provided, renders as `NuxtLink`

### Content Props
- **`label`**: String | default `''` — Chip text content
- **`iconBefore`**: String | optional — Icon text/character displayed before label
- **`iconAfter`**: String | optional — Icon text/character displayed after label (only shown if not dismissible)

### Visual Props
- **`size`**: String | default `'m'` — Controls padding and font size: `'s'`, `'m'`
- **`variant`**: String | default `'filled'` — Visual style: `'filled'`, `'outlined'`, `'minimal'`
- **`color`**: String | default `'neutral'` — Semantic color: `'neutral'`, `'primary'`, `'success'`, `'warning'`, `'error'`, `'info'`
- **`customColor`**: String | optional — Custom background color token (overrides `color` prop)

### Accessibility Props
- **`ariaLabel`**: String | optional — Accessible label for the chip (falls back to `label`)

### Behavior Props
- **`dismissible`**: Boolean | default `false` — Shows close button and emits `dismiss` event
- **`disabled`**: Boolean | default `false` — Disables interaction and applies disabled styling
- **`interactive`**: Boolean | default `false` — Enables hover/active states and pointer cursor

---

## CSS Custom Properties

All variables follow the `--_ccm-chip-*` naming pattern:

### Spacing
- `--_ccm-chip-padding-block` — Vertical padding (computed from size)
- `--_ccm-chip-padding-inline` — Horizontal padding (computed from size)
- `--_ccm-chip-gap` — Space between icon, label, and dismiss button
- `--_ccm-chip-border-radius` — Corner rounding

### Typography
- `--_ccm-chip-font-family` — Font family
- `--_ccm-chip-font-size` — Font size (computed from size)
- `--_ccm-chip-font-weight` — Font weight
- `--_ccm-chip-line-height` — Line height

### Colors
- `--_ccm-chip-background-color` — Background color (computed from color/variant)
- `--_ccm-chip-color` — Text color
- `--_ccm-chip-border-color` — Border color (for outlined variant)
- `--_ccm-chip-border-width` — Border thickness

### Icon Styling
- `--_ccm-chip-icon-size` — Icon dimensions (computed from size)
- `--_ccm-chip-icon-color` — Icon fill color

### Interactive States
- `--_ccm-chip-hover-background-color` — Background on hover
- `--_ccm-chip-hover-border-color` — Border on hover
- `--_ccm-chip-active-background-color` — Background when pressed
- `--_ccm-chip-disabled-opacity` — Opacity when disabled

---

## Emits

- **`dismiss`**: Emitted when dismiss button is clicked (if `dismissible` is true)
- **`click`**: Emitted when chip is clicked (if `interactive` is true or has `@click` listener)

---

## Slots

### Default Slot
Primary content area for chip label. Falls back to `label` prop if empty.

```vue
<ccmChip>Custom Content</ccmChip>
```

### `icon-before` Slot
Custom icon slot displayed before the label. Falls back to `iconBefore` prop if empty. Hidden automatically when both slot and prop are empty.

```vue
<ccmChip icon-before="✓" label="Verified" />

<!-- Or with custom slot content -->
<ccmChip>
  <template #icon-before>
    <svg><!-- Custom icon --></svg>
  </template>
  Verified
</ccmChip>
```

### `icon-after` Slot
Custom icon slot displayed after the label. When `dismissible` is true, this slot shows the dismiss button instead. Falls back to `iconAfter` prop if not dismissible and slot is empty. Hidden automatically when both slot and prop are empty.

```vue
<!-- Regular icon after -->
<ccmChip icon-after="→" label="Next" />

<!-- Dismissible chips automatically show close button in this slot -->
<ccmChip dismissible label="Tag" @dismiss="handleRemove" />

<!-- Custom dismiss button -->
<ccmChip dismissible label="Custom">
  <template #icon-after>
    <button
      v-if="dismissible"
      class="ccm-chip__dismiss"
      type="button"
      @click.stop="handleDismiss"
    >
      ✕
    </button>
  </template>
</ccmChip>
```

---

## Component Structure

### Template Pattern

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-chip"
    :variant="variant"
    :color="color"
    :size="size"
    :disabled="disabled || null"
    :interactive="interactive || null"
    :dismissible="dismissible || null"
    :style="cssVars"
    :aria-label="computedAriaLabel"
    :to="to"
    @click="handleClick"
  >
    <!-- Icon before label -->
    <span v-if="iconBefore || $slots['icon-before']" class="ccm-chip__icon">
      <slot name="icon-before">{{ iconBefore }}</slot>
    </span>

    <!-- Label content -->
    <span class="ccm-chip__label">
      <slot>{{ label }}</slot>
    </span>

    <!-- Icon after label / Dismiss button -->
    <span v-if="dismissible || iconAfter || $slots['icon-after']" class="ccm-chip__icon">
      <slot name="icon-after">
        <button
          v-if="dismissible"
          class="ccm-chip__dismiss"
          type="button"
          :aria-label="`Remove ${computedAriaLabel}`"
          @click.stop="handleDismiss"
        >
          ×
        </button>
        <span v-else>{{ iconAfter }}</span>
      </slot>
    </span>
  </component>
</template>
```

### Script Pattern

```vue
<script setup>
import { computed } from 'vue'

// Environment-based inheritAttrs
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  is: { type: String, default: 'span' },
  to: { type: String, default: null },

  // Content props
  label: { type: String, default: '' },
  iconBefore: { type: String, default: '' },
  iconAfter: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'filled' },
  color: { type: String, default: 'neutral' },
  customColor: { type: String, default: null },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  dismissible: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  interactive: { type: Boolean, default: false }
})

const emit = defineEmits(['dismiss', 'click'])

// Computed component tag (span, button, or NuxtLink)
const componentTag = computed(() => {
  if (props.to) return 'NuxtLink'
  if (props.interactive || props.dismissible) return 'button'
  return props.is
})

// Size mapping with separate block and inline padding
const sizeMap = {
  s: { paddingBlock: '3xs', paddingInline: 'xs', fontSize: 's', icon: '12' },
  m: { paddingBlock: '2xs', paddingInline: 's', fontSize: 'm', icon: '16' }
}

// Color mapping based on variant (text=full color, bg=10% tint)
const colorMap = {
  filled: {
    neutral: { bg: 'color-neutral-tint-10', color: 'color-neutral' },
    primary: { bg: 'color-primary-tint-10', color: 'color-primary' },
    success: { bg: 'color-success-tint-10', color: 'color-success' },
    warning: { bg: 'color-warning-tint-10', color: 'color-warning' },
    error: { bg: 'color-error-tint-10', color: 'color-error' },
    info: { bg: 'color-info-tint-10', color: 'color-info' }
  },
  outlined: {
    neutral: { bg: 'transparent', color: 'color-neutral', border: 'color-neutral' },
    primary: { bg: 'transparent', color: 'color-primary', border: 'color-primary' },
    success: { bg: 'transparent', color: 'color-success', border: 'color-success' },
    warning: { bg: 'transparent', color: 'color-warning', border: 'color-warning' },
    error: { bg: 'transparent', color: 'color-error', border: 'color-error' },
    info: { bg: 'transparent', color: 'color-info', border: 'color-info' }
  },
  minimal: {
    neutral: { bg: 'transparent', color: 'color-neutral' },
    primary: { bg: 'transparent', color: 'color-primary' },
    success: { bg: 'transparent', color: 'color-success' },
    warning: { bg: 'transparent', color: 'color-warning' },
    error: { bg: 'transparent', color: 'color-error' },
    info: { bg: 'transparent', color: 'color-info' }
  }
}

// CSS Variables
const cssVars = computed(() => {
  const currentSize = sizeMap[props.size] || sizeMap.m
  const currentColors = props.customColor
    ? { bg: props.customColor, color: 'color-neutral-tint-100' }
    : colorMap[props.variant]?.[props.color] || colorMap.filled.neutral

  return {
    '--_ccm-chip-padding-block': `var(--space-${currentSize.paddingBlock})`,
    '--_ccm-chip-padding-inline': `var(--space-${currentSize.paddingInline})`,
    '--_ccm-chip-font-size': `var(--font-size-${currentSize.fontSize})`,
    '--_ccm-chip-icon-size': `${currentSize.icon}px`,
    '--_ccm-chip-background-color': `var(--${currentColors.bg})`,
    '--_ccm-chip-color': `var(--${currentColors.color})`,
    '--_ccm-chip-border-color': currentColors.border ? `var(--${currentColors.border})` : 'transparent'
  }
})

// Accessibility
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.label) return props.label
  return null
})

// Event handlers
const handleClick = (event) => {
  if (!props.disabled && (props.interactive || props.to)) {
    emit('click', event)
  }
}

const handleDismiss = (event) => {
  if (!props.disabled) {
    emit('dismiss', event)
  }
}
</script>
```

### Style Pattern

```vue
<style scoped>
.ccm-chip {
  /* Default CSS variable values */
  --_ccm-chip-padding-block: var(--space-2xs);
  --_ccm-chip-padding-inline: var(--space-s);
  --_ccm-chip-gap: var(--space-2xs);
  --_ccm-chip-border-radius: 999px;
  --_ccm-chip-font-family: var(--font-family-body);
  --_ccm-chip-font-size: var(--font-size-m);
  --_ccm-chip-font-weight: var(--font-weight-medium);
  --_ccm-chip-line-height: 1.2;
  --_ccm-chip-background-color: var(--color-neutral-tint-10);
  --_ccm-chip-color: var(--color-neutral);
  --_ccm-chip-border-color: transparent;
  --_ccm-chip-border-width: 1px;
  --_ccm-chip-icon-size: 16px;
  --_ccm-chip-disabled-opacity: 0.5;

  /* Layout */
  display: inline-flex;
  align-items: center;
  gap: var(--_ccm-chip-gap);
  padding-block: var(--_ccm-chip-padding-block);
  padding-inline: var(--_ccm-chip-padding-inline);
  border-radius: var(--_ccm-chip-border-radius);
  border: var(--_ccm-chip-border-width) solid var(--_ccm-chip-border-color);

  /* Typography */
  font-family: var(--_ccm-chip-font-family);
  font-size: var(--_ccm-chip-font-size);
  font-weight: var(--_ccm-chip-font-weight);
  line-height: var(--_ccm-chip-line-height);

  /* Colors */
  background-color: var(--_ccm-chip-background-color);
  color: var(--_ccm-chip-color);

  /* Behavior */
  white-space: nowrap;
  text-decoration: none;
  user-select: none;
  cursor: default;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

/* Interactive state */
.ccm-chip[interactive],
.ccm-chip[to] {
  cursor: pointer;
}

.ccm-chip[interactive]:hover,
.ccm-chip[to]:hover {
  filter: brightness(0.95);
}

.ccm-chip[interactive]:active,
.ccm-chip[to]:active {
  filter: brightness(0.9);
}

/* Disabled state */
.ccm-chip[disabled] {
  opacity: var(--_ccm-chip-disabled-opacity);
  cursor: not-allowed;
  pointer-events: none;
}

/* Icon */
.ccm-chip__icon {
  display: inline-flex;
  align-items: center;
  width: var(--_ccm-chip-icon-size);
  height: var(--_ccm-chip-icon-size);
  font-size: var(--_ccm-chip-icon-size);
  color: currentColor;
}

/* Label */
.ccm-chip__label {
  display: inline-block;
}

/* Icon padding overrides - reduce padding on sides with icons */
.ccm-chip:has(.ccm-chip__icon:first-child) {
  padding-inline-start: var(--space-2xs);
}

.ccm-chip:has(.ccm-chip__icon:last-child) {
  padding-inline-end: var(--space-2xs);
}

/* Dismiss button */
.ccm-chip__dismiss {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--_ccm-chip-icon-size);
  height: var(--_ccm-chip-icon-size);
  padding: 0;
  margin-inline-start: calc(var(--_ccm-chip-gap) * -0.5);
  background: transparent;
  border: none;
  color: currentColor;
  cursor: pointer;
  border-radius: 999px;
  transition: background-color 0.2s ease;
  font-family: var(--font-family-body);
  font-size: calc(var(--_ccm-chip-icon-size) * 0.9);
  font-weight: var(--font-weight-normal);
  line-height: 1;
}

.ccm-chip__dismiss:hover {
  background-color: rgba(0, 0, 0, 0.1);
}

.ccm-chip__dismiss:active {
  background-color: rgba(0, 0, 0, 0.2);
}

/* Variant: outlined */
.ccm-chip[variant='outlined'] {
  background-color: transparent;
}

/* Variant: minimal */
.ccm-chip[variant='minimal'] {
  background-color: transparent;
  border-color: transparent;
  padding-inline: var(--space-xs);
}
</style>
```

---

## Design Decisions

### Component Tag (`componentTag`)
The component automatically determines its root element based on props:
- **`NuxtLink`** when `to` prop is provided (enables navigation)
- **`<button>`** when `interactive` or `dismissible` is true (enables keyboard interaction)
- **`<span>`** (or `is` prop value) for static display

This ensures proper semantics without manual configuration.

### Interactive Attribute
The `interactive` attribute on the root element serves multiple purposes:
1. **CSS targeting**: Enables hover/active states via `[interactive]` selector
2. **Visual feedback**: Indicates clickable chips (pointer cursor)
3. **Debugging**: Makes interactive state visible in devtools during development
4. **Filter chips**: Common use case for chips that toggle filters without navigation

### Icon Visibility
Icons are conditionally rendered using inline `v-if` expressions that check both prop values and slot content:

```vue
<span v-if="iconBefore || $slots['icon-before']" class="ccm-chip__icon">
```

This approach:
- ✅ Prevents empty icon wrappers in the DOM entirely (no rendering)
- ✅ No computed properties needed (simpler code)
- ✅ Direct and explicit (easy to understand)
- ✅ Allows flexible icon sources (text, emoji, SVG via slots)

### Icon Padding Optimization
When icons are present, the chip automatically reduces horizontal padding on that side to `2xs` using CSS `:has()` selectors:

```css
.ccm-chip:has(.ccm-chip__icon:first-child) {
  padding-inline-start: var(--space-2xs);
}

.ccm-chip:has(.ccm-chip__icon:last-child) {
  padding-inline-end: var(--space-2xs);
}
```

This creates more compact chips with icons while maintaining proper spacing:
- ✅ Icon-only sides: Reduced padding (`2xs`)
- ✅ Label-only sides: Normal padding (based on size mapping)
- ✅ Automatic adjustment without manual prop configuration
- ✅ Consistent visual rhythm across all chip variants

### Dismissible Integration
When `dismissible` is true, the dismiss button automatically appears in the `icon-after` slot, replacing any `iconAfter` prop content. This design:
- ✅ Maintains single icon slot after label
- ✅ Prevents layout conflicts (dismiss button always has priority)
- ✅ Allows custom dismiss button via slot override

---

## Accessibility

### Interactive Chips
- Uses `<button>` element when `interactive` or `dismissible` is true
- Uses `<NuxtLink>` when `to` prop is provided
- Proper `aria-label` with intelligent fallback to `label` prop
- `aria-disabled` attribute for disabled state

### Dismiss Button
- Separate accessible label: "Remove {chipLabel}"
- Independent click target with proper touch sizing
- `@click.stop` prevents chip click event from firing

### Keyboard Support
- **Space/Enter**: Activate chip (when interactive)
- **Escape**: Dismiss chip (when dismissible and focused on dismiss button)

---

## Usage Examples

### Basic Chip
```vue
<ccmChip label="Category" />
```

### With Icon Before
```vue
<ccmChip icon-before="🏷" label="JavaScript" color="primary" />
```

### Interactive Chip (Filter)
```vue
<ccmChip
  label="Active"
  color="primary"
  interactive
  @click="handleFilter"
/>
```

### Dismissible Tag
```vue
<ccmChip
  label="Vue.js"
  color="success"
  dismissible
  @dismiss="removeTag"
/>
```

### Custom Color
```vue
<ccmChip
  label="Featured"
  custom-color="color-accent"
  size="l"
/>
```

### Link Chip
```vue
<ccmChip
  to="/categories/design"
  label="Design"
  icon-before="📁"
  variant="outlined"
/>
```

### With Icon After
```vue
<ccmChip label="Next" icon-after="→" color="primary" />
```

### All Sizes
```vue
<ccmChip label="Small" size="s" />
<ccmChip label="Medium" size="m" />
```

### All Variants
```vue
<ccmChip label="Filled" variant="filled" color="primary" />
<ccmChip label="Outlined" variant="outlined" color="primary" />
<ccmChip label="Minimal" variant="minimal" color="primary" />
```

### All Semantic Colors
```vue
<ccmChip label="Neutral" color="neutral" />
<ccmChip label="Primary" color="primary" />
<ccmChip label="Success" color="success" />
<ccmChip label="Warning" color="warning" />
<ccmChip label="Error" color="error" />
<ccmChip label="Info" color="info" />
```

### Complex Usage (Tag List)
```vue
<template>
  <div class="tag-list">
    <ccmChip
      v-for="tag in tags"
      :key="tag.id"
      :label="tag.name"
      :color="tag.color"
      dismissible
      @dismiss="removeTag(tag.id)"
    />
  </div>
</template>

<script setup>
const tags = ref([
  { id: 1, name: 'Vue.js', color: 'success' },
  { id: 2, name: 'TypeScript', color: 'primary' },
  { id: 3, name: 'Nuxt', color: 'info' }
])

const removeTag = (id) => {
  tags.value = tags.value.filter(t => t.id !== id)
}
</script>

<style scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);
}
</style>
```

---

## Design Tokens Integration

The component references these design tokens:

### Spacing Tokens
- `--space-xs`, `--space-s`, `--space-m`, `--space-l`

### Color Tokens
- Neutral: `--color-neutral-tint-90`, `--color-neutral-shade-10`
- Primary: `--color-primary`
- Success: `--color-success`
- Warning: `--color-warning`
- Error: `--color-error`
- Info: `--color-info`

### Typography Tokens
- `--font-family-body`
- `--font-size-xs`, `--font-size-s`, `--font-size-m`
- `--font-weight-medium`

### Border Tokens
- `--border-radius-full`

---

## Theming Patterns

### Custom Color Scheme
```css
.custom-chip {
  --_ccm-chip-background-color: var(--color-brand);
  --_ccm-chip-color: var(--color-neutral-tint-100);
}
```

### Density Adjustment
```css
.compact-chip {
  --_ccm-chip-padding-block: var(--space-xs);
  --_ccm-chip-padding-inline: var(--space-s);
}
```

### Custom Icon Size
```css
.large-icon-chip {
  --_ccm-chip-icon-size: 28px;
}
```

---

## Component Checklist

Before considering this component complete, verify:

- [ ] All 10 component standards are met (see [Component Standards](../guidelines/component-standards.md))
- [ ] CSS variables use `--_ccm-chip-*` pattern
- [ ] Props map to CSS variables via computed `cssVars`
- [ ] `defineOptions({ inheritAttrs })` is implemented
- [ ] `<style scoped>` with `.ccm-chip` root class
- [ ] Proper ARIA attributes with fallbacks
- [ ] Props organized by category with comments
- [ ] All props are used (no dead code)
- [ ] Production-ready defaults (no placeholders)
- [ ] Functional slot fallbacks
- [ ] Demo page created in `/docs/chips` showing all variants, sizes, colors, and states
- [ ] Unit tests cover all prop combinations and emit events
- [ ] Integration with design token system validated

---

## Related Components

- **ccmBadge**: Consider for notification counts (deprecated, use ccmChip)
- **ccmButton**: Interactive action buttons
- **ccmTag**: Alternative component for taxonomies (deprecated, use ccmChip)

---

**Document Version**: 1.0
**Last Updated**: 2025-10-23
**Status**: Production Ready - Implemented
**Demo**: [View Live Examples](/docs/chips)
**Related**: [Component Standards](../guidelines/component-standards.md), [Component Design Decisions](../guidelines/component-design-decisions.md)
