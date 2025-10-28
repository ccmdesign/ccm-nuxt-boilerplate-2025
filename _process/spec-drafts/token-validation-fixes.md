# Token Validation Fixes - SC-006

**Status**: Draft  
**Priority**: High  
**Target**: Nuxt 4 Migration Success Criteria  

## Overview

This specification addresses the 95 errors and 61 warnings identified in the token validation system (SC-006). The fixes ensure compliance with the design token architecture and resolve all validation failures.

## Current Issues Summary

### Errors (95 total)
1. **Naming Convention Violations (28)**
   - Legacy color naming patterns: `--primary-color-light`, `--secondary-color-dark`, etc.
   - Should follow: `--color-primary-light`, `--color-secondary-dark` pattern

2. **Undefined Token References (67)**
   - **Alpha Transparency (33)**: Missing HSL tokens for `--color-*-alpha-*` series
   - **Black/White Shades (4)**: Missing `--color-black-shade-*` and `--color-white-tint-*` tokens

### Warnings (61 total)
1. **Incomplete Tint/Shade Matrices (60)**
   - Missing variants: `-tint-2`, `-tint-5`, `-tint-85`, `-shade-2`, `-shade-5`, `-shade-85`
   - Missing aliases: `-light`, `-super-light`, `-dark`, `-super-dark`

2. **Layer Order Issue (1)**
   - CSS layer order needs optimization

## Implementation Plan

### Phase 1: Fix Critical Errors

#### 1.1 Naming Convention Fixes
**Files to modify**:
- `src/public/css/tokens/semantic-colors-shades-and-tints.css`

**Actions**:
- Rename all legacy tokens from `--{color}-color-{variant}` to `--color-{color}-{variant}`
- Update all references in dependent files

**Affected tokens**:
```css
/* Before */
--primary-color-light → --color-primary-light
--primary-color-super-light → --color-primary-super-light
--primary-color-dark → --color-primary-dark
--primary-color-super-dark → --color-primary-super-dark
/* Repeat for secondary, accent, success, info, warning, fail */
```

#### 1.2 Add Missing HSL Tokens
**File to create/modify**:
- `src/public/css/tokens/hsl-colors.css`

**Required HSL tokens**:
```css
:root {
  /* Primary HSL */
  --hsl-primary: 210, 100%, 50%;
  --hsl-secondary: 150, 100%, 40%;
  --hsl-accent: 220, 100%, 30%;
  
  /* Alpha transparency tokens */
  --color-primary-alpha-05: hsla(var(--hsl-primary), 0.05);
  --color-primary-alpha-10: hsla(var(--hsl-primary), 0.10);
  /* ... continue for all alpha levels (05-95) */
}
```

#### 1.3 Add Missing Black/White Tokens
**File to modify**:
- `src/public/css/tokens/primitive-colors-shades-and-tints.css`

**Required tokens**:
```css
/* Black shades */
--color-black-shade-40: #000000;
--color-black-shade-70: #000000;

/* White tints */
--color-white-tint-11: #ffffff;
--color-white-tint-73: #ffffff;
```

### Phase 2: Complete Tint/Shade Matrices

#### 2.1 Add Missing Variants
**File to modify**:
- `src/public/css/tokens/semantic-colors-shades-and-tints.css`

**For each base color** (primary, secondary, success, fail, warning, info):
```css
/* Additional tints */
--color-{color}-tint-2: /* calculate */;
--color-{color}-tint-5: /* calculate */;
--color-{color}-tint-85: /* calculate */;

/* Additional shades */
--color-{color}-shade-2: /* calculate */;
--color-{color}-shade-5: /* calculate */;
--color-{color}-shade-85: /* calculate */;

/* Semantic aliases */
--color-{color}-light: var(--color-{color}-tint-73);
--color-{color}-super-light: var(--color-{color}-tint-85);
--color-{color}-dark: var(--color-{color}-shade-40);
--color-{color}-super-dark: var(--color-{color}-shade-70);
```

### Phase 3: CSS Layer Order Fix

#### 3.1 Update styles.css
**File to modify**:
- `src/public/css/styles.css`

**Current layer order**:
```css
@layer reset, defaults, tokens, themes, composition, components, utils, overrides;
```

**Recommended layer order**:
```css
@layer reset, defaults, tokens, themes, components, utils, overrides;
```

### Phase 4: Stylelint Configuration

#### 4.1 Create Stylelint Config
**File to create**:
- `stylelint.config.mjs`

**Configuration**:
```javascript
export default {
  extends: [
    'stylelint-config-standard-scss'
  ],
  rules: {
    // Add Vue-specific rules
    'selector-class-pattern': null,
    'no-descending-specificity': null
  },
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html'
    }
  ]
}
```

## Validation Checklist

### Pre-Implementation
- [ ] Backup current token files
- [ ] Document all current token usage
- [ ] Identify components using legacy tokens

### Post-Implementation
- [ ] Run `npm run validate:tokens` - should pass with 0 errors
- [ ] Run `npm run lint:css` - should pass without configuration errors
- [ ] Test visual rendering in browser
- [ ] Verify all components display correctly
- [ ] Check no console errors related to CSS variables

## Risk Mitigation

### High Risk Items
1. **Token Renaming**: May break existing component references
   - **Mitigation**: Search codebase for all token usage before renaming
   - **Fallback**: Keep legacy tokens as aliases during transition

2. **Color Calculations**: Incorrect tint/shade values
   - **Mitigation**: Use existing calculation patterns
   - **Verification**: Visual testing of all color variants

### Medium Risk Items
1. **Layer Order Changes**: May affect CSS cascade
   - **Mitigation**: Test all component styles after change
   - **Rollback**: Document original order for quick revert

## Success Criteria

1. **Token Validation**: `npm run validate:tokens` returns 0 errors, 0 warnings
2. **CSS Linting**: `npm run lint:css` runs without configuration errors
3. **Visual Consistency**: All components render with correct colors
4. **Performance**: No regression in build times or bundle size

## Implementation Timeline

- **Phase 1** (Critical Errors): 2-3 hours
- **Phase 2** (Matrix Completion): 1-2 hours  
- **Phase 3** (Layer Order): 30 minutes
- **Phase 4** (Stylelint): 30 minutes
- **Testing & Validation**: 1 hour

**Total Estimated Time**: 5-7 hours

## Dependencies

- Must complete before Nuxt 4 migration final validation
- Requires visual testing in development environment
- May require coordination with component updates

## Notes

- The `--fix` flag in validation script doesn't automatically fix these issues
- Manual intervention required for most fixes
- Some tokens may need custom color calculations rather than automated generation
- Consider creating a token generation script for future maintenance
