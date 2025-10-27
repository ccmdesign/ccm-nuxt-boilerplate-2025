# Nuxt 4 Migration - Product Requirements Document

**Status**: Draft
**Created**: 2025-10-27
**Owner**: Development Team
**Priority**: High

---

## 1. Executive Summary

Migrate the ccm-nuxt-boilerplate from Nuxt 3.16 to Nuxt 4 while maintaining the custom `/src` directory structure and preserving all existing functionality. This migration will ensure the project stays current with the latest Nuxt features, performance improvements, and security updates.

---

## 2. Objectives

### Primary Goals
- Upgrade from Nuxt 3.16 to Nuxt 4.x (latest stable)
- Maintain `/src` as the source directory (non-standard but required)
- Ensure zero regression in existing functionality
- Maintain all current integrations (@nuxt/content, @nuxt/eslint, Vitest, etc.)
- Preserve CUBE CSS architecture and design token system

### Success Metrics
- All existing tests pass without modification
- Development and production builds complete successfully
- No breaking changes to component API surface
- Performance metrics remain stable or improve
- All documentation pages render correctly

---

## 3. Current State

### Version Information
- **Nuxt**: 3.16.2
- **Vue**: 3.5.13
- **Node**: (to be documented)

### Key Dependencies
```json
{
  "@nuxt/content": "^3.5.1",
  "@nuxt/eslint": "^1.3.0",
  "@nuxt/test-utils": "^3.17.2",
  "@pinia/nuxt": "^0.11.0"
}
```

### Custom Configuration
- **Root Directory**: Project root
- **Source Directory**: `src/` (custom, non-standard)
- **Content Collections**: blog, docs (active); casestudies, services, uilibrary (configured)
- **CSS Architecture**: CUBE CSS with layered PostCSS
- **SSR**: Enabled
- **Experimental Features**: `clientFallback: true`

### Critical Features to Preserve
1. Custom `srcDir: currentDir` configuration pointing to `/src`
2. PostCSS pipeline with import and preset-env
3. Component auto-import from `src/components/`
4. @nuxt/content with custom collections
5. Design token validation system
6. CSS linting with stylelint
7. Vitest test suite with coverage

---

## 4. Target State

### Version Targets
- **Nuxt**: 4.x (latest stable at time of migration)
- **Vue**: 3.x (compatible with Nuxt 4)
- **Nitro**: 2.x (bundled with Nuxt 4)

### Required Outcomes
1. `/src` directory structure maintained exactly as-is
2. All 13 DS components functional (ccmButton, ccmCard, ccmChip, etc.)
3. Content collections render without errors
4. Token validation scripts work unchanged
5. Demo pages display correctly
6. All composables function as expected
7. SSR and client-side rendering both operational

---

## 5. Technical Requirements

### Must Have
- [x] Nuxt 4 compatibility with `srcDir` configuration
- [x] All current modules have Nuxt 4-compatible versions
- [x] PostCSS pipeline continues to work
- [x] File-based routing in `src/pages/` functional
- [x] Component auto-imports from `src/components/` working
- [x] @nuxt/content supports current schema definitions
- [x] Vitest integration maintained
- [x] ESLint configuration compatible

### Should Have
- [ ] Improved build performance
- [ ] Better TypeScript type inference
- [ ] Enhanced HMR experience
- [ ] Upgraded developer tools

### Won't Have (Out of Scope)
- Refactoring directory structure to standard layout
- Migrating away from CUBE CSS
- Rewriting components for new APIs (unless required)
- Adding new features during migration

---

## 6. Breaking Changes & Migration Considerations

