---
description: Create a new ccm component following project standards and documentation guidelines
---

## User Input

```text
$ARGUMENTS
```

Parse arguments as: `component-name [reference-link]`
- **component-name** (required): The component name (e.g., "button", "card", "modal")
- **reference-link** (optional): URL to reference article/docs for best practices

You **MUST** extract component name from user input. If not provided, ERROR and stop.

## Component Creation Workflow

Let's start work on the `ccm{ComponentName}` component.

### Phase 1: Component Specification

1. **Review Standards** (CRITICAL - NON-NEGOTIABLE):
   - Read [Component Standards](src/content/docs/guidelines/component-standards.md)
   - Read [Component Design Decisions](src/content/docs/guidelines/component-design-decisions.md)
   - ALL 8 standards MUST be met - no exceptions without documented justification

2. **External Reference** (if provided):
   - Review the reference link for best practices and patterns
   - Extract key insights relevant to this component type
   - Document any patterns that align with or deviate from our standards

3. **Create Component Primer**:
   - Create `_process/spec-drafts/component-specs/{component-name}.md`
   - Document:
     - Component purpose and use cases
     - Required props and their types
     - Variants and states needed
     - CSS variable naming (following `--_ccm-{component}-{property}` pattern)
     - Design token references (semantic > primitive)
     - Accessibility requirements (ARIA, keyboard navigation)

4. **Plan Implementation Checklist**:
   - Component file: `src/components/ds/ccm{ComponentName}.vue`
   - Style binding via computed `cssVars` property
   - Props: `size`, `variant`, `customColor` (where appropriate)
   - TypeScript types for all props
   - Proper slot usage for composition

### Phase 2: Implementation

1. **Component Development**:
   - Implement in `src/components/ds/ccm{ComponentName}.vue`
   - Follow CUBE CSS methodology with layered approach
   - Use CSS variables for all styleable properties
   - Ensure all 8 component standards are met
   - Run `npm run lint:css` to validate styles

2. **Validation Checklist** (from Component Standards):
   - [ ] CSS variable naming follows `--_ccm-{component}-{property}` pattern
   - [ ] Style binding uses computed `cssVars` for dynamic props
   - [ ] Design tokens properly integrated (semantic > primitive)
   - [ ] Props include `size`, `variant`, `customColor` where appropriate
   - [ ] TypeScript types defined for all props
   - [ ] Component demonstrates proper composition patterns
   - [ ] Accessibility features implemented (ARIA, keyboard nav)
   - [ ] Component follows CUBE CSS methodology

### Phase 3: Documentation

1. **Component Documentation**:
   - Create `src/content/docs/components/ccm-{component-name}.md`
   - Follow [Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md)
   - Include:
     - Overview and purpose
     - API reference (props, slots, events)
     - Usage examples for all variants and states
     - Accessibility guidance
     - Design token references
     - Best practices and guidelines

2. **Demo Page**:
   - Create demo page in docs section showcasing:
     - All size variants
     - All color variants
     - All states (default, hover, active, disabled, etc.)
     - Interactive examples
     - Code samples for each variant
   - Ensure examples demonstrate proper usage patterns

### Phase 4: Testing & Quality

1. **Manual Testing**:
   - Test all variants and states
   - Verify accessibility (keyboard navigation, screen reader)
   - Check responsive behavior
   - Validate against design tokens

2. **Automated Validation**:
   - Run `npm run lint:css` for style validation
   - Run `npm run validate:tokens` for token consistency
   - Run `npx eslint src --ext .ts,.vue` for code quality

3. **Build Verification**:
   - Run `npm run build` to ensure no build errors
   - Run `npm run preview` to test in production mode

## Key Rules

- **NEVER** skip Component Standards review - all 8 standards are mandatory
- **ALWAYS** use `--_ccm-{component}-{property}` for CSS variables
- **ALWAYS** reference design tokens (prefer semantic over primitive)
- **ALWAYS** provide size, variant, and customColor props where appropriate
- **ALWAYS** create documentation following the blueprint
- **ALWAYS** create demo page with all variants and states
- Use absolute paths when referencing files
- Document any deviations from standards with justification

## Completion Checklist

Before marking component complete, verify:
- [ ] Component primer created in `_process/spec-drafts/component-specs/`
- [ ] Component implemented in `src/components/ds/`
- [ ] All 8 Component Standards met
- [ ] Documentation created in `src/content/docs/components/`
- [ ] Demo page created with all variants/states
- [ ] All linting passes (`lint:css`, `eslint`)
- [ ] Token validation passes (`validate:tokens`)
- [ ] Build succeeds (`npm run build`)
- [ ] Manual testing complete for all variants/states
