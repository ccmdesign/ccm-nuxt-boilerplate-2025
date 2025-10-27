---
name: building-components
description: This skill should be used when creating new design system components following a build-first workflow. It provides templates, standards enforcement, and rapid scaffolding for DS components, wrappers, and content components. Use when the user requests a new component or asks whether to compose or create.
---

# Building Components

Fast, standards-driven component creation with build-first approach.

## Philosophy

**Build → Validate → Iterate** instead of Draft → Approve → Build.

Start coding immediately with standards baked in, minimal upfront planning (5-10 min not 30 min), and iterate based on validation feedback.

## When to Use This Skill

Invoke this skill when:
- User requests a new component
- User provides a component name to create
- User asks "should I compose or create?"
- User provides reference implementation to adapt

## Workflow

### 1. Quick Analysis (2 min)

**Understand requirements:**
- Component purpose (one sentence)
- Key features needed
- Visual and accessibility requirements

**Check existing resources:**
- Can existing DS components be composed? (See `references/composition.md`)
- What tokens are available?
- Similar patterns in codebase?

**If reference provided:**
- Extract patterns, NOT code
- Note accessibility patterns
- Map to project token system

### 2. Decide Component Type (1 min)

**Compose existing components when:**
- 80%+ achievable with existing components
- Fewer than 5-6 CSS variable overrides needed
- Customizations are context-specific
- Not a reusable pattern

See `references/composition.md` for composition patterns.

**Create new component when:**
- No existing component provides base functionality
- Pattern will be reused across contexts
- Complex business logic required
- More than 5-6 CSS variable overrides needed

**If creating, determine tier:**

- **Tier 1 (DS Component)** - `src/components/ds/ccm{ComponentName}.vue`
  - Pure presentation, minimal logic
  - CSS variable-driven customization
  - Must pass all 10 standards
  - Reference examples: `src/components/ds/ccmButton.vue`, `src/components/ds/ccmCard.vue`, `src/components/ds/ccmChip.vue`

- **Tier 2 (Wrapper)** - `src/components/{wrapperName}.vue`
  - Wraps exactly one DS component
  - Adds business logic and data transformation
  - Explicit prop forwarding
  - Reference example: `src/components/projectCard.vue`
  - Details: `references/wrappers.md`

- **Tier 3 (Content)** - `src/components/content/{componentName}.vue`
  - Orchestrates multiple components
  - Light composition logic
  - Uses CUBE CSS utilities
  - Reference examples: Existing components in `src/components/content/`

### 3. Scaffold Component (2 min)

Read an appropriate reference component from the codebase (listed above) to use as structural guide.

Create new component file at target location using reference as template.

Adapt structure to new component requirements while maintaining standards compliance.

### 4. Implement Features (10-20 min)

Build component following standards. Key principles:

- Use design tokens, never hardcode values
- CSS variable pattern: `--_ccm-{component}-{property}`
- Style binding via `:style="cssVars"`
- Semantic tokens over primitives
- Accessibility from start
- Production-ready defaults

**For DS components**, consult `references/standards.md` for all 10 standards.

**For reference implementations:**
- Extract patterns, don't copy code
- Map their tokens to project system
- Reconstruct within project standards

### 5. Self-Check Validation (2 min)

**DS Components - 10 Standards Checklist:**
- [ ] CSS Variable Naming: `--_ccm-{component}-{property}` pattern
- [ ] Style Binding: `:style="cssVars"` for props
- [ ] inheritAttrs: `import.meta.env.PROD ? false : true`
- [ ] Scoped Styles: `<style scoped>` with `.ccm-{name}` root class
- [ ] Accessibility: ARIA with fallbacks
- [ ] Prop Organization: Grouped by category with comments
- [ ] Prop Validation: All defined props are used
- [ ] Default Values: Production-ready, no placeholders/TODOs
- [ ] Graceful Degradation: Functional slot fallbacks
- [ ] Slot Naming: Positional (#top, #bottom) not semantic

See `references/standards.md` for details on each standard.

**Wrapper Components - 6 Checks:**
- [ ] Location: `src/components/` root
- [ ] Wraps exactly one DS component
- [ ] Explicit prop forwarding (no `v-bind="$attrs"`)
- [ ] Data transformation in computed properties
- [ ] Uses composables for reusable logic
- [ ] Minimal custom CSS (accents only)

**Content Components - 4 Checks:**
- [ ] Location: `src/components/content/`
- [ ] Composes multiple components
- [ ] Light orchestration logic only
- [ ] Uses CUBE CSS utilities

### 6. Done

Component is ready to test. Optionally:
- Run `validating-components` skill for detailed audit
- Run `documenting-components` skill to create docs and demo page

## Available Resources

### Existing DS Components (13)
ccmButton, ccmCard, ccmChip, ccmFormField, ccmToggleButton, ccmMenu, ccmMenuItem, ccmMenuButton, ccmSection, ccmHero, ccmTopbar, ccmFooter, ccmByLine

### Composables
- `useSlugify()` - URL slug generation
- `useTruncate()` - Text truncation
- `useContentStream()` - Fetch multiple items
- `useContentItem()` - Fetch single item

### CUBE CSS Utilities
- `.stack` - Vertical spacing
- `.cluster` - Horizontal wrapping
- Spacing: `.padding-block:*`, `.margin-block:*`
- Colors: `.color:*`, `.background-color:*`
- Typography: `.font-size:*`, `.font-weight:*`

### Design Tokens
- Colors: `--color-primary`, `--color-success`, etc.
- Spacing: `--space-3xs` to `--space-3xl`
- Typography: `--size--2` to `--size-5`
- Border radius: `--border-radius-s` to `--border-radius-full`

**Token policy**: Use existing tokens first. New tokens require justification.

## Bundled Resources

### References (`references/`)
- `standards.md` - All 10 Component Standards explained
- `composition.md` - Composition patterns and when to compose vs create
- `wrappers.md` - Wrapper component patterns and requirements
- `demo-pages.md` - Demo page structure (reference for documenting-components skill)

### Codebase Reference Templates
Use existing components as structural guides (not frozen templates):
- **DS components**: `src/components/ds/ccmButton.vue`, `src/components/ds/ccmCard.vue`, `src/components/ds/ccmChip.vue`
- **Wrappers**: `src/components/projectCard.vue`
- **Content**: Components in `src/components/content/`

## Success Criteria

Component creation is complete when:
- [ ] Component file created at correct location
- [ ] Quick self-check passed (all applicable boxes checked)
- [ ] Component implements requested features
- [ ] No hardcoded values, uses tokens
- [ ] Accessibility considered
- [ ] Production-ready defaults set

User can then test, validate with `validating-components` skill, and document with `documenting-components` skill.

## Notes

- This skill creates working components, not specifications
- Specs can be documented later if needed for complex components
- Focus on getting to working code quickly (10-20 min total)
- Standards compliance enforced from start, not bolted on later
- Validation and documentation are separate optional steps
