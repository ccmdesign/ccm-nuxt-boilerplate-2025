---
title: Atomic Design Principles & Guidelines
description: Core principles and implementation guidelines for atomic design methodology in our design system.
published: false
status: Draft
priority: High
category: Guidelines
date: 2025-10-28
---

# Atomic Design Principles & Guidelines

## Core Philosophy

Our atomic design implementation follows the **composition-first** philosophy established in our design system, enhanced with clear hierarchical structure. The goal is to create components that are:

- **Composable** - Easy to combine into larger UI patterns
- **Predictable** - Clear behavior and props interface
- **Testable** - Isolated functionality with defined inputs/outputs
- **Maintainable** - Single responsibility with minimal dependencies
- **Accessible** - Built with accessibility as a core requirement

## The Five Atomic Levels

### 1. Atoms - The Basic Building Blocks

**Definition**: Atoms are the smallest possible components that serve a single, indivisible purpose.

**Characteristics**:
- Single responsibility
- Minimal internal state
- No complex business logic
- Focus on accessibility and semantic HTML
- Heavy use of design tokens
- No layout responsibilities (no flex, grid, positioning)

**Examples**:
- Buttons, inputs, labels, icons
- Colors, typography, spacing tokens
- Basic form controls
- Simple media elements

**Development Guidelines**:
```vue
<!-- ✅ GOOD: Atom with single responsibility -->
<template>
  <button class="ccm-button" :style="cssVars" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup>
// Props only for basic functionality
const props = defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'm' },
  disabled: { type: Boolean, default: false }
})

// Simple computed properties
const cssVars = computed(() => ({
  '--_ccm-button-variant': props.variant,
  '--_ccm-button-size': props.size
}))

// Emit simple events only
const emit = defineEmits(['click'])
</script>

<style scoped>
/* Only atom-specific styles */
.ccm-button {
  /* Use design tokens exclusively */
  background: var(--color-primary);
  padding: var(--space-m);
  /* No layout styles */
}
</style>
```

**Anti-Patterns to Avoid**:
```vue
<!-- ❌ BAD: Atom with complex logic -->
<template>
  <button @click="handleComplexLogic">
    <!-- Complex template logic -->
  </button>
</template>

<script setup>
// Complex business logic doesn't belong in atoms
const handleComplexLogic = async () => {
  // API calls, complex state management
}
</script>
```

### 2. Molecules - Simple Component Combinations

**Definition**: Molecules are groups of atoms that work together to form a simple, reusable UI pattern.

**Characteristics**:
- Combine 2-4 atoms for specific purpose
- Handle simple state coordination
- Manage basic data flow between atoms
- Provide layout for atom arrangement
- Handle simple validation and formatting

**Examples**:
- Form fields (label + input + validation)
- Search boxes (input + button + icon)
- Button groups (multiple buttons)
- Menu items (icon + text + action)

**Development Guidelines**:
```vue
<!-- ✅ GOOD: Molecule coordinating atoms -->
<template>
  <div class="ccm-form-field">
    <ccmLabel :for="inputId">{{ label }}</ccmLabel>
    <ccmInput 
      :id="inputId" 
      v-model="value"
      :validation-state="validationState"
    />
    <ccmHelpText v-if="helpText">{{ helpText }}</ccmHelpText>
  </div>
</template>

<script setup>
// Coordinate between atoms
const props = defineProps({
  label: String,
  modelValue: String,
  validationState: String,
  helpText: String
})

const emit = defineEmits(['update:modelValue'])

// Simple state coordination
const value = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const inputId = computed(() => `input-${props.label.toLowerCase().replace(/\s+/g, '-')}`)
</script>

<style scoped>
/* Layout styles for atom arrangement */
.ccm-form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}
</style>
```

### 3. Organisms - Complex UI Sections

**Definition**: Organisms are complex UI sections composed of molecules and atoms, handling specific user interface sections.

**Characteristics**:
- Combine multiple molecules and atoms
- Handle complex state management
- Manage business logic and API calls
- Provide rich interaction patterns
- Handle responsive design and layout
- Include animation and transitions

**Examples**:
- Cards (image + content + actions)
- Headers (navigation + logo + menu)
- Forms (multiple form fields)
- Tables (headers + rows + pagination)

