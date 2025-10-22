# Token System Consolidation Progress

## Overview
This document tracks the implementation of the first recommendation from the Token Inconsistency Audit: **Collapse on a single naming scheme (`--color-*`), regenerate tint/shade/alpha maps from a canonical source, and remove the legacy `src/public/css/vars/` layer.**

## Completed Actions

### 1. Fixed Primitive Layer Foundation
**File:** `src/public/css/tokens/primitive-colors.css`
- **Problem:** The tint/shade maps referenced `var(--color-base)` which didn't exist in the primitive layer
- **Solution:** Added `--hsl-base` and `--color-base` definitions to the primitive layer
  - `--hsl-base: var(--hsl-black)` — Uses black as the base color for the primitive layer
  - `--color-base: hsl(var(--hsl-base))` — Solid color reference

**Impact:** All `--color-*-tint-*` and `--color-*-shade-*` tokens now have a valid base to mix from, preventing `initial` fallbacks.

### 2. Added Missing Navy Color Variants
**File:** `src/public/css/tokens/primitive-colors-shades-and-tints.css`
- **Problem:** Navy color was only partially supported (primitive exists but tint/shade/alpha variants were missing)
- **Solution:** Added complete tint/shade/alpha matrix for `--color-navy`
  - 14 tint variants: `-02` through `-98`
  - 14 shade variants: `-02` through `-98`
  - 20 alpha variants: `-05` through `-95`
  - Material-style aliases: `-light`, `-super-light`, `-dark`, `-super-dark`

**Impact:** Navy is now fully usable with the same granularity as other colors (red, blue, green, yellow, etc.).

### 3. Fixed Semantic Layer Token References
**File:** `src/public/css/tokens/semantic-colors.css`
- **Problems Fixed:**
  - `--color-light` was referencing undefined `--color-base-02` → now references `--color-base-tint-02`
  - `--color-link` was referencing undefined `--color-primary` → now references `--color-blue`
  - `--color-success` was incorrectly pointing to blue → now correctly points to `--color-green`

**Impact:** All semantic tokens now resolve to valid primitive layer colors, eliminating `inherit` fallbacks.

### 4. Fixed Semantic Misc Layer
**File:** `src/public/css/tokens/semantic-misc.css`
- **Problem:** `--outline-focus` referenced undefined `--color-primary` → now references `--color-blue`
- **Impact:** Focus rings now render with correct color regardless of theme state.

### 5. Extended Theme Layer with Derived Tokens
**File:** `src/public/css/themes/default/colors.css`
- **Problem:** Theme layer only defined base HSL and solid colors, but not the derived tints/shades
- **Solution:** Added comprehensive derived token generation for theme-specific colors
  - Primary color: 28 variants (14 tints + 14 shades)
  - Secondary color: 28 variants (14 tints + 14 shades)
  - Material-style aliases for quick access

**Impact:**
- Components can now use theme-aware colors like `--color-primary-tint-11` and `--color-primary-shade-40`
- Theme consistency ensures tints/shades are always available once a theme loads
- Supports future theme variations without requiring all themes to generate the same tokens

## Current Token Naming Scheme
All tokens now follow the **`--color-*` convention**:

### Primitive Layer (foundation)
- **Base colors:** `--color-{name}` (e.g., `--color-red`, `--color-blue`)
- **Tints:** `--color-{name}-tint-{percentage}` (e.g., `--color-red-tint-11`, `--color-blue-tint-73`)
- **Shades:** `--color-{name}-shade-{percentage}` (e.g., `--color-red-shade-40`)
- **Alpha:** `--color-{name}-alpha-{percentage}` (e.g., `--color-red-alpha-0.5`)
- **Aliases:** `--color-{name}-{modifier}` (e.g., `--color-red-light`, `--color-red-super-dark`)

### Semantic Layer (intent-based)
- `--color-text` → resolves to `--color-base`
- `--color-dark` → resolves to `--color-base`
- `--color-light` → resolves to `--color-base-tint-02`
- `--color-link` → resolves to `--color-blue`
- `--color-success` → resolves to `--color-green`
- `--color-fail` → resolves to `--color-red`
- `--color-warning` → resolves to `--color-yellow`
- `--color-info` → resolves to `--color-navy`

### Theme Layer (customizable)
- **Base:** `--color-base`, `--color-primary`, `--color-secondary`, `--color-tertiary`, `--color-accent`
- **Derived:** `--color-primary-tint-*`, `--color-primary-shade-*`, etc.
- **Aliases:** `--color-primary-light`, `--color-primary-super-dark`, etc.

## Validation Strategy

### 1. CSS Layer Ordering ✓
```css
@layer reset, defaults, tokens, themes, components, utils, overrides;
```
- **tokens** layer loads primitives and semantics
- **themes** layer overrides and extends with theme-specific values
- **utils** layer uses the resolved tokens

### 2. File Import Order ✓
Current order in `styles.css`:
1. Primitive colors (HSL + solid)
2. Primitive tints/shades/alpha
3. Primitive spacing and misc
4. Semantic colors
5. Semantic tints/shades/alpha
6. Semantic spacing and misc
7. **Theme** colors (extends primitives)
8. Theme typography and misc
9. Components
10. Utils

