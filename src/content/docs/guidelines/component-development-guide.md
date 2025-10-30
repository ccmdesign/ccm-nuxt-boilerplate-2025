---
title: Component Development Guide
description: Comprehensive guidelines for creating and maintaining components in the ccm-nuxt-boilerplate design system.
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Component Development Guide
  tagline: Comprehensive guidelines for creating and maintaining components
---

# Component Development Guide

Comprehensive guidelines for creating and maintaining components in the ccm-nuxt-boilerplate design system.

---

## Table of Contents

1. [Component Architecture Overview](#component-architecture-overview)
2. [Directory Structure](#directory-structure)
3. [When to Create Wrappers vs Use DS Directly](#when-to-create-wrappers-vs-use-ds-directly)
4. [The Slot>Prop Pattern](#the-slotprop-pattern)
5. [Core Development Principles](#core-development-principles)
6. [Design System Components (Tier 1)](#design-system-components-tier-1)
7. [Project Components (Tier 2)](#project-components-tier-2)
8. [Content Components (Tier 3)](#content-components-tier-3)
9. [Working with inheritAttrs: false](#working-with-inheritattrs-false)
10. [Data Validation & Fallback Strategy](#data-validation--fallback-strategy)
11. [TypeScript Patterns](#typescript-patterns)
12. [Testing Guidelines](#testing-guidelines)
13. [Decision Trees](#decision-trees)

---

## Component Architecture Overview

Our component system follows a **layered architecture** that separates presentation, business logic, and content orchestration:

```
┌─────────────────────────────────────────────────────────────┐
│  Pages (Orchestration Layer)                                │
│  - Query content                                             │
│  - Route logic                                               │
│  - Compose domain/content components                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Tier 3: Content Components (src/components/content/)       │
│  - Content structure                                         │
│  - Multi-component orchestration                             │
│  - Examples: ctaSignup, proseSection                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Tier 2: Project Components (src/components/)               │
│  - Business logic wrappers                                   │
│  - Data shaping & transformation                             │
│  - Examples: projectCard, testimonialCard, authorByline      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Tier 1: Design System (src/components/ds/)                 │
│  - Pure presentation (HTML/CSS)                              │
│  - Minimal logic                                             │
│  - Examples: ccmCard, ccmButton, ccmHero                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  Composables (src/composables/)                             │
│  - Reusable data transformation logic                        │
│  - Examples: useSlugify, useTruncate, useProjectData         │
└─────────────────────────────────────────────────────────────┘
```

### Key Principle: Two-Layer Component Design

Every component operates with two distinct layers:

**Primary Layer (Display):**
- HTML structure
- CSS variables & styling
- CUBE CSS methodology
- Minimal conditional rendering

**Secondary Layer (Function):**
- Data shaping & validation
- Computed properties
- Composable integration
- Fallback logic

---

## Directory Structure

### Actual Component Organization

```
src/components/
├── ds/                      # Tier 1: Design System (base components)
│   ├── ccmButton.vue        # Button component
│   ├── ccmCard.vue          # Card component
│   ├── ccmHero.vue          # Hero component
│   ├── ccmByLine.vue        # Byline component
│   └── ccmSection.vue       # Section component
│
├── projectCard.vue          # Tier 2: Project-specific wrapper for ccmCard
├── testimonialCard.vue      # Tier 2: Project-specific wrapper for ccmCard
├── authorByline.vue         # Tier 2: Project-specific wrapper for ccmByLine
│
└── content/                 # Tier 3: Content orchestration components
    ├── ctaSignup.vue        # CTA section (can be wrapped if needed)
    ├── proseSection.vue     # Prose content section
    ├── tldrSection.vue      # TLDR summary section
    └── Callout.vue          # Callout/alert component
```

### Key Principles

1. **DS components** (`ds/`) are the foundation - they can be wrapped but never modified directly
2. **Project wrappers** (components root) wrap DS components when customization is needed beyond simple props
3. **Content components** (`content/`) can also be wrapped following the same pattern
4. **Not all DS components need wrappers** - only create wrappers when necessary (see "When to Create Wrappers")

### Content Component Extension Pattern

Content components can be extended using the same wrapper pattern:

```
src/components/
├── ds/
│   └── (future: if content components become reusable patterns)
│
└── content/
    ├── ctaSignup.vue          # Base content component
    └── ctaSignupNewsletter.vue # Wrapper that extends ctaSignup
```

**When to move a content component to `ds/`:**
- When it becomes a reusable pattern across multiple projects
- When it needs to be wrapped by project-specific variants
- When it defines a visual design pattern (not just content structure)

### Tier Responsibilities

| Tier | Location | Responsibility | Logic Complexity | Example Components |
|------|----------|---------------|------------------|-------------------|
| **Tier 1 (DS)** | `ds/` | Pure presentation, HTML/CSS structure | Minimal (display logic only) | `ccmCard`, `ccmButton` |
| **Tier 2 (Project)** | Root `/` | Data shaping, business rules, project-specific behavior | Moderate (transformation logic) | `projectCard`, `testimonialCard` |
| **Tier 3 (Content)** | `content/` | Multi-component orchestration, content structure | Light (composition logic) | `ctaSignup`, `proseSection` |

---

## When to Create Wrappers vs Use DS Directly

**Critical decision point:** Not all DS components need wrappers. Create wrappers only when necessary.

### ✅ Create a Wrapper Component When:

1. **Custom CSS Variable Manipulation**
   - You need to override internal CSS variables (e.g., `--_ccm-card-border-color`)
   - You need to set component-specific defaults different from DS defaults
   - Example: Featured projects need custom border styling

2. **Object Structure Transformation**
   - Domain data structure differs significantly from DS content object
   - You need to combine multiple data fields into one content prop
   - Example: Project API returns `image_url` but ccmCard expects `image`

3. **Custom Slot Content**
   - You need to inject custom markup consistently
   - The customization is complex and reusable
   - Example: Project cards always need tech stack badges and featured indicators

4. **Domain-Specific Business Logic**
   - Auto-detect variants based on data (e.g., `featured` flag → `variant="featured"`)
   - Complex computed properties specific to domain
   - Example: Testimonials need author verification badges

5. **Reusable Across Multiple Pages**
   - The same data structure appears in multiple places
   - Ensures consistency in how domain data is displayed
   - Example: Project cards shown on homepage, portfolio page, and blog

### ❌ Use DS Component Directly When:

1. **Simple Token Changes**
   - Only changing `size`, `variant`, `backgroundColor` props
   - No custom CSS variables needed
   - Example: `<ccmButton size="xl" variant="primary" />`

2. **Content Conditionals**
   - DS component already handles missing content gracefully
   - Simple v-if logic for optional fields
   - Example: ccmCard handles missing `image` automatically

3. **One-Off Usage**
   - Custom styling needed only once in a single location
   - Not reusable across pages
   - Better to use inline styles or page-specific CSS

4. **No Data Transformation**
   - Data structure already matches content object
   - No complex computed properties needed
   - Example: Markdown frontmatter maps directly to ccmHero props

### Decision Flowchart

```
Need to use a DS component?
    ↓
    ├─ Do you need to customize --_ccm-* CSS variables?
    │   ↓ YES → CREATE WRAPPER
    │   ↓ NO  → Continue
    │
    ├─ Does your data structure differ from content object?
    │   ↓ YES → CREATE WRAPPER
    │   ↓ NO  → Continue
    │
    ├─ Do you need consistent custom slot content?
    │   ↓ YES → CREATE WRAPPER
    │   ↓ NO  → Continue
    │
    ├─ Will this pattern be reused across multiple pages?
    │   ↓ YES → CREATE WRAPPER
    │   ↓ NO  → Continue
    │
    └─ USE DS COMPONENT DIRECTLY
```

### Examples

**✅ Wrapper Needed:** projectCard
```vue
<!-- Custom CSS vars, data transformation, slot customization -->
<projectCard :content="project" size="l" />
```

**❌ Wrapper Not Needed:** Simple button
```vue
<!-- Just prop changes, use DS directly -->
<ccmButton
  label="Learn More"
  size="xl"
  variant="primary"
  color="accent"
/>
```

**✅ Wrapper Needed:** testimonialCard
```vue
<!-- Auto-detect variant from verified status, custom avatar treatment -->
<testimonialCard :content="testimonial" />
```

**❌ Wrapper Not Needed:** Hero with content object
```vue
<!-- Data already matches, no customization needed -->
<ccmHero
  :content="{ brow: 'Welcome', title: 'Hello', tagline: 'Subtitle' }"
  size="xl"
/>
```

---

## The Slot>Prop Pattern

DS components use the **slot>prop pattern** to provide maximum flexibility while maintaining simple prop-based APIs.

### How It Works

Components provide **both props and slots** for content. When both are provided, **slot content takes priority**.

### Pattern in DS Components

**ccmButton:**
```vue
<template>
  <button class="ccm-button">
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup>
const props = defineProps({
  label: { type: String, default: '' }
})
</script>
```

**Usage options:**
```vue
<!-- Option 1: Use prop -->
<ccmButton label="Click Me" />

<!-- Option 2: Use slot (takes priority) -->
<ccmButton>
  <Icon name="star" /> Click Me
</ccmButton>

<!-- Slot overrides prop -->
<ccmButton label="Ignored">
  This text appears, not "Ignored"
</ccmButton>
```

### Named Slots with Props

**ccmCard:**
```vue
<template>
  <div class="ccm-card">
    <slot name="image">
      <img v-if="content.image" :src="content.image" :alt="content.title" />
    </slot>

    <slot>
      <h3 v-if="content.title">{{ content.title }}</h3>
      <p v-if="content.description">{{ content.description }}</p>
    </slot>

    <slot name="action">
      {{ content.action }}
    </slot>
  </div>
</template>
```

**Usage options:**
```vue
<!-- Option 1: Props only -->
<ccmCard :content="{ title: 'Hello', image: '/pic.jpg', action: 'Read more' }" />

<!-- Option 2: Override specific slots -->
<ccmCard :content="{ title: 'Hello', description: 'World' }">
  <template #image>
    <video src="/video.mp4" />
  </template>
  <!-- Default slot uses content prop -->
</ccmCard>

<!-- Option 3: Full slot control -->
<ccmCard>
  <template #image>
    <CustomThumbnail />
  </template>

  <template #default>
    <h3>Custom Title</h3>
    <CustomContent />
  </template>

  <template #action>
    <ccmButton label="Custom Action" />
  </template>
</ccmCard>
```

### Slot>Prop in ccmHero

```vue
<template>
  <header class="ccm-hero">
    <slot name="top">
      <ccm-topbar />
    </slot>

    <slot>
      <hgroup>
        <span v-if="brow">{{ brow }}</span>
        <h1 v-if="title">{{ title }}</h1>
        <p v-if="tagline">{{ tagline }}</p>
      </hgroup>
    </slot>

    <slot name="bottom" />
  </header>
</template>
```

**Usage:**
```vue
<!-- Props for simple usage -->
<ccmHero
  brow="Welcome"
  title="Hello World"
  tagline="A subtitle"
/>

<!-- Slots for custom content -->
<ccmHero>
  <template #default>
    <div class="custom-hero-content">
      <AnimatedTitle>Hello</AnimatedTitle>
      <CustomSubtitle />
    </div>
  </template>

  <template #bottom>
    <ccmButton label="Get Started" />
  </template>
</ccmHero>
```

### Benefits of Slot>Prop Pattern

1. **Beginner-friendly**: Simple prop API for common use cases
2. **Flexible**: Slots enable advanced customization
3. **Progressive enhancement**: Start with props, use slots when needed
4. **Type-safe**: Props provide IDE autocomplete
5. **Graceful degradation**: Slot fallbacks to props if not provided

### Guidelines for Implementing Slot>Prop

When creating DS components:

1. **Always provide prop fallbacks** in slot content
2. **Use v-if conditionals** to handle missing props gracefully
3. **Named slots** for distinct content areas (image, action, header, footer)
4. **Default slot** for primary content
5. **Document both patterns** in component comments

---

## Core Development Principles

### 1. Markup is for Presentation

**Rule:** Component templates should focus on HTML structure and minimal conditional rendering.

**Rationale:** Keep templates clean and readable. Complex logic belongs in `<script setup>`.

**Anti-pattern:**
```vue
<template>
  <div :class="size === 'large' ? 'card--lg' : size === 'medium' ? 'card--md' : 'card--sm'">
    <h2>{{ title || 'Untitled' }}</h2>
    <p>{{ description ? description.substring(0, 120) + '...' : 'No description' }}</p>
  </div>
</template>
```

**Correct pattern:**
```vue
<template>
  <div class="ccm-card" :style="cssVars">
    <h2>{{ displayTitle }}</h2>
    <p>{{ displayDescription }}</p>
  </div>
</template>

<script setup>
const displayTitle = computed(() => props.title || 'Untitled')
const displayDescription = computed(() =>
  props.description ? useTruncate(props.description, 120) : 'No description'
)
</script>
```

---

### 2. Avoid Logic in Templates

**Rule:** Use computed properties instead of inline ternary expressions or complex conditionals.

**Rationale:**
- Improves readability
- Enables testing
- Centralizes logic
- Easier debugging

**Examples:**

❌ **Don't:**
```vue
<button :disabled="loading || disabled || !isValid">
  {{ loading ? 'Loading...' : buttonText }}
</button>
```

✅ **Do:**
```vue
<template>
  <button :disabled="isButtonDisabled">
    {{ buttonLabel }}
  </button>
</template>

<script setup>
const isButtonDisabled = computed(() =>
  props.loading || props.disabled || !isValid.value
)

const buttonLabel = computed(() =>
  props.loading ? 'Loading...' : props.buttonText
)
</script>
```

---

### 3. Computed Properties Over Ternaries

**Rule:** Always prefer computed properties for conditional logic, even for simple cases.

**Benefits:**
- Named semantics (self-documenting)
- Testable in isolation
- Reusable across template
- Performance optimization (Vue caching)

**Pattern:**
```vue
<script setup>
// Simple boolean
const shouldShowImage = computed(() => !!props.image)

// Conditional value
const displaySize = computed(() => props.size || 'm')

// Complex conditional
const cardVariant = computed(() => {
  if (props.featured) return 'featured'
  if (props.minimal) return 'minimal'
  return 'default'
})
</script>

<template>
  <div :variant="cardVariant">
    <img v-if="shouldShowImage" :src="props.image" />
  </div>
</template>
```

---

### 4. Abstract Generic Logic to Composables

**Rule:** Reusable logic should live in composables, not duplicated across components.

**When to create a composable:**
- Logic is used by 2+ components
- Logic is domain-agnostic (slugify, truncate, formatDate)
- Logic is testable independently
- Logic doesn't depend on component-specific state

**Examples of composable-worthy logic:**

| Logic | Composable | Usage |
|-------|-----------|-------|
| URL slugification | `useSlugify()` | Generate IDs, URLs from titles |
| Text truncation | `useTruncate()` | Limit character count with ellipsis |
| Date formatting | `useFormatDate()` | Format timestamps consistently |
| Image URL transformation | `useImageUrl()` | CDN paths, fallbacks, placeholders |

**Composable pattern:**
```ts
// src/composables/useTruncate.ts
export const useTruncate = (text: string, maxLength: number = 120): string => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength).trimEnd() + '...'
}
```

**Component usage:**
```vue
<script setup>
import { useTruncate } from '~/composables/useTruncate'

const displayExcerpt = computed(() =>
  useTruncate(props.description, 150)
)
</script>
```

---

### 5. Single Content Object Pattern

**Rule:** Components should receive a **single data object** for content-related data, separate from styling/behavior props.

**Pattern:**
```vue
<script setup>
const props = defineProps({
  // Content object (single source of truth for data)
  content: {
    type: Object as PropType<ArticleContent>,
    required: true
  },

  // Styling props (separate)
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },

  // Behavior props (separate)
  loading: { type: Boolean, default: false }
})
</script>

<template>
  <ccmCard
    :content="content"
    :size="size"
    :variant="variant"
  />
</template>
```

**Rationale:**
- Clear contract: content vs configuration
- Easier data transformation (shape one object)
- Type safety (single interface)
- Reduces prop drilling

**Content object structure:**
```ts
interface ArticleContent {
  title: string
  description?: string
  image?: string
  author?: Author
  publishedAt?: string
}
```

---

### 6. Leverage Composition Utilities (CUBE CSS)

**Rule:** Use existing layout utilities (Every Layout) before writing custom CSS.

**Available utilities:**
- **Stack**: Vertical spacing between elements
- **Cluster**: Horizontal/wrapped groups
- **Sidebar**: Asymmetric two-column layout
- **Switcher**: Responsive column switching
- **Cover**: Vertically centered content with header/footer
- **Grid**: Auto-responsive grid
- **Frame**: Aspect ratio containers

**Example:**
```vue
<template>
  <div class="stack" style="--stack-gap: var(--space-m)">
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <div class="cluster" style="--cluster-gap: var(--space-s)">
      <button>Action 1</button>
      <button>Action 2</button>
    </div>
  </div>
</template>
```

**When to write custom CSS:**
- Component-specific styling (colors, borders, typography)
- Variant-specific layouts
- Visual design that doesn't fit composition patterns

---

### 7. Utility Classes are Exceptions, Not Defaults

**Rule:** Utility classes are for **edge cases**, not Tailwind-style composition.

**CUBE CSS utility philosophy:**
- Utilities handle exceptions to the flow
- Use sparingly for one-off tweaks
- Not for building layouts or component styles

**Anti-pattern (Tailwind-style):**
```vue
<div class="flex gap-4 p-6 rounded-lg bg-primary text-white">
```

**Correct pattern (CUBE CSS):**
```vue
<!-- Use component classes with CSS variables -->
<div class="ccm-card" :style="cssVars">
  <!-- Exception: utility for one-off adjustment -->
  <img class="flow-exception" src="..." />
</div>
```

**When utilities are appropriate:**
- Breaking out of flow (`flow-exception`)
- One-off spacing adjustments
- Visibility toggles (`visually-hidden`)
- Print styles

---

### 8. Minimize Data Massaging in Components

**Rule:** Components should receive **pre-shaped data** ready for display. Data transformation should happen upstream (parent, composable) or in domain components.

**Acceptable in-component data massage:**
- Simple string manipulation (assembling URLs from IDs)
- Fallback values using composables
- Format transformations (dates, truncation)
- Validation with graceful degradation

**Examples of acceptable massage:**

✅ **Simple URL assembly:**
```vue
<script setup>
const youtubeUrl = computed(() =>
  `https://www.youtube.com/watch?v=${props.content.videoId}`
)
</script>
```

✅ **Slugify fallback:**
```vue
<script setup>
import { useSlugify } from '~/composables/useSlugify'

const ctaId = computed(() =>
  props.id || slugify(props.title) || 'card-action'
)
</script>
```

✅ **Truncation:**
```vue
<script setup>
const excerpt = computed(() =>
  useTruncate(props.content.description, 120)
)
</script>
```

❌ **Complex transformation (should be in parent/project wrapper):**
```vue
<script setup>
// DON'T: This belongs in a project wrapper component or composable
const processedData = computed(() => {
  const data = props.rawApiResponse
  return {
    title: data.fields.title.value,
    author: data.relationships.author.data.attributes.name,
    categories: data.included
      .filter(i => i.type === 'category')
      .map(c => c.attributes.slug),
    formattedDate: new Date(data.fields.published).toLocaleDateString()
  }
})
</script>
```

**Where complex transformations belong:**
- **Project wrapper components** (Tier 2): Shape API data into component content structure
- **Composables**: Reusable transformation logic
- **Pages**: Orchestration-level data fetching and shaping

---

## Component Composition & Reuse

### Philosophy: Build With, Not From Scratch

**Core Principle:** Before creating a new component, explore composing existing components with strategic customization.

The design system's CSS variable architecture enables a powerful composition strategy: you can fine-tune child components by manipulating their internal variables (`--_ccm-*`) from parent components without creating wrapper components for every use case.

### When to Compose vs Create

**✅ Compose existing components when:**
- The desired functionality is 80%+ achievable with existing components
- Only visual/spacing tweaks are needed
- The composition creates a meaningful higher-level pattern
- The customizations are context-specific (not reusable)

**🔨 Create new component when:**
- No existing component provides the base functionality
- The pattern will be reused across multiple contexts
- Business logic or complex state management is required
- The composition would be overly complex or fragile

### Composition Pattern: CSS Variable Manipulation

**Pattern:**
```vue
<template>
  <section class="feature-callout">
    <ccmCard :style="cardStyles">
      <template #top>
        <ccmIcon :style="iconStyles" name="star" />
      </template>

      <h3>{{ title }}</h3>
      <p>{{ description }}</p>

      <template #bottom>
        <ccmButton :style="buttonStyles" variant="primary">
          {{ ctaText }}
        </ccmButton>
      </template>
    </ccmCard>
  </section>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  ctaText: { type: String, default: 'Learn More' }
})

// Customize child components via internal CSS variables
const cardStyles = {
  '--_ccm-card-padding': 'var(--space-2xl)',
  '--_ccm-card-border-radius': 'var(--border-radius-xl)',
  '--_ccm-card-background-color': 'var(--surface-emphasis)'
}

const iconStyles = {
  '--_ccm-icon-size': 'var(--space-2xl)',
  '--_ccm-icon-color': 'var(--color-accent)'
}

const buttonStyles = {
  '--_ccm-button-padding-inline': 'var(--space-xl)',
  '--_ccm-button-font-weight': 'var(--font-weight-bold)'
}
</script>
```

**Why this works:**
- ✅ No wrapper components needed for one-off compositions
- ✅ Leverages existing, tested components
- ✅ Maintains consistency with design system
- ✅ Easy to adjust and iterate
- ✅ Clear and explicit customization

### Guidelines for Variable Manipulation

**✅ DO:**
- Use internal variables for fine-tuning visual presentation
- Keep customizations relevant to the specific context
- Document why customizations are needed (comment in code)
- Prefer existing component props when available
- Test across different viewports/themes

**❌ DON'T:**
- Override every single CSS variable (defeats encapsulation)
- Use when a prop exists for the same purpose (e.g., don't override `--_ccm-button-padding-block` when `size` prop exists)
- Create brittle dependencies on internal variable names
- Use as a hack to work around missing features (create a proper component instead)

### Examples

#### Example 1: Composing a Hero Section

**Context:** Landing page hero with custom spacing and emphasis

```vue
<template>
  <section class="landing-hero">
    <ccmSection :style="sectionStyles">
      <ccmHero :style="heroStyles" size="2xl">
        <template #top>
          <ccm-topbar :style="topbarStyles" />
        </template>

        <hgroup>
          <h1>{{ title }}</h1>
          <p>{{ tagline }}</p>
        </hgroup>

        <template #bottom>
          <div class="cluster">
            <ccmButton
              :style="primaryButtonStyles"
              variant="primary"
              size="xl"
            >
              {{ primaryCta }}
            </ccmButton>
            <ccmButton
              :style="secondaryButtonStyles"
              variant="secondary"
              size="xl"
            >
              {{ secondaryCta }}
            </ccmButton>
          </div>
        </template>
      </ccmHero>
    </ccmSection>
  </section>
</template>

<script setup>
// Landing page needs extra vertical spacing
const sectionStyles = {
  '--_ccm-section-padding-block': 'var(--space-4xl)'
}

// Hero needs custom background treatment
const heroStyles = {
  '--_ccm-hero-background-color': 'var(--surface-brand)',
  '--_ccm-hero-color': 'var(--color-on-brand)'
}

// Topbar should blend into hero
const topbarStyles = {
  '--_ccm-topbar-background-color': 'transparent',
  '--_ccm-topbar-border-bottom': 'none'
}

// Primary CTA gets extra emphasis
const primaryButtonStyles = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)',
  '--_ccm-button-box-shadow': 'var(--shadow-lg)'
}

// Secondary CTA is more subtle
const secondaryButtonStyles = {
  '--_ccm-button-background-color': 'transparent',
  '--_ccm-button-border': '2px solid currentColor'
}
</script>
```

**Key decisions:**
- Composes 4 existing DS components (ccmSection, ccmHero, ccm-topbar, ccmButton)
- Each component is tweaked for landing page context
- No new components created for one-off usage
- All customizations are contextual and documented

#### Example 2: Composing a Feature Card Grid

**Context:** Product features section with custom card treatment

```vue
<template>
  <section class="features-section">
    <ccmSection :style="sectionStyles" variant="contained">
      <div class="stack" style="--stack-gap: var(--space-xl);">
        <hgroup>
          <h2>{{ heading }}</h2>
          <p>{{ subheading }}</p>
        </hgroup>

        <div class="grid" :style="gridStyles">
          <ccmCard
            v-for="feature in features"
            :key="feature.id"
            :style="featureCardStyles"
            :content="feature"
          >
            <template #image>
              <ccmIcon
                :style="iconStyles(feature.iconColor)"
                :name="feature.icon"
              />
            </template>
          </ccmCard>
        </div>
      </div>
    </ccmSection>
  </section>
</template>

<script setup>
const props = defineProps({
  heading: { type: String, required: true },
  subheading: { type: String, required: true },
  features: { type: Array, required: true }
})

// Section needs subtle background
const sectionStyles = {
  '--_ccm-section-background-color': 'var(--surface-subtle)'
}

// Grid should be responsive
const gridStyles = {
  '--grid-min': '280px',
  '--grid-gap': 'var(--space-l)'
}

// Feature cards get custom styling
const featureCardStyles = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': 'var(--border-radius-l)',
  '--_ccm-card-background-color': 'var(--surface-base)',
  '--_ccm-card-box-shadow': 'var(--shadow-md)'
}

// Icons are color-coded per feature
const iconStyles = (color) => ({
  '--_ccm-icon-size': 'var(--space-2xl)',
  '--_ccm-icon-color': `var(--${color})`
})
</script>
```

**Key decisions:**
- Uses layout utilities (stack, grid) + DS components
- Dynamic icon styling based on feature data
- Cards are customized but still leverage ccmCard's features
- Clean separation of concerns: data vs presentation

#### Example 3: When NOT to Compose

**Context:** Complex form with validation, state management, and custom interactions

```vue
<!-- ❌ DON'T: Over-compose for complex requirements -->
<template>
  <ccmCard :style="cardStyles">
    <!-- Trying to force ccmCard to be a form container -->
    <form @submit.prevent="handleSubmit">
      <!-- 20+ customization styles -->
      <!-- Complex validation logic -->
      <!-- State management -->
      <!-- Custom error displays -->
    </form>
  </ccmCard>
</template>

<!-- ✅ DO: Create a dedicated component -->
<template>
  <form class="complex-form" @submit.prevent="handleSubmit">
    <!-- Form-specific structure -->
    <!-- Can still compose ccmButton, ccmInput, etc. inside -->
  </form>
</template>
```

**When composition breaks down:**
- More than 5-6 CSS variable overrides needed
- Complex conditional logic based on component internals
- Fighting against the component's natural structure
- Would need to duplicate significant component logic

### Composition Checklist

Before composing with CSS variable manipulation:

- [ ] Have I checked if existing component props solve my need?
- [ ] Are the customizations contextually relevant (not universal)?
- [ ] Am I overriding fewer than 5-6 internal variables per component?
- [ ] Does the composition create a clear, understandable pattern?
- [ ] Have I documented why customizations are needed?
- [ ] Would this pattern be reused? (If yes, consider wrapper component)
- [ ] Am I respecting the component's intended structure?

### Discovering Internal Variables

**How to find available internal CSS variables:**

1. **Read the component source:**
   ```bash
   # Find all internal variables in a component
   grep -r "--_ccm-button" src/components/ds/ccmButton.vue
   ```

2. **Check component documentation:**
   - Each DS component doc should list available internal variables
   - See [Component Documentation Blueprint](./component-documentation-blueprint.md)

3. **Inspect in DevTools:**
   - Use browser DevTools to inspect computed CSS variables
   - Look for `--_ccm-*` variables in the Styles panel

4. **Common patterns across components:**
   - `--_ccm-{component}-padding[-block|-inline]`
   - `--_ccm-{component}-background-color`
   - `--_ccm-{component}-color`
   - `--_ccm-{component}-border-radius`
   - `--_ccm-{component}-border[-width|-color|-style]`
   - `--_ccm-{component}-gap`
   - `--_ccm-{component}-font-size`

### Progressive Enhancement Pattern

**Start simple, enhance as needed:**

```vue
<!-- Phase 1: Use DS components directly -->
<template>
  <ccmCard :content="content" />
</template>

<!-- Phase 2: Add minimal customization -->
<template>
  <ccmCard
    :content="content"
    :style="{ '--_ccm-card-padding': 'var(--space-xl)' }"
  />
</template>

<!-- Phase 3: Extract computed styles as pattern emerges -->
<script setup>
const cardStyles = computed(() => ({
  '--_ccm-card-padding': isLargeViewport.value ? 'var(--space-2xl)' : 'var(--space-xl)',
  '--_ccm-card-border-radius': props.variant === 'minimal' ? '0' : 'var(--border-radius-l)'
}))
</script>

<template>
  <ccmCard :content="content" :style="cardStyles" />
</template>

<!-- Phase 4: Extract to wrapper when pattern stabilizes -->
<!-- (See Project Components - Tier 2) -->
```

---

## Design System Components (Tier 1)

### Purpose
Pure presentational components that define the visual design system. These are the **foundation** of all other components.

### Characteristics
- ✅ Minimal logic (display-only)
- ✅ CSS variable-driven styling
- ✅ Props for visual configuration (size, variant, backgroundColor)
- ✅ `content` prop for data object
- ✅ Scoped styles with CUBE CSS methodology
- ✅ Accessibility built-in
- ❌ No business logic
- ❌ No data transformation (except simple fallbacks)
- ❌ No API calls or content queries

### Standard Props Pattern

All DS components should accept:

```vue
<script setup>
const props = defineProps({
  // Structural props
  is: { type: String, default: 'div' },
  to: { type: [String, Object], default: null },

  // Content object (single data source)
  content: {
    type: Object as PropType<ComponentContent>,
    default: () => ({})
  },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'transparent' },
  customColor: { type: String, default: null },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
</script>
```

### Example: ccmCard (DS Component)

```vue
<template>
  <component
    :is="componentTag"
    class="ccm-card"
    :to="content.to || to"
    :variant="variant"
    :style="cssVars"
    :aria-label="computedAriaLabel"
  >
    <slot name="image">
      <img v-if="content.image" :src="content.image" :alt="content.title" />
    </slot>

    <div class="ccm-card__text">
      <slot>
        <h3 v-if="content.title">{{ content.title }}</h3>
        <p v-if="content.description">{{ content.description }}</p>
      </slot>
    </div>

    <span v-if="content.action" class="ccm-card__action">
      {{ content.action }}
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

interface CardContent {
  title?: string
  description?: string
  image?: string
  action?: string
  to?: string
}

const props = defineProps({
  // Structural
  to: { type: String, default: null },

  // Content
  content: {
    type: Object as PropType<CardContent>,
    default: () => ({})
  },

  // Visual
  size: { type: String, default: 'l' },
  backgroundColor: { type: String, default: 'color-primary-tint-20' },
  variant: { type: String, default: 'default' },

  // Accessibility
  ariaLabel: { type: String, default: null }
})

const componentTag = computed(() => props.to ? 'nuxt-link' : 'div')

const cssVars = computed(() => ({
  '--_ccm-card-padding': `var(--space-${props.size})`,
  '--_ccm-card-background-color': `var(--${props.backgroundColor})`
}))

const computedAriaLabel = computed(() =>
  props.ariaLabel || props.content.title || null
)
</script>

<style scoped>
.ccm-card {
  --_ccm-card-padding: var(--space-l);
  --_ccm-card-border-radius: var(--border-radius-l);
  --_ccm-card-gap: var(--space-m);
  --_ccm-card-background-color: var(--color-primary-tint-20);

  display: flex;
  flex-direction: column;
  gap: var(--_ccm-card-gap);
  border-radius: var(--_ccm-card-border-radius);
}

.ccm-card[variant='minimal'] {
  padding: 0;
}

.ccm-card[variant='featured'] {
  border: 2px solid var(--color-primary);
}
</style>
```

### See Also
- [Component Standards](./component-standards.md) - All 10 standards must be met for DS components

---

## Project Components (Tier 2)

### Purpose
Wrap Design System components to add **business logic** and **data transformation** for specific project contexts (projects, testimonials, authors, etc.).

### Location
Project wrapper components live in the **components root** (`src/components/`) alongside the `ds/` and `content/` directories.

### Characteristics
- ✅ Wraps a DS component
- ✅ Transforms project-specific data → DS content structure
- ✅ Project-specific defaults
- ✅ Uses composables for reusable logic
- ✅ Defines project-specific TypeScript interfaces
- ❌ Minimal HTML/CSS (inherits from DS component)
- ❌ No new visual design (use DS styling)

### The Wrapper Pattern

Project wrapper components use the **wrapper pattern** to inherit all DS functionality while adding project-specific behavior:

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="variant"
    :backgroundColor="backgroundColor"
  >
    <!-- Optionally override slots -->
    <template #image>
      <ProjectThumbnail :project="content" />
    </template>
  </ccmCard>
</template>

<script setup lang="ts">
// Project wrapper component wraps DS component
// Handles data transformation in secondary layer
</script>
```

### Example: projectCard (Project Wrapper Component)

See the full working example at [src/components/projectCard.vue](src/components/projectCard.vue).

**Simplified version:**

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="variant"
    :backgroundColor="backgroundColor"
    :to="content.slug"
  >
    <template #image>
      <div class="project-card__thumbnail" :style="thumbnailStyle">
        <img v-if="content.thumbnail" :src="content.thumbnail" :alt="content.title" />
      </div>
    </template>
  </ccmCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTruncate } from '~/composables/useTruncate'
import ccmCard from '~/components/ds/ccmCard.vue'

// Project-specific data interface
interface ProjectData {
  title: string
  description?: string
  github_url?: string
  live_url?: string
  tech_stack?: string[]
  thumbnail?: string
  slug?: string
  featured?: boolean
}

const props = defineProps({
  // Project-specific content
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },

  // Pass-through design props (explicit forwarding for inheritAttrs: false)
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'color-primary-tint-20' }
})

// Secondary layer: Transform project data → DS content structure
const shapedContent = computed(() => ({
  title: props.content.title,
  description: useTruncate(props.content.description || 'No description available', 120),
  action: 'View Project',
  to: props.content.slug || `/projects/${slugify(props.content.title)}`
}))

// Project-specific computed (custom CSS variable manipulation)
const thumbnailStyle = computed(() => ({
  '--project-accent': props.content.featured ? 'var(--color-accent)' : 'transparent'
}))
</script>

<style scoped>
.project-card__thumbnail {
  position: relative;
  border-left: 4px solid var(--project-accent);
}
</style>
```

### Key Principles for Project Wrapper Components

1. **Explicit prop forwarding**: Pass design props (size, variant, backgroundColor) explicitly to DS component (required due to `inheritAttrs: false`)
2. **Single responsibility**: One wrapper component wraps one DS component
3. **Data transformation**: Use computed properties to shape project-specific data
4. **Leverage composables**: Don't duplicate transformation logic (useTruncate, useSlugify, etc.)
5. **Override slots sparingly**: Only when project needs differ from DS defaults
6. **Minimal custom CSS**: Inherit DS styling, add project-specific accents only
7. **Live in component root**: Place wrappers at `src/components/wrapperName.vue`, not in `ds/` or `content/`

---

## Content Components (Tier 3)

### Purpose
Orchestrate multiple components to create content-driven sections (CTAs, prose sections, callouts).

### Characteristics
- ✅ Compose multiple components (DS, project wrappers, or both)
- ✅ Content-specific structure
- ✅ Light orchestration logic
- ❌ Minimal data transformation (delegate to project wrapper components)
- ❌ No complex business logic

### Example: ctaSignup

```vue
<template>
  <section class="cta-signup" :variant="variant">
    <div class="stack" style="--stack-gap: var(--space-l)">
      <ccmHero
        :content="heroContent"
        size="m"
        variant="minimal"
      />

      <form @submit.prevent="handleSubmit" class="cluster">
        <input type="email" v-model="email" placeholder="Enter your email" />
        <ccmButton
          :content="{ label: 'Sign Up' }"
          variant="primary"
          :disabled="!isValidEmail"
        />
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import ccmHero from '~/components/ds/ccmHero.vue'
import ccmButton from '~/components/ds/ccmButton.vue'

const props = defineProps({
  variant: { type: String, default: 'default' },
  title: { type: String, required: true },
  description: { type: String, default: '' }
})

const heroContent = computed(() => ({
  title: props.title,
  tagline: props.description
}))

const email = ref('')
const isValidEmail = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))

const handleSubmit = async () => {
  // Form submission logic
}
</script>
```

---

## Working with inheritAttrs: false

### The Challenge

All DS components use `inheritAttrs: import.meta.env.PROD ? false : true` to keep production DOM clean. This means **automatic attribute inheritance is disabled in production**.

When wrapping DS components in project wrapper components, you **cannot rely on `v-bind="$attrs"`** to pass props through automatically.

### The Solution: Explicit Prop Forwarding

Project wrapper components must **explicitly forward** design system props to wrapped DS components.

### Pattern

```vue
<template>
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="variant"
    :backgroundColor="backgroundColor"
    :to="to"
  />
</template>

<script setup lang="ts">
const props = defineProps({
  // Project-specific content
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },

  // Explicitly define design props for forwarding
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'color-primary-tint-20' },
  to: { type: String, default: null }
})

// Transform project data
const shapedContent = computed(() => ({
  // ... data shaping
}))
</script>
```

### Why This Works

- **Development**: Attributes visible on DOM for debugging (`inheritAttrs: true`)
- **Production**: Clean DOM, explicit prop passing ensures values reach DS component
- **Type safety**: Explicitly defined props give TypeScript/IDE autocomplete
- **Clear contract**: Consumer knows exactly which props are supported

### Anti-pattern (Won't Work in Production)

❌ **Don't:**
```vue
<template>
  <!-- This won't work because ccmCard has inheritAttrs: false in production -->
  <ccmCard :content="shapedContent" v-bind="$attrs" />
</template>
```

✅ **Do:**
```vue
<template>
  <!-- Explicit forwarding works -->
  <ccmCard
    :content="shapedContent"
    :size="size"
    :variant="variant"
  />
</template>

<script setup>
const props = defineProps({
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' }
})
</script>
```

### Forwarding Checklist for Project Wrapper Components

When creating a project wrapper component that wraps a DS component:

1. [ ] Identify which DS props you need to support
2. [ ] Define those props in your wrapper component
3. [ ] Explicitly bind them to the DS component in template
4. [ ] Set sensible defaults for your project context
5. [ ] Document which props are forwarded in comments

**Example:** See [src/components/projectCard.vue](src/components/projectCard.vue) for a complete reference implementation.

---

## Data Validation & Fallback Strategy

### Component Responsibility

**Rule:** Components are responsible for knowing what data they accept and providing graceful fallbacks.

### Validation Approach: Prop Configuration

Use Vue's prop validation for type safety and required fields:

```vue
<script setup lang="ts">
const props = defineProps({
  content: {
    type: Object as PropType<ArticleContent>,
    required: true,
    validator: (value: ArticleContent) => {
      // Validate minimum required fields
      return !!value.title
    }
  }
})
</script>
```

### Fallback Strategy

Use computed properties to provide graceful degradation:

```vue
<script setup lang="ts">
const displayTitle = computed(() =>
  props.content.title || 'Untitled'
)

const displayDescription = computed(() =>
  props.content.description || ''
)

const displayImage = computed(() =>
  props.content.image || '/img/placeholder.png'
)
</script>
```

### Parent Responsibility

The **parent component** (page, project wrapper, or content component) is responsible for:
- Providing the correct data structure
- Fetching and shaping data before passing to components
- Handling loading/error states

### Example: Page-level data shaping

```vue
<!-- pages/projects/index.vue -->
<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').find()
)

