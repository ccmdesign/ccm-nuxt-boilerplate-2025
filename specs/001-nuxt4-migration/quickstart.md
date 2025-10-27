# Nuxt 4 Migration Quickstart Guide

**Version**: 1.0
**Date**: 2025-10-27
**Target**: Nuxt 4.0.0
**Approach**: Incremental migration with compatibility mode

## Overview

This guide provides step-by-step instructions for migrating ccm-nuxt-boilerplate from Nuxt 3.16.2 to Nuxt 4.0.0 using the recommended incremental approach.

**Estimated Time**: 3-7 days
**Rollback**: Not allowed (per spec) - all issues fixed incrementally
**Support**: See [research.md](./research.md) for detailed findings

## Prerequisites

- [ ] Feature branch `001-nuxt4-migration` checked out
- [ ] All uncommitted work committed or stashed
- [ ] Node.js version compatible with Nuxt 4
- [ ] npm/yarn/pnpm up to date
- [ ] Clean `node_modules` (run `rm -rf node_modules .nuxt`)
- [ ] Backup of current `package-lock.json`

## Phase 1: Baseline Measurement

**Objective**: Capture current performance metrics for comparison

### Commands

```bash
# 1. Clean build
rm -rf .nuxt .output node_modules
npm install

# 2. Measure build time
time npm run build
# Record: Build Time = ____ seconds

# 3. Check build output size
ls -lh .output/public/_nuxt/*.js | awk '{print $5, $9}'
# Record: Main bundle size (gzipped) = ____ KB

# 4. Measure dev server start
time npm run dev
# Record: Dev server start = ____ seconds (until "✔ Nuxt DevTools")

# 5. Run test suite with coverage
npx vitest run --coverage
# Record: Test coverage = ____% (All files line)
# Record: Test count = ____ tests total
# Record: Test pass rate = 100% (baseline)

# 6. Run validation scripts
npm run validate:tokens
npm run lint:css
npx eslint src --ext .ts,.vue
# Record: All should pass (zero errors)

# 7. Audit current patterns
grep -r "useAsyncData\|useFetch" src/ | wc -l
grep -r "vmid\|hid:" src/ | wc -l
grep -r "=== null\|== null" src/ | wc -l
# Record counts for later comparison
```

### Documentation

Record all measurements in `specs/001-nuxt4-migration/data-model.md` under "Baseline Measurements".

---

## Phase 2: Compatibility Mode Testing (Nuxt 3 + Nuxt 4 Features)

**Objective**: Test Nuxt 4 breaking changes incrementally on current Nuxt 3

### Step 2.1: Enable Compatibility Mode

```bash
# Edit src/nuxt.config.ts
```

Add to config:

```typescript
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  // ... rest of existing config
})
```

### Step 2.2: Test Development Server

```bash
# Clear previous build
rm -rf .nuxt .output

# Start dev server
npm run dev

# Expected: May see warnings about breaking changes
# Action: Browse to localhost:3000 (or assigned port)
# Verify: Homepage loads without errors
# Check: Browser console for warnings/errors
```

### Step 2.3: Test Build

```bash
# Production build with compatibility mode
npm run build

# Expected: May see build warnings
# Action: Review warnings, document any errors

# Preview production build
npm run preview

# Verify: Application runs in preview mode
```

### Step 2.4: Run Test Suite

```bash
# Run all tests
npx vitest run --coverage

# Expected: All tests should pass
# If failures: Document in migration-status.json as blockers
```

### Step 2.5: Identify Breaking Changes

```bash
# Check for deprecated Unhead props
grep -r "vmid\|hid:" src/ > audit-unhead.txt
cat audit-unhead.txt
# Action: Remove these props from useHead() calls

# Check for null comparisons (now undefined)
grep -r "data\.value === null" src/ > audit-null-checks.txt
cat audit-null-checks.txt
# Action: Update null checks to undefined checks

# Check data fetching patterns
grep -r "useAsyncData\|useFetch" src/ > audit-data-fetching.txt
# Review: May need updates for shared refs behavior
```

