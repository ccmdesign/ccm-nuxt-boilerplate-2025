# ccmBreadcrumbs Component Specification

**Component Name:** `ccmBreadcrumbs`
**File:** `src/components/ds/ccmBreadcrumbs.vue`
**Created:** 2025-10-23
**Status:** Specification Phase

---

## Purpose

The breadcrumbs component provides hierarchical navigation that helps users understand their current location within the site structure and navigate back through parent pages. It displays a clickable path from the home page to the current page.

---

## Use Cases

1. **Documentation Navigation:** Show path through nested documentation sections
2. **E-commerce Navigation:** Display category hierarchy (Home > Electronics > Laptops)
3. **Blog Post Navigation:** Show category/tag path to current article
4. **Multi-level Navigation:** Any site with hierarchical page structure

---

## Component API

### Props

```typescript
interface BreadcrumbsProps {
  // Content props
  items: BreadcrumbItem[]           // Array of breadcrumb items
  separator: string                 // Separator between items (default: '/')

  // Visual props
  size: string                      // Size token: 's' | 'm' | 'l' (default: 'm')
  variant: string                   // Display variant (default: 'default')

  // Accessibility props
  ariaLabel: string | null          // Custom aria-label (default: 'Breadcrumb navigation')

  // Behavior props
  hideHomeLabel: boolean            // Hide home text on mobile (default: true)
  scrollable: boolean               // Enable horizontal scroll for long trails (default: true)
}

interface BreadcrumbItem {
  label: string                     // Display text
  href: string                      // Link URL (use empty string for current page)
  icon?: string                     // Optional icon name
  isCurrent?: boolean               // Mark as current page
}
```

### Slots

```typescript
// Named slots for customization
#separator                          // Custom separator content (overrides separator prop)
#home-icon                          // Custom home icon (first item)
```

### Events

None (uses standard `<NuxtLink>` navigation)

---

## Variants

### Default Variant
Standard breadcrumb trail with text links and separators.

### Compact Variant (`variant="compact"`)
Reduced spacing, smaller text for dense layouts.

---

## States

1. **Default:** Normal link state
2. **Hover:** Link hover effect with underline
3. **Focus:** Keyboard focus with outline
4. **Current:** Current page (non-interactive, bold styling)
5. **Disabled:** (Not applicable for breadcrumbs)

---

## CSS Variables

Following the `--_ccm-breadcrumbs-{property}` naming pattern:

```css
/* Sizing & Spacing */
--_ccm-breadcrumbs-font-size: var(--text-size-m);
--_ccm-breadcrumbs-gap: var(--space-xs);
--_ccm-breadcrumbs-padding-block: var(--space-xs);
--_ccm-breadcrumbs-padding-inline: var(--space-m);

/* Colors */
--_ccm-breadcrumbs-link-color: var(--color-text-link);
--_ccm-breadcrumbs-current-color: var(--color-text-strong);
--_ccm-breadcrumbs-separator-color: var(--color-text-muted);

/* Interactive States */
--_ccm-breadcrumbs-link-hover-color: var(--color-text-link-hover);
--_ccm-breadcrumbs-underline-offset: 0.25em;
--_ccm-breadcrumbs-outline-offset: 3px;

/* Scrolling */
--_ccm-breadcrumbs-max-width: 100%;
```

---

## Design Token References

### Semantic Tokens (Preferred)
- `--color-text-link` → Link color
- `--color-text-link-hover` → Link hover color
- `--color-text-strong` → Current page color (bold)
- `--color-text-muted` → Separator color
- `--space-xs` → Gap between items
- `--space-m` → Inline padding
- `--text-size-s/m/l` → Font size variants

### Primitive Tokens (Fallback)
- `--color-base-700` → Link color fallback
- `--color-base-900` → Current page fallback
- `--color-base-500` → Separator fallback

---

## Accessibility Requirements

### ARIA Attributes

```html
<nav
  class="ccm-breadcrumbs"
  role="navigation"
  aria-label="Breadcrumb navigation"
>
  <ol>
    <li>
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
    </li>
    <li>
      <a href="/docs">Documentation</a>
      <span aria-hidden="true">/</span>
    </li>
    <li>
      <a href="/docs/components" aria-current="page">Components</a>
    </li>
  </ol>
</nav>
```

### Requirements

1. **Semantic HTML:**
   - Use `<nav>` element with `role="navigation"`
   - Use ordered list (`<ol>`) for breadcrumb trail
   - Use `<a>` tags for all links

2. **ARIA:**
   - `aria-label` on `<nav>` for context (default: "Breadcrumb navigation")
   - `aria-current="page"` on current page link
   - `aria-hidden="true"` on decorative separators

3. **Keyboard Navigation:**
   - All links accessible via Tab
   - Standard link focus indicators
   - Current page is not a link (or non-interactive link)

4. **Screen Readers:**
   - Ordered list announces "list of X items"
   - Current page announced with "current page"
   - Separators hidden from announcement

---

## Responsive Behavior

### Mobile (≤480px)
- Hide home label text, show only home icon
- Enable horizontal scrolling if `scrollable: true`
- Use `overflow-x: auto` with scroll snap

### Tablet/Desktop (>480px)
- Show full breadcrumb labels
- Wrap to multiple lines if needed (configurable)

### Long Breadcrumb Trails
```css
.ccm-breadcrumbs__list {
  overflow-x: auto;
  scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch;
}

.ccm-breadcrumbs__item {
  scroll-snap-align: center;
}
```

