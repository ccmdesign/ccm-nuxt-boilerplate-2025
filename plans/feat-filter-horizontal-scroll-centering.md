# feat: Horizontal Scroll with Active Filter Centering

**Created**: 2026-01-15
**Type**: Enhancement
**Status**: Draft

---

## Overview

Transform the project category filter strip in `/projects/[category]/index.vue` from a static centered layout to a horizontally scrollable container where the active filter is always centered in the viewport. This creates a carousel-like experience that scales gracefully with many filter options.

---

## Problem Statement / Motivation

Currently, the filter buttons use a `cluster` CSS composition class with `justify-content: center`, which:
- Does not scale well when many date filters exist (potential overflow/wrap issues)
- Lacks visual emphasis on the currently selected filter
- Doesn't provide a native mobile-friendly swipe interaction

The proposed solution creates a smooth, touch-friendly horizontal scroll experience where the active filter is always prominently centered.

---

## Proposed Solution

Replace the `cluster` layout with a horizontally scrollable `reel` container and implement automatic centering of the active filter using `scrollIntoView({ behavior: 'smooth', inline: 'center' })`.

### High-Level Approach

```
┌─────────────────────────────────────────────────────────┐
│                    Viewport                              │
│                                                         │
│  ← [2023]  [2024-Q1]  [▌2024-Q2▌]  [2024-Q3]  [All] →   │
│                        ↑ Active                         │
│                      (centered)                         │
└─────────────────────────────────────────────────────────┘
```

---

## Technical Considerations

### Architecture

- **Container Change**: Replace `cluster` class with `reel` class on filter container
- **State Management**: Add template ref for scroll container element
- **Centering Logic**: Use native `scrollIntoView` API with `inline: 'center'`

### Files to Modify

| File | Changes |
|------|---------|
| [index.vue](src/pages/projects/[category]/index.vue) | Replace cluster with reel, add scroll centering logic |
| [reel.css](src/public/css/composition/reel.css) | May need filter-specific variant or padding adjustments |
| [ccmTabButton.vue](src/components/ds/molecules/ccmTabButton.vue) | Review `scale(2)` transform compatibility |

### Implementation Pattern

```vue
<!-- Template -->
<div ref="filterContainer" class="reel filter-scroll" data-space="m">
  <ccm-tab-button
    v-for="filter in dateFilters"
    :key="filter.value"
    :ref="el => setFilterRef(filter.value, el)"
    :active="selectedFilter === filter.value"
    @click="selectFilter(filter.value)"
  >
    {{ filter.label }}
  </ccm-tab-button>
</div>
```

```javascript
// Centering logic
function centerActiveFilter() {
  const activeEl = filterRefs.value[selectedFilter.value]
  if (activeEl) {
    activeEl.$el.scrollIntoView({
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
      inline: 'center'
    })
  }
}
```

### CSS Requirements

```css
.filter-scroll {
  scroll-snap-type: x proximity;
  scroll-padding-inline: 50%;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Hide scrollbar */
}

.filter-scroll::-webkit-scrollbar {
  display: none;
}

/* Enable centering for first/last items */
.filter-scroll::before,
.filter-scroll::after {
  content: '';
  flex: 0 0 calc(50vw - var(--filter-width) / 2);
}
```

### Performance

- Use `passive: true` on scroll event listeners
- Avoid layout thrashing by batching DOM reads
- Leverage CSS `scroll-behavior: smooth` where possible

### Security

No security implications - UI-only change with no user input handling changes.

---

## Acceptance Criteria

### Functional Requirements

- [ ] Active filter is horizontally centered in viewport on page load
- [ ] Clicking a filter scrolls it to center with smooth animation
- [ ] Manual scrolling/swiping works naturally on touch devices
- [ ] First and last filters can be centered (container has edge padding)
- [ ] Works correctly when filters are dynamically loaded (async data)

### Accessibility Requirements

- [ ] Keyboard navigation (Arrow keys) centers focused filter
- [ ] `prefers-reduced-motion` disables smooth scrolling
- [ ] Filter container is focusable with proper ARIA attributes
- [ ] Screen readers announce filter state changes

### Visual Requirements

- [ ] No visible scrollbar (hidden but functional)
- [ ] Smooth 300ms scroll animation (CSS or native)
- [ ] Current `scale(2)` active state preserved
- [ ] Works at all viewport widths (mobile to desktop)

