---
title: ccmSection.vue
description: A responsive section container with token-based padding and background color options.
published: true
order: 10
hero:
  brow: Components
  title: ccmSection
  tagline: A simple section wrapper with spacing and color controls.
---

### ccmSection.vue

**File**: `components/ccmSection.vue`

**Purpose**: Provides a standard, themeable `<section>` element with consistent vertical padding and optional background colors, managed by design tokens. It includes an inner container that can be constrained to the center or span the full width.

#### Props

- **size**: `String` | default `l` — Controls the block (vertical) padding of the section using `var(--space-{size})`.
- **backgroundColor**: `String` | default `transparent` — Sets the background color of the section. Pass a token name like `color-primary-tint-10`.
- **fullWidth**: `Boolean` | default `false` — If `false`, the inner container is centered with a max-width. If `true`, the container spans the full width of the section.

#### Internal variables (CSS Custom Properties)

- `--_ccm-section-padding-block`: default `var(--space-l)` — Controls the `padding-block`. Mapped from the `size` prop.
- `--_ccm-section-background-color`: default `transparent` — Controls the `background-color`. Mapped from the `backgroundColor` prop.

#### Markup

The component renders a `<section>` element with an inner `<div>` container. The `fullWidth` prop toggles the `.center` class on the container.

```html
<section 
  class="ccm-section"
  :style="{
    '--_ccm-section-background-color': `var(--${backgroundColor})`,
    '--_ccm-section-padding-block': `var(--space-${size})`
  }"
>
  <div :class="['ccm-section-container', { center: fullWidth === false }]">
    <slot />
  </div>
</section>
```

#### Styling hooks

```css
.ccm-section { 
  padding-block: var(--_ccm-section-padding-block);
  background-color: var(--_ccm-section-background-color); 
}
```

#### Accessibility

- Renders a semantic `<section>` element, which helps define page structure for assistive technologies.
- No interactive elements are included by default, so it inherits the accessibility of its slotted content.

#### Theming patterns

- Use the `size` prop with spacing tokens (`s`, `m`, `l`, `xl`, etc.) to control the vertical rhythm of the page.
- Use the `backgroundColor` prop with color tokens from your design system to create visually distinct sections.

#### Examples

**Centered Section with Padding**
```html
<ccm-section size="xl" backgroundColor="color-neutral-tint-90">
  <h2>Centered Content</h2>
  <p>This content is inside a container with a max-width.</p>
</ccm-section>
```

**Full-Width Section**
```html
<ccm-section :full-width="true" size="m" backgroundColor="color-primary-tint-10">
  <h2>Full-Width Content</h2>
  <p>This content spans the entire width of the viewport.</p>
</ccm-section>
```