---

## Implementation Checklist

### Phase 1: Core Structure
- [ ] Create `ccmBreadcrumbs.vue` in `src/components/ds/`
- [ ] Set up `<nav>` with `<ol>` list structure
- [ ] Implement props with TypeScript types
- [ ] Add `defineOptions({ inheritAttrs })` configuration

### Phase 2: Styling
- [ ] Define all CSS variables following `--_ccm-breadcrumbs-*` pattern
- [ ] Create computed `cssVars` for prop-driven styling
- [ ] Implement size variants (s/m/l)
- [ ] Add variant attribute selectors
- [ ] Style current page (bold, non-interactive)
- [ ] Style separators with `aria-hidden`

### Phase 3: Accessibility
- [ ] Add `role="navigation"` to `<nav>`
- [ ] Add `aria-label` prop with default value
- [ ] Add `aria-current="page"` to current item
- [ ] Add `aria-hidden="true"` to separators
- [ ] Implement keyboard navigation support
- [ ] Test with screen reader

### Phase 4: Responsive & UX
- [ ] Hide home label on mobile (conditional rendering)
- [ ] Implement horizontal scrolling for long trails
- [ ] Add scroll snap behavior
- [ ] Test on mobile devices
- [ ] Ensure touch-friendly tap targets

### Phase 5: Advanced Features
- [ ] Support custom separators via slot
- [ ] Support custom home icon via slot
- [ ] Handle NuxtLink vs external links
- [ ] Add truncation for very long labels (optional)

---

## Standards Validation

Verify compliance with all 10 Component Standards:

1. **Standard 1 - CSS Variable Naming:** ✓
   All variables use `--_ccm-breadcrumbs-{property}` pattern

2. **Standard 2 - Style Binding Strategy:** ✓
   Props map to CSS variables via computed `cssVars`

3. **Standard 3 - Props as Attributes:** ✓
   Uses `defineOptions({ inheritAttrs: import.meta.env.PROD ? false : true })`

4. **Standard 4 - Scoped Styles:** ✓
   Uses `<style scoped>` with `.ccm-breadcrumbs` root class

5. **Standard 5 - Accessibility:** ✓
   Implements `role`, `aria-label`, `aria-current`, `aria-hidden`

6. **Standard 6 - Prop Organization:** ✓
   Props organized with category comments (Content, Visual, Accessibility, Behavior)

7. **Standard 7 - Prop Validation:** ✓
   All props are used in template or cssVars

8. **Standard 8 - Default Values:** ✓
   Production-ready defaults (no placeholder text)

9. **Standard 9 - Graceful Degradation:** ✓
   Component works with empty items array (shows nothing, no errors)

10. **Standard 10 - Slot Naming:** ✓
    Semantic slots acceptable (`#separator`, `#home-icon`) as they have specific, unchanging purpose

---

## Usage Examples

### Basic Usage
```vue
<ccmBreadcrumbs
  :items="[
    { label: 'Home', href: '/' },
    { label: 'Documentation', href: '/docs' },
    { label: 'Components', href: '/docs/components', isCurrent: true }
  ]"
/>
```

### Custom Separator
```vue
<ccmBreadcrumbs :items="breadcrumbItems">
  <template #separator>
    <span>›</span>
  </template>
</ccmBreadcrumbs>
```

### Size Variants
```vue
<ccmBreadcrumbs :items="items" size="s" />
<ccmBreadcrumbs :items="items" size="m" />
<ccmBreadcrumbs :items="items" size="l" />
```

### Compact Variant
```vue
<ccmBreadcrumbs :items="items" variant="compact" />
```

---

## Testing Considerations

1. **Manual Testing:**
   - Test all size variants
   - Verify current page styling
   - Check keyboard navigation
   - Test screen reader announcement
   - Verify mobile responsive behavior
   - Test horizontal scrolling with long trails

2. **Accessibility Testing:**
   - Lighthouse accessibility audit
   - NVDA/JAWS screen reader testing
   - Keyboard-only navigation
   - Color contrast validation

3. **Edge Cases:**
   - Empty items array
   - Single item (home only)
   - Very long breadcrumb trail (10+ items)
   - Items with very long labels
   - Items without href (should handle gracefully)

---

## Known Limitations

1. **Dropdown Navigation:** Advanced dropdown pattern (from web.dev reference) is NOT included in v1. This would require significant JavaScript logic for alternate route selection.

2. **Truncation:** Label truncation is not automatically handled. Consider adding in future iteration if needed.

3. **Schema.org Markup:** Structured data (JSON-LD) for breadcrumbs is not included. This would be handled at the page level, not component level.

---

## Related Components

- `ccmTopbar` - Often contains breadcrumbs
- `ccmNavigation` - Primary navigation component
- `NuxtLink` - Nuxt's routing component (used internally)

---

## References

- [Web.dev Breadcrumbs Pattern](https://web.dev/patterns/components/breadcrumbs)
- [Component Standards](../../../src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](../../../src/content/docs/guidelines/component-design-decisions.md)
- [ARIA: navigation role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/navigation_role)
- [aria-current attribute](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current)

---

**Next Steps:**
1. Implement `ccmBreadcrumbs.vue` following this specification
2. Validate against all 10 Component Standards
3. Create comprehensive documentation with examples
4. Create demo page showcasing all variants and states