### Anticipated Breaking Changes
Reference: [Nuxt 4 Migration Guide](https://nuxt.com/docs/getting-started/upgrade#nuxt-4)

1. **Directory Structure**
   - Verify `srcDir` configuration still supported
   - Check if `rootDir` + `srcDir` pattern still valid

2. **Module Compatibility**
   - Audit all modules for Nuxt 4 support:
     - @nuxt/content
     - @nuxt/eslint
     - @nuxt/test-utils
     - @pinia/nuxt

3. **Build Configuration**
   - PostCSS plugin syntax changes
   - Vite configuration updates
   - Transpilation rules

4. **Runtime Behavior**
   - Component registration changes
   - Auto-import updates
   - SSR rendering differences

5. **TypeScript**
   - Type generation path changes
   - Config type updates

### Compatibility Matrix

| Dependency | Current | Nuxt 4 Compatible | Notes |
|------------|---------|-------------------|-------|
| @nuxt/content | 3.5.1 | TBD | Check v4 compatibility |
| @nuxt/eslint | 1.3.0 | TBD | Likely compatible |
| @nuxt/test-utils | 3.17.2 | TBD | May need major update |
| @pinia/nuxt | 0.11.0 | TBD | Check latest version |
| vue-carousel | 0.18.0 | TBD | Vue 3 only, verify Nuxt 4 |

---

## 7. Implementation Phases

### Phase 1: Research & Planning (1-2 days)
- [ ] Review official Nuxt 4 migration guide thoroughly
- [ ] Check all dependency compatibility with Nuxt 4
- [ ] Identify deprecated APIs in current codebase
- [ ] Document all custom configurations requiring special attention
- [ ] Create feature branch: `feat/nuxt-4-migration`

### Phase 2: Dependency Audit (1 day)
- [ ] Update package.json with Nuxt 4 compatible versions
- [ ] Test install on clean environment
- [ ] Document version conflicts
- [ ] Identify modules requiring patches or alternatives
- [ ] Check for breaking changes in dependency changelogs

### Phase 3: Core Migration (2-3 days)
- [ ] Update nuxt to version 4.x
- [ ] Update nuxt.config.ts for v4 syntax
- [ ] Update content.config.ts if required
- [ ] Verify srcDir configuration works
- [ ] Fix TypeScript errors in .nuxt/ generated files
- [ ] Update tsconfig.json if needed

### Phase 4: Module Updates (2 days)
- [ ] Update @nuxt/content to compatible version
- [ ] Update @nuxt/eslint and eslint.config.mjs
- [ ] Update @nuxt/test-utils and test configuration
- [ ] Update @pinia/nuxt
- [ ] Verify all auto-imports still work

### Phase 5: Testing & Validation (2-3 days)
- [ ] Run full test suite: `npx vitest run --coverage`
- [ ] Test all DS components in demo pages
- [ ] Test content rendering (blog, docs)
- [ ] Test token validation scripts
- [ ] Test CSS linting
- [ ] Manual QA of critical user flows
- [ ] Performance benchmark comparison

### Phase 6: Build & Deploy Verification (1 day)
- [ ] Clean build: `npm run build`
- [ ] Preview build: `npm run preview`
- [ ] Test SSR rendering
- [ ] Test static generation if applicable
- [ ] Verify environment variable handling
- [ ] Check bundle size changes

### Phase 7: Documentation (1 day)
- [ ] Update CLAUDE.md with new version info
- [ ] Update README if present
- [ ] Document any breaking changes
- [ ] Update package.json scripts if needed
- [ ] Record lessons learned

---

## 8. Risk Assessment

### High Risk
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| `srcDir` configuration unsupported | High | Medium | Test early; prepare fallback to standard structure |
| @nuxt/content breaking changes | High | Medium | Review changelog before upgrade; plan schema updates |
| PostCSS pipeline breaks | High | Low | Document current working config; test incrementally |

### Medium Risk
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Component auto-imports change | Medium | Medium | Test component resolution; update paths if needed |
| Test framework incompatibility | Medium | Low | Update @nuxt/test-utils; rewrite tests if required |
| Third-party module delays | Medium | High | Identify alternatives; contact maintainers early |

### Low Risk
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Minor styling differences | Low | Medium | Visual regression testing; CSS adjustments |
| TypeScript type changes | Low | High | Update type annotations as needed |
| ESLint rule changes | Low | Medium | Update config; apply auto-fixes |

---

## 9. Testing Strategy

### Pre-Migration Tests
```bash
# Establish baseline
npx vitest run --coverage
npm run lint:css
npm run validate:tokens
npx eslint src --ext .ts,.vue
npm run build
npm run preview
```

### During Migration Tests
- Run after each phase completion
- Document any new errors or warnings
- Track test coverage percentage
- Monitor build time changes

### Post-Migration Tests
- [ ] All vitest specs pass
- [ ] CSS lint passes
- [ ] Token validation passes
- [ ] ESLint passes
- [ ] Production build succeeds
- [ ] Preview server runs without errors
- [ ] All 13 DS components render correctly
- [ ] Content pages load (blog, docs)
- [ ] Forms submit correctly
- [ ] Navigation works (client-side and SSR)
- [ ] Console shows no unexpected errors
- [ ] Network tab shows no failed requests

### Manual QA Checklist
- [ ] Homepage loads and renders
- [ ] Documentation pages display correctly
- [ ] Component demo pages functional
- [ ] Blog posts render with proper formatting
- [ ] Forms validate and submit
- [ ] Navigation between pages smooth
- [ ] Dev server HMR working
- [ ] Mobile responsive layout intact

---

## 10. Rollback Plan

### Preparation
- Create feature branch before starting
- Tag current working state: `v3.16-stable`
- Document exact package versions before migration
- Back up node_modules if needed

### Rollback Triggers
- Critical functionality broken beyond quick fix
- Blocker issues with no workaround
- More than 3 days over estimated timeline
- Stakeholder request to abort

### Rollback Procedure
1. Revert all commits on feature branch
2. Return to `v3.16-stable` tag
3. `npm ci` to restore exact dependencies
4. `npm run postinstall` to regenerate types
5. Verify application works
6. Document blockers for future attempt

---

## 11. Dependencies & Blockers

### Before Starting
- [ ] Confirm Nuxt 4 stable release available
- [ ] Verify Node.js version compatibility
- [ ] Ensure adequate test coverage baseline
- [ ] Stakeholder approval to proceed
- [ ] Development environment prepared

### External Dependencies
- Nuxt 4 release schedule
- Module maintainer update timelines
- Breaking change documentation availability

---

## 12. Success Criteria

### Definition of Done
- [x] Application runs in development mode
- [x] Production build completes successfully
- [x] All existing tests pass
- [x] No console errors in browser
- [x] All components render correctly
- [x] Content pages load without errors
- [x] Token validation passes
- [x] CSS linting passes
- [x] Documentation updated
- [x] Code merged to main branch
- [x] No regression in functionality

### Quality Gates
- **Code**: Zero new ESLint errors, zero TypeScript errors
- **Tests**: 100% existing test pass rate, coverage maintained or improved
- **Performance**: Build time d 110% of baseline, runtime performance stable
- **Styling**: Visual regression < 5 minor issues, all critical layouts intact

---

## 13. Open Questions

1. What is the latest stable version of Nuxt 4?
2. Are there any known issues with `srcDir` configuration in Nuxt 4?
3. Do all current modules have Nuxt 4 compatible versions?
4. Are there any PostCSS changes that affect our pipeline?
5. Should we update Vue 3.5 to a newer version simultaneously?
6. Are there new features in Nuxt 4 we should adopt immediately?

---

## 14. References

- [Nuxt 4 Upgrade Guide](https://nuxt.com/docs/getting-started/upgrade#nuxt-4)
- [Nuxt 4 Release Notes](https://nuxt.com/blog)
- [Current Project Configuration](../../src/nuxt.config.ts)
- [CLAUDE.md](../../CLAUDE.md)
- [Component Standards](../../src/content/docs/guidelines/component-standards.md)

---

## 15. Changelog

| Date | Author | Changes |
|------|--------|---------|
| 2025-10-27 | Claude | Initial PRD draft |
