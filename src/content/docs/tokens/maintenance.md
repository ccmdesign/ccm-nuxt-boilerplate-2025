---
title: Token Maintenance Runbook
description: Quick reference guide for maintaining and troubleshooting the CSS token system.
published: true
status: Ready
priority: Normal
category: Design Tokens
order: 40
hero:
  brow: Design Tokens
  title: Token Maintenance Runbook
  tagline: Troubleshooting and maintenance procedures
tags: [tokens, css, design-system, maintenance, troubleshooting]
---

# Token System Maintenance Runbook

Quick reference guide for maintaining and troubleshooting the CSS token system.

## Daily Maintenance

### Before Starting Work

```bash
# Make sure you have the latest token definitions
npm run validate:tokens

# Check for any linting issues
npm run lint:css
```

### During Development

**If you get an error about undefined tokens:**

```bash
# Run validation to see what's wrong
npm run validate:tokens

# Common causes:
# 1. Typo in variable name (check spelling)
# 2. Token not defined yet (need to add it)
# 3. Token in wrong layer (shouldn't affect scoped styles)
```

**If tokens don't show in browser:**

```bash
# Clear browser cache and rebuild
npm run build

# Hard refresh in browser:
# Mac: Cmd+Shift+R
# Windows: Ctrl+Shift+F5

# Check DevTools > Computed Styles for the element
# Make sure the CSS variable is actually there
```

---

## Adding a New Token

### Quick Add (< 5 minutes)

**For a simple color token:**

1. **Add to semantic-colors.css:**
```css
--color-new-name: var(--color-blue);  /* Brief description */
```

2. **Generate variants** (use find-replace or script):
```css
--color-new-name-tint-40: color-mix(in srgb, var(--color-white), var(--color-new-name) 40%);
--color-new-name-shade-20: color-mix(in srgb, var(--color-black), var(--color-new-name) 20%);
```

3. **Verify it works:**
```bash
npm run build
npm run validate:tokens
```

4. **Use it in components:**
```vue
<style scoped>
.element {
  color: var(--color-new-name);
}
</style>
```

### Full Add (15 minutes)

Use the full checklist: `_process/spec-drafts/token-addition-checklist.md`

---

## Troubleshooting

### Problem: Build fails with CSS error

**Error:** `Error: CSS compilation failed`

**Solution:**
1. Check the specific error message
2. Look for:
   - Unmatched braces: `}` or `{`
   - Missing semicolons: `--var: value` (needs `;`)
   - Invalid CSS syntax
3. Run `npm run build` again for clearer error message
4. Check the line number in the error

### Problem: Token works in dev but not in build

**Cause:** CSS not being imported or in wrong layer

**Solution:**
1. Check that the file is imported in [src/public/css/styles.css](src/public/css/styles.css)
2. Check that file has `@layer tokens { }` wrapper
3. Run `npm run build` and check `.output/public/styles.css` contains your token
4. Clear `.output/` directory and rebuild

### Problem: Token resolution shows warning

**Example:** `Undefined token reference: --color-foo → --color-undefined`

**Solution:**
1. Run `npm run validate:tokens` for details
2. Check the token you're referencing exists:
   - Primitive colors: [src/public/css/tokens/primitive-colors.css](src/public/css/tokens/primitive-colors.css)
   - Semantic colors: [src/public/css/tokens/semantic-colors.css](src/public/css/tokens/semantic-colors.css)
3. Check spelling exactly - CSS variables are case-sensitive
4. Add the referenced token if it doesn't exist

### Problem: Component shows wrong color

