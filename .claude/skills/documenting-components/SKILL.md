---
name: documenting-components
description: Creates comprehensive component documentation including markdown docs (src/content/docs/components/) and interactive demo pages (src/pages/docs/). Ensures consistency between docs and demos. Use when documenting new or existing components.
---

# Documenting Components

Complete documentation workflow for design system components.

## What This Creates

1. **Markdown Documentation** - `src/content/docs/components/ccm{ComponentName}.md`
   - Component overview and API
   - Usage guidelines
   - Props, slots, events reference
   - Accessibility notes

2. **Interactive Demo Page** - `src/pages/docs/{name}.vue`
   - Live component examples
   - Interactive states
   - Real-world use cases
   - Visual variants showcase

## When to Use

- After building a component with building-components skill
- Updating docs for existing component
- Creating docs for undocumented component
- User requests documentation
- Adding new variants or features to component

## Quick Start

**Ask:** Which component to document?

**Process:**
1. Read component file to analyze API
2. Create/update markdown documentation
3. Create/update demo page
4. Ensure consistency between both
5. Link them together

## Workflow

### Step 1: Analyze Component (2 min)

Read component file and extract:
- **Props**: Name, type, default, purpose, validation
- **Slots**: Name, purpose, fallback behavior
- **Events**: Name, payload, when emitted
- **Variants**: Attribute values, visual changes
- **Features**: Key capabilities, accessibility patterns
- **Dependencies**: Other components used

### Step 2: Create Markdown Documentation

**File:** `src/content/docs/components/ccm{ComponentName}.md`

**Template:**

```markdown
---
title: ccm{ComponentName}
description: One-sentence component description
category: components
status: stable
published: 2024-01-15
updated: 2024-01-15
tags:
  - component
  - ds
  - {relevant-tags}
---

## Overview

{2-3 paragraph description of component purpose, design, and use cases}

## When to Use

**Use this component when:**
- {Primary use case}
- {Secondary use case}
- {Additional use case}

**Don't use when:**
- {Anti-pattern or wrong use case}
- {Alternative component suggestion}

## Basic Usage

\`\`\`vue
<template>
  <ccm{ComponentName}
    :content="content"
    size="m"
    variant="default"
  />
</template>

<script setup>
const content = {
  title: 'Example Title',
  description: 'Example description'
}
</script>
\`\`\`

## Props

### Content Props

**`content`** (Object, optional)
- Structured content object for component
- Default: `{}`
- Shape:
  ```ts
  {
    title?: string
    description?: string
    // ... other fields
  }
  ```

### Visual Props

**`size`** (String, default: `'m'`)
- Controls component dimensions and spacing
- Options: `'s'`, `'m'`, `'l'`, `'xl'`
- Maps to `--space-{size}` tokens

**`variant`** (String, default: `'default'`)
- Visual treatment variant
- Options: `'default'`, `'minimal'`, `'featured'`
- Applied as HTML attribute for CSS targeting

**`backgroundColor`** (String, default: `'transparent'`)
- Background color token name (without `--` prefix)
- Examples: `'color-primary'`, `'surface-elevated'`
- Resolves to `var(--{value})`

### Structural Props

**`is`** (String, default: `'div'`)
- HTML element or component to render as
- Examples: `'article'`, `'section'`, `'li'`
- Enables semantic flexibility

### Accessibility Props

**`ariaLabel`** (String, optional)
- Explicit ARIA label for screen readers
- Fallback chain: `ariaLabel` → `content.title` → `null`

## Slots

**Default Slot**
- Main content area
- Fallback: Renders `content.title` if provided
- Full override control of component body

**`#top`** (Named Slot)
- Content above main slot
- No fallback

**`#bottom`** (Named Slot)
- Content below main slot
- No fallback

## Events

**`@click`**
- Emitted when component clicked
- Payload: Native MouseEvent

## Variants

### `default`
Standard appearance with full styling.