**Development Guidelines**:
```vue
<!-- ✅ GOOD: Organism with complex composition -->
<template>
  <article class="ccm-card">
    <ccmImage 
      :src="image" 
      :alt="title"
      class="ccm-card__image"
    />
    <div class="ccm-card__content">
      <ccmHeading level="3">{{ title }}</ccmHeading>
      <ccmText>{{ description }}</ccmText>
      <ccmButtonGroup class="ccm-card__actions">
        <ccmButton @click="handlePrimaryAction">
          {{ primaryAction }}
        </ccmButton>
        <ccmButton variant="secondary" @click="handleSecondaryAction">
          {{ secondaryAction }}
        </ccmButton>
      </ccmButtonGroup>
    </div>
  </article>
</template>

<script setup>
// Complex state and business logic
const props = defineProps({
  title: String,
  description: String,
  image: String,
  primaryAction: String,
  secondaryAction: String
})

const emit = defineEmits(['primary-action', 'secondary-action'])

// Business logic handlers
const handlePrimaryAction = () => {
  // Complex interaction logic
  analytics.track('card-primary-action', { title: props.title })
  emit('primary-action')
}

const handleSecondaryAction = () => {
  // Navigation logic, API calls, etc.
  emit('secondary-action')
}
</script>

<style scoped>
/* Complex layout and responsive design */
.ccm-card {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--space-l);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-soft);
}

.ccm-card__content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ccm-card__actions {
  margin-top: var(--space-m);
}

@media (max-width: 768px) {
  .ccm-card {
    grid-template-columns: 1fr;
  }
}
</style>
```

### 4. Templates - Page Layout Structure

**Definition**: Templates are page-level layouts that define the structure and arrangement of organisms on a page.

**Characteristics**:
- Define page layout structure
- Arrange organisms in meaningful patterns
- Handle page-level state and routing
- Provide consistent page structure
- Manage page-level responsive behavior

**Examples**:
- Default layout (header + main + footer)
- Content layout (sidebar + content)
- Minimal layout (content only)

### 5. Pages - Specific Content Instances

**Definition**: Pages are specific implementations of templates with actual content and data.

**Characteristics**:
- Real content and data
- Specific business logic
- Route-specific behavior
- Content presentation logic
- SEO and metadata management

## Component Composition Patterns

### Pattern 1: Progressive Enhancement

Build complexity progressively:
```vue
<!-- Atom: Basic button -->
<ccmButton>Click me</ccmButton>

<!-- Molecule: Button with icon -->
<ccmIconButton icon="add">Add Item</ccmIconButton>

<!-- Organism: Action card with buttons -->
<ccmActionCard>
  <template #actions>
    <ccmButtonGroup>
      <ccmButton>Save</ccmButton>
      <ccmButton variant="secondary">Cancel</ccmButton>
    </ccmButtonGroup>
  </template>
</ccmActionCard>
```

### Pattern 2: Slot-Based Composition

Use slots for flexible composition:
```vue
<!-- Organism with flexible content -->
<ccmCard>
  <template #image>
    <ccmImage :src="product.image" />
  </template>
  
  <template #content>
    <ccmHeading>{{ product.name }}</ccmHeading>
    <ccmText>{{ product.description }}</ccmText>
  </template>
  
  <template #actions>
    <ccmButton @click="addToCart(product)">
      Add to Cart - ${{ product.price }}
    </ccmButton>
  </template>
</ccmCard>
```

### Pattern 3: Configuration-Driven Composition

Use props to configure composition:
```vue
<!-- Molecule with configurable atoms -->
<ccmFormField
  type="email"
  label="Email Address"
  validation="required"
  help-text="We'll never share your email"
  show-clear-button
/>
```

## Design System Integration

### Token Usage Guidelines

#### Atoms: Heavy Token Usage
```css
/* Atoms should use tokens extensively */
.ccm-button {
  background: var(--color-primary);
  color: var(--color-base-tint-100);
  padding: var(--space-m) var(--space-l);
  border-radius: var(--radius-s);
  font-size: var(--size-0);
}
```

