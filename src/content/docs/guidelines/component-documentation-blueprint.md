---
title: Component Documentation Blueprint
description: LLM-optimized documentation structure for ccm design system components
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Component Documentation Blueprint
  tagline: LLM-optimized documentation structure for ccm components
version: 1.0.0
last_updated: 2025-10-23
---

# Component Documentation Blueprint

**Purpose**: This document defines the canonical structure for documenting all components in `src/components/ds/`. The structure is optimized for LLM consumption while remaining highly functional for human developers.

**Scope**: All component documentation pages in `src/content/docs/components/`

**Related Documents**:
- [Component Standards](./component-standards.md) - Implementation standards (MUST read first)
- [Component Design Decisions](./component-design-decisions.md) - Architectural context
- Research: `_process/support/docs/doc-page-structuere.md` - Academic foundation

---

## Core Principles

### 1. Machine-Readable First, Human-Readable Always
- Use structured YAML frontmatter for metadata
- Provide semantic hierarchy with clear H2/H3 headings
- Each page is self-contained and context-complete

### 2. Explicit Over Implicit
- Never assume prior knowledge or reference "see above"
- Define all terms, relationships, and dependencies inline
- Provide complete context in every major section

### 3. Aligned with Component Standards
- Documentation reflects the 10 component standards
- CSS variable patterns match Standard 1
- Prop organization mirrors Standard 6
- Accessibility sections enforce Standard 5

### 4. One Concern Per Section
- Each H2 section answers exactly one question
- No mixing of topics (usage vs styling vs accessibility)
- Predictable section order across all components

---

## Document Structure

All component documentation pages MUST follow this structure:

### **Frontmatter** (Required)

```yaml
---
title: ccmComponentName
description: Brief one-sentence description (80 chars max)
published: true
status: stable | beta | deprecated
priority: high | medium | low
category: Foundation | Content | Layout | Navigation | Feedback | Data
version: 1.0.0
last_updated: 2025-10-23
a11y_compliant: true | false
platforms: [web]
dependencies: []
related_components: [ccmButton, ccmCard]
keywords: [action, click, submit, CTA]
hero:
  brow: Components
  title: ccmComponentName
  tagline: Brief tagline for hero display
---
```

**Field Definitions**:
- `title`: Component filename (e.g., `ccmButton`)
- `description`: Single sentence describing purpose (no period)
- `status`: Component maturity level
  - `stable` - Production-ready, tested, follows all 10 standards
  - `beta` - Functional but API may change
  - `deprecated` - Scheduled for removal, use alternative
- `category`: Primary component category
  - `Foundation` - Basic building blocks (button, input, link)
  - `Content` - Content display (card, hero, section)
  - `Layout` - Structural (grid, spacer, container)
  - `Navigation` - Nav elements (menu, topbar, breadcrumb)
  - `Feedback` - User feedback (modal, tooltip, alert)
  - `Data` - Data display (table, list, stat)
- `version`: Semantic version matching component implementation
- `a11y_compliant`: Must be `true` for `status: stable`
- `dependencies`: List required components (e.g., `[ccmIcon, ccmButton]`)
- `related_components`: Frequently used together or alternatives
- `keywords`: Search terms for discoverability

---

### **1. Overview** (Required)

**Purpose**: Define what the component is and its primary use case

**Template**:
```markdown
## Overview

The {ComponentName} component is a {what it is}. It is the primary component for {primary use case}.

**Primary use case**: {One sentence}
**Key principle**: {Core decision rule}
**Component file**: `src/components/ds/{filename}.vue`
```

**Example**:
```markdown
## Overview

The ccmButton component is a clickable element that triggers actions or events. It is the primary component for user interactions that result in immediate responses (form submissions, state changes, dialogs).

**Primary use case**: Triggering immediate actions
**Key principle**: Use buttons for actions, use NuxtLink for navigation
**Component file**: `src/components/ds/ccmButton.vue`
```

**LLM Optimization**:
- First sentence defines WHAT it is
- Second sentence explains PRIMARY purpose
- Key principle provides immediate decision guidance

---

### **2. When to Use** (Required)

**Purpose**: Provide clear decision criteria for choosing this component