### Step 2.6: Address Compatibility Warnings

Fix any issues identified in Step 2.5:

```typescript
// Example: Remove deprecated Unhead props
useHead({
  title: 'My Page',
  // vmid: 'my-page',  // ❌ REMOVE
  // hid: 'description',  // ❌ REMOVE
  meta: [{ name: 'description', content: 'My description' }]
})

// Example: Update null checks to undefined
// Before:
if (data.value === null) { ... }
// After:
if (data.value === undefined) { ... }
```

### Step 2.7: Commit Compatibility Changes

```bash
git add .
git commit -m "Enable Nuxt 4 compatibility mode and fix breaking changes

- Enable future.compatibilityVersion: 4
- Remove deprecated Unhead props (vmid, hid)
- Update null checks to undefined checks
- Document compatibility test results

All tests passing, dev server and build working."
```

**Checkpoint**: If all tests pass and application works, proceed to Phase 3. Otherwise, resolve issues before continuing.

---

## Phase 3: Full Upgrade to Nuxt 4

**Objective**: Upgrade all dependencies to Nuxt 4 compatible versions

### Step 3.1: Update Dependencies

```bash
# Install Nuxt 4 and compatible modules
npm install nuxt@^4.0.0 \
  @nuxt/content@^3.7.1 \
  @nuxt/eslint@^2.0.0 \
  @nuxt/test-utils@^3.19.2 \
  @pinia/nuxt@latest \
  pinia@latest \
  zod@4

# Install dev dependencies for type checking
npm install -D vue-tsc typescript

# Remove bundled dependency
npm uninstall @nuxt/vite-builder
```

### Step 3.2: Update Configuration Files

#### Update `tsconfig.json`

```json
{
  "extends": "./.nuxt/tsconfig.app",  // Changed from .nuxt/tsconfig.json
  "compilerOptions": {
    "baseUrl": "./src"
  }
}
```

#### Update `package.json` scripts

Add typecheck script:

```json
{
  "scripts": {
    // ... existing scripts
    "typecheck": "nuxt typecheck"
  }
}
```

#### Update `src/nuxt.config.ts`

Remove compatibility mode (no longer needed):

```typescript
export default defineNuxtConfig({
  // Remove: future.compatibilityVersion

  // Keep all other existing config
  rootDir: projectRoot,
  srcDir: currentDir,
  // ... rest of config
})
```

### Step 3.3: Update Content Config (if needed)

Check `content.config.ts` for correct Zod import:

```typescript
// Already correct in your project:
import { z } from 'zod'  // ✅ Correct for Zod v4
```

### Step 3.4: Clear Build Cache

```bash
# Remove all generated files
rm -rf node_modules .nuxt .output package-lock.json

# Fresh install
npm install

# Regenerate types
npm run postinstall  # Runs nuxt prepare
```

### Step 3.5: Run Type Checking

```bash
# First type check (expect many errors)
npm run typecheck > typecheck-errors.txt 2>&1

# Review errors
cat typecheck-errors.txt | grep "error TS" | wc -l
# Expected: ~130 errors due to stricter noUncheckedIndexedAccess

# Strategy: Fix incrementally, focusing on:
# 1. Real bugs (undefined access)
# 2. Component prop types
# 3. Composable return types
```

### Step 3.6: Test Development Server

```bash
# Start dev server
npm run dev

# Expected:
# - May start slower first time (regenerating types)
# - Should show Nuxt 4.x.x in output
# - Homepage should load

# Verify:
# - Browse all routes
# - Test all DS components
# - Check browser console
```

### Step 3.7: Test Production Build

```bash
# Clean build
rm -rf .output
npm run build

# Measure build time (compare to baseline)
time npm run build

# Expected: 20-30% faster than Nuxt 3

# Preview
npm run preview

# Verify: Application works in production mode
```

### Step 3.8: Run Full Test Suite

```bash
# Run all tests
npx vitest run --coverage

# Expected: All tests should pass
# Coverage should be ≥ baseline

# If failures: Investigate and fix before proceeding
```

### Step 3.9: Run Validation Scripts