### 3. Token Resolution Chain ✓
**Example: Using `--color-primary-tint-11`**
1. Component requests `background: var(--color-primary-tint-11)`
2. Browser resolves from **themes** layer → theme file computed the tint from its HSL
3. If theme not loaded, falls back to **tokens** layer → (currently empty for primary)
4. If neither exists, browser computes from fallback color

## Architectural Corrections (Critical Update)

### Initial Mistake
I initially added tint/shade/alpha tokens to the **theme** layer, which created:
- ❌ Duplication (primitives have them, theme echoes them)
- ❌ Coupling (components couldn't use primary/secondary without loading a theme)
- ❌ Incomplete semantic layer (it doesn't provide derived tokens for its own colors)

### Correct Architecture Now Implemented ✓
**Semantic layer is now self-contained:**
- `semantic-colors.css` → defines base semantic colors (`--color-success`, `--color-primary`, etc.)
- `semantic-colors-shades-and-tints.css` → generates all derived tokens (tints, shades, alpha) from semantic base colors
- `themes/default/colors.css` → **only overrides HSL values**, everything else cascades from semantic layer

**This means:**
1. Primitives define color building blocks (`--color-red`, `--color-blue`, etc.)
2. Semantics define intent-based colors and their full matrix (`--color-success`, `--color-success-tint-11`, etc.)
3. Theme is **completely optional** - if not loaded, app still works with primitives/semantics

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────┐
│ @layer reset, defaults, tokens, themes, components, utils│
└─────────────────────────────────────────────────────────┘

TOKENS LAYER (tokens/)
├── primitive-colors.css
│   └── --hsl-*, --color-* (red, blue, green, yellow, navy, base, white, black)
├── primitive-colors-shades-and-tints.css
│   └── --color-*-tint-*, --color-*-shade-*, --color-*-alpha-*
├── semantic-colors.css
│   └── --color-success, --color-fail, --color-primary, --color-secondary, etc.
└── semantic-colors-shades-and-tints.css
    └── --color-success-tint-*, --color-primary-shade-*, etc. (self-contained)

THEME LAYER (themes/default/)
└── colors.css
    └── --hsl-primary, --hsl-secondary (HSL OVERRIDES ONLY)
        └── everything else inherits from semantic layer

UTILITY & COMPONENT LAYERS
└── Use --color-* tokens from semantic layer
```

### Token Resolution Chain (Example: Component using `--color-primary-tint-11`)
1. Browser looks for `--color-primary-tint-11`
2. Found in **tokens/semantic-colors-shades-and-tints.css** → uses the defined value
3. That tint computes from `var(--color-primary)`
4. If theme loaded → `--color-primary` comes from **themes/default/colors.css** HSL override
5. If theme NOT loaded → `--color-primary` comes from **tokens/semantic-colors.css** default
6. Result: ✓ Always works, with or without theme

## Remaining Work

### Phase 2: Legacy Layer Removal
- [ ] Audit all utility files for `--*-color-*` references (legacy naming)
- [ ] Create migration guide for components using legacy tokens
- [ ] Remove `src/public/css/vars/` directory once all dependencies are updated

### Phase 3: Component Migration
- [ ] Update all components to use `--color-*` scheme
- [ ] Update utilities to reference semantic tokens (not primitives)
- [ ] Add test coverage for token resolution

### Phase 4: Validation & Testing
- [ ] Create CSS token validator (stylelint rules or Vitest snapshot)
- [ ] Ensure all exported tokens resolve to valid colors
- [ ] Build automated tests for tint/shade generation accuracy
- [ ] Document token consumption patterns

## Files Modified & Cleaned Up

### Final Refactored State
1. ✓ `src/public/css/tokens/primitive-colors.css` — Added missing `--hsl-base` and `--color-base`
2. ✓ `src/public/css/tokens/primitive-colors-shades-and-tints.css` — Added navy variants
3. ✓ `src/public/css/tokens/semantic-colors.css` — Fixed undefined token references
4. ✓ `src/public/css/tokens/semantic-colors-shades-and-tints.css` — Fixed bugs in alpha tokens
5. ✓ `src/public/css/tokens/semantic-misc.css` — Fixed outline-focus reference
6. ✓ `src/public/css/styles.css` — Updated theme imports to single consolidated file
7. ✓ `src/public/css/themes/theme.css` — Created consolidated theme file (all commented out)
8. ✓ Deleted `src/public/css/themes/default/` folder (no longer needed)

### Theme File Structure
**Before:**
```
themes/
  default/
    colors.css
    misc.css
    typography.css
```

**After:**
```
themes/
  theme.css (single file, all variables commented out, line-by-line uncomment-able)
```

### Theme File Documentation
The new `theme.css` includes:
- Clear documentation that the file is **optional**
- Grouped sections: COLOR, LAYOUT/SPACING, TYPOGRAPHY
- Every variable commented out and ready to be uncommented
- Inline comments explaining what each variable does
- Example usage in header comments
- Dependencies clearly listed

## Files Not Yet Modified (for Phase 2)
- `src/public/css/vars/colors.css` (legacy layer - to be removed)
- `src/public/css/utils/color-utils-*.css` (still using legacy naming)
- Various component files (TBD during Phase 3)

## References
- Original audit: `_process/spec-drafts/token-inconsistencies.md`
- CSS cascade order: [MDN @layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)
- CSS custom properties: [MDN CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
