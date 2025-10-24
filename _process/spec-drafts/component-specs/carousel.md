# Carousel Component Specification

**Component Name**: `ccmCarousel.vue`
**Target Directory**: `src/components/ds/`
**Status**: Draft - Initial Specification
**Created**: 2025-10-23

---

## Overview

An **accessible carousel component** that displays a scrollable collection of items with smooth scroll-snap behavior, pagination controls, keyboard navigation, and comprehensive ARIA support. Built on modern web standards for performance and progressive enhancement.

### Philosophy

- ✅ **Progressive enhancement**: Works as scrollable container without JavaScript
- ✅ **Scroll-snap native**: Leverages CSS scroll-snap for smooth, performant scrolling
- ✅ **Keyboard accessible**: Full arrow key navigation and focus management
- ✅ **Screen reader friendly**: Proper ARIA labels and live region announcements
- ✅ **Touch optimized**: Native browser scroll handles touch gestures automatically
- ✅ **Performance first**: Lazy loading, IntersectionObserver, and minimal re-renders
- ✅ **Flexible**: Multiple pagination types, autoplay, and extensive customization

---

## Reference Guidance

Based on [Web.dev Carousel Pattern](https://web.dev/patterns/components/carousel)

### Key Accessibility Requirements

1. **Root element**: `aria-roledescription="carousel"` with `tabindex="-1"` for programmatic focus
2. **Scroller container**: `role="group"` with `aria-label` and `aria-live="polite"`
3. **Item semantics**: Each item has `aria-label` with position (e.g., "1 of 5")
4. **Control states**: Prev/Next buttons disabled at boundaries, focus shifts intelligently
5. **Pagination**: `role="tablist"` with `role="tab"` and `aria-selected` on items
6. **Keyboard support**: Arrow keys navigate items, Tab reaches controls, Home/End jump to ends

### Performance Optimizations

- **Lazy loading**: `loading="lazy"` on images outside viewport
- **Inert attribute**: Non-visible items marked inert to reduce interaction overhead
- **IntersectionObserver**: Tracks current item with 60% threshold for accuracy
- **Will-change optimization**: Applied during scroll for smoother transitions
- **Cleanup**: Observers and timers destroyed on unmount

### Scroll Behavior Best Practices

- `scroll-snap-type: x mandatory` with configurable `scroll-snap-align`
- `overscroll-behavior-x: contain` prevents pull-to-refresh interference
- `scroll-padding-inline` ensures proper alignment with container gutters
- Smooth scroll disabled when `prefers-reduced-motion` is set
- RTL support with mirrored controls and reversed scroll direction

---

## Component Architecture

### Props Organization

```typescript
defineProps({
  // Content props
  items: { type: Array, default: () => [] },
  // Array of carousel items (flexible structure)

  // Visual props
  size: { type: String, default: 'm' },
  // Options: 'xs', 's', 'm', 'l', 'xl'

  variant: { type: String, default: 'default' },
  // Options: 'default', 'minimal', 'gallery', 'full-width', 'contained'

  paginationType: { type: String, default: 'dots' },
  // Options: 'dots', 'thumbnails', 'none'

  itemWidth: { type: String, default: '80%' },
  // Width of each carousel item

  gap: { type: String, default: 's' },
  // Space between items (references --space-{gap})

  // Accessibility props
  ariaLabel: { type: String, default: 'Carousel' },
  itemAriaRoleDescription: { type: String, default: 'slide' },

  // Behavior props
  autoplay: { type: Boolean, default: false },
  autoplayInterval: { type: Number, default: 5000 },
  loop: { type: Boolean, default: false },
  showControls: { type: Boolean, default: true },
  showPagination: { type: Boolean, default: true },
  snapAlign: { type: String, default: 'center' },
  // Options: 'start', 'center', 'end'

  pauseOnHover: { type: Boolean, default: true },
  pauseOnFocus: { type: Boolean, default: true }
})
```

### Emits

```typescript
const emit = defineEmits(['change', 'autoplay:start', 'autoplay:stop'])
```

---

## Template Structure

```vue
<template>
  <div
    class="ccm-carousel"
    :variant="variant"
    :style="cssVars"
    aria-roledescription="carousel"
    tabindex="-1"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <!-- Previous Button -->
    <button
      v-if="showControls"
      ref="prevButtonRef"
      type="button"
      class="ccm-carousel__control ccm-carousel__control--prev"
      :aria-label="`Previous ${itemAriaRoleDescription}`"
      :disabled="!canScrollPrev"
      @click="scrollToPrev"
    >
      <slot name="icon-prev">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </slot>
    </button>

    <!-- Scroller Container -->
    <div
      ref="scrollerRef"
      class="ccm-carousel__scroller"
      role="group"
      :aria-label="`${ariaLabel} items`"
      aria-live="polite"
      tabindex="-1"
      @scroll="handleScroll"
      @keydown="handleKeyDown"
    >
      <slot name="items" :items="items" :current-index="currentIndex">
        <!-- Default: render items array -->
        <div
          v-for="(item, index) in items"
          :key="item.id || index"
          ref="itemRefs"
          class="ccm-carousel__item"
          :aria-label="`${index + 1} of ${items.length}`"
          :aria-roledescription="itemAriaRoleDescription"
          :inert="shouldBeInert(index)"
        >
          <slot name="item" :item="item" :index="index" :is-active="currentIndex === index">
            <!-- Default item rendering -->
            <div class="ccm-carousel__item-content">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.alt || item.title || ''"
                loading="lazy"
                class="ccm-carousel__image"
              />
              <h3 v-if="item.title" class="ccm-carousel__title">
                {{ item.title }}
              </h3>
              <p v-if="item.description" class="ccm-carousel__description">
                {{ item.description }}
              </p>
            </div>
          </slot>
        </div>
      </slot>
    </div>

    <!-- Next Button -->
    <button
      v-if="showControls"
      ref="nextButtonRef"
      type="button"
      class="ccm-carousel__control ccm-carousel__control--next"
      :aria-label="`Next ${itemAriaRoleDescription}`"
      :disabled="!canScrollNext"
      @click="scrollToNext"
    >
      <slot name="icon-next">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </slot>
    </button>

    <!-- Pagination -->
    <nav
      v-if="showPagination && paginationType !== 'none' && items.length > 0"
      class="ccm-carousel__pagination"
      role="tablist"
      :aria-label="`${ariaLabel} pagination`"
    >
      <button
        v-for="(item, index) in items"
        :key="`pagination-${item.id || index}`"
        type="button"
        class="ccm-carousel__pagination-item"
        role="tab"
        :aria-selected="currentIndex === index"
        :aria-label="`Go to ${itemAriaRoleDescription} ${index + 1}`"
        :tabindex="currentIndex === index ? 0 : -1"
        @click="scrollToIndex(index)"
      >
        <slot
          name="pagination-item"
          :item="item"
          :index="index"
          :is-active="currentIndex === index"
        >
          <!-- Dot pagination -->
          <span
            v-if="paginationType === 'dots'"
            class="ccm-carousel__dot"
            :class="{ 'ccm-carousel__dot--active': currentIndex === index }"
          />

          <!-- Thumbnail pagination -->
          <img
            v-else-if="paginationType === 'thumbnails' && item.thumbnail"
            :src="item.thumbnail"
            :alt="item.alt || `Thumbnail ${index + 1}`"
            class="ccm-carousel__thumbnail"
            loading="lazy"
          />
        </slot>
      </button>
    </nav>
  </div>
</template>
```

---

## Script Implementation

```vue
<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({ /* ... */ })
const emit = defineEmits(['change', 'autoplay:start', 'autoplay:stop'])

// Template refs
const scrollerRef = ref(null)
const prevButtonRef = ref(null)
const nextButtonRef = ref(null)
const itemRefs = ref([])

// State
const currentIndex = ref(0)
const canScrollPrev = ref(false)
const canScrollNext = ref(true)
const isAutoplayActive = ref(props.autoplay)
const isHovered = ref(false)
const isFocused = ref(false)

// IntersectionObserver for tracking visible items
let intersectionObserver = null
let autoplayTimer = null

// CSS variables
const cssVars = computed(() => ({
  '--_ccm-carousel-padding': `var(--space-${props.size})`,
  '--_ccm-carousel-gap': `var(--space-${props.gap})`,
  '--_ccm-carousel-item-width': props.itemWidth,
  '--_ccm-carousel-snap-align': props.snapAlign
}))

// Determine if item should be inert (performance optimization)
const shouldBeInert = (index) => {
  // Only visible item and immediate neighbors are interactive
  return Math.abs(index - currentIndex.value) > 1
}

// Update navigation state (prev/next button disabled states)
const updateNavigationState = () => {
  if (!scrollerRef.value) return

  const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.value
  const isRTL = getComputedStyle(scrollerRef.value).direction === 'rtl'

  if (isRTL) {
    canScrollPrev.value = scrollLeft < 0
    canScrollNext.value = Math.abs(scrollLeft) < scrollWidth - clientWidth - 1
  } else {
    canScrollPrev.value = scrollLeft > 1
    canScrollNext.value = scrollLeft < scrollWidth - clientWidth - 1
  }

  // If loop is enabled, always allow scrolling
  if (props.loop) {
    canScrollPrev.value = true
    canScrollNext.value = true
  }
}

// Scroll to specific index
const scrollToIndex = (index) => {
  const scroller = scrollerRef.value
  if (!scroller || index < 0 || index >= props.items.length) return

  const item = scroller.children[index]
  if (!item) return

  const scrollLeft = item.offsetLeft - scroller.offsetLeft
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  scroller.scrollTo({
    left: scrollLeft,
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  })

  currentIndex.value = index
  emit('change', { index, item: props.items[index] })
}

// Scroll to previous item
const scrollToPrev = () => {
  if (!canScrollPrev.value && !props.loop) return

  const newIndex = currentIndex.value === 0
    ? (props.loop ? props.items.length - 1 : 0)
    : currentIndex.value - 1

  scrollToIndex(newIndex)

  // Focus management: if next button was disabled, shift focus
  if (!canScrollNext.value && nextButtonRef.value) {
    prevButtonRef.value?.focus()
  }
}

// Scroll to next item
const scrollToNext = () => {
  if (!canScrollNext.value && !props.loop) return

  const newIndex = currentIndex.value === props.items.length - 1
    ? (props.loop ? 0 : props.items.length - 1)
    : currentIndex.value + 1

  scrollToIndex(newIndex)

  // Focus management: if prev button was disabled, shift focus
  if (!canScrollPrev.value && prevButtonRef.value) {
    nextButtonRef.value?.focus()
  }
}

// Handle scroll events
const handleScroll = () => {
  updateNavigationState()
}

// Keyboard navigation
const handleKeyDown = (event) => {
  const isRTL = getComputedStyle(scrollerRef.value).direction === 'rtl'

  switch (event.key) {
    case 'ArrowLeft':
      event.preventDefault()
      isRTL ? scrollToNext() : scrollToPrev()
      break
    case 'ArrowRight':
      event.preventDefault()
      isRTL ? scrollToPrev() : scrollToNext()
      break
    case 'Home':
      event.preventDefault()
      scrollToIndex(0)
      break
    case 'End':
      event.preventDefault()
      scrollToIndex(props.items.length - 1)
      break
  }
}

// Autoplay management
const startAutoplay = () => {
  if (!props.autoplay || autoplayTimer) return

  isAutoplayActive.value = true
  emit('autoplay:start')

  autoplayTimer = setInterval(() => {
    // Pause if hovered or focused
    if ((isHovered.value && props.pauseOnHover) || (isFocused.value && props.pauseOnFocus)) {
      return
    }

    if (canScrollNext.value) {
      scrollToNext()
    } else if (props.loop) {
      scrollToIndex(0)
    } else {
      stopAutoplay()
    }
  }, props.autoplayInterval)
}

const stopAutoplay = () => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
    isAutoplayActive.value = false
    emit('autoplay:stop')
  }
}

// Mouse/focus event handlers
const handleMouseEnter = () => {
  isHovered.value = true
}

const handleMouseLeave = () => {
  isHovered.value = false
}

// Setup IntersectionObserver
const setupIntersectionObserver = () => {
  if (!scrollerRef.value) return

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          const index = Array.from(scrollerRef.value.children).indexOf(entry.target)
          if (index !== -1 && index !== currentIndex.value) {
            currentIndex.value = index
            emit('change', { index, item: props.items[index] })
          }
        }
      })
    },
    {
      root: scrollerRef.value,
      threshold: 0.6
    }
  )

  // Observe all items
  Array.from(scrollerRef.value.children).forEach((child) => {
    intersectionObserver.observe(child)
  })
}

// Cleanup
const cleanup = () => {
  if (intersectionObserver) {
    intersectionObserver.disconnect()
    intersectionObserver = null
  }
  stopAutoplay()
}

// Lifecycle
onMounted(async () => {
  await nextTick()
  setupIntersectionObserver()
  updateNavigationState()

  if (props.autoplay) {
    startAutoplay()
  }

  // Track focus within carousel
  scrollerRef.value?.addEventListener('focusin', () => { isFocused.value = true })
  scrollerRef.value?.addEventListener('focusout', () => { isFocused.value = false })
})

onUnmounted(() => {
  cleanup()
})

// Watch autoplay prop changes
watch(() => props.autoplay, (newVal) => {
  if (newVal) {
    startAutoplay()
  } else {
    stopAutoplay()
  }
})
</script>
```

---

## CSS Architecture

Following CUBE CSS and component standards:

```css
<style scoped>
.ccm-carousel {
  /* Container variables */
  --_ccm-carousel-padding: var(--space-m);
  --_ccm-carousel-gap: var(--space-s);
  --_ccm-carousel-item-width: 80%;
  --_ccm-carousel-snap-align: center;

  /* Control variables */
  --_ccm-carousel-control-size: var(--space-2xl);
  --_ccm-carousel-control-background: var(--color-surface-1);
  --_ccm-carousel-control-color: var(--color-text-1);
  --_ccm-carousel-control-border-radius: var(--radius-round);
  --_ccm-carousel-control-shadow: var(--shadow-m);

  /* Pagination variables */
  --_ccm-carousel-pagination-gap: var(--space-xs);
  --_ccm-carousel-dot-size: 10px;
  --_ccm-carousel-dot-color: var(--color-text-3);
  --_ccm-carousel-dot-active-color: var(--color-primary);
  --_ccm-carousel-thumbnail-size: 60px;

  /* Layout */
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-rows: 1fr auto;
  gap: var(--_ccm-carousel-gap);
  padding: var(--_ccm-carousel-padding);
  isolation: isolate;
}

/* Scroller */
.ccm-carousel__scroller {
  grid-column: 1 / -1;
  grid-row: 1;

  display: flex;
  gap: var(--_ccm-carousel-gap);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--_ccm-carousel-gap);
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.ccm-carousel__scroller::-webkit-scrollbar {
  display: none;
}

/* Smooth scroll when motion allowed */
@media (prefers-reduced-motion: no-preference) {
  .ccm-carousel__scroller {
    scroll-behavior: smooth;
  }
}

/* Items */
.ccm-carousel__item {
  flex: 0 0 var(--_ccm-carousel-item-width);
  scroll-snap-align: var(--_ccm-carousel-snap-align);
  scroll-snap-stop: always;
}

.ccm-carousel__item-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
}

.ccm-carousel__image {
  width: 100%;
  height: auto;
  border-radius: var(--radius-m);
  object-fit: cover;
}

/* Controls */
.ccm-carousel__control {
  grid-row: 1;
  align-self: center;
  z-index: 1;

  width: var(--_ccm-carousel-control-size);
  height: var(--_ccm-carousel-control-size);
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: var(--_ccm-carousel-control-background);
  color: var(--_ccm-carousel-control-color);
  border: none;
  border-radius: var(--_ccm-carousel-control-border-radius);
  box-shadow: var(--_ccm-carousel-control-shadow);

  cursor: pointer;
  transition: all 200ms var(--easing-standard);
}

.ccm-carousel__control:hover:not(:disabled) {
  background: var(--color-surface-2);
  transform: scale(1.05);
}

.ccm-carousel__control:active:not(:disabled) {
  transform: scale(0.95);
}

.ccm-carousel__control:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.ccm-carousel__control:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.ccm-carousel__control--prev {
  grid-column: 1;
}

.ccm-carousel__control--next {
  grid-column: 3;
}

/* Pagination */
.ccm-carousel__pagination {
  grid-column: 1 / -1;
  grid-row: 2;

  display: flex;
  gap: var(--_ccm-carousel-pagination-gap);
  justify-content: center;
  align-items: center;
  padding-block: var(--space-s);
}

.ccm-carousel__pagination-item {
  padding: var(--space-xs);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 200ms var(--easing-standard);
}

.ccm-carousel__pagination-item:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  border-radius: var(--radius-s);
}

/* Dot pagination */
.ccm-carousel__dot {
  display: block;
  width: var(--_ccm-carousel-dot-size);
  height: var(--_ccm-carousel-dot-size);
  border-radius: 50%;
  background: var(--_ccm-carousel-dot-color);
  transition: all 200ms var(--easing-standard);
}

.ccm-carousel__dot--active {
  background: var(--_ccm-carousel-dot-active-color);
  transform: scale(1.2);
}

.ccm-carousel__pagination-item:hover .ccm-carousel__dot:not(.ccm-carousel__dot--active) {
  transform: scale(1.1);
  opacity: 0.8;
}

/* Thumbnail pagination */
.ccm-carousel__thumbnail {
  width: var(--_ccm-carousel-thumbnail-size);
  height: var(--_ccm-carousel-thumbnail-size);
  border-radius: var(--radius-s);
  object-fit: cover;
  opacity: 0.6;
  transition: all 200ms var(--easing-standard);
}

.ccm-carousel__pagination-item[aria-selected="true"] .ccm-carousel__thumbnail {
  opacity: 1;
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Variant: Minimal */
.ccm-carousel[variant="minimal"] {
  --_ccm-carousel-control-size: var(--space-xl);
  --_ccm-carousel-control-shadow: none;
}

.ccm-carousel[variant="minimal"] .ccm-carousel__control {
  background: var(--color-surface-1-alpha);
  backdrop-filter: blur(8px);
}

/* Variant: Gallery */
.ccm-carousel[variant="gallery"] {
  --_ccm-carousel-thumbnail-size: 80px;
}

/* Variant: Full-width */
.ccm-carousel[variant="full-width"] {
  --_ccm-carousel-item-width: 100%;
  --_ccm-carousel-gap: 0;
  --_ccm-carousel-padding: 0;
}

/* Variant: Contained */
.ccm-carousel[variant="contained"] {
  --_ccm-carousel-padding: var(--space-xl);
  --_ccm-carousel-gap: var(--space-m);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .ccm-carousel {
    --_ccm-carousel-control-size: var(--space-xl);
    --_ccm-carousel-dot-size: 8px;
    --_ccm-carousel-thumbnail-size: 50px;
  }

  .ccm-carousel__pagination {
    overflow-x: auto;
    scroll-snap-type: x proximity;
    justify-content: flex-start;
    padding-inline: var(--space-s);
  }
}
</style>
```

---

## Usage Examples

### Example 1: Basic Image Carousel

```vue
<template>
  <ccmCarousel
    :items="slides"
    aria-label="Product showcase"
  >
    <template #item="{ item }">
      <img :src="item.image" :alt="item.alt" />
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </template>
  </ccmCarousel>
</template>

<script setup>
const slides = [
  {
    id: 1,
    image: '/images/product-1.jpg',
    alt: 'Modern chair',
    title: 'Ergonomic Chair',
    description: 'Premium comfort for long work sessions'
  },
  // ...more slides
]
</script>
```

### Example 2: Autoplay with Thumbnail Pagination

```vue
<template>
  <ccmCarousel
    :items="testimonials"
    variant="gallery"
    pagination-type="thumbnails"
    :autoplay="true"
    :autoplay-interval="4000"
    loop
  />
</template>
```

### Example 3: Full-width Hero Carousel

```vue
<template>
  <ccmCarousel
    :items="heroes"
    variant="full-width"
    size="xl"
    item-width="100%"
    snap-align="start"
    pagination-type="none"
  />
</template>
```

### Example 4: Custom Controls

```vue
<template>
  <ccmCarousel :items="items">
    <template #icon-prev>
      <IconChevronLeft />
    </template>
    <template #icon-next>
      <IconChevronRight />
    </template>
  </ccmCarousel>
</template>
```

---

## Keyboard Interactions Reference

| Key | Action |
|-----|--------|
| Tab | Move focus to next focusable element (controls, pagination) |
| Shift + Tab | Move focus to previous focusable element |
| ArrowLeft | Navigate to previous slide (respects RTL) |
| ArrowRight | Navigate to next slide (respects RTL) |
| Home | Jump to first slide |
| End | Jump to last slide |
| Enter / Space | Activate pagination button or control |

---

## ARIA Attributes Reference

### Carousel Container
```html
<div
  class="ccm-carousel"
  aria-roledescription="carousel"
  tabindex="-1"
>
```

### Scroller
```html
<div
  role="group"
  aria-label="Carousel items"
  aria-live="polite"
  tabindex="-1"
>
```

### Carousel Item
```html
<div
  aria-label="1 of 5"
  aria-roledescription="slide"
  inert
>
```

### Controls
```html
<button
  aria-label="Previous slide"
  :disabled="!canScrollPrev"
>
```

### Pagination
```html
<nav role="tablist" aria-label="Carousel pagination">
  <button
    role="tab"
    aria-selected="true"
    aria-label="Go to slide 1"
    tabindex="0"
  >
```

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-xs`, `--space-s`, `--space-m`, `--space-l`, `--space-xl`, `--space-2xl`

**Colors:**
- `--color-surface-1`, `--color-surface-2` (control backgrounds)
- `--color-text-1`, `--color-text-2`, `--color-text-3` (text and inactive states)
- `--color-primary` (active/selected states)
- `--color-focus` (focus indicators)

**Shadows:**
- `--shadow-m` (control shadows)

**Radius:**
- `--radius-s`, `--radius-m`, `--radius-round`

**Easing:**
- `--easing-standard` (transitions)

---

## Implementation Roadmap

### Phase 1: Core Functionality ✅
- [ ] Create `ccmCarousel.vue` component structure
- [ ] Implement scroll-snap CSS architecture
- [ ] Add prev/next navigation buttons
- [ ] Implement keyboard navigation (arrows, Home, End)
- [ ] Add basic ARIA attributes
- [ ] Handle scroll events and state updates

### Phase 2: Pagination & Controls 🎯
- [ ] Implement dot pagination
- [ ] Add thumbnail pagination option
- [ ] Connect pagination to scroll position
- [ ] Disable controls at boundaries
- [ ] Implement focus shifting logic
- [ ] Add RTL support

### Phase 3: Advanced Features 🚀
- [ ] Implement IntersectionObserver for current item tracking
- [ ] Add autoplay functionality
- [ ] Implement pause on hover/focus
- [ ] Add loop mode
- [ ] Apply inert attribute to non-visible items
- [ ] Implement lazy loading for images

### Phase 4: Accessibility & Polish 🎨
- [ ] Complete ARIA implementation
- [ ] Test with VoiceOver (macOS)
- [ ] Test with NVDA (Windows)
- [ ] Add `aria-live` announcements
- [ ] Respect `prefers-reduced-motion`
- [ ] Add focus-visible styles
- [ ] Test keyboard navigation thoroughly

### Phase 5: Testing & Documentation 📝
- [ ] Write unit tests
- [ ] Test all variants and sizes
- [ ] Create documentation file
- [ ] Build demo page with all examples
- [ ] Accessibility audit
- [ ] Performance profiling

---

## Testing Checklist

### Keyboard Navigation
- [ ] Arrow keys navigate between slides
- [ ] Home/End jump to first/last slide
- [ ] Tab reaches controls and pagination
- [ ] Focus indicators are visible
- [ ] Focus shifts when controls disable
- [ ] RTL reverses arrow key behavior

### Screen Reader
- [ ] Carousel role announced correctly
- [ ] Current slide position announced (e.g., "1 of 5")
- [ ] Slide changes announced via aria-live
- [ ] Controls have descriptive labels
- [ ] Pagination states announced correctly
- [ ] Inert items not reached by screen reader

### State Management
- [ ] Current index tracks visible slide
- [ ] Prev/Next buttons disable at boundaries
- [ ] Loop mode enables continuous scrolling
- [ ] Autoplay starts/stops correctly
- [ ] Pause on hover works
- [ ] Pause on focus works
- [ ] IntersectionObserver cleanup on unmount

### Visual
- [ ] All variants render correctly
- [ ] All sizes affect spacing properly
- [ ] Smooth scroll works (when motion allowed)
- [ ] Controls have hover/active states
- [ ] Pagination updates on scroll
- [ ] Thumbnails display correctly
- [ ] Dots scale on selection
- [ ] RTL mirrors layout

### Performance
- [ ] Images lazy load
- [ ] Inert attribute applied correctly
- [ ] No memory leaks (observers cleaned up)
- [ ] Smooth scrolling performance
- [ ] Will-change optimization applied

---

## Common Pitfalls to Avoid

### ❌ DON'T: Use JavaScript-only scrolling

```vue
<!-- WRONG: Breaks progressive enhancement -->
<div class="carousel">
  <div :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
```

### ✅ DO: Use native scroll-snap

```vue
<!-- CORRECT: Works without JS -->
<div class="ccm-carousel__scroller" style="scroll-snap-type: x mandatory">
```

### ❌ DON'T: Forget inert attribute

```vue
<!-- WRONG: All items receive focus/interactions -->
<div class="ccm-carousel__item">
```

### ✅ DO: Mark non-visible items inert

```vue
<!-- CORRECT: Reduces overhead, improves a11y -->
<div class="ccm-carousel__item" :inert="!isVisible">
```

### ❌ DON'T: Ignore reduced motion preference

```css
/* WRONG: Always animates */
.ccm-carousel__scroller {
  scroll-behavior: smooth;
}
```

### ✅ DO: Respect motion preferences

```css
/* CORRECT: Only when motion allowed */
@media (prefers-reduced-motion: no-preference) {
  .ccm-carousel__scroller {
    scroll-behavior: smooth;
  }
}
```

---

## Post-Implementation Tasks

### 1. Component Documentation File

Create comprehensive documentation at `src/content/docs/components/ccm-carousel.md` following the [Component Documentation Blueprint](../../guidelines/component-documentation-blueprint.md).

**Required sections:**
- Overview and use cases
- Props API reference
- Slots reference
- Events reference
- Accessibility features
- Usage examples (all variants)
- Best practices
- Performance considerations

### 2. Demo Page

Create `src/pages/docs/components/carousel-demo.vue` showcasing:

**Required demonstrations:**
- ✅ Basic carousel (default)
- ✅ All size variants (xs, s, m, l, xl)
- ✅ All visual variants (default, minimal, gallery, full-width, contained)
- ✅ Pagination types (dots, thumbnails, none)
- ✅ Autoplay with controls
- ✅ Loop mode
- ✅ Custom icons
- ✅ Custom item rendering
- ✅ RTL layout
- ✅ Keyboard navigation demo
- ✅ Accessibility features showcase

### 3. Component Standards Compliance

Verify ALL 10 standards are met:

1. [ ] CSS variables use `--_ccm-carousel-*` pattern
2. [ ] Props map to CSS variables via `:style` binding
3. [ ] `defineOptions({ inheritAttrs: ... })` present
4. [ ] `<style scoped>` used
5. [ ] ARIA attributes implemented
6. [ ] Props organized with category comments
7. [ ] All props are used (no dead code)
8. [ ] Defaults are production-ready
9. [ ] Slot fallbacks provide functional defaults
10. [ ] Positional slot naming used

---

## Success Criteria

✅ Component is complete when:

1. ✅ Passes all 10 component standards
2. ✅ Keyboard navigation works perfectly
3. ✅ Screen reader testing passes (VoiceOver + NVDA)
4. ✅ All variants and sizes render correctly
5. ✅ Autoplay, loop, and pause work as expected
6. ✅ IntersectionObserver tracks items accurately
7. ✅ Performance optimizations implemented (lazy load, inert)
8. ✅ Complete documentation exists
9. ✅ Demo page showcases all features
10. ✅ RTL support verified

---

## References

- [Web.dev Carousel Pattern](https://web.dev/patterns/components/carousel)
- [ARIA Authoring Practices: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [MDN: scroll-snap-type](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type)
- [MDN: IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [Component Standards](../../../src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](../../../src/content/docs/guidelines/component-design-decisions.md)
- [Component Documentation Blueprint](../../../src/content/docs/guidelines/component-documentation-blueprint.md)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-23
**Status:** Draft - Ready for Review
**Next Steps:** Review specification, begin implementation, create documentation and demo page