// Shape data before passing to domain components
const shapedProjects = computed(() =>
  projects.value?.map(project => ({
    title: project.title,
    description: project.description,
    thumbnail: project.image?.url,
    slug: project._path,
    github_url: project.github,
    live_url: project.url,
    featured: project.featured || false
  })) || []
)
</script>

<template>
  <div class="grid">
    <projectCard
      v-for="project in shapedProjects"
      :key="project.slug"
      :content="project"
    />
  </div>
</template>
```

---

## TypeScript Patterns

### Interface Definitions

Define clear interfaces for all data structures:

```ts
// DS Component content interface
interface CardContent {
  title?: string
  description?: string
  image?: string
  action?: string
  to?: string
}

// Domain component data interface
interface ProjectData {
  title: string
  description?: string
  github_url?: string
  live_url?: string
  tech_stack?: string[]
  thumbnail?: string
  slug?: string
  featured?: boolean
}
```

### Prop Type Definitions

Use `PropType` for object props:

```vue
<script setup lang="ts">
import type { PropType } from 'vue'

const props = defineProps({
  content: {
    type: Object as PropType<ProjectData>,
    required: true
  },
  size: {
    type: String as PropType<'s' | 'm' | 'l' | 'xl'>,
    default: 'm'
  }
})
</script>
```

### Shared Types

Create shared type definitions for reusable interfaces:

```ts
// src/types/components.ts
export interface Author {
  name: string
  avatar?: string
  bio?: string
  social?: {
    twitter?: string
    github?: string
  }
}

