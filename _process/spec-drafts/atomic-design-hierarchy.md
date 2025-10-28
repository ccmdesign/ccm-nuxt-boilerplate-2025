---
title: Atomic Design Hierarchy Specification
description: Plan to reorganize components using atomic design methodology for better scalability and maintainability.
published: false
status: Draft
priority: High
category: Architecture
date: 2025-10-28
---

# Atomic Design Hierarchy Specification

## Executive Summary

This specification outlines the plan to reorganize our current component structure using the Atomic Design methodology. The goal is to improve scalability, maintainability, and developer experience by establishing a clear hierarchy that promotes component composition and reuse.

## Current State Analysis

### Existing Component Structure

```
src/components/
├── ds/                    # 15 design system components
│   ├── ccmButton.vue
│   ├── ccmCard.vue
│   ├── ccmChip.vue
│   ├── ccmFormField.vue
│   ├── ccmToggleButton.vue
│   ├── ccmMenu.vue
│   ├── ccmMenuItem.vue
│   ├── ccmMenuButton.vue
│   ├── ccmSection.vue
│   ├── ccmHero.vue
│   ├── ccmTopbar.vue
│   ├── ccmFooter.vue
│   ├── ccmByLine.vue
│   ├── ccmButtonGroup.vue
│   └── ccmTabs.vue
├── content/               # 5 content components
│   ├── Callout.vue
│   ├── ctaSignup.vue
│   ├── proseHgroup.vue
│   ├── proseSection.vue
│   └── tldrSection.vue
└── projectCard.vue        # 1 project-specific component
```

### Current Challenges

1. **Flat Structure**: All DS components are in a single directory, making it difficult to understand component relationships
2. **Mixed Complexity**: Simple atoms (ccmByLine) and complex organisms (ccmTabs) are grouped together
3. **Unclear Composition Path**: Developers struggle to identify which components to compose vs. extend
4. **Scalability Issues**: As we add more components, the flat structure becomes unmanageable

## Atomic Design Methodology

### The Five Levels

1. **Atoms** - Basic building blocks (buttons, inputs, labels)
2. **Molecules** - Groups of atoms working together (form fields, search boxes)
3. **Organisms** - Complex UI sections (headers, cards, menus)
4. **Templates** - Page-level layouts (page shells, content layouts)
5. **Pages** - Specific instances of templates with actual content

### Benefits for Our Project

- **Clear Component Hierarchy**: Easy to understand component complexity and relationships
- **Better Composition Patterns**: Encourages building complex UI from simple pieces
- **Improved Developer Experience**: Developers can quickly find appropriate components
- **Enhanced Maintainability**: Changes to atoms automatically propagate up the hierarchy
- **Scalable Architecture**: Easy to add new components at appropriate complexity levels

## Proposed Component Hierarchy

### New Directory Structure

```
src/components/
├── atoms/                 # Basic UI elements
│   ├── ccmButton.vue
│   ├── ccmChip.vue
│   ├── ccmToggleButton.vue
│   ├── ccmByLine.vue
│   └── ccmIcon.vue        # New: Icon atom
├── molecules/             # Simple component combinations
│   ├── ccmFormField.vue
│   ├── ccmButtonGroup.vue
│   ├── ccmMenuItem.vue
│   ├── ccmMenuButton.vue
│   └── ccmSearchBox.vue   # New: Search molecule
├── organisms/             # Complex UI sections
│   ├── ccmCard.vue
│   ├── ccmMenu.vue
│   ├── ccmHero.vue
│   ├── ccmSection.vue
│   ├── ccmTopbar.vue
│   ├── ccmFooter.vue
│   └── ccmTabs.vue
├── templates/             # Page layout components
│   ├── DefaultLayout.vue
│   ├── ContentLayout.vue
│   └── MinimalLayout.vue
├── pages/                 # Page-specific components
│   └── projectCard.vue
└── content/               # Content-specific components (unchanged)
    ├── Callout.vue
    ├── ctaSignup.vue
    ├── proseHgroup.vue
    ├── proseSection.vue
    └── tldrSection.vue
```

### Component Classification

#### Atoms (7 components)
| Component | Purpose | Props |
|-----------|---------|-------|
| **ccmButton** | Clickable actions | size, variant, color, to, href |
| **ccmChip** | Tags and labels | size, variant, color, dismissible |
| **ccmToggleButton** | Toggle states | mode, pressed, icon |
| **ccmByLine** | Copyright/attribution text | Minimal props |
| **ccmIcon** | Icon display (NEW) | name, size, color |

