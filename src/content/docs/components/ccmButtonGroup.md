---
title: ccmButtonGroup
description: Groups related buttons visually and functionally with multiple patterns
published: false
status: Draft
priority: Normal
category: Foundation
version: 0.1.0
last_updated: 2025-10-24
a11y_compliant: false
platforms: [web]
dependencies: [ccmButton]
related_components: [ccmButton, ccmMenu, ccmTabs]
keywords: [button, group, split, toolbar, segmented, actions, menu]
demo_url: /docs/components/ccmButtonGroup-demo
---

# ccmButtonGroup

[View Live Demo](/docs/components/ccmButtonGroup-demo)

The ccmButtonGroup component groups related buttons together, providing multiple patterns: simple grouping, attached segmented controls, split buttons with dropdown menus, and toolbars.

**Primary use case**: Organizing related actions into cohesive, accessible groups
**Key principle**: Component provides layout and structure; child buttons provide styling and behavior
**Component file**: [src/components/ds/ccmButtonGroup.vue](src/components/ds/ccmButtonGroup.vue)

---

## Overview

The `ccmButtonGroup` component provides four distinct patterns for grouping related buttons:

1. **Simple Grouping** (`default`): Visually groups buttons with configurable spacing
2. **Attached Buttons** (`attached`): Creates segmented controls with shared borders
3. **Split Button** (`split`): Combines primary action with dropdown menu of related options
4. **Toolbar** (`toolbar`): Creates button containers for command palettes

This component is layout-focused and delegates button styling to child `ccmButton` components. It handles positioning, spacing, and (for split variant) popup behavior and accessibility.

---

## When to Use

### Use ccmButtonGroup when:

- You need to group multiple related actions visually
- You want to create segmented controls for exclusive selection
- You need a primary action with secondary menu options (split button)
- You're building a toolbar with multiple icon buttons

### Do NOT use ccmButtonGroup when:

- You have a single button (use [ccmButton](./ccmButton.md) directly)
- You need content panels with tabs (use `ccmTabs` instead)
- You're creating navigation links (use `ccmNav` or `NuxtLink` instead)
- You need form radio buttons (use native `<input type="radio">` for forms)

---

## Variants & Configuration

### Default Variant (`variant="default"`)

**Visual appearance**: Buttons grouped together with configurable gap, no shared borders.

**When to use**:
- Grouping related actions that should remain visually distinct
- Toolbar patterns with multiple independent actions
- Form action groups (Save, Cancel, Reset)

**Example**:
```vue
<ccmButtonGroup gap="s">
  <ccmButton variant="primary">Save</ccmButton>
  <ccmButton variant="secondary">Cancel</ccmButton>
  <ccmButton variant="ghost">Reset</ccmButton>
</ccmButtonGroup>
```

---

### Attached Variant (`variant="attached"`)

**Visual appearance**: Buttons share borders, creating a unified segmented appearance with no gaps.

**When to use**:
- Segmented controls for exclusive selection
- View switchers (List/Grid)
- Pagination controls
- Filter groups

**Example**:
```vue
<ccmButtonGroup variant="attached">
  <ccmButton>Day</ccmButton>
  <ccmButton>Week</ccmButton>
  <ccmButton>Month</ccmButton>
</ccmButtonGroup>
```

---

### Split Variant (`variant="split"`)

**Visual appearance**: Primary action button + dropdown trigger with chevron icon + popup menu.

**When to use**:
- Primary action with related secondary options
- "Save" with "Save as...", "Save and close"
- "Send" with "Schedule send", "Save draft"
- "View Cart" with "Checkout", "Quick Pay"

**Functionality**:
- Primary button executes main action
- Trigger button opens/closes popup menu
- Escape key closes popup and returns focus
- Focus management toggles popup state
- ARIA attributes: `aria-haspopup`, `aria-expanded`

**Example**:
```vue
<ccmButtonGroup variant="split" size="l" backgroundColor="color-primary">
  <ccmButton @click="sendEmail">Send</ccmButton>

  <template #popup>
    <li><button role="menuitem" @click="scheduleSend">Schedule Send</button></li>
    <li><button role="menuitem" @click="saveDraft">Save Draft</button></li>
    <li><button role="menuitem" @click="deleteEmail">Delete</button></li>
  </template>
</ccmButtonGroup>
```