export interface Article {
  title: string
  description?: string
  author: Author
  publishedAt: string
  updatedAt?: string
  tags?: string[]
}

export type ComponentSize = 's' | 'm' | 'l' | 'xl'
export type ComponentVariant = 'default' | 'minimal' | 'featured' | 'ghost'
```

### Usage in components:

```vue
<script setup lang="ts">
import type { Article, ComponentSize } from '~/types/components'

const props = defineProps({
  content: {
    type: Object as PropType<Article>,
    required: true
  },
  size: {
    type: String as PropType<ComponentSize>,
    default: 'm'
  }
})
</script>
```

---

## Testing Guidelines

### Testing by Tier

| Tier | Test Focus | Test Type |
|------|-----------|-----------|
| **DS Components** | Rendering, prop binding, accessibility | Component tests (Vitest + Testing Library) |
| **Domain Components** | Data transformation, computed properties | Unit tests for transformation logic |
| **Content Components** | Integration, composition | Integration tests |

### DS Component Test Example

```ts
// src/tests/components/ccmCard.spec.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ccmCard from '~/components/ds/ccmCard.vue'

describe('ccmCard', () => {
  it('renders content prop correctly', () => {
    const wrapper = mount(ccmCard, {
      props: {
        content: {
          title: 'Test Title',
          description: 'Test Description'
        }
      }
    })

    expect(wrapper.text()).toContain('Test Title')
    expect(wrapper.text()).toContain('Test Description')
  })

  it('applies CSS variables from props', () => {
    const wrapper = mount(ccmCard, {
      props: {
        size: 'xl',
        backgroundColor: 'color-primary'
      }
    })

    const style = wrapper.attributes('style')
    expect(style).toContain('--_ccm-card-padding: var(--space-xl)')
    expect(style).toContain('--_ccm-card-background-color: var(--color-primary)')
  })

  it('provides aria-label fallback', () => {
    const wrapper = mount(ccmCard, {
      props: {
        content: { title: 'Accessible Title' }
      }
    })

    expect(wrapper.attributes('aria-label')).toBe('Accessible Title')
  })
})
```

### Domain Component Test Example

```ts
// src/tests/components/projectCard.spec.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import projectCard from '~/components/domain/projectCard.vue'