#### Molecules (5 components)
| Component | Atoms Used | Purpose |
|-----------|------------|---------|
| **ccmFormField** | ccmButton, inputs | Form input with label/validation |
| **ccmButtonGroup** | ccmButton | Grouped button actions |
| **ccmMenuItem** | ccmIcon, ccmButton | Menu item with icon |
| **ccmMenuButton** | ccmButton, ccmIcon | Menu trigger button |
| **ccmSearchBox** | ccmButton, ccmIcon (NEW) | Search input with button |

#### Organisms (8 components)
| Component | Molecules/Atoms Used | Purpose |
|-----------|---------------------|---------|
| **ccmCard** | ccmButton | Content cards with actions |
| **ccmMenu** | ccmMenuItem, ccmMenuButton | Dropdown navigation |
| **ccmHero** | ccmButton, ccmSection | Page hero sections |
| **ccmSection** | - | Layout sections |
| **ccmTopbar** | ccmButton, ccmMenu | Site navigation header |
| **ccmFooter** | ccmByLine | Site footer |
| **ccmTabs** | ccmButton | Tabbed content areas |

## Migration Strategy

### Phase 1: Directory Restructuring (Week 1)
1. Create new atomic design directory structure
2. Move components to appropriate directories
3. Update all import statements
4. Update component auto-configuration in `nuxt.config.ts`

### Phase 2: Component Refactoring (Week 2-3)
1. Review each component for atomic design compliance
2. Extract atom-level components where needed
3. Refactor complex organisms to use molecule composition
4. Update component documentation

### Phase 3: New Component Development (Week 4)
1. Create missing atom components (ccmIcon)
2. Create new molecule components (ccmSearchBox)
3. Establish template-level components
4. Create composition guidelines

### Phase 4: Testing & Validation (Week 5)
1. Update all test files to reflect new structure
2. Validate component composition patterns
3. Update documentation and examples
4. Performance testing

## Implementation Guidelines

### Atomic Design Principles

#### 1. Single Responsibility
- **Atoms**: Focus on one specific function (button, input, label)
- **Molecules**: Combine 2-3 atoms for a specific purpose
- **Organisms**: Handle complex UI sections with multiple responsibilities

#### 2. Composition Over Inheritance
- Build complex components by composing simpler ones
- Avoid deep component inheritance chains
- Use slots and props for flexible composition

#### 3. Clear Data Flow
- **Atoms**: Accept props, emit events
- **Molecules**: Coordinate between atoms, handle simple state
- **Organisms**: Manage complex state, API calls, business logic

#### 4. Consistent Naming Convention
- Directory names reflect atomic level (atoms/, molecules/, organisms/)
- Component names indicate complexity level (ccmButtonAtom vs ccmMenuOrganism)
- File names match component names exactly

### Component Development Rules

#### Atoms Development
```vue
<!-- Example: ccmButton.vue -->
<template>
  <component :is="tag" class="ccm-button" :style="cssVars">
    <slot />
  </component>
</template>

<script setup>
// Props only for basic functionality
// No complex logic or state management
// Emit simple events (click, focus, etc.)
</script>

<style scoped>
/* Only atom-specific styles */
/* Use design tokens for all values */
/* No layout styles (flex, grid) */
</style>
```

#### Molecules Development
```vue
<!-- Example: ccmFormField.vue -->
<template>
  <div class="ccm-form-field">
    <label>{{ label }}</label>
    <input v-model="value" />
    <ccmButton @click="clear">Clear</ccmButton>
  </div>
</template>

<script setup>
// Compose atoms together
// Handle simple state coordination
// Validate and transform data between atoms
</script>

<style scoped>
/* Layout styles for atom arrangement */
/* Spacing between atoms */
/* Responsive behavior */
</style>
```

#### Organisms Development
```vue
<!-- Example: ccmCard.vue -->
<template>
  <article class="ccm-card">
    <ccmImage :src="image" />
    <div class="ccm-card__content">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <ccmButtonGroup>
        <ccmButton>Learn More</ccmButton>
        <ccmButton variant="secondary">Share</ccmButton>
      </ccmButtonGroup>
    </div>
  </article>
</template>

<script setup>
// Compose molecules and atoms
// Handle complex state and business logic
// Manage API calls and data fetching
// Provide rich interaction patterns
</script>

<style scoped>
/* Complex layout and responsive design */
/* Animation and transitions */
/* Theme variations */
</style>
```

