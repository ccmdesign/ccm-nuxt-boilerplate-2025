---
description: Generate a component specification draft with structure, props, slots, styles, and initial documentation
---

## User Input

```text
$ARGUMENTS
```

Parse arguments as: `component-name [reference-link]`
- **component-name** (required): The component name (e.g., "button", "card", "modal")
- **reference-link** (optional): URL to example implementation for learning and inspiration

**IMPORTANT**: Reference links are examples to learn from, NOT to copy. We extract patterns, functionality, and best practices, then reconstruct within our system.

You **MUST** extract component name from user input. If not provided, ERROR and stop.

## Component Draft Workflow

Let's create a specification draft for the `ccm{ComponentName}` component.

### Step 1: Review Standards & Blueprints (MANDATORY)

Before creating the draft, you MUST read these documents:

1. **[Component Standards](src/content/docs/guidelines/component-standards.md)**
   - Review all 10 standards (CSS variables, style binding, props, slots, etc.)
   - The draft MUST align with these standards

2. **[Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md)**
   - Review the structure for component documentation
   - The draft will inform the final documentation

3. **[Component Design Decisions](src/content/docs/guidelines/component-design-decisions.md)**
   - Review architectural patterns and rationale

4. **Example Spec** (for structure reference):
   - Read `_process/spec-drafts/component-specs/button-group.md` as a template

### Step 2: External Research (if reference provided)

If the user provided a reference link, treat it as an **example implementation to learn from**:

**What to Extract:**
- ✅ Accessibility patterns (ARIA attributes, keyboard navigation, focus management)
- ✅ Component structure and organization (props, slots, events)
- ✅ Functionality and interaction patterns
- ✅ Customization capabilities and variants
- ✅ Edge cases and states to handle
- ✅ Use cases and best practices

**What to NEVER Copy:**
- ❌ Design token names or values (use our token system: `--space-{size}`, `--color-{name}`, etc.)
- ❌ CSS class naming (we use `ccm-{component}` pattern)
- ❌ Component naming (we use `ccm{ComponentName}` pattern)
- ❌ Implementation details that conflict with our standards

**Reconstruction Process:**
1. Understand the example's patterns and functionality
2. Map their concepts to our component standards
3. Adapt their token usage to our naming convention (`--space-*`, `--color-*`, `--border-radius-*`, etc.)
4. Reconstruct the component within our CUBE CSS methodology
5. Document where we adapted or improved upon the reference

**NON-NEGOTIABLE**: All design tokens MUST follow our naming convention. Never use token names from external examples.

### Step 3: Generate Component Draft

Create a comprehensive specification document at:
**`_process/spec-drafts/component-specs/{component-name}-draft.md`**

The draft MUST include these sections (following the button-group.md template):

#### 1. Header
```markdown
# {ComponentName} Component Specification

**Component Name:** `ccm{ComponentName}`
**Purpose:** [One sentence description]
**Reference:** [Link if provided]
**Created:** [Current date]
**Status:** Draft
```

#### 2. New Design Tokens Required (if any)

⚠️ **FLAG THIS IMMEDIATELY - Place right after header if new tokens are needed**

```markdown
## ⚠️ New Design Tokens Required

**ONLY create new tokens after thoroughly checking existing tokens first.**

**New Tokens Proposed**:
- `--{category}-{name}`: [Value] - [Justification for why existing tokens are insufficient]
- [List all new tokens with clear rationale]

**Existing Tokens Considered**:
- Checked `--space-*` tokens: [Why they don't work]
- Checked `--color-*` tokens: [Why they don't work]
- [List what you evaluated]

**Reviewer Note**: Please review these proposed tokens carefully before approval.

---

OR if no new tokens:

## Design Token Status

✅ **No new design tokens required** - All styling uses existing tokens from the design system.

---
```

#### 3. Component Template Structure

**This is the main technical artifact - place it early for immediate review**

Provide a complete, functional Vue component skeleton:

```vue
<template>
  <component
    :is="is"
    class="ccm-{component}"
    :variant="variant"
    :style="cssVars"
    :aria-label="computedAriaLabel"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  is: { type: String, default: 'div' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  backgroundColor: { type: String, default: 'transparent' },

  // Accessibility props
  ariaLabel: { type: String, default: null }
})

const cssVars = computed(() => ({
  '--_ccm-{component}-padding': `var(--space-${props.size})`,
  '--_ccm-{component}-background-color': `var(--${props.backgroundColor})`
}))

const computedAriaLabel = computed(() => {
  return props.ariaLabel
})
</script>

<style scoped>
.ccm-{component} {
  /* Default CSS variable values */
  --_ccm-{component}-padding: var(--space-m);
  --_ccm-{component}-background-color: transparent;

  /* Apply variables */
  padding: var(--_ccm-{component}-padding);
  background-color: var(--_ccm-{component}-background-color);
}

/* Variant styles using attribute selectors */
.ccm-{component}[variant='variant-name'] {
  /* Variant-specific styles */
}
</style>
```

