---
title: Every Layout Utilities
description: Stack, Cluster, Center, Grid, Reel patterns with token-driven spacing.
published: true
status: Ready
priority: High
category: Utilities
order: 11
hero:
  brow: Utilities
  title: Every Layout
  tagline: Token-driven layout primitives with data-attribute controls
---

### Every Layout Utilities

**File**: `public/css/base/everylayout.css`

Utilities implementing Stack, Cluster, Center, Grid, and Reel patterns with data-attribute hooks to control spacing and measures using design tokens.

#### Core patterns

- **Stack**: vertical rhythm between consecutive siblings
  - Base vars: `--_stack-space` (default `var(--space-s)`) 
  - Data control: `data-space` = `3xs|2xs|xs|s|m|l|xl|2xl|3xl`
  - Example: `<div class="stack" data-space="l">…</div>`

- **Cluster**: horizontal grouping with wrapping and gap
  - Base vars: `--_cluster-space` (default `var(--space-s)`) 
  - Data control: `data-space` = `3xs..3xl`
  - Split helpers: `[split-left]`, `[split-right]`

- **Center**: center content with max measure and side padding
  - Base vars: `--_center-measure` (default `1100px`), `--_center-padding` (default `var(--space-s)`) 
  - Data control: `data-measure` = `narrow|normal|wide|full`; optional `data-padding` (same scale as spacing)

- **Grid**: responsive auto-fill grid with fluid gap and min item width
  - Base vars: `--_grid-gap` (default `var(--space-s)`), `--_grid-min-width` (default `240px`)
  - Data control: `data-gap` = `3xs..3xl`, `data-min-width` = `xs|s|m|l|xl|2xl`

- **Reel**: horizontal scroll container with adjustable inter-item spacing
  - Base vars: `--_reel-space` (default `var(--space-s)`) 
  - Data control: `data-space` = `3xs..3xl`

#### Design token integration

All spacing controls map to the fluid spacing scale `--space-*`. Prefer semantic tokens when available.

#### Usage examples

```html
<!-- Stack -->
<div class="stack" data-space="m">
  <h2>Title</h2>
  <p>Paragraph</p>
  <button>Action</button>
  <!-- consecutive siblings receive margin-block-start: var(--_stack-space) -->
</div>

<!-- Cluster -->
<div class="cluster" data-space="s">
  <span>Left</span>
  <span split-left></span>
  <span>Right</span>
</div>

<!-- Center with measure and padding -->
<div class="center" data-measure="narrow" data-padding="l">
  <article>…</article>
  <!-- max-inline-size and padding-inline are token-driven -->
</div>

<!-- Grid with custom gap and min width -->
<div class="grid" data-gap="l" data-min-width="m">
  <div>Card</div>
  <div>Card</div>
  <div>Card</div>
</div>

<!-- Reel -->
<div class="reel" data-space="xs">
  <img src="/1.jpg" alt="" />
  <img src="/2.jpg" alt="" />
  <img src="/3.jpg" alt="" />
</div>
```

#### Implementation notes

- Prefer data attributes for authoring ergonomics; override with inline `style="--var: …"` when needed
- Utility classes are framework-agnostic; no Vue components required
- Use with semantic spacing utilities in `public/css/utils/space-utils.css` when appropriate