describe('projectCard', () => {
  it('transforms project data to card content', () => {
    const wrapper = mount(projectCard, {
      props: {
        content: {
          title: 'My Project',
          description: 'A'.repeat(200), // Long description
          github_url: 'https://github.com/user/repo'
        }
      }
    })

    // Should truncate description
    const cardContent = wrapper.vm.shapedContent
    expect(cardContent.description.length).toBeLessThanOrEqual(123) // 120 + '...'
    expect(cardContent.action).toBe('View Project')
  })
})
```

---

## Decision Trees

### "Which tier does my component belong in?"

```
START: I need to create a component

┌─────────────────────────────────────────┐
│ Does this component define visual      │
│ design patterns (buttons, cards, etc)?  │
└─────────────────────────────────────────┘
         ↓ YES                    ↓ NO
    ┌─────────┐            ┌──────────────┐
    │ Tier 1: │            │ Keep going   │
    │   DS    │            └──────────────┘
    └─────────┘                   ↓
                          ┌─────────────────────────────┐
                          │ Does it wrap a DS component │
                          │ and add business logic?     │
                          └─────────────────────────────┘
                                  ↓ YES        ↓ NO
                              ┌─────────┐   ┌─────────────────────┐
                              │ Tier 2: │   │ Does it orchestrate │
                              │ Domain  │   │ multiple components │
                              └─────────┘   │ for content?        │
                                            └─────────────────────┘
                                                    ↓ YES
                                                ┌─────────┐
                                                │ Tier 3: │
                                                │ Content │
                                                └─────────┘
