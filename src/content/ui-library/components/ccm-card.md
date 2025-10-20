---
title: ccmCard.vue
description: Accessible, themeable card/teaser for links and content previews.
published: true
order: 21
hero:
  brow: Components
  title: ccmCard
  tagline: Accessible card with CTA and image slot
---

### ccmCard.vue

**File**: `components/ccmCard.vue`

**Purpose**: Accessible, themeable card/teaser for links and content previews.

#### Props

- **to**: String | optional — when present, renders as `NuxtLink` and sets `aria-describedby` to CTA id
- **title**: String | optional — used to generate stable CTA id
- **image**: String | optional — image URL
- **imageAlt**: String | optional — alt text, empty string allowed for decorative
- **size**: String | default `l` — controls spacing via `--space-{size}`
- **backgroundColor**: String | default `color-primary-tint-20` — token name (without `var(-- )` wrapper)
- **ctaText**: String | default `Read more` — text for visually-hidden CTA

#### Internal variables (CSS Custom Properties)

Set at root `.ccm-card` and overridden via inline style bindings or external CSS:

- `--_card-padding` — default `var(--space-l)`; used on image and text wrappers
- `--_card-border-radius` — default `var(--border-radius-l)`
- `--_card-gap` — default `var(--space-m)`
- `--_card-background-color` — default `var(--color-primary-tint-20)`
- `--_card-border-width` — default `2px`
- `--_card-border-style` — default `solid`
- `--_card-color` — default `var(--color-primary-tint-80)`

#### Markup

Root element is `div` or `NuxtLink` depending on `to` prop. The image slot comes second in DOM but can be ordered visually with CSS.

```html
<component
  :is="isLink ? 'NuxtLink' : 'div'"
  class="ccm-card"
  v-bind="wrapperAttrs"
  :style="{
    '--_card-padding': `var(--space-${size})`,
    '--_card-background-color': `var(--${backgroundColor})`
  }"
>
  <div class="ccm-card__text">
    <slot />
    <span v-if="isLink" :id="ctaId" class="visually-hidden" aria-hidden="true">{{ ctaText }}</span>
  </div>

  <slot name="image">
    <img class="ccm-card__image" v-if="image" :src="image" :alt="imageAlt || ''" />
    <div v-else class="ccm-card__image" aria-hidden="true"></div>
  </slot>
</component>
```

#### Styling hooks

```css
.ccm-card {
  display: flex;
  flex-direction: column;
  border: var(--_card-border-width) var(--_card-border-style) var(--_card-color);
  border-radius: var(--_card-border-radius);
  gap: var(--_card-gap);
  text-decoration: none;
  color: var(--_card-color);
}

.ccm-card__text { padding: 0 var(--_card-padding) var(--_card-padding); }
.ccm-card__image {
  order: -1;
  padding: var(--_card-padding);
  background-color: var(--_card-background-color);
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: var(--_card-border-radius);
}
```

#### Accessibility

- Uses visually hidden CTA text announced via `aria-describedby` on the link wrapper when `to` is provided
- Decorative images supported via empty `alt` string
- Entire card is a link when `to` exists; otherwise, non-interactive container

#### Theming patterns

- Prefer setting design tokens via CSS custom properties on the parent scope
- Common overrides:
  - `--_card-padding` → adjust density per layout
  - `--_card-background-color` → use semantic tokens like `--surface-muted`
  - `--_card-border-radius` → align with container radius scale

#### Examples

```html
<ccm-card
  to="/blog/my-post"
  title="My Post"
  size="m"
  backgroundColor="surface-muted"
>
  <template #default>
    <h3>My Post</h3>
    <p>Short description…</p>
  </template>
  <template #image>
    <img src="/cover.jpg" alt="" />
  </template>
</ccm-card>
```


