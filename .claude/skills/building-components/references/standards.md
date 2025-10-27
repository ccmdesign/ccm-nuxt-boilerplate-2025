# Component Standards Reference

All 10 standards DS components must meet.

## 1. CSS Variable Naming

Pattern: `--_ccm-{component}-{property}`

```css
--_ccm-button-padding-block: var(--space-m);
--_ccm-card-background-color: var(--color-primary);
```

## 2. Style Binding Strategy

Use `:style` with computed `cssVars`. Attribute selectors ONLY for semantic variants.

```vue
<template>
  <div class="ccm-card" :variant="variant" :style="cssVars">
</template>

<script setup>
const cssVars = computed(() => ({
  '--_ccm-card-padding': `var(--space-${props.size})`
}))
</script>

<style scoped>
.ccm-card[variant='minimal'] {
  padding: 0;
}
</style>
```

## 3. Props as Attributes

```vue
<script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})
</script>
```

## 4. Scoped Styles

Use `<style scoped>` with root class `.ccm-{name}`.

## 5. Accessibility

ARIA attributes with fallbacks:

```vue
<script setup>
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.content.title) return props.content.title
  return null
})
</script>

<template>
  <button :aria-label="computedAriaLabel" :aria-disabled="disabled || null">
</template>
```

## 6. Prop Organization

Organize with inline comments by category:

```vue
const props = defineProps({
  // Structural props
  is: { type: String, default: 'div' },

  // Content props
  content: { type: Object, default: () => ({}) },

  // Visual props
  size: { type: String, default: 'm' },

  // Accessibility props
  ariaLabel: { type: String, default: null },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
```

## 7. Prop Validation

All defined props MUST be used. Remove unused props.

## 8. Default Values

Production-ready defaults. NO placeholder text.

```vue
// ❌ BAD
title: { type: String, default: 'Hero' }

// ✅ GOOD
title: { type: String, default: '' }
size: { type: String, default: 'm' }  // Meaningful default
```

## 9. Graceful Degradation

Slot fallbacks provide functional defaults. NO warning messages.

```vue
<slot>
  <!-- ✅ Functional default -->
  <h3 v-if="content.title">{{ content.title }}</h3>
</slot>

<!-- ❌ BAD: Warning message -->
<slot>
  <span class="warning">No content provided!</span>
</slot>
```

## 10. Slot Naming Convention

Use positional naming for layout slots:

```vue
<slot name="top" />      <!-- ✅ Positional -->
<slot name="bottom" />   <!-- ✅ Positional -->

<!-- ❌ Avoid semantic names for layout -->
<slot name="navigation" />
<slot name="header" />
```

**Exceptions:** Specific unchanging purpose:
```vue
<slot name="icon" />     <!-- ✅ Specific purpose -->
<slot name="prefix" />   <!-- ✅ Specific purpose -->
```

## Validation Checklist

- [ ] CSS variables use `--_ccm-{component}-*` pattern
- [ ] Props map to CSS variables via `:style`
- [ ] `defineOptions({ inheritAttrs: ... })` present
- [ ] `<style scoped>` with `.ccm-{name}` class
- [ ] ARIA attributes with fallbacks
- [ ] Props organized by category
- [ ] All props are used
- [ ] Defaults are production-ready
- [ ] Slot fallbacks are functional
- [ ] Layout slots use positional naming