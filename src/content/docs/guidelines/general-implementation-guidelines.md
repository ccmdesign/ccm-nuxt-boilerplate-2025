---
title: General Implementation Guidelines
description: Guidance for implementing features in this design system with minimal custom CSS.
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: General Implementation Guidelines
  tagline: Guidance for implementing features in this design system with minimal custom CSS
---

# General Implementation Guidelines

Guidance for implementing features in this design system with minimal custom CSS.

## Philosophy: Compose Before You Create

This design system follows a **composition-first** approach. Before writing any new CSS or components:

1. **Use existing DS components** (`ccm*` components)
2. **Apply utility classes** for spacing, colors, typography
3. **Reference design tokens** in CSS when needed
4. **Leverage composables** for content and data logic
5. **Write custom CSS** only as a last resort

**Goal**: Maintain consistency, reduce CSS bloat, and accelerate development by maximizing reuse.

---

## Decision Tree: How to Implement a Feature

```
┌─────────────────────────────────────┐
│ I need to implement [feature/UI]    │
└──────────────┬──────────────────────┘
               │
               ▼
    ┌──────────────────────┐
    │ Does a DS component  │───YES──▶ Use the component
    │ already do this?     │          (ccmButton, ccmCard, etc.)
    └──────┬───────────────┘
           │ NO
           ▼
    ┌──────────────────────┐
    │ Can I achieve it     │───YES──▶ Apply utility classes
    │ with utility classes?│          (.padding-block\:m, etc.)
    └──────┬───────────────┘
           │ NO
           ▼
    ┌──────────────────────┐
    │ Can I use design     │───YES──▶ Reference tokens in CSS
    │ tokens in custom CSS?│          (var(--color-primary))
    └──────┬───────────────┘
           │ NO
           ▼
    ┌──────────────────────┐
    │ Write minimal custom │
    │ CSS following CUBE   │
    │ methodology          │
    └──────────────────────┘
```

---

## 1. DS Components First

### Available Components (13 Total)

| Component | Use Case | Key Props |
|-----------|----------|-----------|
| **ccmButton** | Buttons, links, CTAs | `size`, `variant`, `color`, `to`, `href` |
| **ccmCard** | Content cards, media cards | `to`, `padding`, `backgroundColor` |
| **ccmChip** | Tags, labels, pills | `size`, `variant`, `color`, `dismissible` |
| **ccmFormField** | Form inputs with labels | `label`, `validationState`, `helpText` |
| **ccmToggleButton** | Toggles, switches | `mode`, `pressed`, `icon` |
| **ccmMenu** | Dropdown menus | `open`, keyboard navigation |
| **ccmMenuItem** | Menu items | `type`, `checked`, `disabled` |
| **ccmMenuButton** | Menu triggers | `ariaLabel`, `ariaControls` |
| **ccmSection** | Page sections | `backgroundColor`, `padding` |
| **ccmHero** | Hero headers | `variant`, `title`, slots |
| **ccmTopbar** | Navigation bars | Slots for logo, nav |
| **ccmFooter** | Footer containers | `size` for padding control |
| **ccmByLine** | Copyright text | Minimal component |

### Component Props Philosophy

All components follow **consistent prop patterns**:

#### Universal Size Prop
```vue
<ccmButton size="s">Small</ccmButton>
<ccmButton size="m">Medium (default)</ccmButton>
<ccmButton size="l">Large</ccmButton>
<ccmButton size="xl">Extra Large</ccmButton>
```

**Maps to design tokens:**
- `s` → `--space-2xs`, `--space-xs`, `--size--1`
- `m` → `--space-xs`, `--space-s`, `--size-0`
- `l` → `--space-s`, `--space-m`, `--size-1`
- `xl` → `--space-m`, `--space-l`, `--size-2`

Note: The canonical DS scale is `s | m | l | xl`. Micro-components (e.g., chips, badges) may add `xs` when UI density requires it. If you deviate, explicitly document allowed values in the prop JSDoc and include examples covering the exception.

#### Universal Variant Prop
```vue
<ccmButton variant="primary">Filled</ccmButton>
<ccmButton variant="secondary">Bordered</ccmButton>
<ccmButton variant="ghost">Text only</ccmButton>
```

#### Color Prop (Semantic Tokens)
```vue
<ccmButton color="primary">Blue button</ccmButton>
<ccmButton color="success">Green button</ccmButton>
<ccmButton color="warning">Yellow button</ccmButton>
```

### Example: Building a CTA Section

