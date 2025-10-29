# Component System

## Design System Components

### Available DS Components (13 total)
All design system components use the `ccm` prefix and are located in `src/components/ds/`:

1. **ccmButton** - Button component with variants and sizes
2. **ccmCard** - Card container component
3. **ccmChip** - Small tag/badge component
4. **ccmFormField** - Form input wrapper with validation
5. **ccmToggleButton** - Toggle button component
6. **ccmMenu** - Dropdown menu container
7. **ccmMenuItem** - Individual menu item
8. **ccmMenuButton** - Menu trigger button
9. **ccmSection** - Layout section component
10. **ccmHero** - Hero section component
11. **ccmTopbar** - Navigation header
12. **ccmFooter** - Page footer
13. **ccmByLine** - Author/metadata component

### Component Standards

All components must meet **8 non-negotiable standards**:

1. **CSS Variable Naming**: Use `--_ccm-{component}-{property}` pattern
2. **Style Binding**: Props bind to CSS variables via computed `cssVars`
3. **Design Token Integration**: Reference semantic tokens over primitives
4. **Size Props**: Provide `size` prop where appropriate (s, m, l, xl)
5. **Variant Props**: Provide `variant` prop for style variations
6. **Custom Color Props**: Provide `customColor` prop for brand colors
7. **Accessibility**: Include proper ARIA attributes and keyboard navigation
8. **Documentation**: Complete demo page with examples

### Atomic Design Hierarchy

```
atoms/        →  Basic building blocks (buttons, inputs, labels)
molecules/    →  Simple combinations (form fields, search boxes)
organisms/    →  Complex sections (headers, navigation, cards)
templates/    →  Page layouts (page templates, content sections)
pages/        →  Complete views (specific page implementations)
```

### When to Compose vs Create

**Compose existing components when:**
- The desired functionality can be achieved with existing DS components
- You need to combine components in a new way
- The use case is content-specific rather than reusable

**Create new DS components when:**
- No existing component provides the needed functionality
- The component will be reused across multiple contexts
- The component represents a new UI pattern in the design system

### Component Development Workflow

1. **Review Standards**: Always read [Component Standards](src/content/docs/guidelines/component-standards.md) first
2. **Check Existing Components**: Search `src/components/ds/` for similar components
3. **Follow Decision Tree**: DS Components → Utility Classes → Design Tokens → Custom CSS
4. **Create Component**: Implement following all 8 standards
5. **Build Demo Page**: Create comprehensive demo page with examples
6. **Validate**: Run component validator to ensure compliance
7. **Test**: Add unit tests in `src/tests/components/`

### Interdependent Components

**⚠️ CRITICAL**: When creating components that require multiple interdependent parts:

**Examples:**
- **Tabs**: ccmTabs + ccmTab + ccmTabPanel
- **Accordion**: ccmAccordion + ccmAccordionItem
- **Menu**: ccmMenu + ccmMenuItem + ccmMenuButton
- **Button Group**: ccmButtonGroup + buttons

**Requirements:**
1. Create ALL child components together with parent
2. Build demo page showing them working together
3. Visually verify styling and interactions in browser
4. Fix integration issues before finalizing documentation
5. Demo page must include complete, realistic examples

### CSS Variable Pattern

```css
/* Component-specific variables */
--_ccm-button-background: var(--color-primary);
--_ccm-button-text-color: var(--color-on-primary);
--_ccm-button-padding: var(--space-m);
--_ccm-button-border-radius: var(--radius-s);

/* Use in component */
.ccm-button {
  background: var(--_ccm-button-background);
  color: var(--_ccm-button-text-color);
  padding: var(--_ccm-button-padding);
  border-radius: var(--_ccm-button-border-radius);
}
```

### Style Binding Pattern

```vue
<script setup lang="ts">
interface Props {
  size?: 's' | 'm' | 'l' | 'xl'
  variant?: 'primary' | 'secondary' | 'outline'
  customColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'm',
  variant: 'primary'
})

const cssVars = computed(() => ({
  '--_ccm-button-size': `var(--size-${props.size})`,
  '--_ccm-button-variant': `var(--variant-${props.variant})`,
  ...(props.customColor && {
    '--_ccm-button-custom-color': props.customColor
  })
}))
</script>

<template>
  <button class="ccm-button" :style="cssVars">
    <slot />
  </button>
</template>
```

### Demo Page Requirements

Every DS component must have a demo page that includes:

1. **Basic Examples**: All sizes and variants
2. **Props Documentation**: Table of all props with descriptions
3. **Slot Examples**: All available slots with content
4. **Accessibility Examples**: Keyboard navigation, ARIA attributes
5. **Integration Examples**: Component used in realistic contexts
6. **Design Token References**: Which tokens are used
7. **Best Practices**: Do's and don'ts

### Content Components

Content components live in `src/components/content/` and are:
- Specific to content types (blog posts, documentation, etc.)
- Not part of the design system (no `ccm` prefix)
- Composed from DS components
- Focused on content presentation rather than reusability

### Component Validation

Use the Component Validator skill to audit existing components:
- Validates all 8 standards
- Generates compliance report with score
- Provides specific code fixes
- Checks best practices and anti-patterns

### Migration Checklist

When migrating components to new standards:
1. Review [Component Migration Checklist](_process/spec-drafts/component-migration-checklist.md)
2. Update CSS variable naming
3. Implement style binding
4. Add missing props (size, variant, customColor)
5. Update demo pages
6. Run validation
7. Update documentation