#### 4. Component API

##### Structural Props
```typescript
{
  // Component tag, polymorphic behavior
  is: { type: String, default: 'div' }
}
```

##### Content Props
```typescript
{
  // Text content, labels, etc.
}
```

##### Visual Props
```typescript
{
  // Size variant
  size: { type: String, default: 'm' },
  // Options: 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl'

  // Style variant
  variant: { type: String, default: 'default' },
  // Options: Define semantic variants

  // Custom color/background
  backgroundColor: { type: String, default: 'transparent' },
  color: { type: String, default: 'color-base' }
}
```

##### Accessibility Props
```typescript
{
  // ARIA attributes
  ariaLabel: { type: String, default: null },
  ariaDescribedby: { type: String, default: null },
  role: { type: String, default: null }
}
```

##### Behavior Props
```typescript
{
  // Interactive states
  disabled: { type: Boolean, default: false }
}
```

#### 5. Slots
- **default**: Main content area
  - Purpose: [Description]
  - Fallback: [What renders if empty]
- **Named slots** (if needed):
  - Use positional naming: `#top`, `#bottom`, `#left`, `#right`, `#aside`
  - Avoid semantic names like `#header`, `#footer`

#### 6. Events (if applicable)
- List all events the component will emit
- Document payload structure for each event

#### 7. Variants
For each variant:
- Describe visual appearance and behavior
- List CSS variables that change
- Explain when to use this variant
- Provide usage context

#### 8. CSS Variable Naming
Following Standard 1: `--_ccm-{component}-{property}` pattern

List all CSS variables:
```css
--_ccm-{component}-padding: var(--space-m);
--_ccm-{component}-background-color: transparent;
--_ccm-{component}-color: var(--color-base);
--_ccm-{component}-border-radius: var(--border-radius-m);
/* etc. */
```

Show prop-to-variable mapping:
```javascript
cssVars = computed(() => ({
  '--_ccm-{component}-padding': `var(--space-${props.size})`,
  '--_ccm-{component}-background-color': `var(--${props.backgroundColor})`
}))
```

#### 9. Design Token Integration

**CRITICAL**: Always check existing tokens first. Only propose new tokens if absolutely necessary.

Document token usage:
- **Spacing tokens**: `--space-{size}` usage (2xs, xs, s, m, l, xl, 2xl, 3xl)
- **Color tokens**: `--color-{name}`, `--surface-{variant}` usage
- **Radius tokens**: `--border-radius-{size}` usage (s, m, l, xl, full)
- **Typography tokens**: `--font-size-{size}` usage
- Prefer semantic over primitive tokens

**Token Verification Process**:
1. List all tokens needed by the component
2. Verify each token exists in the current system
3. Document why existing tokens work OR why new tokens are needed
4. If proposing new tokens, provide clear justification and get reviewer approval

**Example**:
```markdown
**Tokens Used**:
- `--space-m` (padding) - ✅ Existing token
- `--color-primary` (background) - ✅ Existing token
- `--border-radius-l` (corners) - ✅ Existing token

**New Tokens Needed**: None

OR

**New Tokens Needed**:
- `--space-3xl`: 48px - Current largest is 2xl (32px), need larger spacing for hero components
  - Checked: 2xl (32px) is too small for hero section padding
  - Justification: Hero components require more breathing room
  - Reviewer: Please approve before implementation
```

#### 10. Accessibility Requirements
- ARIA attributes needed
- Keyboard navigation requirements
- Screen reader announcements
- Focus management
- WCAG 2.1 AA compliance notes

---

**Technical specification complete. Following sections provide context and documentation.**

---

#### 11. Overview
- Clear description of what the component is and does
- Primary use cases and patterns
- How it fits into the design system

#### 12. Reference Analysis (if reference provided)

**ONLY include this section if a reference link was provided.**

Document how the reference implementation informed our design:

```markdown
## Reference Analysis

**Source**: [Link to reference]

### Patterns Extracted
- **Accessibility**: [What accessibility patterns we're adopting]
- **Structure**: [Component structure insights]
- **Functionality**: [Key functionality patterns]
- **Customization**: [Customization capabilities we're including]

### Adaptations Made
- **Design Tokens**: Mapped their tokens to our system:
  - Their `spacing-4` → Our `--space-m`
  - Their `color-primary-500` → Our `--color-primary`
  - Their `rounded-lg` → Our `--border-radius-l`
- **Naming**: Adapted their `Button` → Our `ccmButton`
- **Standards**: [How we aligned with our 10 component standards]

### Improvements Over Reference
- [What we're doing better/differently and why]

### Deviations from Reference
- [What we're NOT including from the reference and why]
```

#### 13. Use Cases
- List specific scenarios where this component should be used
- Include both common and edge cases
- Provide context for each use case

#### 14. Usage Examples
Provide 3-5 complete, realistic usage examples:

