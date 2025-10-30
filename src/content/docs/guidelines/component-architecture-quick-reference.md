---
title: Component Architecture Quick Reference
description: Fast lookup guide for component development decisions.
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Component Architecture Quick Reference
  tagline: Fast lookup guide for component development decisions
---

# Component Architecture - Quick Reference

Fast lookup guide for component development decisions.

---

## Directory Structure

```
src/components/
├── ds/                      # Design System (base components)
│   ├── ccmButton.vue
│   ├── ccmCard.vue
│   └── ccmHero.vue
│
├── projectCard.vue          # Project wrappers (in root)
├── testimonialCard.vue
└── authorByline.vue
│
└── content/                 # Content orchestration
    ├── ctaSignup.vue
    └── proseSection.vue
```

---

## When to Create a Wrapper

### ✅ Create Wrapper If:

1. **Custom CSS Variables**: Need to override `--_ccm-*` variables
2. **Data Structure Differs**: API data ≠ DS content object
3. **Custom Slot Content**: Consistent custom markup needed
4. **Business Logic**: Auto-detect variants, complex computeds
5. **Reused Multiple Times**: Same pattern across pages

### ❌ Use DS Directly If:

1. **Simple Props**: Only changing size/variant/color
2. **Content Conditionals**: DS handles missing data
3. **One-Off**: Custom styling only needed once
4. **No Transformation**: Data already matches content object

---

## Decision Flowchart

```
Need to use a DS component?
    ↓
    ├─ Customize --_ccm-* CSS variables? → YES: WRAPPER
    ├─ Data structure differs? → YES: WRAPPER
    ├─ Custom slot content needed? → YES: WRAPPER
    ├─ Reused across pages? → YES: WRAPPER
    └─ Otherwise → USE DS DIRECTLY
```

---

## Component Patterns

### DS Component (Tier 1)

**Location:** `src/components/ds/`
**Purpose:** Pure presentation
**Example:** `ccmCard.vue`

```vue
<template>
  <div class="ccm-card" :style="cssVars">
    <slot name="image">
      <img v-if="content.image" :src="content.image" />
    </slot>
    <slot>
      <h3>{{ content.title }}</h3>
    </slot>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  content: { type: Object, default: () => ({}) },
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' }
})

const cssVars = computed(() => ({
  '--_ccm-card-padding': `var(--space-${props.size})`
}))
</script>
```

---

### Project Wrapper (Tier 2)

**Location:** `src/components/` (root)
**Purpose:** Transform data + add business logic
**Example:** `projectCard.vue`

```vue
<template>
  <ccmCard
    :size="size"
    :variant="computedVariant"
    :style="projectVars"
  >
    <template #image>
      <div class="project-thumbnail">
        <img :src="content.thumbnail" />
        <span v-if="content.featured">Featured</span>
      </div>
    </template>
  </ccmCard>
</template>

<script setup lang="ts">
import ccmCard from '~/components/ds/ccmCard.vue'

interface ProjectData {
  title: string
  thumbnail?: string
  featured?: boolean
}

const props = defineProps({
  content: { type: Object as PropType<ProjectData>, required: true },
  size: { type: String, default: 'l' },
  variant: { type: String, default: null }
})

// Business logic: auto-detect variant
const computedVariant = computed(() =>
  props.variant || (props.content.featured ? 'featured' : 'default')
)

// Custom CSS variable manipulation
const projectVars = computed(() => ({
  '--_ccm-card-border-color': props.content.featured
    ? 'var(--color-accent)'
    : 'var(--color-primary)'
}))
</script>
```

**Key Points:**
- ✅ Explicitly forward design props (size, variant, backgroundColor)
- ✅ Transform project data in computed properties
- ✅ Override CSS variables via `:style`
- ✅ Override slots when needed
- ❌ Don't use `v-bind="$attrs"` (won't work with inheritAttrs: false)

---

### Content Component (Tier 3)

**Location:** `src/components/content/`
**Purpose:** Orchestrate multiple components
**Example:** `ctaSignup.vue`

```vue
<template>
  <section>
    <ccmHero :content="heroContent" size="m" />
    <form>
      <input type="email" v-model="email" />
      <ccmButton label="Sign Up" :disabled="!isValid" />
    </form>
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

const email = ref('')
const isValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))
</script>
```

---

## The Slot>Prop Pattern

DS components accept **both props and slots**. Slots take priority.

### Simple Content

```vue
<!-- Option 1: Prop -->
<ccmButton label="Click Me" />

<!-- Option 2: Slot (priority) -->
<ccmButton>
  <Icon name="star" /> Click Me
</ccmButton>
```

### Named Slots

```vue
<!-- Props only -->
<ccmCard :content="{ title: 'Hello', image: '/pic.jpg' }" />

<!-- Override specific slot -->
<ccmCard :content="{ title: 'Hello' }">
  <template #image>
    <video src="/video.mp4" />
  </template>
</ccmCard>

<!-- Full slot control -->
<ccmCard>
  <template #image><CustomImage /></template>
  <template #default><h3>Title</h3></template>
  <template #action><ccmButton /></template>
</ccmCard>
```

---

## inheritAttrs: false Strategy

### The Problem

DS components use `inheritAttrs: false` in production. This means:
- ❌ `v-bind="$attrs"` won't work in wrappers
- ❌ Props won't automatically pass through

### The Solution

**Explicit prop forwarding:**