```bash
# Token validation
npm run validate:tokens
# Expected: PASS (zero errors)

# CSS linting
npm run lint:css
# Expected: PASS (zero new errors)

# ESLint
npx eslint src --ext .ts,.vue
# Expected: PASS (zero new errors)
```

### Step 3.10: Commit Core Upgrade

```bash
git add .
git commit -m "Upgrade to Nuxt 4.0.0 and compatible modules

Dependencies updated:
- nuxt: 3.16.2 → 4.0.0
- @nuxt/content: 3.5.1 → 3.7.1
- @nuxt/eslint: 1.3.0 → 2.0.0
- @nuxt/test-utils: 3.17.2 → 3.19.2
- @pinia/nuxt + pinia: latest
- zod: upgraded to v4

Configuration updates:
- tsconfig.json: extends .nuxt/tsconfig.app
- Added typecheck script
- Removed @nuxt/vite-builder (bundled)

Build time: [X]s (baseline: [Y]s)
Test pass rate: 100%
All validation scripts passing."
```

**Checkpoint**: Core upgrade complete. Proceed to validation phase.

---

## Phase 4: Comprehensive Validation

**Objective**: Validate all 10 success criteria from spec.md

### SC-001: Dev Server Start Time (≤30s)

```bash
# Measure from cold start
rm -rf .nuxt
time npm run dev

# Wait for: "✔ Nuxt DevTools is enabled"
# Record: ____ seconds
# Pass/Fail: __________
```

### SC-002: Build Time (≤120% baseline)

```bash
# Measure production build
rm -rf .output
time npm run build

# Calculate: (current / baseline) * 100
# Record: ____% of baseline
# Pass/Fail: __________
```

### SC-003: Test Pass Rate & Coverage

```bash
# Run with coverage
npx vitest run --coverage

# Check: All tests pass (100%)
# Check: Coverage ≥ baseline %
# Pass/Fail: __________
```

### SC-004: Component Visual Regression (Zero regressions)

**Manual QA Required**

```bash
# Start dev server
npm run dev

# Visit each component demo page:
# - /docs/components/ccmButton
# - /docs/components/ccmCard
# - /docs/components/ccmChip
# - /docs/components/ccmFormField
# - /docs/components/ccmToggleButton
# - /docs/components/ccmMenu
# - /docs/components/ccmMenuItem
# - /docs/components/ccmMenuButton
# - /docs/components/ccmSection
# - /docs/components/ccmHero
# - /docs/components/ccmTopbar
# - /docs/components/ccmFooter
# - /docs/components/ccmByLine

# For each component:
# [ ] Renders correctly
# [ ] Styling intact (CUBE CSS layers working)
# [ ] Interactions work (clicks, hovers, etc.)
# [ ] No console errors

# Pass/Fail: __________
```

### SC-005: Content Load Time (≤2s on Fast 3G)

```bash
# Use Lighthouse with throttling
# Or Chrome DevTools Network tab:
# - Set throttling to "Fast 3G"
# - Navigate to blog post
# - Measure load time

# Test pages:
# - /blog/[sample-post]
# - /docs/[sample-doc]

# Record: ____ seconds
# Pass/Fail: __________
```

### SC-006: Token & CSS Validation (Zero errors)

```bash
# Run validation scripts
npm run validate:tokens
npm run lint:css

# Both should exit with code 0
# Pass/Fail: __________
```

### SC-007: Bundle Size Increase (≤10% baseline)

```bash
# Check main bundle size
ls -lh .output/public/_nuxt/*.js

# Calculate: ((new - baseline) / baseline) * 100
# Record: ____% increase
# Pass/Fail: __________
```

### SC-008: TTFB (≤600ms)

```bash
# Use Lighthouse or:
curl -o /dev/null -w "Time to first byte: %{time_starttransfer}s\n" http://localhost:3000/

# Run preview mode
npm run preview
# Then measure TTFB

# Record: ____ ms
# Pass/Fail: __________
```

### SC-009: Console Errors (Zero errors)

**Manual Browser Testing**