```vue
<!-- Example 1: Basic usage -->
<ccm{ComponentName} size="m" variant="default">
  Content here
</ccm{ComponentName}>

<!-- Example 2: With customization -->
<ccm{ComponentName}
  size="l"
  variant="card"
  backgroundColor="surface-emphasis"
>
  Custom content
</ccm{ComponentName}>

<!-- Example 3: Complex scenario -->
<!-- Show real-world usage pattern -->
```

#### 15. Implementation Checklist
- [ ] Component file: `src/components/ds/ccm{ComponentName}.vue`
- [ ] Props organized by category (Structural, Content, Visual, Accessibility, Behavior)
- [ ] Computed `cssVars` for style binding
- [ ] All CSS variables follow `--_ccm-{component}-*` naming
- [ ] Design tokens used (no hardcoded values)
- [ ] Proper ARIA attributes
- [ ] Slots with fallbacks
- [ ] Variant attribute selectors
- [ ] `<style scoped>` with root class

#### 16. Standards Compliance Checklist
- [ ] **Standard 1**: CSS variables use `--_ccm-{component}-*` pattern
- [ ] **Standard 2**: Props map to CSS vars via `:style` binding
- [ ] **Standard 3**: `defineOptions({ inheritAttrs })` with env check
- [ ] **Standard 4**: Uses `<style scoped>` with root class
- [ ] **Standard 5**: ARIA attributes for accessibility
- [ ] **Standard 6**: Props organized by category
- [ ] **Standard 7**: All defined props are used
- [ ] **Standard 8**: Defaults are production-ready
- [ ] **Standard 9**: Slots have functional defaults
- [ ] **Standard 10**: Slots use positional naming

#### 17. Testing Requirements
- Visual tests needed
- Accessibility tests needed
- Integration tests needed
- Key scenarios to test

#### 18. Related Components
- List components that this one relates to
- Alternative components
- Components it might compose with

#### 19. Open Questions
- List any unresolved design decisions
- Note areas needing user input or research
- Document trade-offs to consider

### Step 4: Initial Documentation Draft

Add this section to the spec file to serve as the basis for official documentation:

```markdown
---

## Initial Documentation Draft

This section will be used to create the official component documentation in `src/content/docs/components/ccm-{component}.md`

### Frontmatter
\```yaml
---
title: ccm{ComponentName}
description: [One sentence, 80 chars max]
published: false
status: draft
priority: medium
category: [Foundation | Content | Layout | Navigation | Feedback | Data]
version: 0.1.0
last_updated: [Current date]
a11y_compliant: false
platforms: [web]
dependencies: []
related_components: []
keywords: []
---
\```

### Overview Section
The ccm{ComponentName} component is [description]. It is the primary component for [use case].

**Primary use case**: [One sentence]
**Key principle**: [Core decision rule]
**Component file**: `src/components/ds/ccm{ComponentName}.vue`

### When to Use Section
Use ccm{ComponentName} when:
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

Do NOT use ccm{ComponentName} when:
- [Anti-pattern 1 + alternative]
- [Anti-pattern 2 + alternative]

### Basic Usage Example
\```vue
<ccm{ComponentName} size="m" variant="default">
  Content here
</ccm{ComponentName}>
\```
```

---

## Output Requirements

After generating the specification:

1. ✅ Confirm the spec file was created at `_process/spec-drafts/component-specs/{component-name}-draft.md`
2. 📋 Provide a summary of:
   - Component purpose and key use cases
   - Number of props defined
   - Number of variants defined
   - Key accessibility features
   - **⚠️ NEW TOKENS PROPOSED** (if any - HIGHLIGHT THIS)
   - Any open questions or decisions needed
3. 📝 List next steps for the user:
   - Review the draft for accuracy
   - **Review proposed tokens** (if any) and approve/reject
   - Provide feedback on open questions
   - Approve for implementation (separate step)

**If new tokens are proposed**: Clearly alert the user and direct them to the "New Design Tokens Required" section in the spec for review.

## Key Principles

- **Comprehensive**: Include ALL sections from the template
- **Specific**: Provide actual prop names, values, and code
- **Standards-Aligned**: Follow all 10 component standards
- **Realistic**: Show real-world usage examples, not toy code
- **Accessible**: Document full a11y implementation
- **Token-Driven**: Reference design tokens, avoid hardcoded values
  - **Token Policy**: Check existing tokens FIRST. Only propose new tokens with clear justification.
  - **Token Naming**: NEVER use external token names. ALWAYS use our conventions.
- **Blueprint-Ready**: Draft should inform official documentation
- **Reference-Aware**: Learn from examples, but reconstruct within our system

## Important Notes

- This command ONLY creates the specification document
- It does NOT implement the component
- It does NOT create the official documentation
- It does NOT create demo pages
- Implementation is a separate workflow that happens AFTER the draft is approved
- The draft is stored in `_process/spec-drafts/` for review and iteration