---
name: drafting-components
description: Generates component specification drafts with structure, props, slots, styles, and documentation. Use when creating new component specs, planning component implementation, or when the user mentions "component draft", "new component", "component spec", or provides a component name to design.
---

# Component Specification Drafting

Generates comprehensive specification drafts for design system components following project standards and CUBE CSS methodology.

## When to use

- User requests a component spec or draft
- User provides a component name to design (e.g., "create a breadcrumb component")
- User mentions "new component", "component draft", or similar
- User provides a reference implementation to adapt

## Input format

Extract component name and optional reference from user input:

```
component-name [reference-link]
```

- **component-name** (required): Component identifier (e.g., "button", "card", "modal")
- **reference-link** (optional): URL to example implementation for inspiration

**CRITICAL**: If component name is missing, ask the user for it.

## Prerequisites: Read these documents

Before drafting, MUST read:

1. [Component Standards](src/content/docs/guidelines/component-standards.md) - All 10 standards
2. [Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md) - Doc structure
3. [Component Design Decisions](src/content/docs/guidelines/component-design-decisions.md) - Architecture patterns
4. Example spec: `_process/spec-drafts/component-specs/button-group-draft.md` - Template reference

## Workflow

Copy this checklist and track progress:

```
Specification Draft Progress:
- [ ] Step 1: Read prerequisite documentation
- [ ] Step 2: Analyze reference (if provided)
- [ ] Step 3: Verify design tokens
- [ ] Step 4: Generate specification document
- [ ] Step 5: Create initial documentation draft
- [ ] Step 6: Provide summary and next steps
```

### Step 1: Read prerequisite documentation

Read all four prerequisite documents listed above. These provide:
- Component standards compliance requirements
- Documentation structure expectations
- Architectural decision context
- Example spec format

### Step 2: Analyze reference (if provided)

**ONLY if user provided a reference link.**

Reference implementations are for learning patterns, NOT copying. Extract and adapt:

**Extract:**
- ✅ Accessibility patterns (ARIA, keyboard nav, focus management)
- ✅ Component structure (props, slots, events)
- ✅ Functionality and interaction patterns
- ✅ Customization capabilities
- ✅ Edge cases and states
- ✅ Use cases

**NEVER copy:**
- ❌ Token names/values (use our `--space-*`, `--color-*` system)
- ❌ CSS classes (we use `ccm-{component}`)
- ❌ Component names (we use `ccm{ComponentName}`)
- ❌ Implementation conflicting with our standards

**Reconstruction process:**
1. Understand their patterns
2. Map concepts to our standards
3. Adapt tokens to our naming (`--space-m`, `--color-primary`, etc.)
4. Reconstruct within CUBE CSS
5. Document adaptations made

### Step 3: Verify design tokens

**Check existing tokens FIRST.** Only propose new tokens if absolutely necessary.

**Token verification:**
1. List all tokens needed
2. Check each exists in current system
3. Document why existing tokens work OR why new needed
4. If proposing new tokens, provide clear justification

**Available token categories:**
- `--space-{size}`: 2xs, xs, s, m, l, xl, 2xl, 3xl
- `--color-{name}`: Semantic color tokens
- `--surface-{variant}`: Surface colors
- `--border-radius-{size}`: s, m, l, xl, full
- `--font-size-{size}`: Typography scale

Prefer semantic over primitive tokens.

### Step 4: Generate specification document

Create spec at: `_process/spec-drafts/component-specs/{component-name}-draft.md`

**Required sections (in order):**

#### 1. Header
```markdown
# {ComponentName} Component Specification

**Component Name:** `ccm{ComponentName}`
**Purpose:** [One sentence]
**Reference:** [Link if provided]
**Created:** [Current date]
**Status:** Draft
```

#### 2. Design Token Status
⚠️ **CRITICAL: Place this immediately after header**