**Template**:
```markdown
## When to Use

Use {ComponentName} when:
- {Positive criterion 1}
- {Positive criterion 2}
- {Positive criterion 3}
- {Keyboard/interaction requirement}

Do NOT use {ComponentName} when:
- {Negative criterion + alternative component}
- {Negative criterion + alternative component}
- {Negative criterion + alternative component}
```

**Example**:
```markdown
## When to Use

Use ccmButton when:
- The user needs to trigger an immediate action (submit, save, confirm)
- The action causes a state change in the application
- The action opens/closes UI elements (modals, dropdowns)
- The interaction should be keyboard accessible via Enter/Space

Do NOT use ccmButton when:
- Navigating to a different URL (use NuxtLink instead)
- Toggling between states (use ccmToggleButton instead)
- The action is purely informational (use text or badge)
```

**LLM Optimization**:
- Provides positive AND negative criteria
- Always suggests alternative components
- Includes specific examples for each criterion

---

### **3. Variants & Configuration** (Required)

**Purpose**: Document all available props, slots, and configuration options

**Template**:
```markdown
## Variants & Configuration

### Props

#### Structural Props
- **`is`**: `String` | default: `'button'`
  - Component tag (button, a, div)
  - Use `'a'` for external links, `'button'` for actions

#### Content Props
- **`label`**: `String` | default: `''`
  - Visible button text
  - Used as fallback aria-label if not provided

#### Visual Props
- **`size`**: `String` | default: `'m'`
  - Size variant: `'s' | 'm' | 'l' | 'xl' | '2xl'`
  - Maps to token system: `var(--space-{size})`
- **`variant`**: `String` | default: `'primary'`
  - Style variant: `'primary' | 'secondary' | 'ghost' | 'destructive'`
  - Applied via attribute selector
- **`backgroundColor`**: `String` | default: `'transparent'`
  - Custom background token (without `var()` wrapper)
  - Example: `'color-primary'` or `'surface-emphasis'`

#### Accessibility Props
- **`ariaLabel`**: `String` | default: `null`
  - Override for aria-label
  - Falls back to `label` prop if not provided

#### Behavior Props
- **`disabled`**: `Boolean` | default: `false`
  - Disables interaction and applies disabled styling

### Slots

- **`default`**: Main content area (button text/icon)
  - Fallback: `{{ label }}` prop value
- **`icon`**: Leading icon slot
  - Recommended: Use ccmIcon component
  - Fallback: Empty (icon is optional)

### Variants

#### Visual Variants
- **`primary`**: High emphasis, primary action (one per page section)
  - Use for: Main CTA, form submission, primary action
  - Color: `--color-primary` background, `--color-on-primary` text
- **`secondary`**: Medium emphasis, secondary actions
  - Use for: Cancel, back, alternative actions
  - Color: `--surface-subtle` background, `--color-base` text
- **`ghost`**: Low emphasis, subtle actions
  - Use for: Tertiary actions, inline actions, toolbar buttons
  - Color: Transparent background, `--color-primary` text on hover
- **`destructive`**: Dangerous or irreversible actions
  - Use for: Delete, remove, destructive operations
  - Color: `--color-error` background, `--color-on-error` text
  - ALWAYS pair with confirmation dialog

#### Size Variants
- **`s`**: 32px height, compact UI, dense layouts
- **`m`**: 40px height (default), standard forms
- **`l`**: 48px height, prominent CTAs
- **`xl`**: 56px height, hero sections
- **`2xl`**: 64px height, major landing page CTAs

### Variant Selection Guide

**Decision tree**:
1. Is this the primary action on the page? → `variant="primary"`
2. Is this a secondary/supporting action? → `variant="secondary"`
3. Is this a low-priority/inline action? → `variant="ghost"`
4. Will this delete/destroy data? → `variant="destructive"` + confirmation
```

**LLM Optimization**:
- Props grouped by category (matches Standard 6)
- Each prop includes type, default, and usage guidance
- Variants include WHEN to use each, not just visual description
- Decision tree helps LLMs choose correct variant

---

### **4. CSS Variables & Styling** (Required)

**Purpose**: Document the CSS API for customization