## Auto-Import Configuration Updates

### Nuxt Configuration Changes

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  components: [
    {
      path: '~/components/atoms',
      pathPrefix: false,
      prefix: 'ccm'
    },
    {
      path: '~/components/molecules', 
      pathPrefix: false,
      prefix: 'ccm'
    },
    {
      path: '~/components/organisms',
      pathPrefix: false, 
      prefix: 'ccm'
    },
    {
      path: '~/components/templates',
      pathPrefix: false
    },
    {
      path: '~/components/pages',
      pathPrefix: false
    },
    {
      path: '~/components/content',
      pathPrefix: false
    }
  ]
})
```

## Documentation Updates

### Component Documentation Structure

Each component will include:

1. **Atomic Level Classification** - Atom/Molecule/Organism
2. **Composition Dependencies** - What smaller components it uses
3. **Usage Patterns** - Common ways to compose with other components
4. **Design Token Dependencies** - Required tokens for styling
5. **Accessibility Features** - ARIA roles, keyboard navigation

### New Documentation Sections

- **Atomic Design Guidelines** - How to choose the right level
- **Component Composition Patterns** - Best practices for building UI
- **Migration Guide** - How to move from flat to atomic structure
- **Component Decision Tree** - When to create vs. compose

## Testing Strategy

### Test Organization

```
src/tests/
├── atoms/                 # Atom component tests
│   ├── ccmButton.test.ts
│   ├── ccmChip.test.ts
│   └── ccmIcon.test.ts
├── molecules/             # Molecule component tests
│   ├── ccmFormField.test.ts
│   └── ccmButtonGroup.test.ts
├── organisms/             # Organism component tests
│   ├── ccmCard.test.ts
│   └── ccmMenu.test.ts
└── integration/           # Cross-level composition tests
    ├── card-composition.test.ts
    └── form-composition.test.ts
```

### Test Coverage Requirements

- **Atoms**: 100% props, events, and styling coverage
- **Molecules**: Atom integration + composition behavior
- **Organisms**: Complex user interactions + state management
- **Integration**: End-to-end composition patterns

## Success Metrics

### Quantitative Metrics
- **Component Discovery Time**: < 30 seconds to find appropriate component
- **Composition Rate**: > 80% of new UI built from existing components
- **Test Coverage**: > 90% coverage across all atomic levels
- **Bundle Size**: No increase in final bundle size

### Qualitative Metrics
- **Developer Satisfaction**: Improved developer experience surveys
- **Code Consistency**: Reduced code review comments on component structure
- **Onboarding Speed**: Faster ramp-up for new team members
- **Maintenance Effort**: Reduced time for component updates and fixes

## Risks & Mitigations

### Risk 1: Breaking Changes
**Mitigation**: Gradual migration with backward compatibility aliases

### Risk 2: Learning Curve
**Mitigation**: Comprehensive documentation and training materials

### Risk 3: Over-Engineering
**Mitigation**: Clear guidelines on when to create new components vs. compose

### Risk 4: Performance Impact
**Mitigation**: Bundle analysis and lazy loading for complex organisms

## Timeline

| Week | Milestone | Deliverables |
|------|-----------|--------------|
| 1 | Directory Structure | New directories, component migration |
| 2 | Atom Refactoring | Updated atoms, documentation |
| 3 | Molecule Refactoring | Updated molecules, composition patterns |
| 4 | Organism Refactoring | Updated organisms, integration tests |
| 5 | Templates & Pages | Template components, page examples |
| 6 | Documentation & Training | Complete docs, team training |

## Conclusion

The Atomic Design hierarchy will provide a solid foundation for scaling our design system while maintaining the composition-first philosophy. This reorganization will improve developer experience, reduce code duplication, and establish clear patterns for component development and usage.

The migration will be executed gradually to minimize disruption while delivering immediate benefits in code organization and maintainability.

---

## Next Steps

1. **Review and Approval** - Stakeholder review of this specification
2. **Migration Planning** - Detailed migration schedule and resource allocation  
3. **Tooling Updates** - Update build tools and development environment
4. **Team Training** - Atomic design methodology training sessions
5. **Implementation** - Begin Phase 1 directory restructuring

---

*Last Updated: 2025-10-28*
*Status: Draft*
*Next Review: 2025-10-30*