**Checklist:**
1. Clear browser cache: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+F5` (Windows)
2. Make sure the file was saved
3. Make sure build completed: `npm run build`
4. Check in DevTools that the CSS variable is being applied
5. Check that the token resolves to a valid color:
   ```css
   --color-primary → var(--color-blue) → hsl(220 90% 50%)
   ```

### Problem: "Cannot find module" when running validation

**Error:** `Error: Cannot find module 'tsx'`

**Solution:**
```bash
npm install -D tsx
npm run validate:tokens
```

### Problem: Theme colors not working

**Cause:** Theme layer is optional and currently commented out

**Solution:**
1. Uncomment variables in [src/public/css/themes/theme.css](src/public/css/themes/theme.css)
2. Example:
   ```css
   --hsl-primary: 30 100% 50%;  /* Orange instead of blue */
   ```
3. Rebuild: `npm run build`
4. Hard refresh browser
5. All primary color variants should update

---

## Common Tasks

### Find all uses of a token

```bash
# Find all files using --color-primary
grep -r "color-primary" src/components/ --include="*.vue" --include="*.css"

# Or with exact matches
grep -rw "color-primary" src/ --include="*.vue" --include="*.css"
```

### Find hardcoded colors

```bash
# Find hex colors
grep -r "#[0-9a-f]\{6\}" src/components/ --include="*.vue" --include="*.css"

# Find rgb() colors
grep -r "rgb(" src/components/ --include="*.vue" --include="*.css"
```

### List all semantic colors

```bash
# Extract all semantic color definitions
grep "^[[:space:]]*--color-" src/public/css/tokens/semantic-colors.css | sort
```

### Check if a token exists

```bash
# Search for a specific token
grep "^[[:space:]]*--color-my-token:" src/public/css/tokens/

# Search across all token files
grep -r "^[[:space:]]*--color-my-token:" src/public/css/tokens/
```

### Generate tint/shade variants programmatically

```python
# generate-token-variants.py
import sys

color_name = sys.argv[1]  # e.g., "highlight"
percentages = [2, 5, 11, 20, 30, 40, 50, 60, 70, 73, 80, 85, 90, 98]

print(f"/* {color_name} Tints */")
for p in percentages:
    print(f"--color-{color_name}-tint-{p}: color-mix(in srgb, var(--color-white), var(--color-{color_name}) {p}%);")

print(f"\n/* {color_name} Shades */")
for p in percentages:
    print(f"--color-{color_name}-shade-{p}: color-mix(in srgb, var(--color-black), var(--color-{color_name}) {p}%);")
```

```bash
python3 generate-token-variants.py highlight
```

---

## Maintenance Schedules

### Weekly
- [ ] Run `npm run validate:tokens` to catch any errors
- [ ] Review any newly added tokens for consistency
- [ ] Check for hardcoded colors that slipped in

### Monthly
- [ ] Review token usage statistics
  ```bash
  grep -r "var(--color-" src/components/ --include="*.vue" | wc -l
  ```
- [ ] Check for unused tokens
- [ ] Review any performance metrics

### Quarterly
- [ ] Update documentation if new patterns emerge
- [ ] Review token addition requests for common themes
- [ ] Consider consolidating similar tokens
- [ ] Plan Phase 4 features (multi-theme, etc.)

---

## Performance Optimization

### Check CSS file size

```bash
# Check compiled CSS size
ls -lh .output/public/styles.css

# Compare with previous build
# Should be around 15-20KB gzipped
```

### Check token count

```bash
npm run validate:tokens
# Look for "Total Tokens:" in output
# Should be ~700-800 tokens
```

### Profiling token resolution

```bash
# Time how long token validation takes
time npm run validate:tokens

# Should complete in < 2 seconds
```

---

## Security & Compliance

### Code Review Checklist for Token Changes

```markdown
- [ ] No hardcoded colors (hex, rgb, hsl literals)
- [ ] Uses semantic tokens, not primitives
- [ ] Follows --color-* naming convention
- [ ] If adding new token, documented in guides
- [ ] If adding new token, has proper variants
- [ ] All tests pass
- [ ] Build succeeds
- [ ] No console warnings
```

### Accessibility Checklist

```markdown
For color-related changes:
- [ ] Sufficient color contrast (WCAG AA minimum: 4.5:1)
- [ ] Not relying on color alone for information
- [ ] Focus states visible and clear
- [ ] Testing with accessibility tools
```

---

## Backup & Recovery

### Backup token definitions

```bash
# Before major refactoring, backup token files
cp -r src/public/css/tokens/ src/public/css/tokens.backup.$(date +%Y%m%d)/