**✅ GOOD: Compose with DS components**
```vue
<template>
  <ccmSection backgroundColor="color-primary-tint-90">
    <div class="padding-block\:xl">
      <h2 class="font-size\:3">Get Started Today</h2>
      <p class="margin-block\:m">Join thousands of users already using our platform.</p>

      <div class="margin-block\:l">
        <ccmButton
          variant="primary"
          color="primary"
          size="l"
          to="/signup"
        >
          Sign Up Free
        </ccmButton>

        <ccmButton
          variant="ghost"
          color="primary"
          size="l"
          to="/learn-more"
          class="margin-inline\:m"
        >
          Learn More
        </ccmButton>
      </div>
    </div>
  </ccmSection>
</template>
```

**❌ BAD: Writing custom components from scratch**
```vue
<template>
  <section class="cta-section">
    <h2>Get Started Today</h2>
    <p>Join thousands...</p>
    <a href="/signup" class="cta-button primary">Sign Up Free</a>
    <a href="/learn-more" class="cta-button ghost">Learn More</a>
  </section>
</template>

<style scoped>
/* Reinventing the wheel with custom CSS */
.cta-section {
  background: #e3f2fd;
  padding: 64px 24px;
}
.cta-button {
  padding: 12px 24px;
  border-radius: 8px;
  /* ... dozens of lines duplicating ccmButton */
}
</style>
```

---

## 2. Utility Classes Second

Use utility classes for **spacing, colors, and typography** adjustments.

Note: In design system components (`src/components/ds/`), utilities are exceptions, not defaults. Prefer CSS variables mapped via `:style` and component styles. In pages, content components, and project wrappers, utilities are encouraged for layout and spacing tweaks.

### Spacing Utilities

**Padding:**
```html
<!-- Block padding (top + bottom) -->
<div class="padding-block\:m">Content</div>

<!-- Inline padding (left + right) -->
<div class="padding-inline\:xl">Content</div>

<!-- Individual sides -->
<div class="padding-top\:l padding-bottom\:s">Content</div>
```

**Margins:**
```html
<!-- Block margin -->
<h2 class="margin-block\:l">Heading</h2>

<!-- Centering with auto margins -->
<div class="margin-inline\:auto">Centered content</div>

<!-- Individual sides -->
<p class="margin-bottom\:m">Paragraph</p>
```

**Available sizes:** `3xs`, `2xs`, `xs`, `s`, `m`, `l`, `xl`, `2xl`, `3xl`, `auto`

### Color Utilities

**Background colors:**
```html
<div class="background-color\:primary-tint-90">Light blue background</div>
<div class="background-color\:success-tint-85">Very light green</div>
<div class="background-color\:warning-shade-40">Dark yellow</div>
```

**Text colors:**
```html
<p class="color\:primary">Blue text</p>
<p class="color\:success-shade-30">Dark green text</p>
<span class="color\:base-tint-50">Muted text</span>
```

**Border colors:**
```html
<div class="border-color\:primary">Blue border</div>
<div class="border-color\:fail-tint-70">Light red border</div>
```

**Available color families:** base, primary, secondary, accent, success, fail, warning, info, black

**Available variants:**
- Tints (lighter): `2-tint`, `5-tint`, `10-tint`, `11-tint`, `20-tint`, `30-tint`, `40-tint`, `50-tint`, `60-tint`, `70-tint`, `73-tint`, `80-tint`, `90-tint`, `98-tint`, `100-tint`
- Shades (darker): `2-shade`, `5-shade`, `10-shade`, `11-shade`, `20-shade`, `30-shade`, `40-shade`, `50-shade`, `60-shade`, `70-shade`, `73-shade`, `80-shade`, `90-shade`, `98-shade`
- Semantic: `color-light`, `color-super-light`, `color-dark`, `color-super-dark`

### Typography Utilities

**Font size:**
```html
<h1 class="font-size\:5">Largest</h1>
<h2 class="font-size\:3">Large</h2>
<p class="font-size\:0">Body (default)</p>
<small class="font-size\:-1">Small</small>
```

**Font weight:**
```html
<p class="font-weight\:400">Normal</p>
<p class="font-weight\:500">Medium</p>
<p class="font-weight\:700">Bold</p>
```

**Text alignment:**
```html
<p class="text-align\:center">Centered</p>
<p class="text-align\:right">Right-aligned</p>
```

**Text transform:**
```html
<p class="text-transform\:uppercase">UPPERCASE</p>
<p class="text-transform\:capitalize">Capitalized</p>
```

### Example: Alert Component with Utilities

