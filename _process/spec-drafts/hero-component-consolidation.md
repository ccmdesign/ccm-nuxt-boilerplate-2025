# Hero Component Consolidation Spec

**Date:** 2025-10-22
**Status:** Draft
**Component:** ccmHero (merged with ccmPostHero)

## Overview

Consolidate `ccmHero` and `ccmPostHero` into a single, flexible component that handles both general hero sections and blog post heroes through a variant-based API.

## Rationale

### Current State Problems

**ccmHero:**
- ✅ Follows component standards (CSS variables, style binding, tokens)
- ✅ Flexible with customizable slots
- ✅ Visual variants and size controls

**ccmPostHero:**
- ❌ Missing component standards (no CSS variables, style binding, or variants)
- ❌ Hardcoded structure with no flexibility
- ❌ Blog-specific logic tightly coupled
- ❌ Duplicate code with ccmHero (brow/title/tagline pattern)

### Benefits of Consolidation

1. **DRY Principle** - Shared structure suggests common abstraction
2. **Standards Compliance** - Brings PostHero up to design system standards
3. **Future Flexibility** - Easy to add new variants (docs, product, case study)
4. **Simpler Mental Model** - One hero component, multiple variants
5. **Slot Power** - Positional slots enable variant-agnostic content placement

## Design Decisions

### 1. Positional Slot Naming (Standard 10)

**Decision:** Use `#top`, default, and `#bottom` slots instead of semantic names.

**Rationale:**
- Variant-agnostic: Same slots work regardless of variant
- Predictable: Developers know where content renders
- Flexible: `#top` can be navigation, breadcrumbs, or metadata
- Consistent: Aligns with new Standard 10

### 2. Variant-Based Styling

**Decision:** Add `variant="post"` with different default styling.

**Post variant differences:**
- No aspect ratio (auto height)
- Different background color (primary vs primary-tint-20)
- Larger padding (xl vs l)
- Different heading styles (lighter font weight)

### 3. Optional Blog-Specific Props

**Decision:** Add blog props (`date`, `author`, `tags`, `backLink`) used only when `variant="post"`.

**Rationale:**
- Convenience for common use case
- Doesn't pollute general hero API (props ignored unless variant="post")
- Slot override always available for custom implementations

### 4. Smart Slot Defaults

**Decision:** Provide intelligent defaults for each variant in slot fallbacks.

**Default variant:**
```vue
<slot>
  <hgroup>
    <span v-if="brow">{{ brow }}</span>
    <h1 v-if="title">{{ title }}</h1>
    <p v-if="tagline">{{ tagline }}</p>
  </hgroup>
</slot>
```

**Post variant:**
```vue
<slot>
  <hgroup>
    <h4 v-if="brow">{{ brow }}</h4>
    <h1 v-if="title">{{ title }}</h1>
    <h3 v-if="tagline">{{ tagline }}</h3>
  </hgroup>
</slot>
```

### 5. Backward Compatibility

**Decision:** Maintain full backward compatibility with existing ccmHero usage.

All existing ccmHero implementations continue to work without changes:
```vue
<ccmHero title="Welcome" tagline="..." />
```

## Component API

### Props

#### Content Props
- `brow` (String, default: '') - Eyebrow text above title
- `title` (String, default: '') - Main heading
- `tagline` (String, default: '') - Subtitle/description

#### Blog-Specific Props (variant="post")
- `date` (String, default: '') - Publication date (formatted via formatDate)
- `author` (String, default: '') - Author name
- `tags` (Array, default: []) - Array of tag strings
- `backLink` (String, default: '/blog') - Back navigation URL
- `backLinkText` (String, default: 'Back to Blog') - Back link label

#### Visual Props
- `backgroundColor` (String, default: '') - Design token reference
- `size` (String, default: 'l') - Padding size (xs-3xl)
- `variant` (String, default: 'default') - Visual variant (default|minimal|post)

