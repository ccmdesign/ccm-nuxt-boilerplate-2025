# ccmPagination Component Specification

**Component:** `ccmPagination`
**Location:** `src/components/ds/ccmPagination.vue`
**Status:** Draft
**Date:** 2025-10-23
**Reference:** [USWDS Pagination](https://designsystem.digital.gov/components/pagination/)

---

## Purpose

Enable navigation through content split into multiple pages based on content volume (search results, article collections, etc.). The component provides clear wayfinding through paginated content with strong accessibility support.

---

## Use Cases

### Primary Use Cases
1. **Search results** with bounded (discrete page count) or unbounded (unknown total) sets
2. **Multi-page collections** organized by category, tag, archive, or activity
3. **Content browsing** where segmentation improves discoverability

### Anti-patterns
- ❌ Don't use for meaningfully grouped content (use side navigation instead)
- ❌ Don't use for sequential steps requiring progress indication (use step indicator)
- ❌ Don't use for short collections under 3-4 screen lengths (show all items)

---

## Component Architecture

### Variants

1. **bounded** (default)
   - Discrete page count is known
   - Shows first and last page links
   - Overflow indicators only in slots 2 and 6
   - Previous disabled on page 1, Next disabled on last page

2. **unbounded**
   - Total page count unknown
   - No last page link
   - Always shows overflow in slot 7
   - Current page in slot 4 for pages 4+
   - Next always visible

3. **simple**
   - Minimal navigation: Previous, current page indicator, Next
   - No page numbers or overflow indicators
   - For small page sets (< 7 pages)

### States

- **Current page**: Visually highlighted, `aria-current="page"`
- **Previous disabled**: When on first page
- **Next disabled**: When on last page (bounded only)
- **Hover**: Interactive feedback on clickable elements
- **Focus**: Keyboard navigation support

---

## Props API

```typescript
interface PaginationProps {
  // Content props
  currentPage: number          // Required, 1-indexed current page
  totalPages?: number          // Total pages (omit for unbounded)
  ariaLabel?: string          // Nav landmark label (default: "Pagination")

  // Visual props
  size?: 's' | 'm' | 'l'      // Size variant (default: 'm')
  variant?: 'bounded' | 'unbounded' | 'simple'  // Pagination style (default: 'bounded')

  // Behavior props
  showFirstLast?: boolean     // Show first/last links (default: true for bounded)
  maxVisiblePages?: number    // Maximum visible page numbers (default: 7)
}
```

### Prop Details

**Content Props:**
- `currentPage`: 1-indexed page number, must be >= 1
- `totalPages`: Required for bounded variant, omitted for unbounded
- `ariaLabel`: Descriptive label for `<nav>` landmark

**Visual Props:**
- `size`: Controls spacing, font-size, touch target size
- `variant`: Determines pagination behavior (bounded/unbounded/simple)

**Behavior Props:**
- `showFirstLast`: Toggle first/last page links (only for bounded)
- `maxVisiblePages`: Control visible page slots (odd numbers work best)

---

## Events API

```typescript
// Emitted when user navigates to a different page
emit('page-change', newPage: number)
```

**Usage:**
```vue
<ccmPagination
  :current-page="page"
  :total-pages="50"
  @page-change="handlePageChange"
/>
```

---

## Accessibility Requirements

### ARIA Implementation

1. **Semantic wrapper**: `<nav aria-label="...">` around entire component
2. **List structure**: `<ul>` for screen reader enumeration
3. **Current page**: `aria-current="page"` on current page link
4. **Descriptive labels**: Each link includes "page" keyword
   - `aria-label="page 1"`
   - `aria-label="last page, page 50"`
5. **Disabled states**: Previous/Next buttons use `aria-disabled` when inactive

### Keyboard Navigation

- **Tab**: Move focus between page links
- **Enter/Space**: Activate focused link
- **Skip pattern**: Current page is a functional link (supports all navigation patterns)

### Screen Reader Considerations

- Page count announced via unordered list structure
- Current page clearly identified via `aria-current`
- Overflow indicators are decorative (aria-hidden)
- Navigation direction clear through Previous/Next labels

---

## CSS Variable Naming

Following Standard 1: `--_ccm-pagination-{property}`

```css
/* Spacing */
--_ccm-pagination-gap: var(--space-s);
--_ccm-pagination-item-padding: var(--space-xs);

/* Typography */
--_ccm-pagination-font-size: var(--font-size-base);
--_ccm-pagination-font-weight: var(--font-weight-medium);

/* Colors */
--_ccm-pagination-color: var(--color-text-primary);
--_ccm-pagination-background: var(--color-background-surface);
--_ccm-pagination-border-color: var(--color-border-subtle);

/* Current page */
--_ccm-pagination-current-color: var(--color-text-inverse);
--_ccm-pagination-current-background: var(--color-primary);
--_ccm-pagination-current-border-color: var(--color-primary);

/* Hover states */
--_ccm-pagination-hover-background: var(--color-background-hover);

/* Disabled states */
--_ccm-pagination-disabled-color: var(--color-text-disabled);
--_ccm-pagination-disabled-opacity: 0.5;

/* Touch targets */
--_ccm-pagination-min-touch-target: 44px;
```

---

## Design Token Integration

### Semantic Tokens (Preferred)

```css
/* Spacing */
--space-xs → item padding
--space-s → gap between items
--space-m → component padding (size: m)

/* Typography */
--font-size-sm → size: s
--font-size-base → size: m
--font-size-lg → size: l
--font-weight-medium → default weight

/* Colors */
--color-text-primary → default text color
--color-primary → current page background
--color-text-inverse → current page text
--color-background-hover → hover state
--color-text-disabled → disabled state
--color-border-subtle → borders
```

### Primitive Tokens (Fallback)

```css
/* Only when semantic tokens don't exist */
--color-gray-700 → text color fallback
--color-blue-600 → primary color fallback
```

---

## Component Structure

### Seven-Slot Layout (Bounded, page 10 of 50)

```
[ First ] [ ... ] [ 9 ] [ 10 ] [ 11 ] [ ... ] [ Last ]
```

**Slot Definitions:**
1. First page link (optional)
2. Overflow indicator (previous pages)
3. Previous page (current - 1)
4. **Current page** (highlighted)
5. Next page (current + 1)
6. Overflow indicator (next pages)
7. Last page link (optional)

### Simplified Layout (Simple variant)

```
[ ← Previous ] [ Page 10 of 50 ] [ Next → ]
```

---

## Implementation Checklist

### Phase 1: Core Component
- [ ] Create `src/components/ds/ccmPagination.vue`
- [ ] Implement props with TypeScript types
- [ ] Build computed `cssVars` mapping
- [ ] Add `defineOptions({ inheritAttrs: ... })`
- [ ] Implement seven-slot layout logic
- [ ] Add page calculation logic (first, last, visible pages)

### Phase 2: Variants
- [ ] Bounded variant (default)
- [ ] Unbounded variant (no last page)
- [ ] Simple variant (minimal UI)
- [ ] Size variants (s, m, l)

### Phase 3: Accessibility
- [ ] Wrap in `<nav>` with `aria-label`
- [ ] Use `<ul>` for page list structure
- [ ] Add `aria-current="page"` to current page
- [ ] Add descriptive `aria-label` to each page link
- [ ] Implement keyboard navigation
- [ ] Add focus styles

### Phase 4: Styling
- [ ] Define CSS variables following naming convention
- [ ] Implement base styles with CUBE CSS layers
- [ ] Add hover/focus states
- [ ] Add disabled states
- [ ] Ensure minimum touch targets (44px)
- [ ] Add responsive adjustments

### Phase 5: Validation
- [ ] All 10 component standards met
- [ ] CSS lint passes
- [ ] Token validation passes
- [ ] ESLint passes
- [ ] Manual testing all variants
- [ ] Keyboard accessibility tested

---

## Algorithm: Visible Page Calculation

For 7-slot layout with bounded pagination:

```javascript
function calculateVisiblePages(current, total, maxVisible = 7) {
  // Edge cases
  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  // Determine visible range
  const sidePages = Math.floor((maxVisible - 3) / 2) // Reserve 3 slots for first/last/current
  let startPage = Math.max(2, current - sidePages)
  let endPage = Math.min(total - 1, current + sidePages)

  // Adjust for edge proximity
  if (current <= sidePages + 1) {
    endPage = maxVisible - 2
  } else if (current >= total - sidePages) {
    startPage = total - maxVisible + 3
  }

  return {
    showFirst: current > sidePages + 1,
    showLast: current < total - sidePages,
    showStartEllipsis: startPage > 2,
    showEndEllipsis: endPage < total - 1,
    pages: Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i)
  }
}
```

---

## Design Decisions

### Why Seven Slots?
- Optimal horizontal layout without wrapping
- Accommodates first/last + overflow + current ± 1
- Consistent slot count across all pages maintains layout stability

### Why Functional Current Page Link?
- Supports all user navigation patterns (click, right-click, keyboard)
- Prevents inconsistent behavior vs other page links
- Enables "open in new tab" functionality
- USWDS recommendation for robustness

### Why Unbounded Variant?
- Real-time search results often have unknown total
- Streaming/lazy-loaded content
- Performance optimization (don't query total count)

---

## Testing Strategy

### Unit Tests
1. Page calculation logic for various scenarios
2. Prop validation (currentPage bounds, totalPages)
3. Event emission on navigation
4. Correct aria-current placement

### Integration Tests
1. Keyboard navigation flow
2. Screen reader announcements
3. Visual regression across variants
4. Responsive behavior

### Manual Tests
1. All size variants (s, m, l)
2. All pagination variants (bounded, unbounded, simple)
3. Edge cases (page 1, last page, middle pages)
4. Accessibility (keyboard, screen reader)
5. Touch target sizes on mobile

---

## Component Standards Compliance

| Standard | Status | Notes |
|----------|--------|-------|
| 1. CSS Variable Naming | ✅ | `--_ccm-pagination-{property}` pattern |
| 2. Style Binding | ✅ | Computed `cssVars` for size/color props |
| 3. inheritAttrs | ✅ | Environment-based configuration |
| 4. Scoped Styles | ✅ | `<style scoped>` with `.ccm-pagination` |
| 5. Accessibility | ✅ | Full ARIA implementation, keyboard nav |
| 6. Prop Organization | ✅ | Categorized with comments |
| 7. Prop Validation | ✅ | All props used, TypeScript types |
| 8. Default Values | ✅ | Production-ready defaults |
| 9. Graceful Degradation | ✅ | Functional without configuration |
| 10. Slot Naming | N/A | No layout slots (navigation component) |

---

## Related Components

- `ccmButton` - Shares size/variant patterns
- `ccmLink` - Navigation behavior
- Step Indicator - Alternative for sequential flows
- Side Navigation - Alternative for grouped content

---

## References

- [USWDS Pagination Component](https://designsystem.digital.gov/components/pagination/)
- [Component Standards](src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](src/content/docs/guidelines/component-design-decisions.md)
- [WAI-ARIA Authoring Practices: Pagination](https://www.w3.org/WAI/ARIA/apg/patterns/)

---

**Status:** Ready for implementation
**Next Steps:** Create component file, implement core logic, build variants