**✅ GOOD: Utility-driven styling**
```vue
<template>
  <div
    class="background-color\:success-tint-85
           border-color\:success
           color\:success-shade-40
           padding-block\:m
           padding-inline\:l
           margin-block\:m"
    style="border-left: 4px solid var(--color-success)"
  >
    <p class="font-weight\:500 margin-block\:2xs">Success!</p>
    <p class="font-size\:-1">Your changes have been saved.</p>
  </div>
</template>
```

**❌ BAD: Writing CSS for simple spacing/color**
```vue
<template>
  <div class="alert-success">
    <p class="alert-title">Success!</p>
    <p class="alert-message">Your changes have been saved.</p>
  </div>
</template>

<style scoped>
.alert-success {
  background: #e0f7f4;
  border-left: 4px solid #00796b;
  color: #004d40;
  padding: 16px 24px;
  margin: 16px 0;
}
.alert-title {
  font-weight: 500;
  margin-bottom: 4px;
}
.alert-message {
  font-size: 0.875rem;
}
</style>
```

---

## 3. Design Tokens Third

When utilities aren't sufficient, reference design tokens in your custom CSS.

### Token System Overview

#### Semantic Tokens (Use These First)
```css
/* Brand colors */
--color-primary      /* Blue */
--color-secondary    /* Green */
--color-accent       /* Navy */

/* Feedback colors */
--color-success      /* Green */
--color-fail         /* Red */
--color-warning      /* Yellow */
--color-info         /* Navy */

/* Spacing scale */
--space-3xs → --space-3xl  /* Responsive spacing */

/* Typography */
--size--2 → --size-5       /* Responsive font sizes */
--font-family-display      /* Headings */
--font-family-body         /* Body text, components */
--font-family-icon         /* Icon font */
--font-weight-normal
--font-weight-medium
--font-weight-semibold
--font-weight-bold

/* Miscellaneous */
--radius-s, --radius-m, --radius-l, --radius-pill
--shadow-soft, --shadow-strong
--outline-focus
```

#### Primitive Tokens (Rarely Used Directly)
```css
--color-red, --color-blue, --color-green
--color-black, --color-white, --color-base
```

### Token Naming Pattern

**Base semantic:**
```
--color-primary
--space-m
```

**Tints (lighter):**
```
--color-primary-tint-40   /* 40% lighter */
--color-success-tint-85   /* 85% lighter - very light */
```

**Shades (darker):**
```
--color-primary-shade-20  /* 20% darker */
--color-fail-shade-40     /* 40% darker */
```

**Alpha (transparent):**
```
--color-primary-alpha-50  /* 50% opacity */
--color-warning-alpha-20  /* 20% opacity */
```

### Example: Custom Card with Tokens

**✅ GOOD: Using design tokens**
```vue
<template>
  <article class="feature-card">
    <div class="feature-card__icon">
      <slot name="icon" />
    </div>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </article>
</template>

<style scoped>
.feature-card {
  background: var(--color-primary-tint-98);
  border: 1px solid var(--color-primary-tint-80);
  border-radius: var(--radius-m);
  padding: var(--space-l);

  &:hover {
    background: var(--color-primary-tint-95);
    box-shadow: var(--shadow-soft);
  }
}

.feature-card__icon {
  color: var(--color-primary);
  font-size: var(--size-3);
  margin-block-end: var(--space-s);
}

.feature-card h3 {
  font-size: var(--size-1);
  font-weight: var(--font-weight-bold);
  margin-block-end: var(--space-xs);
}

.feature-card p {
  color: var(--color-base-tint-30);
  font-size: var(--size--1);
  line-height: 1.6;
}
</style>
```

**❌ BAD: Hardcoded values**
```vue
<style scoped>
.feature-card {
  background: #f0f7ff;        /* ❌ Should use token */
  border: 1px solid #b3d9ff;  /* ❌ Should use token */
  border-radius: 8px;         /* ❌ Should use var(--radius-m) */
  padding: 32px;              /* ❌ Should use var(--space-l) */
}

.feature-card h3 {
  font-size: 24px;            /* ❌ Should use var(--size-1) */
  font-weight: 700;           /* ❌ Should use var(--font-weight-bold) */
}
</style>
```

---

## 4. Composables for Logic

Use composables for content fetching, data transformation, and reusable logic.

### Available Composables

#### `useContentStream` - Fetch Multiple Content Items
```javascript
// Fetch all blog posts sorted by recency
const { data: posts } = useContentStream('blog', 'recency')

// With advanced filtering
const { data: featured } = useContentStream('docs', {
  where: { featured: true },
  sort: { by: 'title', order: 'asc' },
  limit: 5,
  select: ['title', 'description', 'slug']
})

// Data-only shortcut
const recentPosts = content('blog', 'recency')
```

