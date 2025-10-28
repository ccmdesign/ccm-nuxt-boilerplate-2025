---
title: ccmCard.vue
description: Accessible, themeable card/teaser for links and content previews.
published: true
priority: High
category: Content
hasDocs: false
hasDemo: false
hasComponent: true
component_type: organism
hero:
  brow: Components
  title: ccmCard
  tagline: Accessible card with CTA and image slot
---

### ccmCard.vue

**File**: `src/components/ds/ccmCard.vue`

**Purpose**: Accessible, themeable card/teaser for links and content previews.

#### Props

- **to**: String | optional — destination URL for the card link
- **title**: String | optional — used for `aria-label` and to generate stable CTA id
- **image**: String | optional — image URL
- **size**: String | default `l` — controls spacing via `--space-{size}`
- **backgroundColor**: String | default `color-primary-tint-20` — token name (without `var(-- )` wrapper)

#### Internal variables (CSS Custom Properties)

Set at root `.ccm-card` and overridden via inline style bindings or external CSS:

- `--_card-padding` — default `var(--space-l)`; used on image and text wrappers
- `--_card-border-radius` — default `var(--border-radius-l)`
- `--_card-gap` — default `var(--space-m)`
- `--_card-background-color` — default `var(--color-primary-tint-20)`
- `--_card-border-width` — default `2px`
- `--_card-border-style` — default `solid`
- `--_card-color` — default `var(--color-primary-tint-80)`

#### Slots

- **`default`**: Main card content (typically heading and description)
- **`image`**: Custom image slot; defaults to `<img>` element using `image` prop
- **`action`**: CTA text for the card; defaults to empty but used for `aria-describedby`

#### Markup

Root element is always a `<nuxt-link>`. The image slot comes first in the slot definition but is visually ordered via CSS.

```html
<nuxt-link
  class="ccm-card"
  :to="to"
  :aria-label="title"
  :aria-describedby="ctaId"
  :image="image"
  :style="{
    '--_card-padding': `var(--space-${size})`,
    '--_card-background-color': `var(--${backgroundColor})`
  }"
>
  <slot name="image">
    <img class="ccm-card__image" v-if="image" :src="image" :alt="title" />
    <div v-else class="ccm-card__image"></div>
  </slot>

  <div class="ccm-card__text">
    <slot />
  </div>

  <span class="ccm-card__action" aria-hidden="true" :id="ctaId">
    <slot name="action">{{ action }}</slot>
  </span>
</nuxt-link>
```

#### Styling hooks

```css
.ccm-card {
  display: flex;
  flex-direction: column;
  border: var(--_card-border-width) var(--_card-border-style) var(--_card-color);
  overflow: hidden;
  gap: var(--_card-gap);
  text-decoration: none;
  color: var(--_card-color);
  border-radius: var(--_card-border-radius);
}

.ccm-card * {
  cursor: pointer;
}

.ccm-card__text {
  flex: 1;
  padding: 0 var(--_card-padding) var(--_card-padding);
}

.ccm-card__image {
  padding: var(--_card-padding);
  background-color: var(--_card-background-color);
  width: 100%;
  aspect-ratio: 16/9;
}

.ccm-card__action {
  padding: var(--_card-padding);
}
```

#### Accessibility

- Uses `aria-label` set from the `title` prop for the card link
- Uses `aria-describedby` to reference the CTA text in the `action` slot
- Image alt text is automatically set from the `title` prop
- Entire card is an interactive link element

#### Theming patterns

- Prefer setting design tokens via CSS custom properties on the parent scope
- Common overrides:
  - `--_card-padding` → adjust density per layout
  - `--_card-background-color` → use semantic tokens like `--surface-muted`
  - `--_card-border-radius` → align with container radius scale

#### Examples

**Basic Card with Image Prop**
```html
<ccm-card
  to="/blog/my-post"
  title="My Post"
  image="/cover.jpg"
  size="m"
  backgroundColor="color-neutral-tint-90"
>
  <h3>My Post</h3>
  <p>Short description of the post…</p>
</ccm-card>
```

**Card with Custom Image Slot**
```html
<ccm-card
  to="/blog/my-post"
  title="My Post"
  size="l"
>
  <h3>My Post</h3>
  <p>Short description…</p>

  <template #image>
    <img src="/cover.jpg" alt="Custom alt text" />
  </template>

  <template #action>
    Read more →
  </template>
</ccm-card>
```