```

### "Where should this logic live?"

```
START: I need to implement logic

┌────────────────────────────────────┐
│ Is this logic reusable across     │
│ multiple components?               │
└────────────────────────────────────┘
         ↓ YES                ↓ NO
    ┌──────────┐         ┌────────────────┐
    │ Create a │         │ Is this visual │
    │ Composable│         │ display logic? │
    └──────────┘         └────────────────┘
                               ↓ YES         ↓ NO
                          ┌──────────┐   ┌──────────────────┐
                          │ Computed │   │ Is this domain-  │
                          │ property │   │ specific data    │
                          │ in DS    │   │ transformation?  │
                          │ component│   └──────────────────┘
                          └──────────┘          ↓ YES
                                           ┌──────────────┐
                                           │ Domain       │
                                           │ component    │
                                           │ computed     │
                                           └──────────────┘
```

### "Should I create a domain component or pass shaped data?"

```
START: I need to display domain-specific data

┌────────────────────────────────────────┐
│ Will this data structure be used in   │
│ multiple pages/locations?              │
└────────────────────────────────────────┘
         ↓ YES                    ↓ NO
    ┌─────────────┐         ┌────────────────┐
    │ Create      │         │ Shape data in  │
    │ domain      │         │ parent page    │
    │ component   │         │ and pass to DS │
    └─────────────┘         │ component      │
                            └────────────────┘
