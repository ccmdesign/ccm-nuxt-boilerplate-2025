---
title: ccmTopbar.vue
description: A simple, responsive top bar component for site navigation.
published: true
order: 5
hero:
  brow: Components
  title: ccmTopbar
  tagline: A navigation bar with a logo slot and a menu.
---

### ccmTopbar.vue

**File**: `components/ccmTopbar.vue`

**Purpose**: Provides a basic, responsive top navigation bar. It includes a slot for a logo or site title and a default navigation menu.

#### Props

This component currently has no props. Customization is done via slots and CSS.

#### Slots

- **`logo`**: Allows you to replace the default site name link with a custom logo or component.

#### Markup

The component uses a `cluster` layout from `everylayout.css` to manage the alignment of the logo and navigation. The `.margin-left:auto` utility class pushes the navigation to the right.

```html
<div class="topbar | cluster">
  <h1 class="topbar__title | h3">
    <slot name="logo"><nuxt-link to="/">site name</nuxt-link></slot>
  </h1>
  <nav class="margin-left:auto">
    <ul class="menu | cluster">
      <li><nuxt-link class="menu__item" to="/">Home</nuxt-link></li>
      <li><nuxt-link class="menu__item" to="/blog">Insights</nuxt-link></li>
      <li><nuxt-link class="menu__item" to="/test">Test</nuxt-link></li>
    </ul>
  </nav>
</div>
```

#### Styling hooks

The component has minimal styling and relies on utility classes and design tokens.

```css
.topbar__title {
  padding-block: var(--space-xs);
}

.menu__item {
  color: var(--color-base);
  text-decoration: none;
}

.menu__item:hover { 
  text-decoration: underline; 
}
```

#### Accessibility

- Renders a semantic `<nav>` element for the main menu.
- The site title/logo is wrapped in an `<h1>` by default, which may need to be adjusted depending on where the component is used to ensure correct heading hierarchy. Consider changing it to a `<div>` or another appropriate element if it's not the primary heading of the page.

#### Examples

**Default Topbar**
```html
<ccm-topbar />
```

**Topbar with Custom Logo**
```html
<ccm-topbar>
  <template #logo>
    <nuxt-link to="/">
      <img src="/logo.svg" alt="My Awesome Site">
    </nuxt-link>
  </template>
</ccm-topbar>
```