### Testing Requirements

- [ ] Manual test on Chrome, Safari, Firefox
- [ ] Test touch interactions on iOS and Android
- [ ] Test keyboard navigation flow
- [ ] Verify reduced motion preference handling

---

## Success Metrics

- Filter strip works smoothly at any number of filters (1 to 20+)
- No visual jank during scroll animations
- Touch gestures feel native on mobile devices
- Accessibility audit passes for keyboard and screen reader

---

## Dependencies & Risks

### Dependencies

- Existing `reel.css` composition class
- `ccmTabButton` component ref access

### Risks

| Risk | Mitigation |
|------|------------|
| `scale(2)` transform may clip in scroll container | Test thoroughly; may need `overflow: visible` on items |
| Browser inconsistencies with `scrollIntoView` | Use feature detection; fallback to manual scroll calculation |
| Performance on low-end devices | Use passive listeners; minimize JS during scroll |

---

## Open Questions

1. **Edge centering**: Should first/last filters center with empty space, or clamp to edges?
   - **Recommendation**: Add padding to enable true centering for all items

2. **URL synchronization**: Should filter selection persist in URL (`?filter=2024-01`)?
   - **Recommendation**: Yes, for shareability - implement as follow-up if not in initial scope

3. **Keyboard behavior**: Should arrow key focus change trigger centering, or only Enter/Space selection?
   - **Recommendation**: Center on focus change for better keyboard UX

---

## Implementation Checklist

### Phase 1: Core Scroll Container

- [ ] Replace `cluster` with `reel` class on filter container
- [ ] Add scroll-hiding CSS (`.filter-scroll` class)
- [ ] Add edge padding for first/last item centering
- [ ] Verify horizontal scroll works manually

### Phase 2: Programmatic Centering

- [ ] Add template ref to filter container
- [ ] Create `filterRefs` map for individual button refs
- [ ] Implement `centerActiveFilter()` function
- [ ] Call centering on filter click
- [ ] Call centering on `onMounted` after data loads

### Phase 3: Accessibility

- [ ] Add `prefers-reduced-motion` check
- [ ] Implement keyboard arrow navigation with centering
- [ ] Add `role="tablist"` and `aria-selected` attributes
- [ ] Test with VoiceOver/NVDA

### Phase 4: Polish

- [ ] Fine-tune animation timing/easing
- [ ] Test across browsers and devices
- [ ] Handle window resize (optional re-center)
- [ ] Add visual overflow indicators (optional gradient edges)

---

## References & Research

### Internal References

- Current filter implementation: [index.vue:1-26](src/pages/projects/[category]/index.vue#L1-L26)
- Filter state management: [index.vue:34-79](src/pages/projects/[category]/index.vue#L34-L79)
- Tab button component: [ccmTabButton.vue](src/components/ds/molecules/ccmTabButton.vue)
- Reel composition: [reel.css](src/public/css/composition/reel.css)
- Existing scrollIntoView usage: [useEnhancedDocumentation.ts:236-242](src/composables/useEnhancedDocumentation.ts#L236-L242)

### External References

- [MDN scrollIntoView](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView)
- [CSS Scroll Snap](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap)
- [Vue Template Refs](https://vuejs.org/guide/essentials/template-refs.html)
- [VueUse useScroll](https://vueuse.org/core/useScroll/)

### Code Examples

<details>
<summary>Complete Vue implementation pattern</summary>

```vue
<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'

const filterContainer = ref(null)
const filterRefs = ref({})
const selectedFilter = ref('all')

// Reduced motion preference
const prefersReducedMotion = ref(
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
)

function setFilterRef(value, el) {
  if (el) filterRefs.value[value] = el
}

async function centerActiveFilter() {
  await nextTick()
  const activeEl = filterRefs.value[selectedFilter.value]
  if (activeEl?.$el) {
    activeEl.$el.scrollIntoView({
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
      inline: 'center'
    })
  }
}

function selectFilter(value) {
  selectedFilter.value = value
  centerActiveFilter()
}

// Center on mount after data loads
onMounted(() => {
  centerActiveFilter()
})

// Re-center when filter changes externally
watch(selectedFilter, centerActiveFilter)
</script>
```

</details>