If new tokens needed:
```markdown
## ⚠️ New Design Tokens Required

**New Tokens Proposed:**
- `--{category}-{name}`: [Value] - [Justification]

**Existing Tokens Considered:**
- Checked `--space-*`: [Why insufficient]
- [Other categories checked]

**Reviewer Note**: Please review before approval.
```

OR if no new tokens:
```markdown
## Design Token Status

✅ **No new design tokens required**
```

#### 3. Component Template Structure

Complete Vue component skeleton following all 10 standards. See example in prerequisites.

#### 4. Component API

Organize props by category:
- Structural Props (e.g., `is`)
- Content Props (text, labels)
- Visual Props (size, variant, colors)
- Accessibility Props (ARIA attributes)
- Behavior Props (disabled, interactive states)

#### 5. Slots
- Document default slot
- Named slots using positional names (`#top`, `#bottom`, `#left`, `#right`)
- Avoid semantic names (`#header`, `#footer`)

#### 6. Events
List emitted events with payload structure.

#### 7. Variants
For each variant: appearance, behavior, CSS vars, when to use, context.

#### 8. CSS Variable Naming
Follow `--_ccm-{component}-{property}` pattern. Show all variables and prop-to-variable mapping.

#### 9. Design Token Integration
Document token usage, verification process, any new tokens needed.

#### 10. Accessibility Requirements
ARIA attributes, keyboard nav, screen readers, focus management, WCAG 2.1 AA.

---

**Technical spec complete. Following sections provide context:**

---

#### 11. Overview
Description, use cases, design system fit.

#### 12. Reference Analysis
**ONLY if reference provided.** Document patterns extracted, adaptations made, improvements, deviations.

#### 13. Use Cases
Specific scenarios, common and edge cases.

#### 14. Usage Examples
3-5 realistic, complete code examples.

#### 15. Implementation Checklist
Component file checklist items.

#### 16. Standards Compliance Checklist
All 10 standards with checkboxes.

#### 17. Testing Requirements
Visual, accessibility, integration tests needed.

#### 18. Related Components
Related, alternative, composable components.

#### 19. Open Questions
Unresolved decisions, areas needing input, trade-offs.

#### 20. Initial Documentation Draft
Frontmatter and overview for official docs in `src/content/docs/components/`.

See `button-group-draft.md` for detailed section templates.

### Step 5: Create initial documentation draft

Add section to spec file with:
- YAML frontmatter (title, description, status, category, etc.)
- Overview section
- "When to Use" section
- Basic usage example

This serves as basis for official documentation.

### Step 6: Provide summary and next steps

After generating spec:

**Summary includes:**
- Component purpose and key use cases
- Number of props defined
- Number of variants defined
- Key accessibility features
- **⚠️ NEW TOKENS PROPOSED** (if any - HIGHLIGHT)
- Open questions

**Next steps for user:**
1. Review draft for accuracy
2. **Review proposed tokens** (if any)
3. Provide feedback on open questions
4. Approve for implementation

## Key principles

- **Comprehensive**: Include ALL sections
- **Specific**: Actual prop names, values, code
- **Standards-aligned**: Follow all 10 component standards
- **Realistic**: Real-world examples, not toy code
- **Accessible**: Full a11y implementation
- **Token-driven**: Reference tokens, no hardcoded values
- **Token policy**: Existing tokens first, new only with justification
- **Blueprint-ready**: Inform official documentation
- **Reference-aware**: Learn from examples, reconstruct in our system

## Important notes

- This creates ONLY the specification document
- Does NOT implement the component
- Does NOT create official documentation
- Does NOT create demo pages
- Implementation happens AFTER draft approval
- Draft stored in `_process/spec-drafts/` for review

## Output location

```
_process/spec-drafts/component-specs/{component-name}-draft.md
```

## Related workflows

After spec approval:
- Use `building-components` skill for implementation
- Use `building-demo-pages` skill for demo page creation
- Use `validating-components` skill for compliance audit