**Template**:
```markdown
## CSS Variables & Styling

### Component-Scoped Variables

The component uses the following CSS custom properties (Standard 1: CSS Variable Naming):

| Variable | Default | Token Reference | Purpose |
|----------|---------|-----------------|---------|
| `--_ccm-{component}-padding` | `var(--space-m)` | Spacing token | Internal padding |
| `--_ccm-{component}-background-color` | `transparent` | Color token | Background color |
| `--_ccm-{component}-color` | `var(--color-base)` | Color token | Text color |
| `--_ccm-{component}-border-radius` | `var(--border-radius-m)` | Radius token | Corner radius |

**Pattern**: All variables follow `--_ccm-{component}-{property}` naming (Standard 1)

### Style Binding Strategy

Props are bound to CSS variables via computed `cssVars` (Standard 2):

```vue
<script setup>
const props = defineProps({
  size: { type: String, default: 'm' },
  backgroundColor: { type: String, default: 'transparent' }
})

const cssVars = computed(() => ({
  '--_ccm-{component}-padding': `var(--space-${props.size})`,
  '--_ccm-{component}-background-color': `var(--${props.backgroundColor})`
}))
</script>

<template>
  <div class="ccm-{component}" :style="cssVars">
    <slot />
  </div>
</template>
```

### Variant Selectors

Variants use attribute selectors (Standard 2):

```css
.ccm-{component}[variant='minimal'] {
  padding: 0;
  border: none;
}

.ccm-{component}[variant='card'] {
  border: 2px solid var(--color-base);
  border-radius: var(--border-radius-l);
}
```

### Design Token Integration

The component references these token categories:
- **Spacing**: `--space-{size}` for padding/margins
- **Color**: `--color-{name}` or `--surface-{variant}` for backgrounds/text
- **Radius**: `--border-radius-{size}` for corners
- **Typography**: `--font-size-{size}` for text sizing

See [Token Reference](../tokens/reference.md) for complete token list.

### Customization Examples

**Override padding for dense layout**:
```vue
<ccm-{component} size="s" />
```

**Custom brand color**:
```vue
<ccm-{component} backgroundColor="color-brand-primary" />
```

**CSS override for specific instance**:
```vue
<ccm-{component} style="--_ccm-{component}-border-radius: 0;" />
```
```

**LLM Optimization**:
- Complete CSS variable reference in table format
- Shows exact prop-to-CSS-variable mapping
- References component standards by number
- Provides token system context and links

---

### **5. Usage Examples** (Required)

**Purpose**: Provide complete, runnable code examples with context

**Template**:
```markdown
## Usage Examples

### Example 1: {Use Case Name}

**Context**: {Describe the scenario}
**Why this pattern**: {Explain the reasoning}

```vue
<script setup>
// Complete setup if needed
import { ref } from 'vue'
const state = ref(false)
</script>

<template>
  <ccm-{component}
    prop="value"
    @event="handler"
  >
    Content here
  </ccm-{component}
</template>
```

**Key decisions**:
- `prop="value"` - {Why this value}
- `@event="handler"` - {Why this pattern}
- {Any other notable choices}

**Variations**:
- For {scenario}, use `prop="different-value"`
- For {scenario}, wrap with `{other-component}`

### Example 2: {Another Use Case}

{Repeat structure}
```

**Example**:
```markdown
## Usage Examples

### Example 1: Primary Form Submit

**Context**: Submit button for a login form with loading state
**Why this pattern**: Prevents double-submission and provides user feedback

```vue
<script setup>
import { ref } from 'vue'

const isLoading = ref(false)