```bash
# Start dev server
npm run dev

# Open browser DevTools console
# Navigate through:
# [ ] Homepage
# [ ] Blog pages
# [ ] Docs pages
# [ ] Component demos
# [ ] Form interactions

# Check: Zero errors in console
# Pass/Fail: __________
```

### SC-010: Module Integrations (All healthy)

```bash
# Test @nuxt/content
# - Query content in a page
# - Verify markdown rendering
# Pass/Fail: __________

# Test ESLint
npx eslint src --ext .ts,.vue
# Should run without errors
# Pass/Fail: __________

# Test Pinia
# - Check stores are working
# - State persists correctly
# Pass/Fail: __________

# Test Vitest
npx vitest run
# All tests should execute
# Pass/Fail: __________
```

### Validation Summary

Create `specs/001-nuxt4-migration/validation-results.md`:

```markdown
# Validation Results

**Date**: [YYYY-MM-DD]
**Nuxt Version**: 4.0.0

| ID | Criterion | Target | Actual | Pass/Fail |
|----|-----------|--------|--------|-----------|
| SC-001 | Dev server start | ≤30s | __s | __ |
| SC-002 | Build time | ≤120% baseline | __% | __ |
| SC-003 | Tests pass + coverage | 100%, ≥baseline% | __, __% | __ |
| SC-004 | Component regression | Zero | __ issues | __ |
| SC-005 | Content load time | ≤2s | __s | __ |
| SC-006 | Token/CSS validation | Zero errors | __ errors | __ |
| SC-007 | Bundle size increase | ≤10% | __% | __ |
| SC-008 | TTFB | ≤600ms | __ms | __ |
| SC-009 | Console errors | Zero | __ errors | __ |
| SC-010 | Module integrations | All healthy | __ | __ |

**Overall**: PASS / FAIL
```

---

## Phase 5: Third-Party Module Testing

**Objective**: Verify third-party libraries work with Nuxt 4

### Test vue-carousel

```bash
# Find usage
grep -r "vue-carousel" src/

# Visit pages using carousel
# Verify: Carousel renders and navigation works
# Document: Any issues in migration-status.json
```

### Test vue3-youtube

```bash
# Find usage
grep -r "vue3-youtube" src/

# Visit pages with YouTube embeds
# Verify: Videos load and play
# Document: Any issues
```

### Test @vimeo/player

```bash
# Find usage
grep -r "@vimeo/player" src/

# Visit pages with Vimeo embeds
# Verify: Player initializes correctly
# Document: Any issues
```

### Resolution for Incompatible Modules

If any third-party module fails:

1. **Document issue** in `migration-status.json`
2. **Set 30-day deadline** for resolution
3. **Research alternatives** (see `contracts/module-compatibility.json`)
4. **Create tracking ticket**
5. **Implement workaround** if critical functionality

---

## Phase 6: Performance Comparison

**Objective**: Document performance improvements

```bash
# Create comparison table in specs/001-nuxt4-migration/performance-comparison.md
```

| Metric | Nuxt 3.16.2 (Baseline) | Nuxt 4.0.0 | Change | Target |
|--------|------------------------|------------|--------|--------|
| Build Time | __s | __s | __% | ≤120% |
| Dev Server Start | __s | __s | __% | ≤30s |
| Bundle Size | __ KB | __ KB | __% | ≤+10% |
| TTFB | __ms | __ms | __ms | ≤600ms |
| Test Coverage | __% | __% | __% | ≥baseline |

---

## Phase 7: Completion Checklist

Before considering migration complete:

### Code Quality

- [ ] All 10 success criteria validated (SC-001 through SC-010)
- [ ] Zero console errors during manual QA
- [ ] All tests passing (100% pass rate)
- [ ] Test coverage ≥ baseline
- [ ] TypeScript errors resolved (or documented as acceptable)
- [ ] No ESLint errors introduced
- [ ] CSS linting passes
- [ ] Token validation passes

### Documentation

