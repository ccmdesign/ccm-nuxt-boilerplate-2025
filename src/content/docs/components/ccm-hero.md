---
title: ccmHero.vue
description: A flexible, themeable hero component for page headers.
published: true
order: 15
hero:
  brow: Components
  title: ccmHero
  tagline: A customizable hero with slots for top bar, main content, and footer.
---

### ccmHero.vue

**File**: `components/ccmHero.vue`

**Purpose**: Renders a prominent hero section, typically used at the top of a page. It supports a brow, title, and tagline, and provides slots for a top bar, main content, and a footer area.

#### Props

- **brow**: `String` | default `Brow` — A small piece of text appearing above the main title.
- **title**: `String` | default `Hero` — The main `<h1>` title for the hero section.
- **tagline**: `String` | default `Tagline` — A paragraph of text that appears below the title.
- **backgroundColor**: `String` | default `''` — Sets the background color. Pass a token name like `color-primary-tint-20`.
- **size**: `String` | default `l` — Primarily intended for controlling spacing, though not fully implemented for padding in the current version.
- **hideTop**: `Boolean` | default `false` — Hides the `top` slot, which contains the `ccmTopbar` by default.
- **hideBottom**: `Boolean` | default `true` — Hides the `bottom` slot.
- **variant**: `String` | default `default` — A string that can be used to apply different styles. The `minimal` variant removes the `aspect-ratio`.

#### Slots

- **`top`**: For content at the very top of the hero (e.g., navigation). Defaults to `<ccm-topbar>`.
- **`default`**: The main content of the hero. Defaults to an `hgroup` with `brow`, `title`, and `tagline`.
- **`bottom`**: For content at the bottom of the hero. Hidden by default.

#### Internal variables (CSS Custom Properties)

- `--_ccm-hero-padding-block`: default `var(--space-l)` — Defines the vertical padding for the main and bottom sections.
- `--_ccm-hero-background-color`: default `var(--color-primary-tint-20)` — Controls the `background-color`. Mapped from the `backgroundColor` prop.

#### Markup

```html
<header 
  class="ccm-hero" 
  :style="{
    '--_ccm-hero-background-color': `var(--${backgroundColor})`
  }"
>
  <div class="ccm-hero__top" v-if="!hideTop">
    <slot name="top">
      <ccm-topbar class="ccm-hero__top | center"/>
    </slot>
  </div>
  
  <div class="ccm-hero__main | center">
    <slot>
      <!-- Default hgroup content -->
    </slot>
  </div>
  
  <div class="ccm-hero__bottom | center">
    <slot name="bottom" />
  </div>
</header>
```

#### Styling hooks

```css
.ccm-hero {
  background-color: var(--_ccm-hero-background-color);
  aspect-ratio: 16/7;
  display: flex;
  flex-direction: column;
}

.ccm-hero__main {
  padding-block: var(--_ccm-hero-padding-block);
}

.ccm-hero[variant="minimal"] { 
  aspect-ratio: unset; 
}
```

#### Accessibility

- Renders a semantic `<header>` element.
- The default slot includes a semantic `<h1>`, which is crucial for page structure and SEO.

#### Examples

**Default Hero**
```html
<ccm-hero
  brow="Welcome To"
  title="The Main Page"
  tagline="This is a hero with all the default settings."
  backgroundColor="color-neutral-tint-95"
/>
```

**Minimal Hero with Custom Content**
```html
<ccm-hero variant="minimal" :hide-top="true" backgroundColor="color-accent-tint-20">
  <h2>A Simpler Hero</h2>
  <p>With custom content slotted in.</p>
</ccm-hero>
```