#### Behavior Props
- `hideTop` (Boolean, default: false) - Hide top slot area
- `hideBottom` (Boolean, default: true) - Hide bottom slot area

### Slots

#### #top
**Purpose:** Navigation, topbar, breadcrumbs, or back links
**Default (variant="default"):** ccmTopbar
**Default (variant="post"):** ccmTopbar + back link

#### default (unnamed)
**Purpose:** Main content (heading, tagline, etc.)
**Default (variant="default"):** Standard hgroup with span/h1/p
**Default (variant="post"):** Blog hgroup with h4/h1/h3

#### #bottom
**Purpose:** Metadata, bylines, CTAs, or supplementary info
**Default (variant="default"):** Empty
**Default (variant="post"):** Date, author, and tag metadata

## Usage Examples

### General Hero (Current Usage)
```vue
<ccmHero title="Welcome to CCM Design" tagline="Building modern web experiences" />
```

### Minimal Hero
```vue
<ccmHero variant="minimal" size="s">
  <h1>Simple Page Title</h1>
</ccmHero>
```

### Blog Post Hero (Simple)
```vue
<ccmHero
  variant="post"
  title="Understanding CUBE CSS"
  tagline="A methodology for scalable styling"
  :date="post.date"
  :author="post.author"
  :tags="post.tags"
/>
```

### Blog Post Hero (Custom)
```vue
<ccmHero variant="post">
  <template #top>
    <ccmTopbar />
    <nav>
      <NuxtLink to="/blog">Blog</NuxtLink> /
      <NuxtLink to="/blog/css">CSS</NuxtLink>
    </nav>
  </template>

  <hgroup>
    <h1>{{ post.title }}</h1>
    <p class="lead">{{ post.excerpt }}</p>
  </hgroup>

  <template #bottom>
    <div class="custom-metadata">
      <img :src="author.avatar" :alt="author.name" />
      <div>
        <strong>{{ author.name }}</strong>
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      </div>
    </div>
  </template>
</ccmHero>
```

### Custom Colored Hero
```vue
<ccmHero
  backgroundColor="color-accent"
  size="xl"
  :hideBottom="false"
>
  <template #top>
    <ccmTopbar />
  </template>

  <div class="hero-content">
    <h1>Custom Hero</h1>
    <p>With custom content</p>
  </div>

  <template #bottom>
    <ccmButton to="/get-started">Get Started</ccmButton>
  </template>
</ccmHero>
```

## Standardized Visual Configuration System

All visual properties are controlled through CSS variables, organized by category:

### Layout Variables
- `--_ccm-hero-aspect-ratio` - Aspect ratio control (16/7, auto)
- `--_ccm-hero-padding-block` - Vertical padding (space-l, space-xl)
- `--_ccm-hero-gap` - Gap spacing for top section (space-xs)

### Color Variables
- `--_ccm-hero-background-color` - Background color (color-primary-tint-20, color-primary)
- `--_ccm-hero-link-color` - Link text color (link-color)
- `--_ccm-hero-link-color-visited` - Visited link color (link-color-visited)

### Typography Variables
- `--_ccm-hero-heading-font-family` - Heading font (inherit, body-font)
- `--_ccm-hero-heading-font-weight` - Heading weight (inherit, 200)
- `--_ccm-hero-heading-margin-block` - Heading margins (initial, 0)
- `--_ccm-hero-link-font-size` - Link size (step-0, step--1)
- `--_ccm-hero-metadata-font-size` - Metadata text size (step--1)
- `--_ccm-hero-metadata-opacity` - Metadata opacity (0.9)
- `--_ccm-hero-metadata-spacing` - Metadata element spacing (space-3xs)

### Variant Configuration Matrix

| Property | Default | Minimal | Post |
|----------|---------|---------|------|
| **aspect-ratio** | 16/7 | auto | auto |
| **padding-block** | space-l | space-l | space-xl |
| **background-color** | primary-tint-20 | primary-tint-20 | primary |
| **heading-font-family** | inherit | inherit | body-font |
| **heading-font-weight** | inherit | inherit | 200 |
| **heading-margin-block** | initial | initial | 0 |
| **link-font-size** | step-0 | step-0 | step--1 |

