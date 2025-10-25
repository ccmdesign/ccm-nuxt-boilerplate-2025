---
name: validating-components
description: Audits components against all 10 Component Standards and design system best practices. Generates detailed compliance report with score and specific code fixes. Use when validating components, during code review, after building, or migrating to new standards.
---

# Validating Components

Comprehensive audit of components against all design system standards.

## When to Use

- After building a component with building-components skill
- During code review of existing components
- Migrating components to new standards
- User requests validation or audit
- Suspicious behavior or bugs in component

## Quick Start

**Ask:** Which component to validate and what tier (DS, Wrapper, Content)?

**Process:**
1. Read component file
2. Run applicable checks
3. Generate detailed report with score
4. Provide specific fixes with before/after examples
5. Offer to apply fixes if user approves

## Validation Scope by Tier

### DS Components (Tier 1) - All 10 Standards

1. **CSS Variable Naming** - `--_ccm-{component}-{property}` pattern
2. **Style Binding** - `:style` with `cssVars`, attributes for variants
3. **inheritAttrs** - Environment-based conditional
4. **Scoped Styles** - `.ccm-{name}` root class
5. **Accessibility** - ARIA with fallbacks
6. **Prop Organization** - Categories with comments
7. **Prop Validation** - All props used
8. **Default Values** - Production-ready, no placeholders
9. **Graceful Degradation** - Functional slot fallbacks
10. **Slot Naming** - Positional (#top, #bottom)

### Wrappers (Tier 2) - 6 Checks

1. Location: `src/components/` root
2. Wraps exactly one DS component
3. Explicit prop forwarding (no `v-bind="$attrs"`)
4. Data transformation in computed properties
5. Uses composables for reusable logic
6. Minimal custom CSS (accents only)

### Content Components (Tier 3) - 4 Checks

1. Location: `src/components/content/`
2. Composes multiple components
3. Light orchestration logic only
4. Uses CUBE CSS utilities

## Report Template

```markdown
# Component Validation: {ComponentName}

**Type**: {DS / Wrapper / Content}
**File**: {path}
**Score**: {X/10 or X/6 or X/4}

## ✅ Passed Checks
- Standard 1: CSS Variable Naming
- ...

## ❌ Failed Checks

### Standard 2: Style Binding Strategy
**Issue**: Using class-based size variants

**Current**:
\`\`\`vue
<div :class="['ccm-button', `ccm-button--${size}`]">
\`\`\`

**Should be**:
\`\`\`vue
<div class="ccm-button" :style="cssVars">

const cssVars = computed(() => ({
  '--_ccm-button-padding': `var(--space-${props.size})`
}))
\`\`\`

## Recommendations

**High Priority:**
- Fix Standard X: {description}

**Medium Priority:**
- Fix Standard Y: {description}
```

## Common Issues

See [common-issues.md](common-issues.md) for detailed issue catalog with fixes.

## Validation Execution

1. Read component file
2. Check applicable standards
3. Generate report with:
   - Overall score
   - Passed checks
   - Failed checks with before/after
   - Prioritized recommendations
4. Offer to apply fixes (if user approves)

## Success Criteria

**DS Component passes when:**
- 10/10 standards met
- No hardcoded values
- Proper TypeScript types
- Accessibility implemented
- Production-ready defaults

**Wrapper passes when:**
- 6/6 checks met
- Explicit prop forwarding
- Uses composables
- Minimal custom CSS

**Content component passes when:**
- 4/4 checks met
- Uses CUBE CSS
- Light logic only