```vue
<!-- ❌ DON'T -->
<template>
  <ccmCard v-bind="$attrs" />
</template>

<!-- ✅ DO -->
<template>
  <ccmCard :size="size" :variant="variant" />
</template>

<script setup lang="ts">
const props = defineProps({
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' }
})
</script>
```

---

## Data Massage Rules

### ✅ Acceptable in Components

- Simple string manipulation (assemble YouTube URL from ID)
- Fallback with composables (slugify, truncate)
- Format transformations (dates, text truncation)

### ❌ Belongs Elsewhere

- Complex API data transformation → **Project wrapper or composable**
- Multi-step data processing → **Page or composable**
- External API calls → **Page or server route**

---

## Testing by Tier

| Tier | Test Focus | Example |
|------|-----------|---------|
| **DS** | Rendering, props, accessibility | Test cssVars binding, slot rendering |
| **Project Wrapper** | Data transformation, computeds | Test shapedContent output |
| **Content** | Integration, composition | Test component orchestration |

---

## Examples

### Use DS Directly

```vue
<!-- Simple button - no wrapper needed -->
<ccmButton label="Learn More" size="xl" variant="primary" />

<!-- Hero with matching data - no wrapper needed -->
<ccmHero
  :content="{ brow: 'Welcome', title: 'Hello', tagline: 'Subtitle' }"
  size="xl"
/>
```

### Use Wrapper

```vue
<!-- Project card - complex transformation, custom CSS vars -->
<projectCard :content="projectData" size="l" />

<!-- Testimonial card - auto-variant, custom avatar -->
<testimonialCard :content="testimonial" />
```

---

## Content Component Extension

Content components **can be wrapped** like DS components:

```
src/components/content/
├── ctaSignup.vue             # Base content component
└── ctaSignupNewsletter.vue   # Wrapper with custom logic
```

**When to move to `ds/`:**
- Pattern becomes reusable across projects
- Needs to be wrapped by project-specific variants
- Defines a visual design pattern (not just content)

---

## Quick Checklist

### Creating a DS Component
- [ ] Use `inheritAttrs: import.meta.env.PROD ? false : true`
- [ ] Implement slot>prop pattern
- [ ] CSS variables with `--_ccm-{component}-{property}`
- [ ] Props organized by category (Structural, Content, Visual, A11y, Behavior)
- [ ] ARIA attributes with fallbacks
- [ ] Scoped styles with root `.ccm-{name}` class
 - [ ] All 10 Component Standards met

### Creating a Project Wrapper
- [ ] Lives in `src/components/` root
- [ ] Wraps exactly one DS component
- [ ] Explicitly forwards design props
- [ ] Uses composables for reusable logic
- [ ] Minimal custom CSS (accents only)
- [ ] TypeScript interface for project data
- [ ] Comment explaining when to use vs DS directly

### Creating a Content Component
- [ ] Lives in `src/components/content/`
- [ ] Composes multiple components
- [ ] Light orchestration logic only
- [ ] Delegates transformation to wrappers/composables
- [ ] No complex business logic

---

## Component Composition & Reuse

### Principle: Build With, Not From Scratch

Before creating a new component, explore **composing existing components** with CSS variable manipulation.

### Pattern

```vue
<template>
  <ccmCard :style="customCardStyles">
    <ccmButton :style="customButtonStyles">
      Submit
    </ccmButton>
  </ccmCard>
</template>

<script setup>
const customCardStyles = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': '0'
}

const customButtonStyles = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)'
}
</script>
```

### When to Compose vs Create

**✅ Compose when:**
- Desired functionality is 80%+ achievable with existing components
- Only visual/spacing tweaks needed (fewer than 5-6 variable overrides)
- Customizations are context-specific (not reusable)

**🔨 Create new component when:**
- No existing component provides base functionality
- Pattern will be reused across multiple contexts
- Complex business logic or state management required

### Guidelines

**✅ DO:**
- Use internal variables for fine-tuning visual presentation
- Document why customizations are needed
- Prefer existing component props when available

**❌ DON'T:**
- Override every CSS variable (defeats encapsulation)
- Use when a prop exists for the same purpose
- Create brittle dependencies on internal variable names

### Common Internal Variables

```css
/* Discover with: grep -r "--_ccm-button" src/components/ds/ccmButton.vue */
--_ccm-{component}-padding[-block|-inline]
--_ccm-{component}-background-color
--_ccm-{component}-color
--_ccm-{component}-border-radius
--_ccm-{component}-border[-width|-color|-style]
--_ccm-{component}-gap
--_ccm-{component}-font-size
```

### Progressive Enhancement

```vue
<!-- Start simple -->
<ccmCard :content="content" />

<!-- Add minimal customization as needed -->
<ccmCard
  :content="content"
  :style="{ '--_ccm-card-padding': 'var(--space-xl)' }"
/>

<!-- Extract computed styles when pattern emerges -->
<ccmCard :content="content" :style="computedStyles" />

<!-- Extract to wrapper when pattern stabilizes -->
<projectCard :content="content" />
```

**See:** [Component Development Guide - Component Composition & Reuse](./component-development-guide.md#component-composition--reuse) for detailed patterns

---

## Related Documentation

- [Component Development Guide](./component-development-guide.md) - Full comprehensive guide
- [Component Standards](./component-standards.md) - 10 required standards for DS components
- [Component Design Decisions](./component-design-decisions.md) - Architecture rationale

---

**Last Updated:** 2025-10-24
**Version:** 1.1