### `minimal`
Reduced padding and borders for compact layouts.

### `featured`
Enhanced visual treatment with accent colors and larger spacing.

## Accessibility

- **ARIA Labels**: Computed from `ariaLabel` prop or `content.title`
- **Keyboard Navigation**: {Describe keyboard interactions if any}
- **Screen Readers**: {Describe screen reader behavior}
- **Focus Management**: {Describe focus handling}
- **WCAG Compliance**: Level AA compliant

## CSS Variable Customization

Override these CSS variables for advanced customization:

```vue
<ccm{ComponentName}
  :style="{
    '--_ccm-{component}-padding': 'var(--space-xl)',
    '--_ccm-{component}-background-color': 'var(--color-accent)'
  }"
/>
```

**Available variables:**
- `--_ccm-{component}-padding`: Internal spacing
- `--_ccm-{component}-background-color`: Background color
- {List all CSS variables}

## Examples

### With Custom Content

\`\`\`vue
<ccm{ComponentName}
  :content="{
    title: 'Custom Title',
    description: 'Custom description'
  }"
  size="l"
/>
\`\`\`

### With Slots

\`\`\`vue
<ccm{ComponentName}>
  <template #top>
    <span class="brow">Eyebrow</span>
  </template>

  <h2>Main Content</h2>

  <template #bottom>
    <ccmButton label="Action" />
  </template>
</ccm{ComponentName}>
\`\`\`

### With Custom Styling

\`\`\`vue
<ccm{ComponentName}
  :style="{
    '--_ccm-{component}-padding': 'var(--space-2xl)'
  }"
  backgroundColor="surface-elevated"
/>
\`\`\`

## Related Components

- **{RelatedComponent}**: {When to use instead}
- **{ComposableComponent}**: {How they work together}

## Best Practices

- ✅ Use semantic tokens for colors (`--color-primary`)
- ✅ Leverage size prop for consistent spacing
- ✅ Provide aria-label for non-text components
- ❌ Don't hardcode colors or spacing
- ❌ Don't nest multiple variants (conflicts may occur)

## Demo

See the [interactive demo page]({/docs/{name}}) for live examples.
```

### Step 3: Create Demo Page

**File:** `src/pages/docs/{descriptiveName}.vue`

Use plural or descriptive names:
- `buttons.vue` for ccmButton
- `cards.vue` for ccmCard
- `chips.vue` for ccmChip

**Required Sections (Always Include):**

1. **Basic Examples** - Simple usage with defaults
2. **Real-World Use Cases** - 3-5 realistic scenarios

**Conditional Sections (Include If Applicable):**

3. **Sizes** - If component has `size` prop
4. **Variants** - If component has `variant` prop
5. **Colors** - If component has `color`/`backgroundColor` prop
6. **Interactive Examples** - If component emits events
7. **States** - If has disabled, loading, error states
8. **Slots** - If has named slots with significant impact
9. **Customization** - If CSS variables enable interesting customization

**Template:**