#### `useContentItem` - Fetch Single Content Item
```javascript
// Fetch by slug
const { data: post } = useContentItem('blog', { slug: 'my-post' })

// Fetch by full path
const { data: doc } = useContentItem('/docs/getting-started')

// Data-only shortcut
const pageContent = contentOne('docs', { slug: route.params.slug })
```

#### `useSlugify` - Convert Text to URL Slugs
```javascript
const { slugify } = useSlugify()

const urlSlug = slugify('Hello World!')  // 'hello-world'
const projectUrl = slugify(project.title)
```

### Example: Dynamic Blog List Page

**✅ GOOD: Using composables**
```vue
<script setup>
const { data: posts } = useContentStream('blog', {
  sort: { by: 'date', order: 'desc' },
  limit: 10,
  select: ['title', 'date', 'description', 'slug', 'image']
})
</script>

<template>
  <ccmSection>
    <h1>Latest Blog Posts</h1>

    <div v-for="post in posts" :key="post.slug">
      <ccmCard
        :to="`/blog/${post.slug}`"
        class="margin-block\:m"
      >
        <template #image>
          <img :src="post.image" :alt="post.title" />
        </template>

        <h2 class="font-size\:2">{{ post.title }}</h2>
        <p class="color\:base-tint-30 font-size\:-1">
          {{ post.date }}
        </p>
        <p>{{ post.description }}</p>
      </ccmCard>
    </div>
  </ccmSection>
</template>
```

**❌ BAD: Manual content queries**
```vue
<script setup>
// Reinventing the wheel
const posts = ref([])

onMounted(async () => {
  const allPosts = await queryContent('blog').find()
  posts.value = allPosts
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10)
})
</script>
```

---

## 5. Custom CSS: Last Resort

Only write custom CSS when:
- No DS component exists for the pattern
- Utility classes can't achieve the layout
- The styling is highly specific to this use case

### CUBE CSS Guidelines

When writing custom CSS, follow the **CUBE CSS methodology**:

#### Composition Layer (Layout Patterns)
```css
/* Use composition classes for layout patterns */
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
}

.cluster {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);
}

.grid-auto-fit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-l);
}
```

#### Utility Classes (Single Purpose)
```css
/* Already provided - avoid creating new utilities */
/* Use existing: .padding-block\:m, .color\:primary, etc. */
```

#### Block Classes (Component-Specific)
```css
/* Component-specific styling */
.feature-showcase {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--space-xl);
  align-items: center;
}

.feature-showcase__image {
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-strong);
}

.feature-showcase__content h2 {
  font-size: var(--size-3);
  margin-block-end: var(--space-m);
}
```

#### Exception Classes (Overrides)
```css
/* Use data-attributes for exceptions */
.card[data-featured="true"] {
  border: 2px solid var(--color-accent);
  background: var(--color-accent-tint-98);
}
```

### Custom Component CSS Checklist

Before writing custom component CSS:

- [ ] Did you check if a DS component (`ccm*`) can do this?
- [ ] Can you use utility classes for spacing/colors?
- [ ] Are you using design tokens for all values?
- [ ] Are you following BEM or a consistent naming convention?
- [ ] Are you using CSS custom properties for themeable values?
- [ ] Is the CSS scoped to avoid global pollution?
- [ ] Have you considered responsive behavior?

---

## 6. Common Patterns & Best Practices

### Pattern 1: Color on Color Combinations

**✅ GOOD: Semantic tints and shades**
```vue
<div
  class="background-color\:primary-tint-90
         border-color\:primary
         color\:primary-shade-40"
>
  <p>Accessible color contrast with semantic tokens</p>
</div>
```

### Pattern 2: Interactive States

**✅ GOOD: Using color-mix for hover/active**
```vue
<style scoped>
.custom-button {
  background-color: var(--color-primary);
  transition: background-color 0.2s;
}

.custom-button:hover {
  background-color: color-mix(
    in srgb,
    var(--color-primary) 90%,
    black 10%
  );
}

.custom-button:active {
  background-color: var(--color-primary-shade-20);
}
</style>
```

### Pattern 3: Responsive Spacing

**✅ GOOD: Using fluid space tokens**
```vue
<style scoped>
.section {
  /* Automatically responsive via clamp() in tokens */
  padding-block: var(--space-xl);
  padding-inline: var(--space-m);
}
</style>
```

### Pattern 4: Form Field Composition

