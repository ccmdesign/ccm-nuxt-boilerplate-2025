---
name: validating-components
description: This skill should be used to audit components against all Component Standards and design system best practices. It generates detailed compliance reports with scores and specific code fixes. Use when validating components during code review, after building, or when migrating to new standards.
---

# Validating Components

Comprehensive audit of components against design system standards.

## When to Use This Skill

Invoke this skill when:
- Validating a component after building with building-components skill
- Conducting code review of existing components
- Migrating components to new standards
- User requests validation or audit
- Component exhibits suspicious behavior or bugs

## Validation Workflow

### 1. Identify Component (30 sec)

Ask user which component to validate and what tier (DS, Wrapper, or Content).

If unclear, determine tier from file location:
- DS: `src/components/ds/ccm*.vue`
- Wrapper: `src/components/*.vue` (not ds/ or content/)
- Content: `src/components/content/*.vue`

### 2. Read Component File (30 sec)

Read the target component file to analyze implementation.

### 3. Run Applicable Checks (2-3 min)

Apply checks based on tier.

**DS Components (Tier 1) - All 10 Standards:**
1. CSS Variable Naming - `--_ccm-{component}-{property}` pattern
2. Style Binding - `:style` with `cssVars`, attributes for variants
3. inheritAttrs - Environment-based conditional
4. Scoped Styles - `.ccm-{name}` root class
5. Accessibility - ARIA with fallbacks
6. Prop Organization - Categories with comments
7. Prop Validation - All props used
8. Default Values - Production-ready, no placeholders
9. Graceful Degradation - Functional slot fallbacks
10. Slot Naming - Positional (#top, #bottom)

**Wrappers (Tier 2) - 6 Checks:**
1. Location: `src/components/` root
2. Wraps exactly one DS component
3. Explicit prop forwarding (no `v-bind="$attrs"`)
4. Data transformation in computed properties
5. Uses composables for reusable logic
6. Minimal custom CSS (accents only)

**Content Components (Tier 3) - 4 Checks:**
1. Location: `src/components/content/`
2. Composes multiple components
3. Light orchestration logic only
4. Uses CUBE CSS utilities

Consult `references/common-issues.md` for frequent issues and fixes.

### 4. Generate Report (2 min)

Create detailed report with:
- Component name, type, file path, score (X/10, X/6, or X/4)
- Passed checks (list by name)
- Failed checks with before/after code examples
- Prioritized recommendations (High/Medium priority)

**Report Template:**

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

### 5. Offer to Apply Fixes (30 sec)

Ask user if they want to apply fixes automatically.

If approved, apply fixes one standard at a time using Edit tool.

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

## Bundled Resources

### References (`references/`)
- `common-issues.md` - Catalog of frequent issues with before/after fixes

## Notes

- Validation is optional after building-components skill
- The self-check in building-components is often sufficient
- Use this skill for complex components, migrations, or when explicitly requested
- Report should include specific, actionable fixes with code examples
- Always show actual code from component in "Current" sections