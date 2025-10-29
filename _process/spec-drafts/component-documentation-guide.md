# Component Documentation Guide

**Date**: 2025-10-29
**Related Spec**: `specs/002-vue-docgen-docs/`

## Overview

All design system components (`src/components/ds/`) must be documented inline using JSDoc comments. Documentation is parsed automatically and rendered at `/docs/[componentName]`.

---

## What to Document

### Required Elements

1. **Component Description** (first JSDoc paragraph)
2. **Four Custom Tags**: `@component`, `@category`, `@standards`, `@example`
3. **Prop Descriptions** (JSDoc comment above each prop)
4. **Usage Examples** (minimum 2, using `@example` tags)

### Optional Elements

- Slots (auto-extracted with JSDoc descriptions)
- Events (auto-extracted from `defineEmits` with JSDoc)
- Additional tags (e.g., `@a11y`, `@performance`)

---

## How to Document

### Component-Level JSDoc

Place this block **before** `defineOptions` or `defineProps`:

```vue
<script setup>
/**
 * [Short description - 1 sentence]
 *
 * [Longer description - 2-3 sentences explaining purpose, capabilities, key features]
 *
 * [Optional: Design rationale or usage notes]
 *
 * @component [ComponentName]
 * @category [ds-component|ds-layout|ds-form|etc]
 * @standards [comma-separated list of standards met]
 *
 * @example [Example Title]
 * [Vue template code - single or multi-line]
 *
 * @example [Another Example Title]
 * [Vue template code]
 */
```

**Real Example** (from ccmButton):

```vue
/**
 * Primary button component following all 10 Component Standards.
 *
 * A versatile button component that supports multiple variants, sizes, and colors.
 * Can render as button, link (NuxtLink), or anchor based on props. Includes full
 * accessibility support with proper ARIA attributes and keyboard navigation.
 *
 * Uses semantic color tokens for variants. Sizes follow s/m/l/xl scale.
 * See Component Design Decisions for full rationale.
 *
 * @component ccmButton
 * @category atom
 * @standards all-10
 *
 * @example Basic Usage
 * <ccmButton>Click me</ccmButton>
 *
 * @example Variants
 * <ccmButton variant="primary">Primary</ccmButton>
 * <ccmButton variant="secondary">Secondary</ccmButton>
 * <ccmButton variant="ghost">Ghost</ccmButton>
 */
```

---

### Prop Documentation

Add JSDoc comment **immediately above** each prop in `defineProps`:

```vue
const props = defineProps({
  /** [Prop description - be specific about purpose and values] */
  propName: { type: String, default: 'value' },

  /** [For enums, list valid values] */
  variant: { type: String, default: 'primary' }, // primary, secondary, ghost

  /** [For booleans, describe what true/false means] */
  disabled: { type: Boolean, default: false }
})
```

**Requirements**:
- Description must be clear and complete
- Mention valid values for enums/unions
- Explain behavior, not just restate the prop name

---

### Example Blocks

Each `@example` tag creates a live, interactive demo:

```vue
/**
 * @example [Title - short, descriptive]
 * [Vue template code that will be compiled and rendered]
 */
```

**Best Practices**:
- **Title**: Short and descriptive (e.g., "Basic Usage", "With Icons", "Disabled State")
- **Code**: Valid Vue template that can render standalone
- **Coverage**: Show all major prop variations
- **Count**: Minimum 2 examples, ideally 4-6 covering key use cases

**Example Structure**:

```vue
/**
 * @example Basic Usage
 * <ccmButton>Click me</ccmButton>
 *
 * @example All Sizes
 * <ccmButton size="s">Small</ccmButton>
 * <ccmButton size="m">Medium</ccmButton>
 * <ccmButton size="l">Large</ccmButton>
 *
 * @example With Icon
 * <ccmButton>
 *   <Icon name="plus" />
 *   Add Item
 * </ccmButton>
 *
 * @example Disabled
 * <ccmButton disabled>Can't Click</ccmButton>
 */
```

---

## Documentation Checklist

When documenting a component, verify:

- [ ] Component JSDoc block exists before script logic
- [ ] First paragraph provides clear, concise component description
- [ ] `@component` tag matches component filename
- [ ] `@category` tag accurately reflects component type
- [ ] `@standards` tag lists all applicable standards
- [ ] Minimum 2 `@example` blocks provided
- [ ] Each example has a descriptive title
- [ ] Each example contains valid, renderable Vue template
- [ ] Examples cover major prop variations (variants, sizes, states)
- [ ] Every prop has JSDoc description
- [ ] Enum/union props list valid values
- [ ] Boolean props explain true/false behavior
- [ ] Slots documented with JSDoc (if component has slots)
- [ ] Events documented with JSDoc (if component emits events)

---

## Validation

After documenting, test documentation:

1. **Start dev server**: `npm run dev`
2. **Navigate to**: `http://localhost:3000/docs/[componentName]`
3. **Verify**:
   - Component description displays
   - Props table shows all props with types and descriptions
   - Examples render as live, interactive components
   - No parsing errors or warnings

---

## Common Patterns

### Interdependent Components

For components that work together (e.g., Tabs + Tab + TabPanel):

```vue
/**
 * @example Complete Tab System
 * <ccmTabs>
 *   <ccmTab>Tab 1</ccmTab>
 *   <ccmTab>Tab 2</ccmTab>
 *   <ccmTabPanel>Content 1</ccmTabPanel>
 *   <ccmTabPanel>Content 2</ccmTabPanel>
 * </ccmTabs>
 */
```

### Complex Props

For objects/arrays, describe structure:

```vue
/** Menu items array. Each item: { label: string, href: string, icon?: string } */
items: { type: Array, default: () => [] }
```

### Conditional Behavior

Document behavior variations:

```vue
/** Button text label. Used only when slot is empty. */
label: { type: String, default: '' }
```

---

## Quick Reference

| Element | Location | Syntax |
|---------|----------|--------|
| Component description | JSDoc block (line 1) | Plain text paragraph |
| Component name | JSDoc block | `@component ccmButton` |
| Category | JSDoc block | `@category ds-component` |
| Standards | JSDoc block | `@standards all-10` |
| Example | JSDoc block | `@example Title\n<template>` |
| Prop description | Above each prop | `/** Description */` |
| Slot description | Above `<slot>` | `<!-- Slot purpose -->` |
| Event description | In `defineEmits` | JSDoc comment |

---

## Support

- **Full Spec**: `specs/002-vue-docgen-docs/spec.md`
- **Data Model**: `specs/002-vue-docgen-docs/data-model.md`
- **Quickstart**: `specs/002-vue-docgen-docs/quickstart.md`
- **Component Standards**: `src/content/docs/guidelines/component-standards.md`