**✅ GOOD: Wrapping inputs with ccmFormField**
```vue
<template>
  <ccmFormField
    label="Email Address"
    :validation-state="emailError ? 'error' : 'valid'"
    :help-text="emailError || 'We will never share your email'"
    required
  >
    <input
      v-model="email"
      type="email"
      class="padding-block\:xs padding-inline\:s"
    />
  </ccmFormField>
</template>
```

### Pattern 5: Icon Usage

**✅ GOOD: Using icon utilities**
```vue
<template>
  <button class="icon-button">
    <span class="icon">check_circle</span>
    Confirm
  </button>
</template>

<style scoped>
.icon-button {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}
</style>
```

---

## 7. Anti-Patterns to Avoid

### ❌ Hardcoded Colors
```vue
<!-- BAD -->
<div style="background: #3498db; color: #fff;">Content</div>

<!-- GOOD -->
<div class="background-color\:primary color\:base-tint-100">Content</div>
```

### ❌ Magic Numbers
```vue
<!-- BAD -->
<div style="padding: 23px; margin-top: 47px;">Content</div>

<!-- GOOD -->
<div class="padding-block\:m padding-inline\:s margin-top\:l">Content</div>
```

### ❌ Inline Styles for Design System Values
```vue
<!-- BAD -->
<p style="font-size: 18px; font-weight: 700;">Heading</p>

<!-- GOOD -->
<p class="font-size\:1 font-weight\:700">Heading</p>
```

### ❌ Recreating Existing Components
```vue
<!-- BAD: Building a button from scratch -->
<template>
  <a href="/signup" class="my-custom-button">Sign Up</a>
</template>

<style>
.my-custom-button {
  background: blue;
  color: white;
  padding: 12px 24px;
  /* ... */
}
</style>

<!-- GOOD: Using ccmButton -->
<template>
  <ccmButton variant="primary" to="/signup">Sign Up</ccmButton>
</template>
```

### ❌ Mixing Utilities with Redundant CSS
```vue
<!-- BAD: Overriding utilities with CSS -->
<template>
  <div class="padding-block\:m custom-padding">Content</div>
</template>

<style>
.custom-padding {
  padding-block: 32px !important; /* Overriding the utility */
}
</style>

<!-- GOOD: Just use the right utility -->
<template>
  <div class="padding-block\:l">Content</div>
</template>
```

---

## 8. Quick Reference

### Implementation Priority

1. **DS Components** → `<ccmButton>`, `<ccmCard>`, etc.
2. **Utility Classes** → `.padding-block\:m`, `.color\:primary`
3. **Design Tokens** → `var(--color-primary)`, `var(--space-l)`
4. **Composables** → `useContentStream()`, `useSlugify()`
5. **Custom CSS** → Only when necessary

### When to Write Custom CSS

Write custom CSS when:
- Creating complex grid/flexbox layouts not covered by utilities
- Building unique animations or transitions
- Implementing component-specific visual treatments
- Handling pseudo-elements (::before, ::after)
- Managing complex media queries

### Token Selection Guide

**Colors:**
- Brand/identity → `--color-primary`, `--color-secondary`, `--color-accent`
- Feedback → `--color-success`, `--color-fail`, `--color-warning`, `--color-info`
- Backgrounds → Use tint variants (`-tint-90`, `-tint-85`)
- Text on colored backgrounds → Use shade variants (`-shade-40`, `-shade-30`)

**Spacing:**
- Micro spacing → `--space-3xs`, `--space-2xs`
- Component spacing → `--space-xs`, `--space-s`, `--space-m`
- Section spacing → `--space-l`, `--space-xl`, `--space-2xl`, `--space-3xl`

**Typography:**
- Small text → `--size--2`, `--size--1`
- Body → `--size-0`
- Headings → `--size-1`, `--size-2`, `--size-3`, `--size-4`, `--size-5`

---

## 9. Additional Resources

- [Component Standards](./component-standards.md) - DS component development guidelines
- [Component Design Decisions](./component-design-decisions.md) - Rationale behind component patterns
- [Component Architecture Quick Reference](./component-architecture-quick-reference.md) - Component patterns overview
- Token Documentation (in `/src/content/docs/tokens/`):
  - `architecture.md` - Token system design
  - `guide.md` - Token usage guide
  - `reference.md` - Complete token listing

---

## Summary

**Golden Rules:**
1. Never hardcode colors, spacing, or typography values
2. Always prefer composition over custom CSS
3. Use semantic tokens over primitive tokens
4. Follow the decision tree: Components → Utilities → Tokens → Custom CSS
5. When writing custom CSS, always reference design tokens

By following these guidelines, you'll maintain design consistency, reduce CSS bloat, and accelerate development across the entire design system.
