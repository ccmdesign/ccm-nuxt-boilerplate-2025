# Component Development Skills

Comprehensive Claude skills for building and maintaining design system components.

## Available Skills

### 1. Component Builder (`component-builder`)
**Purpose**: Complete workflow for creating new components

**Use when:**
- Creating a new DS component (Tier 1)
- Creating a project wrapper (Tier 2)
- Creating a content component (Tier 3)
- Deciding whether to compose vs create
- Need guidance on which approach to take

**What it does:**
- Runs decision trees to determine component type
- Guides through all 10 Component Standards
- Provides appropriate templates
- Creates demo pages (if applicable)
- Ensures documentation
- Validates against checklists

**Invoke with:** `/component-builder` or via Skill tool

---

### 2. Component Validator (`component-validator`)
**Purpose**: Audit existing components against all standards

**Use when:**
- Validating an existing component
- Migrating old components to new standards
- Code review before merging
- Ensuring standards compliance

**What it does:**
- Validates all 10 Component Standards (for DS components)
- Checks best practices
- Generates detailed report with score
- Provides specific code fixes
- Offers before/after examples

**Invoke with:** `/component-validator` or via Skill tool

---

### 3. Demo Page Builder (`demo-page-builder`)
**Purpose**: Generate comprehensive demo pages

**Use when:**
- Creating demo page for new component
- Updating demo page with new features
- Need interactive examples
- Want real-world use cases

**What it does:**
- Analyzes component features (props, slots, events)
- Determines appropriate sections
- Generates complete demo page
- Includes interactive state management
- Uses CUBE CSS layout utilities
- Creates realistic use cases

**Invoke with:** `/demo-page-builder` or via Skill tool

---

## How to Use

### Via Slash Commands (if configured)

```bash
/component-builder
/component-validator
/demo-page-builder
```

### Via Skill Tool

In conversation with Claude:
```
"Use the component-builder skill to help me create a new button component"
"Use the component-validator skill to validate ccmCard"
"Use the demo-page-builder skill to create a demo page for ccmChip"
```

### Direct Invocation

Claude can automatically invoke these skills when:
- You mention creating a component
- You ask for component validation
- You need a demo page

---

## Workflow Examples

### Example 1: Creating a New DS Component

**User:** "I need to create a new badge component"

**Claude will:**
1. Invoke `component-builder` skill
2. Ask discovery questions
3. Run decision trees
4. Determine it's a DS component (Tier 1)
5. Guide through all 10 standards
6. Generate component code
7. Create demo page
8. Ensure documentation

### Example 2: Validating Existing Component

**User:** "Can you validate ccmButton against the standards?"

**Claude will:**
1. Invoke `component-validator` skill
2. Read ccmButton component file
3. Check all 10 standards
4. Generate validation report
5. Provide fixes for any issues
6. Offer to apply fixes

### Example 3: Creating Demo Page

**User:** "Create a demo page for the chip component"

**Claude will:**
1. Invoke `demo-page-builder` skill
2. Analyze ccmChip component
3. Extract props, slots, events
4. Determine sections needed
5. Generate complete demo page
6. Include interactive examples
7. Add real-world use cases

### Example 4: Creating a Project Wrapper

**User:** "I need to create a project card wrapper for our API data"

**Claude will:**
1. Invoke `component-builder` skill
2. Determine it's a wrapper (Tier 2)
3. Guide through wrapper pattern
4. Ensure explicit prop forwarding
5. Add data transformation
6. Use composables
7. Minimal custom CSS

---

## What Each Skill Knows

### Component Builder Knowledge

- All 10 Component Standards
- Decision trees (compose vs create, tier selection)
- Complete component templates for each tier
- Slot>prop pattern
- Single content object pattern
- Explicit prop forwarding (inheritAttrs: false)
- CUBE CSS layout utilities
- Design token usage
- Demo page creation
- Documentation requirements

### Component Validator Knowledge

- All 10 Component Standards validation
- Common issues and anti-patterns
- Before/after code examples
- Standard-specific fixes
- Report generation
- Priority recommendations

### Demo Page Builder Knowledge

- Demo Page Blueprint structure
- All required sections
- CUBE CSS utilities (stack, cluster)
- Interactive state patterns
- Real-world use case examples
- Layout naming conventions
- Demo layout usage

---

## Standards Enforced

All skills enforce these core standards:

### 10 Component Standards (for DS components)
1. CSS Variable Naming (`--_ccm-{component}-{property}`)
2. Style Binding Strategy (`:style` with `cssVars`)
3. Props as Attributes (`inheritAttrs: import.meta.env.PROD ? false : true`)
4. Scoped Styles (`<style scoped>` with `.ccm-{name}`)
5. Accessibility (ARIA with fallbacks)
6. Prop Organization (by category with comments)
7. Prop Validation (all props used)
8. Default Values (production-ready, no placeholders)
9. Graceful Degradation (functional slot fallbacks)
10. Slot Naming Convention (positional: #top, #bottom)

### General Guidelines
- No hardcoded values (use design tokens)
- Composition before creation
- CUBE CSS methodology
- TypeScript types
- Semantic HTML
- Progressive enhancement

---

## Quick Reference

### Component Tiers

**Tier 1 (DS Components)**: `src/components/ds/`
- Pure presentation
- Minimal logic
- CSS variable-driven

**Tier 2 (Project Wrappers)**: `src/components/`
- Wrap DS components
- Business logic
- Data transformation

**Tier 3 (Content Components)**: `src/components/content/`
- Multi-component orchestration
- Content structure
- Light composition logic

### Decision Tree: Should I Create a Wrapper?

**✅ Create wrapper when:**
- Custom CSS variables needed
- Data structure differs
- Custom slot content
- Reused across pages

**❌ Use DS directly when:**
- Simple prop changes
- Data matches structure
- One-off usage
- No transformation needed

### CUBE CSS Utilities

- `.stack` - Vertical spacing
- `.cluster` - Horizontal wrapping
- `.padding-block:*` / `.margin-block:*` - Spacing
- `.color:*` / `.background-color:*` - Colors
- `.font-size:*` / `.font-weight:*` - Typography

### Design Tokens

- Colors: `--color-primary`, `--color-success`, etc.
- Spacing: `--space-3xs` to `--space-3xl`
- Typography: `--size--2` to `--size-5`
- Radius: `--radius-s`, `--radius-m`, `--radius-l`

---

## Related Documentation

- [General Implementation Guidelines](../src/content/docs/guidelines/general-implementation-guidelines.md)
- [Component Standards](../src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](../src/content/docs/guidelines/component-design-decisions.md)
- [Component Development Guide](../src/content/docs/guidelines/component-development-guide.md)
- [Component Architecture Quick Reference](../src/content/docs/guidelines/component-architecture-quick-reference.md)
- [Demo Page Blueprint](../src/content/docs/guidelines/demo-page-blueprint.md)

---

## Support

For issues or questions:
1. Check the related documentation
2. Review existing component examples
3. Ask Claude to invoke the appropriate skill
4. Validate against standards using component-validator

---

**Last Updated:** 2025-10-24
**Version:** 1.0.0
**Status:** Active