#### Molecules: Token Coordination
```css
/* Molecules coordinate token usage between atoms */
.ccm-form-field {
  gap: var(--space-xs); /* Spacing between atoms */
}

.ccm-form-field__input {
  /* Inherit token context from parent */
  border-color: var(--color-input-border);
}
```

#### Organisms: Theme Application
```css
/* Organisms apply themes and variations */
.ccm-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}

.ccm-card--featured {
  background: var(--color-primary-tint-98);
  border-color: var(--color-primary);
}
```

### Component Naming Conventions

#### File Naming
```
atoms/
├── ccmButton.vue          # PascalCase with ccm prefix
├── ccmInput.vue
└── ccmIcon.vue

molecules/
├── ccmFormField.vue       # Descriptive compound names
├── ccmSearchBox.vue
└── ccmButtonGroup.vue

organisms/
├── ccmCard.vue           # Simple, descriptive names
├── ccmHero.vue
└── ccmTopbar.vue
```

#### CSS Class Naming
```css
/* BEM methodology with atomic design context */
.ccm-button { }                    /* Block */
.ccm-button--primary { }           /* Modifier */
.ccm-button__icon { }              /* Element */

.ccm-form-field { }                /* Molecule block */
.ccm-form-field__input { }         /* Element */
.ccm-form-field--error { }         /* Modifier */

.ccm-card { }                      /* Organism block */
.ccm-card__header { }              /* Element */
.ccm-card--featured { }            /* Modifier */
```

## State Management Guidelines

### Atoms: Minimal State
```vue
<script setup>
// Atoms should have minimal internal state
const props = defineProps({
  modelValue: String  // Accept external state
})

const emit = defineEmits(['update:modelValue'])

// No complex state management
</script>
```

### Molecules: Coordination State
```vue
<script setup>
// Molecules coordinate state between atoms
const props = defineProps({
  modelValue: String,
  validation: String
})

const emit = defineEmits(['update:modelValue'])

// Simple state coordination
const isValid = computed(() => {
  return props.validation === 'valid' && props.modelValue
})
</script>
```

### Organisms: Complex State
```vue
<script setup>
// Organisms handle complex state and business logic
const props = defineProps({
  userId: String
})

// Complex state management
const { data: user, loading, error } = useUser(props.userId)
const isEditing = ref(false)
const formData = ref({})

// Business logic
const handleSave = async () => {
  try {
    await updateUser(props.userId, formData.value)
    isEditing.value = false
  } catch (error) {
    // Error handling
  }
}
</script>
```

## Accessibility Guidelines

### Atoms: Semantic Foundation
```vue
<!-- Atoms must be semantically correct -->
<button class="ccm-button" aria-label="Submit form">
  Submit
</button>

<input 
  type="email" 
  class="ccm-input"
  aria-describedby="email-help"
  required
>
```

### Molecules: Relationship Management
```vue
<!-- Molecules manage accessibility relationships -->
<div class="ccm-form-field">
  <label for="email">Email Address</label>
  <input 
    id="email"
    type="email"
    aria-describedby="email-help email-error"
    aria-invalid="!!error"
    required
  >
  <div id="email-help" class="help-text">
    We'll never share your email
  </div>
  <div id="email-error" class="error-text" role="alert">
    {{ error }}
  </div>
</div>
```

### Organisms: Complex Interactions
```vue
<!-- Organisms handle complex accessibility patterns -->
<nav class="ccm-navigation" aria-label="Main navigation">
  <button 
    aria-expanded="isMenuOpen"
    aria-controls="menu-items"
    @click="toggleMenu"
  >
    Menu
  </button>
  <ul id="menu-items" role="menu">
    <li role="menuitem">
      <a href="/home">Home</a>
    </li>
  </ul>
</nav>
```

## Testing Guidelines

### Atoms: Unit Testing
```typescript
// Atoms should have comprehensive unit tests
describe('ccmButton', () => {
  it('renders with correct variant', () => {
    const wrapper = mount(ccmButton, {
      props: { variant: 'primary' }
    })
    expect(wrapper.classes()).toContain('ccm-button--primary')
  })

  it('emits click event', () => {
    const wrapper = mount(ccmButton)
    wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('applies correct CSS variables', () => {
    const wrapper = mount(ccmButton, {
      props: { size: 'l' }
    })
    expect(wrapper.element.style.getPropertyValue('--_ccm-button-size'))
      .toBe('l')
  })
})
```

