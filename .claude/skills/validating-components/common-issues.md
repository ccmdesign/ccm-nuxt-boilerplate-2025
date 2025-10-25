# Common Component Issues

Catalog of frequent issues with fixes.

## CSS Variable Naming Issues

**Issue**: Generic names without `_ccm` namespace

```css
/* ❌ BAD */
--button-color: var(--color-primary);
--padding: var(--space-m);

/* ✅ GOOD */
--_ccm-button-color: var(--color-primary);
--_ccm-button-padding: var(--space-m);
```

**Issue**: Missing `_` prefix

```css
/* ❌ BAD */
--ccm-button-padding: var(--space-m);

/* ✅ GOOD */
--_ccm-button-padding: var(--space-m);
```

## Style Binding Issues

**Issue**: Class-based variants instead of attributes

```vue
<!-- ❌ BAD -->
<div :class="['ccm-button', `ccm-button--${size}`, variant]">

<!-- ✅ GOOD -->
<div class="ccm-button" :variant="variant" :style="cssVars">

<script setup>
const cssVars = computed(() => ({
  '--_ccm-button-padding': `var(--space-${props.size})`
}))
</script>
```

**Issue**: Inline ternaries for CSS values

```vue
<!-- ❌ BAD -->
<div :style="{ padding: size === 'l' ? '32px' : '16px' }">

<!-- ✅ GOOD -->
<div :style="cssVars">

const cssVars = computed(() => ({
  '--_ccm-component-padding': `var(--space-${props.size})`
}))
```

## inheritAttrs Issues

**Issue**: Missing `defineOptions`

```vue
<!-- ❌ BAD: No defineOptions -->

<!-- ✅ GOOD -->
<script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})
</script>
```

**Issue**: Using `inheritAttrs: false` always

```vue
<!-- ❌ BAD -->
defineOptions({ inheritAttrs: false })

<!-- ✅ GOOD -->
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})
```

## Accessibility Issues

**Issue**: Missing aria-label fallback

```vue
<!-- ❌ BAD -->
<button :aria-label="ariaLabel">

<!-- ✅ GOOD -->
<button :aria-label="computedAriaLabel">

const computedAriaLabel = computed(() =>
  props.ariaLabel || props.label || null
)
```

**Issue**: No computed for aria values

```vue
<!-- ❌ BAD -->
<button :aria-label="ariaLabel || label || 'Action'">

<!-- ✅ GOOD -->
const computedAriaLabel = computed(() =>
  props.ariaLabel || props.label || null
)
```

## Prop Organization Issues

**Issue**: No category comments

```vue
<!-- ❌ BAD -->
const props = defineProps({
  size: { type: String, default: 'm' },
  label: { type: String, default: '' },
  disabled: { type: Boolean, default: false }
})

<!-- ✅ GOOD -->
const props = defineProps({
  // Visual props
  size: { type: String, default: 'm' },

  // Content props
  label: { type: String, default: '' },

  // Behavior props
  disabled: { type: Boolean, default: false }
})
```

## Default Value Issues

**Issue**: Placeholder text in defaults

```vue
<!-- ❌ BAD -->
title: { type: String, default: 'Hero' }
brow: { type: String, default: 'Brow' }

<!-- ✅ GOOD -->
title: { type: String, default: '' }
brow: { type: String, default: '' }
```

**Issue**: Using null when empty string appropriate

```vue
<!-- ❌ BAD -->
description: { type: String, default: null }

<!-- ✅ GOOD -->
description: { type: String, default: '' }
```

## Slot Fallback Issues

**Issue**: Warning messages in fallbacks

```vue
<!-- ❌ BAD -->
<slot>
  <span class="warning">No content provided!</span>
</slot>

<!-- ✅ GOOD -->
<slot>
  <h3 v-if="content.title">{{ content.title }}</h3>
</slot>
```

**Issue**: Non-functional defaults

```vue
<!-- ❌ BAD -->
<slot>
  <p>Placeholder content</p>
</slot>

<!-- ✅ GOOD: Functional default -->
<slot>
  <input v-bind="slotBindings.inputProps" type="text" />
</slot>
```

## Slot Naming Issues

**Issue**: Semantic names for layout slots

```vue
<!-- ❌ BAD -->
<slot name="navigation" />
<slot name="header" />
<slot name="metadata" />

<!-- ✅ GOOD: Positional -->
<slot name="top" />
<slot name="bottom" />
```

## Wrapper Issues

**Issue**: Using `v-bind="$attrs"`

```vue
<!-- ❌ BAD: Won't work with inheritAttrs: false -->
<template>
  <ccmCard v-bind="$attrs" />
</template>

<!-- ✅ GOOD: Explicit forwarding -->
<template>
  <ccmCard :size="size" :variant="variant" />
</template>

<script setup>
const props = defineProps({
  size: { type: String, default: 'l' },
  variant: { type: String, default: 'default' }
})
</script>
```

**Issue**: Complex transformation in component

```vue
<!-- ❌ BAD: Should be in composable -->
const processedData = computed(() => {
  // 50+ lines of complex transformation
})

<!-- ✅ GOOD: Extract to composable -->
const processedData = computed(() =>
  useProjectData(props.content)
)
```

## Hardcoded Values

**Issue**: Hardcoded colors

```vue
<!-- ❌ BAD -->
<div style="background: #3498db; color: #fff;">

<!-- ✅ GOOD -->
<div class="background-color:primary color:base-tint-100">
```

**Issue**: Hardcoded spacing

```vue
<!-- ❌ BAD -->
<div style="padding: 23px; margin: 47px;">

<!-- ✅ GOOD -->
<div class="padding-block:m margin-top:l">
```

**Issue**: Hardcoded typography

```vue
<!-- ❌ BAD -->
<p style="font-size: 18px; font-weight: 700;">

<!-- ✅ GOOD -->
<p class="font-size:1 font-weight:700">
```