# Git is your main backup
git commit -am "Backup before major token refactoring"
```

### Restore from git

```bash
# See what changed in tokens
git diff src/public/css/tokens/

# Revert a file
git checkout HEAD -- src/public/css/tokens/semantic-colors.css

# Revert to a previous commit
git revert <commit-hash>
```

---

## Documentation Updates

### When to update documentation

| Event | Action | Files |
|-------|--------|-------|
| New semantic color added | Add to Token Reference | [reference.md](/docs/tokens/reference) |
| New usage pattern discovered | Add to Consumption Guide | [guide.md](/docs/tokens/guide) |
| Architecture change | Update Architecture doc | [architecture.md](/docs/tokens/architecture) |
| Maintenance procedure added | Update this Runbook | [maintenance.md](/docs/tokens/maintenance) |
| Major milestone | Update Progress doc | `_process/spec-drafts/token-consolidation-progress.md` |

### How to add a usage pattern

1. Edit: [guide.md](/docs/tokens/guide)
2. Find the "Common Patterns" section
3. Add a new pattern with code example
4. Include a "Best practices" note
5. Link to relevant tokens in the reference

---

## Emergency Procedures

### Token system completely broken

```bash
# 1. Check git status
git status

# 2. See what changed
git diff src/public/css/tokens/

# 3. Revert to last known good state
git checkout HEAD~1 -- src/public/css/

# 4. Rebuild
npm run build

# 5. Validate
npm run validate:tokens
```

### Build pipeline failing

```bash
# 1. Clear all caches
rm -rf node_modules .nuxt .output
npm install
npm run postinstall

# 2. Rebuild from scratch
npm run build

# 3. Run validation
npm run validate:tokens
npm run lint:css

# 4. If still failing, check git log for recent changes
git log --oneline | head -10
```

### Stuck waiting for validation

```bash
# Check what's running
ps aux | grep npm

# Kill the process if needed
pkill -f "npm run validate"

# Run again in verbose mode
npm run validate:tokens 2>&1 | tee validation.log
```

---

## Quick Reference

### Important Files

| File | Purpose |
|------|---------|
| `src/public/css/tokens/` | All token definitions |
| `src/public/css/styles.css` | Main import file (layer order) |
| `src/public/css/themes/theme.css` | Optional theme overrides |
| `scripts/validate-tokens.ts` | Validation script |
| `.stylelintrc.json` | CSS linting rules |
| `src/tests/tokens/` | Token tests |

### Useful Commands

```bash
npm run validate:tokens      # Check token system
npm run lint:css            # Lint CSS files
npm run build              # Build project
npm test                   # Run all tests
npm run dev                # Start dev server
```

### Key URLs

- **Consumption Guide:** [guide.md](/docs/tokens/guide)
- **Token Reference:** [reference.md](/docs/tokens/reference)
- **Architecture:** [architecture.md](/docs/tokens/architecture)

---

## Getting Help

### Checklist Order for Troubleshooting

1. **Is it a typo?** → Check spelling of token name
2. **Is it defined?** → Run `npm run validate:tokens`
3. **Is it imported?** → Check [src/public/css/styles.css](src/public/css/styles.css)
4. **Is it in the right layer?** → Check `@layer` wrapper
5. **Did it rebuild?** → Run `npm run build`
6. **Did browser cache clear?** → `Cmd+Shift+R` or `Ctrl+Shift+F5`
7. **Is it the right token?** → Check [consumption guide](/docs/tokens/guide)
8. **Still stuck?** → Check validation reports in `_process/spec-drafts/`

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-10-22 | Initial Phase 3 release |

---

**Last Updated:** October 22, 2025

**Related:** [Token Reference](/docs/tokens/reference) | [Token Architecture](/docs/tokens/architecture) | [Token Guide](/docs/tokens/guide)