---
title: ccmChip Enhanced
description: Compact, interactive element for tags, labels, categories, and filters with enhanced documentation.
published: true
priority: High
category: Content Display
hasDocs: false
hasDemo: false
hasComponent: false
component_type: atom
hero:
  brow: Components
  title: ccmChip
  tagline: Versatile chip component for tags and labels
---

# ccmChip Enhanced Documentation

## Overview

The `ccmChip` component is a compact, versatile element for displaying tags, labels, categories, filters, and other bite-sized pieces of information. It supports both static and interactive modes with optional dismiss functionality.

## Features

- **Multiple Variants**: Filled, outlined, and minimal styles
- **Color System**: Full integration with design token colors
- **Interactive States**: Click handlers and toggle functionality
- **Dismissible**: Optional close button for removable tags
- **Icon Support**: Icons before and/or after text
- **Size Variants**: Small and medium sizes
- **Accessibility**: Full ARIA support and keyboard navigation

## When to Use

### ✅ Use ccmChip for:

**Content Categorization**
- Blog post tags and categories
- Product labels and attributes
- Document metadata (author, date, category)
- File type indicators
- Content themes and topics

**Status Indicators**
- Item status (Published, Draft, Archived)
- User roles and permissions
- Account levels (Free, Pro, Enterprise)
- Workflow states (Pending, Approved, Rejected)
- Availability indicators (In Stock, Out of Stock)

**User Input & Filters**
- Multi-select filter chips (toggleable)
- Search refinement tags
- Selected options display (in search, forms)
- Dismissible user selections
- Quick filter toggles

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `String` | `''` | Text content of the chip |
| `size` | `String` | `'m'` | Size variant: `'s'` or `'m'` |
| `variant` | `String` | `'filled'` | Visual variant: `'filled'`, `'outlined'`, `'minimal'` |
| `color` | `String` | `'neutral'` | Color from design token system |
| `icon-before` | `String` | `null` | Icon to display before text |
| `icon-after` | `String` | `null` | Icon to display after text |
| `dismissible` | `Boolean` | `false` | Show dismiss button |
| `interactive` | `Boolean` | `false` | Enable click/toggle interactions |
| `disabled` | `Boolean` | `false` | Disable the chip |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| `@click` | `event` | Fired when chip is clicked (if interactive) |
| `@dismiss` | `event` | Fired when dismiss button is clicked |

### Slots

| Slot | Description |
|------|-------------|
| `default` | Chip content (overrides `label` prop) |
| `icon-before` | Custom icon before text |
| `icon-after` | Custom icon after text |

## Examples

### Basic Usage

```vue
<template>
  <ccmChip label="Tag" />
  <ccmChip label="Category" variant="outlined" />
  <ccmChip label="Status" variant="minimal" />
</template>
```

### With Colors

```vue
<template>
  <ccmChip label="Success" color="success" />
  <ccmChip label="Warning" color="warning" />
  <ccmChip label="Error" color="error" />
</template>
```

### Interactive Chips

```vue
<template>
  <ccmChip 
    label="Filter" 
    :variant="isActive ? 'filled' : 'outlined'"
    :color="isActive ? 'primary' : 'neutral'"
    interactive
    @click="toggleFilter"
  />
</template>

<script setup>
const isActive = ref(false)
const toggleFilter = () => {
  isActive.value = !isActive.value
}
</script>
```

### Dismissible Tags

```vue
<template>
  <ccmChip 
    v-for="tag in tags"
    :key="tag.id"
    :label="tag.name"
    dismissible
    @dismiss="removeTag(tag.id)"
  />
</template>
```

## Accessibility

The `ccmChip` component follows WCAG guidelines for accessibility:

- **Keyboard Navigation**: Interactive chips are focusable and activatable with Enter/Space
- **Screen Reader Support**: Proper ARIA labels and roles
- **Color Contrast**: All color combinations meet WCAG AA standards
- **Focus Management**: Visible focus indicators for interactive elements

## Design Guidelines

### Color Usage

- **Primary**: For main actions and important information
- **Success**: For completed states and positive feedback
- **Warning**: For caution states and attention needed
- **Error**: For errors and destructive actions
- **Neutral**: For default states and secondary information

### Size Guidelines

- **Small**: Use in dense interfaces and alongside small text
- **Medium**: Default size for most use cases

### Variant Guidelines

- **Filled**: For primary chips and active states
- **Outlined**: For secondary chips and inactive states
- **Minimal**: For subtle chips and when space is limited