- [ ] `research.md` complete with findings
- [ ] `data-model.md` baseline measurements recorded
- [ ] `validation-results.md` created with all SC results
- [ ] `performance-comparison.md` created
- [ ] `migration-status.json` updated (if used)
- [ ] Any third-party module issues documented

### Configuration

- [ ] `tsconfig.json` updated to new structure
- [ ] `package.json` dependencies updated
- [ ] `package.json` scripts include `typecheck`
- [ ] `nuxt.config.ts` compatibility mode removed
- [ ] All config files committed

### Testing

- [ ] Manual QA of all 13 DS components
- [ ] All content pages render correctly
- [ ] All composables tested
- [ ] Third-party integrations verified
- [ ] SSR + client hydration working
- [ ] No hydration mismatches

### Performance

- [ ] Build time within 120% baseline
- [ ] Dev server starts in ≤30s
- [ ] Bundle size increase ≤10%
- [ ] TTFB ≤600ms
- [ ] Content loads in ≤2s on Fast 3G

---

## Troubleshooting

### Issue: TypeScript Errors Explosion (~130 errors)

**Cause**: `noUncheckedIndexedAccess: true` reveals hidden bugs

**Solution**:
```typescript
// Fix indexed access
// Before:
const item = array[0]  // Type: T | undefined
item.property  // ❌ Error

// After:
const item = array[0]
if (item) {
  item.property  // ✅ Safe
}
// OR
const item = array[0]!  // ⚠️ Only if certain it exists
```

### Issue: Module Resolution Errors

**Cause**: `srcDir` configuration not recognized

**Solution**:
```typescript
// Verify in nuxt.config.ts:
export default defineNuxtConfig({
  rootDir: projectRoot,
  srcDir: currentDir,  // Should point to /src
})
```

### Issue: Pinia Compatibility Warning

**Cause**: Missing explicit `pinia` dependency

**Solution**:
```bash
npm install @pinia/nuxt@latest pinia@latest
```

### Issue: Content Schema Errors

**Cause**: Zod v4 breaking changes

**Solution**:
```bash
# Install Zod v4
npm install -D zod@4

# OR install compatibility layer
npm install -D zod zod-to-json-schema
```

### Issue: Build Fails with PostCSS Error

**Cause**: Plugin configuration syntax change (unlikely)

**Solution**:
Check official PostCSS plugin docs for syntax updates.

### Issue: Tests Fail After Upgrade

**Cause**: Breaking changes in data fetching or component behavior

**Solution**:
1. Review failing test output
2. Check if testing `null` instead of `undefined`
3. Update test assertions
4. Verify mock data matches new patterns

---

## Rollback (Emergency Only)

**Note**: Per spec clarification Q3, rollback is not allowed. All issues must be fixed incrementally.

**If absolutely necessary** (emergency production issue):

```bash
# Revert to last Nuxt 3 commit
git revert HEAD --no-commit
git checkout main

# Restore package-lock.json backup
cp package-lock.backup.json package-lock.json

# Reinstall
rm -rf node_modules .nuxt .output
npm install
npm run build

# Deploy reverted version
```

**Better approach**: Fix issues on feature branch, keep main on Nuxt 3 until validation complete.

---

## Post-Migration Tasks

After successful migration and merge:

- [ ] Update CLAUDE.md with new Nuxt version
- [ ] Update README (if exists) with migration notes
- [ ] Create blog post or internal docs about lessons learned
- [ ] Share performance improvements with team
- [ ] Archive migration documentation for future reference
- [ ] Update deployment pipeline if needed
- [ ] Monitor production for any runtime issues
- [ ] Celebrate successful migration! 🎉

---

## Support & Resources

- **Nuxt 4 Upgrade Guide**: https://nuxt.com/docs/4.x/getting-started/upgrade
- **Nuxt Discord**: https://discord.nuxt.com
- **Research Document**: [research.md](./research.md)
- **Module Compatibility**: [contracts/module-compatibility.json](./contracts/module-compatibility.json)
- **Implementation Plan**: [plan.md](./plan.md)

---

**Guide Version**: 1.0
**Last Updated**: 2025-10-27
**Status**: Ready for execution