const handleSubmit = async () => {
  isLoading.value = true
  try {
    await $fetch('/api/login', { method: 'POST', body: formData })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <ccmButton
      type="submit"
      variant="primary"
      :disabled="isLoading"
      size="l"
    >
      {{ isLoading ? 'Signing in...' : 'Sign In' }}
    </ccmButton>
  </form>
</template>
```

**Key decisions**:
- `variant="primary"` - Main form action, highest emphasis
- `:disabled="isLoading"` - Prevents double-submission
- `size="l"` - Prominent CTA in hero/landing context
- Conditional label text provides feedback

**Variations**:
- For secondary actions, use `variant="secondary"`
- For inline forms, use `size="m"` instead
```

**LLM Optimization**:
- Complete, importable code (no placeholders)
- Context paragraph explains the scenario
- "Why this pattern" section provides reasoning
- "Key decisions" explains each prop choice
- "Variations" shows how to adapt the pattern

---

### **6. Accessibility** (Required)

**Purpose**: Document complete accessibility implementation

**Template**:
```markdown
## Accessibility

### Requirements

✅ Must have accessible name (visible label or aria-label)
✅ Must be keyboard accessible
✅ Must have visible focus indicator
✅ Must meet WCAG 2.1 AA color contrast (4.5:1 minimum)
✅ Must communicate state changes to assistive technologies

### ARIA Implementation

**Minimum required**:
```vue
<{element}
  :aria-label="computedAriaLabel"
  :aria-disabled="disabled || null"
  role="{role if non-standard element}"
>
  {content}
</{element}>
```

**Component-specific ARIA**:
- `aria-label`: {How it's computed, fallback chain}
- `aria-describedby`: {If applicable}
- `aria-pressed`: {For toggle states}
- `aria-expanded`: {For expandable elements}

### Screen Reader Announcements

- **Default state**: "{Component name}, {role}"
- **Disabled state**: "{Component name}, {role}, disabled"
- **Pressed state**: "{Component name}, {role}, pressed"

### Keyboard Interactions

| Key | Action |
|-----|--------|
| Tab | Moves focus to component |
| Shift + Tab | Moves focus to previous element |
| Enter | Activates component |
| Space | Activates component |
| Escape | {If applicable} Closes/cancels |

### Focus Management

- Component is keyboard focusable via Tab
- Focus indicator is visible (2px outline, `--color-focus`)
- Focus is NOT removed on click (for keyboard users)
- Disabled state removes from tab order

### Testing Checklist

- [ ] Navigate to component using Tab key
- [ ] Activate component using Enter and Space keys
- [ ] Verify screen reader announces component correctly
- [ ] Check focus indicator is visible at 200% zoom
- [ ] Verify color contrast meets WCAG AA (4.5:1)
- [ ] Test with keyboard only (no mouse)
- [ ] Test with VoiceOver (macOS) or NVDA (Windows)

### Related Standards

See [Component Standards: Standard 5 - Accessibility](./component-standards.md#standard-5-accessibility) for implementation patterns.
```

**LLM Optimization**:
- Checklist format for requirements
- Code examples show correct ARIA implementation
- Explicit screen reader announcement text
- Keyboard interaction table
- Testing checklist provides verification steps
- Links to canonical standards

---

### **7. Props Reference** (Required)

**Purpose**: Complete API reference in structured format

**Template**:
```markdown
## Props Reference

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `String` | `'primary'` | No | Visual style variant |
| `size` | `String` | `'m'` | No | Size variant (s, m, l, xl, 2xl) |
| `disabled` | `Boolean` | `false` | No | Disables interaction |

### Type Definitions

```typescript
interface ComponentProps {
  // Structural
  is?: 'button' | 'a' | 'div'
  to?: string | object

  // Content
  label?: string

  // Visual
  size?: 's' | 'm' | 'l' | 'xl' | '2xl'
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  backgroundColor?: string

  // Accessibility
  ariaLabel?: string

  // Behavior
  disabled?: boolean
}
```

### Prop Validation Rules

**Invalid combinations**:
- ❌ `disabled={true}` + `loading={true}` → Use only `loading`
- ❌ `variant="destructive"` + no confirmation → Always confirm destructive actions
- ❌ `is="a"` + no `to` prop → Links require destination

**Deprecations**:
- None currently

### Default Behavior

All props have production-ready defaults (Standard 8):
- Component works correctly without any props
- Empty strings indicate optional content
- Meaningful defaults (e.g., `size="m"`) improve DX
```

**LLM Optimization**:
- Complete table with all fields
- TypeScript definitions for type safety
- Documents invalid combinations
- Shows deprecations and migrations
- Emphasizes default behavior

---

### **8. Slots Reference** (Required)

**Purpose**: Document all slots and their fallbacks

**Template**:
```markdown
## Slots Reference

### Default Slot

- **Purpose**: {What goes here}
- **Fallback**: {What renders if empty}
- **Scoped props**: {If applicable}

```vue
<ccm-{component}>
  <!-- Default slot content -->
  <p>Your content here</p>
</ccm-{component}>
```

### Named Slots

#### `#top`
- **Purpose**: Upper/header area
- **Fallback**: Empty (optional slot)
- **When to use**: Navigation, breadcrumbs, metadata
- **Positioning**: Positional naming (Standard 10)

```vue
<ccm-{component}>
  <template #top>
    <nav>...</nav>
  </template>
</ccm-{component}>
```

#### `#bottom`
- **Purpose**: Lower/footer area
- **Fallback**: Empty (optional slot)
- **When to use**: Actions, meta information, attribution
- **Positioning**: Positional naming (Standard 10)

### Slot Naming Convention

All layout slots use positional naming (Standard 10):
- `#top` - Upper area (not `#header`, `#navigation`)
- `#bottom` - Lower area (not `#footer`, `#actions`)
- `#left` / `#right` - Sidebars (when needed)
- `#aside` - Tangential content (when needed)

**Rationale**: Positional names are variant-agnostic and predictable across all components.

### Scoped Slots

{If component provides scoped slots}

```vue
<ccm-{component} v-slot="{ item, index }">
  <p>{{ item }}</p>
</ccm-{component}>
```

**Exposed props**:
- `item`: {Description}
- `index`: {Description}
```

**LLM Optimization**:
- Each slot documents purpose, fallback, and usage
- References Standard 10 for naming convention
- Shows code examples for each slot
- Explains scoped slot props if applicable

---

### **9. Events Reference** (Required if component emits events)

**Purpose**: Document all emitted events

**Template**:
```markdown
## Events Reference

### `@event-name`

- **Trigger**: {What causes this event}
- **Payload**: `{type}` - {Description}
- **When to use**: {Use case}

```vue
<ccm-{component} @event-name="handler" />

<script setup>
const handler = (payload) => {
  console.log(payload)
}
</script>
```

### Event Flow

For interactive components, document the event sequence:

```
User Action → Internal State Change → Event Emission → Parent Handler
```

**Example**: Button click
1. User clicks button
2. Component validates not disabled
3. Emits `@click` event
4. Parent receives event and executes handler

### Event Payload Types

```typescript
interface ClickEvent {
  target: HTMLElement
  timestamp: number
}

interface ChangeEvent {
  value: string | number | boolean
  previous: string | number | boolean
}
```
```

**LLM Optimization**:
- Each event fully documented
- Payload types defined
- Event flow diagram shows sequence
- TypeScript definitions for type safety

---

### **10. Behavior** (Required)

**Purpose**: Explain interaction patterns and state transitions

**Template**:
```markdown
## Behavior

### Interaction Flow

1. User hovers → Component shows hover state (if pointer device)
2. User focuses → Component shows focus indicator
3. User activates (click/Enter/Space) → Component executes action
4. Component transitions to result state (success/error/loading)

### State Transitions

```
Default → Hover → Active → {Result State}
   ↓        ↓        ↓
Disabled ← Focus ←  ─┘
```

### Loading State

- Component becomes non-interactive
- Visual feedback (spinner, disabled state)
- Screen reader announces "Loading"
- Cannot be interrupted by user

### Disabled State

- Not focusable via keyboard
- No hover effects
- Cursor shows "not-allowed"
- Visually de-emphasized (reduced opacity)

### Error State

{If applicable}

### Focus Management

- Component receives focus when tabbed to
- Focus maintained after activation (for keyboard users)
- Focus outline visible (2px, `--color-focus`)
- Focus can be moved to next element via Tab

### Polymorphic Behavior

{If component supports different HTML elements}

- When `is="button"` → Renders `<button>` element
- When `is="a"` → Renders `<a>` element with `href`
- When `is="div"` → Renders `<div>` (for non-interactive use)
```

**LLM Optimization**:
- State machine diagram shows transitions
- Sequential flow explains interaction
- Explicit behavior for each state
- Focus management clearly documented

---

### **11. Responsive Behavior** (Required for layout components)

**Purpose**: Document viewport-specific adaptations

**Template**:
```markdown
## Responsive Behavior

### Mobile (< 768px)

- {Specific behavior}
- {Layout changes}
- {Touch target sizing (44x44px minimum)}

```vue
<ccm-{component} size="l">
  <!-- Automatically larger touch targets on mobile -->
</ccm-{component}>
```

### Tablet (768px - 1024px)

- {Specific behavior}
- {Layout changes}

### Desktop (> 1024px)

- {Specific behavior}
- {Layout changes}

### Responsive Patterns

**Stacking on mobile**:
```vue
<ccm-{component} class="stack-on-mobile">
  <!-- Horizontal on desktop, vertical on mobile -->
</ccm-{component}>
```

### Touch Considerations

- Minimum touch target: 44x44px (iOS) / 48x48px (Android)
- Increased spacing between interactive elements
- No hover-dependent features (all actions accessible via tap)
```

**LLM Optimization**:
- Explicit breakpoints with pixel values
- Different patterns for different viewports
- Code examples show responsive usage
- Touch target requirements specified

---

### **12. Related Components** (Required)

**Purpose**: Document relationships and alternatives

**Template**:
```markdown
## Related Components

### Alternatives (Choose Instead)

- **[ccmLink](./ccm-link.md)**: For navigation to different URLs
- **[ccmToggleButton](./ccm-toggle-button.md)**: For binary state changes
- **[ccmIconButton](./ccm-icon-button.md)**: For icon-only actions

### Compositions (Use Together)

- **[ccmIcon](./ccm-icon.md)**: Visual reinforcement in button
- **[ccmTooltip](./ccm-tooltip.md)**: Additional context on hover
- **[ccmButtonGroup](./ccm-button-group.md)**: Grouping related actions

### Decision Matrix

| If you need... | Use... | Not... |
|----------------|--------|---------|
| Navigate to URL | ccmLink / NuxtLink | ccmButton |
| Icon only, no label | ccmIconButton | ccmButton with icon |
| Toggle between states | ccmToggleButton | ccmButton |
| Open context menu | ccmMenuButton | ccmButton + ccmMenu |

### Component Dependencies

This component requires:
- {None OR list of required components}

This component is required by:
- {Components that depend on this one}

### Migration Path

{If component replaces deprecated component}

**From**: `oldComponent`
**To**: `ccm{NewComponent}`

```vue
<!-- Old -->
<old-component variant="primary">Click</old-component>

<!-- New -->
<ccmButton variant="primary">Click</ccmButton>
```

**Breaking changes**:
- {List any API changes}
```

**LLM Optimization**:
- Clear alternatives for common confusion
- Decision matrix for selection
- Shows component relationships
- Migration examples for upgrades
- Dependency graph

---

### **13. Design Tokens** (Required)

**Purpose**: Reference token system integration

**Template**:
```markdown
## Design Tokens

This component integrates with the design token system. See [Token Reference](../tokens/reference.md) for complete documentation.

### Token Categories Used

#### Spacing Tokens
- `--space-{size}`: Padding and margins
- Used in: `size` prop, internal spacing

#### Color Tokens
- `--color-{name}`: Semantic colors
- `--surface-{variant}`: Surface colors
- Used in: `backgroundColor` prop, variant styles

#### Radius Tokens
- `--border-radius-{size}`: Corner radius
- Used in: Component border-radius

#### Typography Tokens
- `--font-size-{size}`: Text sizing
- Used in: Label text sizing based on `size` prop

### Token Mapping

| Prop Value | Token Reference | Computed Value |
|------------|-----------------|----------------|
| `size="m"` | `var(--space-m)` | `1rem` (16px) |
| `backgroundColor="color-primary"` | `var(--color-primary)` | `hsl(...)` |

### Semantic vs Primitive Tokens

**Prefer semantic tokens**:
```vue
<!-- ✅ Good: Semantic token -->
<ccm-{component} backgroundColor="surface-emphasis" />

<!-- ⚠️ Less ideal: Primitive token -->
<ccm-{component} backgroundColor="color-primary" />
```

**Rationale**: Semantic tokens adapt to theme context automatically.

### Custom Token References

{If component defines custom token mappings}

### Theme Integration

The component respects the following theme tokens:
- `--theme-{name}`: {Description}

See [Token Architecture](../tokens/architecture.md) for theming patterns.
```

**LLM Optimization**:
- References token system documentation
- Shows prop-to-token mapping
- Explains semantic vs primitive choice
- Provides theme integration context

---

### **14. Testing** (Optional but Recommended)

**Purpose**: Document testing approach and examples

**Template**:
```markdown
## Testing

### Unit Tests

Location: `src/tests/components/ccm-{component}.spec.ts`

**Test coverage**:
- [ ] Props validation
- [ ] Slot rendering
- [ ] Event emission
- [ ] Accessibility attributes
- [ ] Responsive behavior

**Example test**:
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ccmComponent from '~/components/ds/ccmComponent.vue'

describe('ccmComponent', () => {
  it('renders with default props', () => {
    const wrapper = mount(ccmComponent)
    expect(wrapper.find('.ccm-component').exists()).toBe(true)
  })

  it('applies size prop to CSS variable', () => {
    const wrapper = mount(ccmComponent, {
      props: { size: 'l' }
    })
    expect(wrapper.attributes('style')).toContain('--_ccm-component-padding: var(--space-l)')
  })
})
```

### Integration Tests

{If applicable}

### Accessibility Tests

```typescript
it('has accessible name', () => {
  const wrapper = mount(ccmComponent, {
    props: { label: 'Click me' }
  })
  expect(wrapper.attributes('aria-label')).toBe('Click me')
})

it('is keyboard accessible', async () => {
  const wrapper = mount(ccmComponent)
  await wrapper.trigger('keydown.enter')
  expect(wrapper.emitted('click')).toBeTruthy()
})
```

### Visual Regression

{If using visual testing}

### Manual Testing Checklist

- [ ] Test in Chrome, Firefox, Safari
- [ ] Test with keyboard only
- [ ] Test with screen reader (VoiceOver/NVDA)
- [ ] Test at 200% zoom
- [ ] Test with reduced motion preference
- [ ] Test in dark mode (if applicable)
```

**LLM Optimization**:
- Provides test file location
- Coverage checklist
- Example tests for common scenarios
- Manual testing checklist

---

### **15. Changelog** (Required for version > 1.0.0)

**Purpose**: Track version history and breaking changes

**Template**:
```markdown
## Changelog

### v{current} ({date}) - Current

**Added**:
- {New feature}
- {New prop}

**Changed**:
- {Non-breaking change}

**Fixed**:
- {Bug fix}

**Deprecated**:
- {Feature scheduled for removal}

**Migration from v{previous}**:
No breaking changes, backward compatible.

### v{previous} ({date})

**BREAKING CHANGES**:
- {Breaking change 1}
- {Breaking change 2}

**Migration guide**:
```vue
<!-- v{old} -->
<ccm-{component} oldProp="value" />

<!-- v{new} -->
<ccm-{component} newProp="value" />
```

**Why these changes**:
- {Rationale for breaking change}
```

**LLM Optimization**:
- Clear breaking changes section
- Side-by-side migration examples
- Explains rationale for changes
- Version history for reference

---

## Section Priority

Not all sections are required for all components. Follow this priority system:

### Priority 1: Required for ALL Components
1. Frontmatter
2. Overview
3. When to Use
4. Variants & Configuration
5. CSS Variables & Styling
6. Usage Examples
7. Accessibility
8. Props Reference
9. Slots Reference
10. Related Components

### Priority 2: Required for INTERACTIVE Components
11. Events Reference
12. Behavior

### Priority 3: Required for LAYOUT Components
13. Responsive Behavior

### Priority 4: Required for ALL Components
14. Design Tokens

### Priority 5: Optional but Recommended
15. Testing
16. Changelog (required for v > 1.0.0)

---

## Writing Guidelines

### Tone and Style

- **Concise**: One sentence = one idea
- **Active voice**: "The component renders..." not "The component is rendered..."
- **Present tense**: "The component provides..." not "The component will provide..."
- **No jargon**: Define technical terms on first use
- **Explicit**: Never say "as mentioned above" or "see below"

### Code Examples

- ✅ Complete: Include all imports and setup
- ✅ Runnable: Copy-paste should work
- ✅ Realistic: Show real-world usage, not toy examples
- ✅ Explained: Add "Key decisions" section after each example

### Links

- Always use relative links: `[Component Standards](./component-standards.md)`
- Link to related components: `[ccmButton](./ccm-button.md)`
- Link to tokens: `[Token Reference](../tokens/reference.md)`

### Tables

Use tables for structured data:
- Props reference
- CSS variables
- Keyboard interactions
- Token mappings
- Decision matrices

### Lists

Use lists for:
- Requirements (checklist format with ✅/❌)
- Criteria (positive/negative)
- Steps in a process
- Related components

---

## Validation Checklist

Before marking documentation as complete, verify:

### Content Completeness
- [ ] All Priority 1 sections present
- [ ] Priority 2/3 sections present if applicable
- [ ] All props documented in reference table
- [ ] All slots documented with fallbacks
- [ ] At least 2 usage examples with context

### LLM Optimization
- [ ] Frontmatter includes all required fields
- [ ] No "see above" or "see below" references
- [ ] All examples are complete and runnable
- [ ] Decision trees provided for variant selection
- [ ] TypeScript definitions included for props/events

### Component Standards Alignment
- [ ] CSS variables follow `--_ccm-{component}-*` pattern (Standard 1)
- [ ] Style binding strategy documented (Standard 2)
- [ ] Prop organization matches categories (Standard 6)
- [ ] Accessibility section enforces Standard 5
- [ ] Slot naming uses positional convention (Standard 10)

### Technical Accuracy
- [ ] Props match actual component implementation
- [ ] CSS variables match component code
- [ ] Examples tested and verified working
- [ ] Token references are correct
- [ ] Links resolve correctly

### Discoverability
- [ ] Keywords in frontmatter aid search
- [ ] Related components listed
- [ ] Alternative components suggested
- [ ] Decision matrix helps with selection

---

## Example Documentation Files

### Minimal Documentation (New Component)
See: [ccmButton](./ccm-button.md) - Placeholder state

### Complete Documentation (Stable Component)
See: [ccmCard](./ccm-card.md) - Comprehensive example

### Complex Component Documentation
{To be added once hero/section docs are complete}

---

## Automation Opportunities

### Template Generation
- Create scaffold script: `npm run docs:scaffold ccmComponentName`
- Pre-populate frontmatter from component file
- Extract props from Vue component definition

### Validation
- Lint docs for required sections
- Verify links resolve
- Check CSS variable naming consistency
- Validate token references exist

### Synchronization
- Extract prop types from component to TypeScript definitions
- Warn if props in docs don't match implementation
- Generate props table from component file

---

## Maintenance

### Updating Documentation

When updating a component:
1. Update implementation first
2. Update documentation second
3. Increment version in frontmatter
4. Add entry to Changelog section
5. Update `last_updated` field

### Deprecation Process

When deprecating a component:
1. Set `status: deprecated` in frontmatter
2. Add deprecation notice at top of Overview
3. Document replacement component
4. Provide migration guide
5. Set removal target version

### Migration Tracking

Track documentation debt:
- Components with `hasDocs: false`
- Components with incomplete sections
- Components missing accessibility section

---

## Related Resources

### Internal Documentation
- [Component Standards](./component-standards.md) - Implementation standards
- [Component Design Decisions](./component-design-decisions.md) - Architecture rationale
- [Token Reference](../tokens/reference.md) - Design token system
- [Token Architecture](../tokens/architecture.md) - Token organization

### External References
- Research document: `_process/support/docs/doc-page-structuere.md`
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- Vue 3 Documentation: https://vuejs.org/guide/
- Nuxt 3 Documentation: https://nuxt.com/docs

---

**Document Status**: Canonical Blueprint
**Version**: 1.0.0
**Last Updated**: 2025-10-23
**Maintained By**: Design System Team
**Review Cycle**: Quarterly or on major component standard changes