```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccm{ComponentName}"
    description="One-sentence description (same as docs)"
    docs-path="/docs/components/ccm{ComponentName}"
  >
    <!-- Basic Examples -->
    <ccmSection>
      <div class="stack">
        <h2>Basic Examples</h2>
        <p class="description">Default usage with minimal configuration</p>
        <div class="cluster">
          <ccm{ComponentName} :content="{ title: 'Example 1' }" />
          <ccm{ComponentName} :content="{ title: 'Example 2' }" />
          <ccm{ComponentName} :content="{ title: 'Example 3' }" />
        </div>
      </div>
    </ccmSection>

    <!-- Sizes -->
    <ccmSection v-if="hasSizeProp">
      <div class="stack">
        <h2>Sizes</h2>
        <p class="description">Available size options from compact to spacious</p>
        <div class="cluster">
          <ccm{ComponentName} size="s" :content="{ title: 'Small' }" />
          <ccm{ComponentName} size="m" :content="{ title: 'Medium' }" />
          <ccm{ComponentName} size="l" :content="{ title: 'Large' }" />
          <ccm{ComponentName} size="xl" :content="{ title: 'Extra Large' }" />
        </div>
      </div>
    </ccmSection>

    <!-- Variants -->
    <ccmSection v-if="hasVariantProp">
      <div class="stack">
        <h2>Variants</h2>
        <p class="description">Visual style variants for different contexts</p>
        <div class="cluster">
          <ccm{ComponentName} variant="default" :content="{ title: 'Default' }" />
          <ccm{ComponentName} variant="minimal" :content="{ title: 'Minimal' }" />
          <ccm{ComponentName} variant="featured" :content="{ title: 'Featured' }" />
        </div>
      </div>
    </ccmSection>

    <!-- Real-World Use Cases -->
    <ccmSection>
      <div class="stack">
        <h2>Real-World Use Cases</h2>
        <p class="description">Practical examples from common scenarios</p>

        <div class="stack" style="--stack-gap: var(--space-xl)">
          <!-- Use Case 1 -->
          <div class="stack">
            <h3 class="brow">Use Case 1 Name</h3>
            <ccm{ComponentName}
              :content="useCase1Content"
              size="l"
              variant="featured"
            >
              <template #bottom>
                <ccmButton label="Primary Action" variant="primary" />
              </template>
            </ccm{ComponentName}>
          </div>

          <!-- Use Case 2 -->
          <div class="stack">
            <h3 class="brow">Use Case 2 Name</h3>
            <ccm{ComponentName}
              :content="useCase2Content"
              size="m"
            />
          </div>

          <!-- Use Case 3 -->
          <div class="stack">
            <h3 class="brow">Use Case 3 Name</h3>
            <ccm{ComponentName}
              :content="useCase3Content"
              size="s"
              variant="minimal"
            />
          </div>
        </div>
      </div>
    </ccmSection>

    <!-- Interactive Examples (if emits events) -->
    <ccmSection v-if="hasEvents">
      <div class="stack">
        <h2>Interactive Examples</h2>
        <p class="description">Examples with interactive state and event handling</p>

        <div class="stack">
          <p class="brow">Clicks: {{ clickCount }}</p>
          <ccm{ComponentName}
            :content="{ title: 'Click Me' }"
            @click="clickCount++"
          />
        </div>
      </div>
    </ccmSection>

    <!-- States (if applicable) -->
    <ccmSection v-if="hasStates">
      <div class="stack">
        <h2>States</h2>
        <p class="description">Component behavior in different states</p>
        <div class="cluster">
          <ccm{ComponentName} :content="{ title: 'Normal' }" />
          <ccm{ComponentName} :content="{ title: 'Disabled' }" :disabled="true" />
          <ccm{ComponentName} :content="{ title: 'Loading' }" :loading="true" />
        </div>
      </div>
    </ccmSection>

    <!-- Customization -->
    <ccmSection>
      <div class="stack">
        <h2>CSS Variable Customization</h2>
        <p class="description">Advanced styling via CSS variables</p>
        <div class="cluster">
          <ccm{ComponentName}
            :content="{ title: 'Custom Padding' }"
            :style="{ '--_ccm-{component}-padding': 'var(--space-2xl)' }"
          />
          <ccm{ComponentName}
            :content="{ title: 'Custom Color' }"
            :style="{ '--_ccm-{component}-background-color': 'var(--color-accent)' }"
          />
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>

<script setup>
import { ref } from 'vue'

// Interactive state
const clickCount = ref(0)

// Real-world use case data
const useCase1Content = {
  title: 'Realistic Title',
  description: 'Realistic description for this use case'
}

const useCase2Content = {
  title: 'Another Example',
  description: 'Different realistic scenario'
}

const useCase3Content = {
  title: 'Third Example',
  description: 'Yet another practical use'
}
</script>
```