### Molecules: Integration Testing
```typescript
// Molecules test atom integration
describe('ccmFormField', () => {
  it('coordinates label and input', () => {
    const wrapper = mount(ccmFormField, {
      props: { label: 'Email', modelValue: '' }
    })
    
    const label = wrapper.find('label')
    const input = wrapper.find('input')
    
    expect(label.text()).toBe('Email')
    expect(input.attributes('id')).toBe(label.attributes('for'))
  })

  it('validates input and shows error', async () => {
    const wrapper = mount(ccmFormField, {
      props: { validation: 'error' }
    })
    
    await wrapper.find('input').setValue('invalid')
    expect(wrapper.find('.error-text').exists()).toBe(true)
  })
})
```

### Organisms: User Journey Testing
```typescript
// Organisms test complex user interactions
describe('ccmCard', () => {
  it('handles complete user interaction flow', async () => {
    const wrapper = mount(ccmCard, {
      props: {
        title: 'Product',
        primaryAction: 'Buy Now'
      }
    })
    
    // Test user journey
    await wrapper.find('.ccm-button').trigger('click')
    expect(wrapper.emitted('primary-action')).toBeTruthy()
    
    // Test analytics tracking
    expect(analytics.track).toHaveBeenCalledWith('card-primary-action', {
      title: 'Product'
    })
  })
})
```

## Performance Guidelines

### Atoms: Lightweight and Fast
- Minimal JavaScript overhead
- Efficient CSS with minimal specificity
- No unnecessary re-renders
- Lazy loading when appropriate

### Molecules: Optimized Composition
- Efficient prop passing
- Minimal state overhead
- Smart re-rendering with computed properties
- Event delegation where appropriate

### Organisms: Conscious Complexity
- Lazy loading for heavy organisms
- Code splitting for large components
- Efficient state management
- Performance monitoring

## Migration Guidelines

### When to Create New Components

#### Create Atoms When:
- You need a basic UI element that doesn't exist
- You have repetitive patterns across molecules
- You need to establish consistent behavior

#### Create Molecules When:
- You're combining the same atoms repeatedly
- You need simple state coordination
- You want to encapsulate common patterns

#### Create Organisms When:
- You have complex UI sections used repeatedly
- You need business logic encapsulation
- You want to provide complete user interface patterns

### When to Compose vs. Create

#### Compose When:
- The pattern is unique to your use case
- You need one-off customization
- The combination is simple and straightforward

#### Create When:
- The pattern is reusable across projects
- You need consistent behavior and styling
- The combination has complex internal logic

## Decision Tree

```
Need a new UI component?
        │
        ▼
Is it a basic UI element?
├─ YES → Create ATOM
│          │
│          ▼
│   Can it be combined with others?
│   ├─ YES → Consider MOLECULE
│   └─ NO → Keep as ATOM
│
└─ NO
    │
    ▼
Does it combine multiple components?
├─ YES → Create MOLECULE
│          │
│          ▼
│   Does it have complex business logic?
│   ├─ YES → Consider ORGANISM
│   └─ NO → Keep as MOLECULE
│
└─ NO
    │
    ▼
Is it a complete UI section?
├─ YES → Create ORGANISM
└─ NO → Compose existing components
```

## Best Practices Summary

### DO ✅
- Start with atoms and build up complexity
- Use composition over inheritance
- Follow single responsibility principle
- Test at the appropriate level
- Use design tokens consistently
- Consider accessibility from the start
- Document component dependencies

### DON'T ❌
- Create organisms when molecules would suffice
- Put complex business logic in atoms
- Hardcode styles instead of using tokens
- Skip testing at any level
- Ignore accessibility requirements
- Create deeply nested component hierarchies
- Duplicate functionality across components

---

## Conclusion

Atomic design provides a structured approach to component development that enhances maintainability, scalability, and developer experience. By following these principles and guidelines, we can create a robust design system that grows sustainably with our product needs.

The key is to always consider the appropriate level of complexity for each component and to favor composition over custom development whenever possible.

---

*Last Updated: 2025-10-28*
*Status: Draft*
*Review Date: 2025-10-30*
