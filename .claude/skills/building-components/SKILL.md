---
name: building-components
description: Build-first workflow for creating design system components. Quick analysis, immediate implementation following 10 Component Standards, iterative refinement. Use when creating new components - builds directly without heavy spec phase.
---

# Building Components

Fast, standards-driven component creation with build-first, validate-later approach.

## Philosophy

**Build → Validate → Iterate** instead of Draft → Approve → Build

- Start coding quickly with standards baked in
- Minimal upfront planning (5-10 min not 30 min)
- Validate against standards after implementation
- Iterate based on validation feedback

## When to Use

- User requests a new component
- User provides a component name to create
- User asks "should I compose or create?"
- User provides reference implementation to adapt

## Quick Start Workflow

1. **Quick Analysis** (2 min) - Understand requirements, check existing resources
2. **Decide Type** (1 min) - DS, Wrapper, or Content component?
3. **Scaffold** (2 min) - Create file with standards-compliant template
4. **Implement** (10-20 min) - Build features with standards enforced
5. **Self-Check** (2 min) - Quick validation against checklist
6. **Done** - User reviews, can run validating-components skill if needed

## Decision Trees

### Should I compose or create?

**✅ Compose existing components when:**
- 80%+ achievable with existing components
- Only visual/spacing tweaks needed (fewer than 5-6 CSS variable overrides)
- Customizations are context-specific
- Not a reusable pattern

**🔨 Create new component when:**
- No existing component provides base functionality
- Pattern will be reused across contexts
- Complex business logic required
- More than 5-6 CSS variable overrides needed

### Which tier?

**Tier 1 (DS Component)** - `src/components/ds/ccm{ComponentName}.vue`:
- Defines visual design patterns
- Pure presentation, minimal logic
- CSS variable-driven customization
- Reusable across project
- **Must pass all 10 standards**

**Tier 2 (Wrapper)** - `src/components/{wrapperName}.vue`:
- Wraps exactly one DS component
- Adds business logic
- Transforms project-specific data
- Explicit prop forwarding (no v-bind="$attrs")

**Tier 3 (Content)** - `src/components/content/{componentName}.vue`:
- Orchestrates multiple components
- Content structure patterns
- Light orchestration logic
- Uses CUBE CSS utilities

## Step 1: Quick Analysis (2 min)

**Understand requirements:**
- Component purpose (one sentence)
- Key features needed
- Visual requirements
- Accessibility needs

**Check existing resources:**
- Can existing DS components be composed?
- What tokens are available?
- Similar patterns in codebase?

**If reference provided:**
- Extract patterns, NOT code
- Note accessibility patterns
- Identify states and variants
- Map to our token system

## Step 2: Decide Type (1 min)

Use decision tree above. Most components are Tier 1 (DS).

## Step 3: Scaffold Component

Create file at appropriate location with standards-compliant template.

### DS Component Template (Tier 1)

**File:** `src/components/ds/ccm{ComponentName}.vue`

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-{name}"
    :variant="variant"
    :style="cssVars"
    :aria-label="computedAriaLabel"
  >
    <slot name="top" />
    <slot>
      <h3 v-if="content.title">{{ content.title }}</h3>
    </slot>
    <slot name="bottom" />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural
  is: { type: String, default: 'div' },

  // Content
  content: {
    type: Object as PropType<ComponentContent>,
    default: () => ({})
  },

  // Visual
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'transparent' },

  // Accessibility
  ariaLabel: { type: String, default: null }
})

const componentTag = computed(() => props.is)

const cssVars = computed(() => ({
  '--_ccm-{name}-padding': `var(--space-${props.size})`,
  '--_ccm-{name}-background-color': `var(--${props.backgroundColor})`
}))

const computedAriaLabel = computed(() =>
  props.ariaLabel || props.content.title || null
)
</script>

<style scoped>
.ccm-{name} {
  --_ccm-{name}-padding: var(--space-m);
  --_ccm-{name}-background-color: transparent;

  padding: var(--_ccm-{name}-padding);
  background-color: var(--_ccm-{name}-background-color);
}

.ccm-{name}[variant='minimal'] {
  padding: 0;
}
</style>
```

### Wrapper Template (Tier 2)

**File:** `src/components/{wrapperName}.vue`

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="computedVariant"
    :style="customVars"
  >
    <template #image>
      <!-- Custom treatment if needed -->
    </template>
  </ccmCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'
import ccmCard from '~/components/ds/ccmCard.vue'

interface ProjectData {
  title: string
  description?: string
  // ... project fields
}

const props = defineProps({
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },

  // Explicitly forward design props
  size: { type: String, default: 'l' },
  variant: { type: String, default: null },
  backgroundColor: { type: String, default: 'color-primary-tint-20' }
})

// Transform data
const shapedContent = computed(() => ({
  title: props.content.title,
  description: props.content.description || 'No description'
}))

// Auto-detect variant from data
const computedVariant = computed(() =>
  props.variant || (props.content.featured ? 'featured' : 'default')
)

// Custom CSS variables if needed
const customVars = computed(() => ({
  '--_ccm-card-border-color': 'var(--color-accent)'
}))
</script>
```