### Step 4: Ensure Consistency

**Cross-check:**
- [ ] Component name matches in both files
- [ ] Description is identical in frontmatter and demo layout
- [ ] All props shown in docs are demonstrated in demo
- [ ] All variants shown in docs are demonstrated in demo
- [ ] Demo page links to docs (`docs-path` prop)
- [ ] Docs link to demo page (see "Demo" section in template)
- [ ] Real-world examples are actually realistic
- [ ] Interactive examples have actual state (not fake/static)

### Step 5: Link Them Together

**In markdown docs** (bottom of file):
```markdown
## Demo

See the [interactive demo page](/docs/{name}) for live examples.
```

**In demo page** (`docs-path` prop):
```vue
<NuxtLayout
  name="demo"
  component-name="ccm{ComponentName}"
  docs-path="/docs/components/ccm{ComponentName}"
>
```

## CUBE CSS Utilities (Demo Pages)

**Always use these, never custom CSS:**

```vue
<div class="stack">        <!-- Vertical spacing -->
  <h2>Title</h2>
  <p class="description">Description</p>
  <div class="cluster">    <!-- Horizontal wrapping -->
    <ccmComponent />
  </div>
</div>
```

**Typography classes:**
- `.brow` - Eyebrow text
- `.tagline` - Subtitle
- `.description` - Section description

**Spacing control:**
```vue
<div class="stack" style="--stack-gap: var(--space-xl)">
```

## Interactive State Patterns

**Simple counter:**
```js
const count = ref(0)
```

**Toggle state:**
```js
const isActive = ref(false)
const toggle = () => isActive.value = !isActive.value
```

**Array state:**
```js
const items = ref(['Item 1', 'Item 2', 'Item 3'])
const addItem = () => items.value.push(`Item ${items.value.length + 1}`)
```

**Form state:**
```js
const formData = ref({
  name: '',
  email: ''
})
```

## Documentation Best Practices

**Markdown Docs:**
- ✅ Complete API reference (all props, slots, events)
- ✅ Clear "When to Use" guidance
- ✅ Multiple realistic examples
- ✅ Accessibility documentation
- ✅ Related components section
- ❌ Don't use toy/trivial examples
- ❌ Don't skip accessibility section

**Demo Pages:**
- ✅ Interactive examples with real state
- ✅ Realistic use cases (not "Example 1, Example 2")
- ✅ Cover all variants and sizes
- ✅ Show common customization patterns
- ✅ Use CUBE CSS utilities only
- ❌ Don't use static/fake interactivity
- ❌ Don't write custom CSS
- ❌ Don't use lorem ipsum or placeholder content

## Validation Checklist

**After creating documentation:**

- [ ] Markdown file created at `src/content/docs/components/ccm{ComponentName}.md`
- [ ] Demo page created at `src/pages/docs/{descriptiveName}.vue`
- [ ] Frontmatter complete and correct
- [ ] All props documented with types and defaults
- [ ] All slots documented with purpose
- [ ] All events documented with payloads
- [ ] Accessibility section complete
- [ ] Examples are realistic and complete
- [ ] Demo page has all required sections
- [ ] Interactive examples have actual state
- [ ] Uses CUBE CSS utilities (no custom CSS)
- [ ] Docs link to demo
- [ ] Demo links to docs
- [ ] Descriptions match between files

## Related Skills

**Workflow integration:**
1. Use `building-components` to create component
2. Use `documenting-components` (this skill) to document it
3. Use `validating-components` if issues arise

**Updating existing docs:**
- This skill can update both markdown docs and demo pages
- Maintains consistency when adding new features/variants

## Success Criteria

**You're done when:**
- [ ] Markdown documentation is comprehensive and accurate
- [ ] Demo page shows all features interactively
- [ ] Both files are consistent and linked
- [ ] Examples are realistic and functional
- [ ] Accessibility is documented
- [ ] User can understand how to use component from docs alone