This standardized approach ensures:
- **Consistency:** All variants use the same CSS variable system
- **Maintainability:** Easy to see and modify variant configurations
- **Extensibility:** New variants can be added by simply setting CSS variables
- **Performance:** No duplicate styles or selectors

## Component Standards Compliance

### ✅ Standard 1: CSS Variable Naming
All component CSS variables follow the `--_ccm-hero-*` pattern:
- Layout: `aspect-ratio`, `padding-block`, `gap`
- Colors: `background-color`, `link-color`, `link-color-visited`
- Typography: `heading-font-family`, `heading-font-weight`, `heading-margin-block`, `link-font-size`, `metadata-font-size`, `metadata-opacity`, `metadata-spacing`

### ✅ Standard 2: Style Binding Strategy
- Props mapped via computed `cssVars`
- Variants use attribute selectors (`[variant="post"]`)

### ✅ Standard 3: Props as Attributes
- `inheritAttrs: import.meta.env.PROD ? false : true`

### ✅ Standard 4: Scoped Styles
- `<style scoped>` with `.ccm-hero` root class

### ✅ Standard 5: Accessibility
- `role="banner"` on header element
- Proper heading hierarchy (h1 for title)
- Semantic HTML structure

### ✅ Standard 6: Prop Organization
- Organized by category (Content, Blog-specific, Visual, Behavior)

### ✅ Standard 7: Prop Validation
- All props are used in template or cssVars
- Blog props only shown when variant="post"

### ✅ Standard 8: Default Values
- Empty strings for content props
- Meaningful defaults for visual props (size: 'l')

### ✅ Standard 9: Graceful Degradation
- Functional defaults for all slots
- Conditional rendering (v-if) prevents empty elements

### ✅ Standard 10: Slot Naming Convention
- Positional slots: `#top`, default, `#bottom`

## Migration Path

### Phase 1: Review & Test
1. Review merged component implementation
2. Test with existing ccmHero use cases
3. Test with existing ccmPostHero use cases
4. Verify all variants render correctly

### Phase 2: Update Blog Pages
1. Find all uses of ccmPostHero
2. Replace with ccmHero variant="post"
3. Pass blog props or use custom slots
4. Test blog post pages

### Phase 3: Deprecate & Remove
1. Rename current ccmHero.vue to ccmHero-old.vue (backup)
2. Rename ccmHero-merged.vue to ccmHero.vue
3. Delete ccmPostHero.vue
4. Update documentation

### Phase 4: Cleanup
1. Remove ccmHero-old.vue after validation period
2. Update component docs
3. Add usage examples to design system docs

## Testing Checklist

- [ ] Default hero renders correctly
- [ ] Minimal variant removes aspect ratio
- [ ] Post variant shows blog metadata
- [ ] All slots are overridable
- [ ] Props control CSS variables correctly
- [ ] hideTop/hideBottom work as expected
- [ ] Blog props only affect post variant
- [ ] Backward compatible with existing usage
- [ ] All 10 component standards met
- [ ] No console errors or warnings

## Open Questions

1. Should we add more variants for other content types (docs, case studies, products)?
2. Should backLink default to '/blog' or be required when variant="post"?
3. Do we need a `showTopbar` prop or is slot control sufficient?

## Related Files

- `/src/components/ds/ccmHero.vue` (current)
- `/src/components/ds/ccmPostHero.vue` (current)
- `/src/components/ds/ccmHero-merged.vue` (new implementation)
- `/src/content/docs/components/component-standards.md` (updated with Standard 10)

## References

- [Component Standards](src/content/docs/components/component-standards.md)
- [Standard 10: Slot Naming Convention](src/content/docs/components/component-standards.md#standard-10-slot-naming-convention)