### Content Component Template (Tier 3)

**File:** `src/components/content/{componentName}.vue`

```vue
<template>
  <section>
    <div class="stack" style="--stack-gap: var(--space-l)">
      <ccmHero :content="heroContent" size="m" />

      <div class="cluster">
        <ccmButton label="Action 1" variant="primary" />
        <ccmButton label="Action 2" variant="secondary" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' }
})

const heroContent = computed(() => ({
  title: props.title,
  tagline: props.description
}))
</script>
```

## Step 4: Implement Features

Build component following standards. Reference templates above and resources below.

**Key principles:**
- Use design tokens, never hardcode
- CSS variable pattern: `--_ccm-{component}-{property}`
- Style binding via `:style="cssVars"`
- Semantic tokens over primitives
- Accessibility from start
- Production-ready defaults

**For reference implementations:**
- Extract patterns, don't copy code
- Map their tokens to our system
- Reconstruct within our standards
- Document significant adaptations

## Step 5: Self-Check Validation

Quick checklist before marking done.

### DS Components - 10 Standards Checklist

- [ ] **CSS Variable Naming**: `--_ccm-{component}-{property}` pattern used
- [ ] **Style Binding**: `:style="cssVars"` for props, attributes for variants
- [ ] **inheritAttrs**: `import.meta.env.PROD ? false : true`
- [ ] **Scoped Styles**: `<style scoped>` with `.ccm-{name}` root class
- [ ] **Accessibility**: ARIA with fallbacks, computed aria-label
- [ ] **Prop Organization**: Grouped by category with comments
- [ ] **Prop Validation**: All defined props are used
- [ ] **Default Values**: Production-ready, no placeholders/TODOs
- [ ] **Graceful Degradation**: Slot fallbacks are functional
- [ ] **Slot Naming**: Positional (#top, #bottom) not semantic

### Wrapper Components - 6 Checks

- [ ] Location: `src/components/` root
- [ ] Wraps exactly one DS component
- [ ] Explicit prop forwarding (no `v-bind="$attrs"`)
- [ ] Data transformation in computed properties
- [ ] Uses composables for reusable logic
- [ ] Minimal custom CSS (accents only)

### Content Components - 4 Checks

- [ ] Location: `src/components/content/`
- [ ] Composes multiple components
- [ ] Light orchestration logic only
- [ ] Uses CUBE CSS utilities

## Available Resources

### Existing DS Components (13)
ccmButton, ccmCard, ccmChip, ccmFormField, ccmToggleButton, ccmMenu, ccmMenuItem, ccmMenuButton, ccmSection, ccmHero, ccmTopbar, ccmFooter, ccmByLine

### Composables
- `useSlugify()` - URL slug generation
- `useTruncate()` - Text truncation
- `useContentStream()` - Fetch multiple items
- `useContentItem()` - Fetch single item

### CUBE CSS Utilities
- `.stack` - Vertical spacing
- `.cluster` - Horizontal wrapping
- Spacing: `.padding-block:*`, `.margin-block:*`
- Colors: `.color:*`, `.background-color:*`
- Typography: `.font-size:*`, `.font-weight:*`

### Design Tokens
- Colors: `--color-primary`, `--color-success`, etc.
- Spacing: `--space-3xs` to `--space-3xl`
- Typography: `--size--2` to `--size-5`
- Border radius: `--border-radius-s` to `--border-radius-full`

**Token policy**: Use existing tokens first. If new tokens absolutely needed, document justification.

## Composition Pattern

For one-off customizations (not reusable patterns):

```vue
<template>
  <ccmCard :style="cardStyles">
    <ccmButton :style="buttonStyles">Submit</ccmButton>
  </ccmCard>
</template>

<script setup>
const cardStyles = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': '0'
}

const buttonStyles = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)'
}
</script>
```

**When to use:**
- Fewer than 5-6 variable overrides per component
- Context-specific customizations
- Not a reusable pattern

## Next Steps After Building

1. **User reviews component** - Test in context, check functionality
2. **Run validating-components skill** (optional) - Get detailed compliance audit
3. **Run documenting-components skill** (optional) - Create docs and demo page
4. **Iterate if needed** - Make adjustments based on feedback

## Important Notes

- This skill creates working components, not specifications
- Specs can be documented later if needed for complex components
- Focus on getting to working code quickly
- Standards compliance enforced from start, not bolted on later
- Validation is available but not mandatory for every component
- Documentation is separate step after component works

## Reference Files

Read these if you need detailed guidance:

- [Component Standards](src/content/docs/guidelines/component-standards.md) - All 10 standards explained
- [Component Design Decisions](src/content/docs/guidelines/component-design-decisions.md) - Architecture rationale
- [General Implementation Guidelines](src/content/docs/guidelines/general-implementation-guidelines.md) - Overall approach

## Success Criteria

**You're done when:**
- [ ] Component file created at correct location
- [ ] Quick self-check passed (all applicable boxes checked)
- [ ] Component implements requested features
- [ ] No hardcoded values, uses tokens
- [ ] Accessibility considered
- [ ] Production-ready defaults set

User can then test, validate with validating-components skill, and document with documenting-components skill.