---

### Toolbar Variant (`variant="toolbar"`)

**Visual appearance**: Button group with subtle background and padding, creating a toolbar container.

**When to use**:
- Text editor toolbars (Bold, Italic, Underline)
- Application command bars
- Icon button groups
- Tool palettes

**Example**:
```vue
<ccmButtonGroup variant="toolbar" gap="2xs">
  <ccmButton variant="ghost" size="s">
    <svg><!-- Bold icon --></svg>
  </ccmButton>
  <ccmButton variant="ghost" size="s">
    <svg><!-- Italic icon --></svg>
  </ccmButton>
  <ccmButton variant="ghost" size="s">
    <svg><!-- Underline icon --></svg>
  </ccmButton>
</ccmButtonGroup>
```

---

## CSS Variables & Styling

Following [Component Standard 1](../guidelines/component-standards.md#standard-1), all CSS variables use the `--_ccm-button-group-{property}` pattern.

### CSS Variables

```css
--_ccm-button-group-gap: var(--space-xs);
--_ccm-button-group-padding: var(--space-m);
--_ccm-button-group-background-color: transparent;
--_ccm-button-group-border-radius: var(--radius-m);
```

### Prop-to-Variable Mapping

```javascript
const cssVars = computed(() => ({
  '--_ccm-button-group-gap': `var(--space-${props.gap})`,
  '--_ccm-button-group-padding': `var(--space-${props.size})`,
  '--_ccm-button-group-background-color': `var(--${props.backgroundColor})`,
  '--_ccm-button-group-border-radius': `var(--radius-${props.borderRadius})`
}))
```

---

## Usage Examples

### Example 1: Form Actions

**Context**: Group related form actions with visible spacing

```vue
<script setup>
const handleSave = () => {
  console.log('Saving...')
}

const handleCancel = () => {
  console.log('Cancelled')
}
</script>

<template>
  <form @submit.prevent="handleSave">
    <!-- Form fields -->

    <ccmButtonGroup gap="m" aria-label="Form actions">
      <ccmButton variant="primary" type="submit">Save Changes</ccmButton>
      <ccmButton variant="secondary" type="button" @click="handleCancel">Cancel</ccmButton>
    </ccmButtonGroup>
  </form>
</template>
```

---

### Example 2: E-commerce Split Button

**Context**: Shopping cart with primary and secondary actions

```vue
<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const viewCart = () => {
  router.push('/cart')
}

const checkout = () => {
  router.push('/checkout')
}
</script>

<template>
  <ccmButtonGroup
    variant="split"
    size="l"
    backgroundColor="color-primary"
    aria-label="Shopping cart actions"
  >
    <ccmButton @click="viewCart">View Cart (3 items)</ccmButton>

    <template #popup>
      <li><button role="menuitem" @click="checkout">Proceed to Checkout</button></li>
      <li><button role="menuitem">Quick Pay (Apple Pay)</button></li>
      <li><button role="menuitem">Save for Later</button></li>
    </template>
  </ccmButtonGroup>
</template>
```

---

### Example 3: View Switcher

**Context**: Segmented control for switching between list and grid views

```vue
<script setup>
import { ref } from 'vue'

const viewMode = ref('list')

const setViewMode = (mode) => {
  viewMode.value = mode
}
</script>

<template>
  <ccmButtonGroup
    variant="attached"
    role="group"
    aria-label="View mode"
  >
    <ccmButton
      variant="ghost"
      :aria-pressed="viewMode === 'list'"
      @click="setViewMode('list')"
    >
      List View
    </ccmButton>
    <ccmButton
      variant="ghost"
      :aria-pressed="viewMode === 'grid'"
      @click="setViewMode('grid')"
    >
      Grid View
    </ccmButton>
  </ccmButtonGroup>
</template>
```

---

### Example 4: Rich Text Editor Toolbar

**Context**: Formatting toolbar with icon buttons

```vue
<script setup>
import { ref } from 'vue'

const activeFormats = ref(new Set())

const toggleFormat = (format) => {
  if (activeFormats.value.has(format)) {
    activeFormats.value.delete(format)
  } else {
    activeFormats.value.add(format)
  }
}

const isActive = (format) => activeFormats.value.has(format)
</script>

<template>
  <ccmButtonGroup variant="toolbar" gap="3xs" role="toolbar" aria-label="Text formatting">
    <ccmButton
      variant="ghost"
      size="s"
      :aria-pressed="isActive('bold')"
      @click="toggleFormat('bold')"
      aria-label="Bold"
    >
      <strong>B</strong>
    </ccmButton>
    <ccmButton
      variant="ghost"
      size="s"
      :aria-pressed="isActive('italic')"
      @click="toggleFormat('italic')"
      aria-label="Italic"
    >
      <em>I</em>
    </ccmButton>
    <ccmButton
      variant="ghost"
      size="s"
      :aria-pressed="isActive('underline')"
      @click="toggleFormat('underline')"
      aria-label="Underline"
    >
      <u>U</u>
    </ccmButton>
  </ccmButtonGroup>
</template>
```

---

## Accessibility

### ARIA Attributes

**For all variants:**
- `aria-label`: Descriptive label for the button group (optional but recommended)
- `role`: Automatically set based on variant (group, toolbar, or none)

**For split variant:**
- `aria-haspopup="true"`: Indicates trigger button opens a menu
- `aria-expanded="false|true"`: Indicates popup state
- `role="menu"`: On popup element
- `role="menuitem"`: On popup buttons (user must add to slotted content)

### Keyboard Navigation

**All variants:**

| Key | Action |
|-----|--------|
| Tab | Moves focus to first/next button in group |
| Shift + Tab | Moves focus to previous button |
| Enter / Space | Activates focused button |

**Split variant additional keys:**

| Key | Action |
|-----|--------|
| Escape | Closes popup and returns focus to trigger |
| Arrow Down | Moves focus to next menu item (via roving index) |
| Arrow Up | Moves focus to previous menu item (via roving index) |

### Screen Reader Announcements

**Default variant:**
- "Button group" (if `aria-label` provided)
- Each button announces independently

**Split variant:**
- Primary button: "{label}, button"
- Trigger button: "More options, button, has popup, collapsed/expanded"
- Popup items: "{label}, menu item"

### Focus Management

- All buttons in group are keyboard focusable via Tab
- Focus indicator visible on focused button (2px outline, `--outline-focus`)
- Split variant: Focus moves from trigger to popup on expansion
- Split variant: Escape key returns focus to trigger when closing popup
- Disabled buttons removed from tab order

### WCAG 2.1 AA Compliance

- Minimum touch target: 44x44px (controlled by button `size` prop)
- Color contrast: 4.5:1 minimum (delegated to button components)
- Keyboard accessible: All functionality via keyboard
- Focus indicators: Visible focus outline on all interactive elements
- No hover-dependent functionality: Split popup activates on focus
- Motion preferences: Respects `prefers-reduced-motion`

---

## Props Reference

### Structural Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `is` | String | `'div'` | No | Component tag, polymorphic behavior |

### Visual Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `size` | String | `'m'` | No | Size variant - controls padding and spacing. Options: `'xs'`, `'s'`, `'m'`, `'l'`, `'xl'`, `'2xl'` |
| `variant` | String | `'default'` | No | Style variant. Options: `'default'`, `'attached'`, `'split'`, `'toolbar'` |
| `orientation` | String | `'horizontal'` | No | Orientation of button group. Options: `'horizontal'`, `'vertical'` |
| `gap` | String | `'xs'` | No | Gap between buttons (default variant only). Options: `'3xs'`, `'2xs'`, `'xs'`, `'s'`, `'m'`, `'l'`, `'xl'` |
| `backgroundColor` | String | `'transparent'` | No | Custom background color. Example: `'color-primary'` or `'surface-emphasis'` |
| `borderRadius` | String | `'m'` | No | Border radius size. Options: `'s'`, `'m'`, `'l'`, `'pill'` |

### Accessibility Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `ariaLabel` | String | `null` | No | ARIA label for the button group |
| `role` | String | `null` | No | Role attribute (default: null, automatically set based on variant) |

---

## Slots Reference

### `default` (Primary Slot)

**Purpose**: Primary button(s) or action in the group
**Fallback**: Empty (component requires content)
**Usage**: Place `ccmButton` components or other interactive elements

```vue
<ccmButtonGroup>
  <ccmButton variant="primary">Save</ccmButton>
  <ccmButton variant="secondary">Cancel</ccmButton>
</ccmButtonGroup>
```

---

### `#popup` (Split Button Variant Only)

**Purpose**: Menu items that appear in the split button dropdown
**Fallback**: Empty
**Usage**: Place list items with buttons for menu options

```vue
<ccmButtonGroup variant="split">
  <ccmButton variant="primary">Send</ccmButton>

  <template #popup>
    <li><button role="menuitem">Schedule Send</button></li>
    <li><button role="menuitem">Save Draft</button></li>
    <li><button role="menuitem">Delete</button></li>
  </template>
</ccmButtonGroup>
```

---

### `#trigger-icon` (Split Button Variant Only)

**Purpose**: Custom icon for the split button trigger
**Fallback**: Default chevron icon
**Usage**: Provide alternative icon if needed

```vue
<ccmButtonGroup variant="split">
  <ccmButton>Action</ccmButton>

  <template #trigger-icon>
    <svg><!-- Custom icon --></svg>
  </template>

  <template #popup>
    <!-- Menu items -->
  </template>
</ccmButtonGroup>
```

---

## Design Tokens

All styling uses existing tokens from the design system.

### Tokens Used

**Spacing tokens**: `--space-{size}`
- Used for: `gap`, `padding`, `popup inset`
- Sizes: `3xs`, `2xs`, `xs`, `s`, `m`, `l`, `xl`, `2xl`, `3xl`

**Color tokens**: `--color-{name}`, `--surface-{variant}`
- Used for: `backgroundColor`, `border`, `popup background`
- Examples: `color-primary`, `color-base`, `surface-base`, `surface-subtle`

**Radius tokens**: `--radius-{size}`
- Used for: `border-radius` of group and buttons
- Sizes: `s`, `m`, `l`, `pill`

**Shadow tokens**: `--shadow-{variant}`
- Used for: Popup menu elevation
- Variants: `soft`, `strong`

**Other tokens**:
- `--outline-focus`: Focus indicator

### Semantic vs Primitive Preference

- Prefer `--radius-{size}` over `--border-radius-{size}` (semantic > primitive)
- Prefer `--surface-{variant}` for backgrounds when appropriate
- Use `--color-{name}` for semantic colors

---

## Related Components

### Alternatives (Choose Instead)

- **[ccmButton](./ccmButton.md)**: For single buttons, not groups
- **ccmMenu**: For standalone dropdown menus without primary action
- **ccmTabs**: For content switching with tab panels
- **ccmSegmentedControl**: For radio-button-like exclusive selection

### Compositions (Use Together)

- **[ccmButton](./ccmButton.md)**: Primary child component for actions
- **ccmIcon**: Icons within toolbar buttons
- **ccmTooltip**: Additional context for icon-only buttons

### Decision Matrix

| If you need... | Use... | Not... |
|----------------|--------|---------|
| Group related actions visually | ccmButtonGroup variant="default" | Multiple separate buttons |
| Segmented exclusive selection | ccmButtonGroup variant="attached" | Radio buttons (for forms use native) |
| Primary action + secondary menu | ccmButtonGroup variant="split" | ccmButton + separate dropdown |
| Icon button toolbar | ccmButtonGroup variant="toolbar" | Floating action buttons |
| Content panels with tabs | ccmTabs | ccmButtonGroup variant="attached" |

### Component Dependencies

**This component requires:**
- `ccmButton` (or other button components) as children for functionality

**This component is required by:**
- None (standalone component)