```

---

## Quick Reference

### Component Prop Patterns

```vue
<!-- DS Component -->
<ccmCard
  :content="{ title: 'Hello', description: '...' }"
  size="l"
  variant="featured"
  backgroundColor="color-primary"
/>

<!-- Domain Component -->
<projectCard
  :content="projectData"
  size="xl"
  variant="featured"
/>

<!-- Content Component -->
<ctaSignup
  title="Join our newsletter"
  description="Get weekly updates"
  variant="centered"
/>
```

### Composable Usage

```vue
<script setup>
import { useSlugify } from '~/composables/useSlugify'
import { useTruncate } from '~/composables/useTruncate'

const ctaId = computed(() => slugify(props.title))
const excerpt = computed(() => useTruncate(props.description, 120))
</script>
```

### CSS Variable Pattern

```vue
<script setup>
const cssVars = computed(() => ({
  '--_ccm-component-property': `var(--token-${props.size})`
}))
</script>

<template>
  <div :style="cssVars" />
</template>
```

---

## Related Documentation

- [Component Standards](./component-standards.md) - All 8 required standards for DS components
- [Component Design Decisions](./component-design-decisions.md) - Architectural rationale
- [Component Migration Checklist](_process/spec-drafts/component-migration-checklist.md) - Systematic migration guide
- [CLAUDE.md](/CLAUDE.md) - Project overview and architecture

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status:** Canonical Reference
**Maintainer:** Component Development Team