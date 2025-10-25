# Component Composition Patterns

Compose existing components with CSS variable manipulation instead of creating new components.

## When to Compose vs Create

**✅ Compose when:**
- 80%+ achievable with existing components
- Only visual/spacing tweaks needed
- Fewer than 5-6 variable overrides per component
- Context-specific customizations

**🔨 Create wrapper when:**
- More than 5-6 variable overrides needed
- Pattern will be reused across contexts
- Complex business logic required

## Basic Pattern

```vue
<template>
  <ccmCard :style="cardCustomization">
    <ccmButton :style="buttonCustomization">
      Submit
    </ccmButton>
  </ccmCard>
</template>

<script setup>
const cardCustomization = {
  '--_ccm-card-padding': 'var(--space-xl)',
  '--_ccm-card-border-radius': '0'
}

const buttonCustomization = {
  '--_ccm-button-padding-inline': 'var(--space-2xl)',
  '--_ccm-button-font-weight': 'var(--font-weight-bold)'
}
</script>
```

## Common Internal Variables

Find available variables with:
```bash
grep -r "--_ccm-button" src/components/ds/ccmButton.vue
```

**Common patterns across components:**
- `--_ccm-{component}-padding[-block|-inline]`
- `--_ccm-{component}-background-color`
- `--_ccm-{component}-color`
- `--_ccm-{component}-border-radius`
- `--_ccm-{component}-border[-width|-color|-style]`
- `--_ccm-{component}-gap`
- `--_ccm-{component}-font-size`

## Guidelines

**✅ DO:**
- Use for fine-tuning visual presentation
- Document why customizations needed
- Prefer component props when available
- Keep fewer than 5-6 variable overrides

**❌ DON'T:**
- Override every CSS variable
- Use when prop exists for same purpose
- Create brittle dependencies
- Use as hack for missing features

## Progressive Enhancement

```vue
<!-- Start simple -->
<ccmCard :content="content" />

<!-- Add customization as needed -->
<ccmCard
  :content="content"
  :style="{ '--_ccm-card-padding': 'var(--space-xl)' }"
/>

<!-- Extract to computed when pattern emerges -->
<ccmCard :content="content" :style="computedStyles" />

<!-- Extract to wrapper when pattern stabilizes -->
<projectCard :content="content" />
```

## Examples

**Landing page hero:**
```vue
<ccmSection :style="{ '--_ccm-section-padding-block': 'var(--space-4xl)' }">
  <ccmHero :style="{ '--_ccm-hero-background-color': 'var(--surface-brand)' }">
    ...
  </ccmHero>
</ccmSection>
```

**Feature card grid:**
```vue
<ccmCard
  v-for="feature in features"
  :key="feature.id"
  :style="{
    '--_ccm-card-padding': 'var(--space-xl)',
    '--_ccm-card-border-radius': 'var(--border-radius-l)'
  }"
>
  ...
</ccmCard>
```

## When to Stop

If you need more than 5-6 customizations, create a wrapper component instead:

```vue
<!-- ❌ Too many customizations -->
<ccmCard :style="{
  '--_ccm-card-padding': 'var(--space-2xl)',
  '--_ccm-card-border-radius': 'var(--border-radius-xl)',
  '--_ccm-card-background-color': 'var(--surface-emphasis)',
  '--_ccm-card-box-shadow': 'var(--shadow-lg)',
  '--_ccm-card-border': '2px solid var(--color-accent)',
  '--_ccm-card-gap': 'var(--space-l)'
}">
```

→ Extract to `featuredCard.vue` wrapper instead