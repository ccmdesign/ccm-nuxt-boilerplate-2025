# Tasks: Nuxt 4 Migration

**Input**: Design documents from `/specs/001-nuxt4-migration/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md, contracts/

**Tests**: No new tests required - migration validates using existing Vitest suite

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each migration milestone.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- Configuration files: `package.json`, `tsconfig.json`, `src/nuxt.config.ts`, `content.config.ts`
- Source code: No modifications expected (migration is framework-level)
- Documentation: `specs/001-nuxt4-migration/`
- Tests: Use existing `src/tests/` directory structure

---

## Phase 1: Setup (Pre-Migration Preparation)

**Purpose**: Establish baseline and prepare environment for migration

- [X] T001 Verify current branch is `001-nuxt4-migration` and working directory is clean
- [X] T002 Create backup of `package-lock.json` for reference and documentation purposes
- [X] T003 [P] Clean build artifacts (`rm -rf .nuxt .output node_modules`)
- [X] T004 [P] Install current dependencies (`npm install`)
- [X] T005 [P] Create migration status tracking file at `specs/001-nuxt4-migration/migration-status.json`

---

## Phase 2: Foundational (Baseline Measurement)

**Purpose**: Capture current performance metrics before migration begins

**⚠️ CRITICAL**: These measurements establish success criteria validation baselines

- [ ] T006 [P] Measure and record production build time (`time npm run build`)
- [ ] T007 [P] Record bundle size from `.output/public/_nuxt/*.js` files
- [ ] T008 [P] Measure dev server start time (`time npm run dev`)
- [ ] T009 [P] Run and record test coverage (`npx vitest run --coverage`)
- [ ] T010 [P] Count test files in `src/tests/` directory
- [ ] T011 [P] Run and verify token validation passes (`npm run validate:tokens`)
- [ ] T012 [P] Run and verify CSS linting passes (`npm run lint:css`)
- [ ] T013 [P] Run and verify ESLint passes (`npx eslint src --ext .ts,.vue`)
- [ ] T014 [P] Audit data fetching patterns (`grep -r "useAsyncData\|useFetch" src/ | wc -l`)
- [ ] T015 [P] Audit deprecated Unhead props (`grep -r "vmid\|hid:" src/`)
- [ ] T016 [P] Audit null comparisons (`grep -r "=== null\|== null" src/`)
- [ ] T017 Document all baseline measurements in `specs/001-nuxt4-migration/data-model.md`
- [ ] T018 Commit baseline measurements with message "Baseline: Nuxt 3.16.2 performance metrics"

**Checkpoint**: Baseline established - User Story 1 (Core Upgrade) can now begin

---

## Phase 3: User Story 1 - Core Framework Upgrade (Priority: P1) 🎯 MVP

**Goal**: Successfully upgrade to Nuxt 4.0.0 with compatibility mode, then full upgrade

**Independent Test**: Development server starts without errors, homepage loads successfully, production build completes

### Part A: Compatibility Mode Testing (Nuxt 3 + Nuxt 4 Features)

- [ ] T019 [US1] Enable compatibility mode in `src/nuxt.config.ts` (add `future.compatibilityVersion: 4`)
- [ ] T020 [US1] Clear build artifacts (`rm -rf .nuxt .output`)
- [ ] T021 [US1] Start dev server and verify homepage loads (`npm run dev`)
- [ ] T022 [US1] Check browser console for Nuxt 4 compatibility warnings
- [ ] T023 [US1] Run production build with compatibility mode (`npm run build`)
- [ ] T024 [US1] Test preview server (`npm run preview`)
- [ ] T025 [US1] Run existing test suite (`npx vitest run --coverage`)
- [ ] T026 [US1] Document any compatibility warnings in `specs/001-nuxt4-migration/migration-status.json`

### Part B: Breaking Change Resolution

- [ ] T027 [P] [US1] Search and remove deprecated `vmid` props from all `useHead()` calls
- [ ] T028 [P] [US1] Search and remove deprecated `hid` props from all `useHead()` calls
- [ ] T029 [P] [US1] Update null comparisons to undefined where affected by data fetching changes
- [ ] T030 [US1] Test dev server after breaking change fixes (`npm run dev`)
- [ ] T031 [US1] Run test suite to verify fixes (`npx vitest run`)
- [ ] T032 [US1] Commit compatibility mode changes with message "Enable Nuxt 4 compatibility mode and fix breaking changes"

### Part C: Full Upgrade to Nuxt 4

- [ ] T033 [US1] Update `nuxt` to ^4.0.0 in `package.json`
- [ ] T034 [P] [US1] Update `@nuxt/content` to ^3.7.1 in `package.json`
- [ ] T035 [P] [US1] Update `@nuxt/eslint` to ^2.0.0 in `package.json`
- [ ] T036 [P] [US1] Update `@nuxt/test-utils` to ^3.19.2 in `package.json`
- [ ] T037 [P] [US1] Update `@pinia/nuxt` to latest in `package.json`
- [ ] T038 [P] [US1] Update `pinia` to latest in `package.json`
- [ ] T039 [P] [US1] Add `zod@4` to devDependencies in `package.json`
- [ ] T040 [P] [US1] Add `vue-tsc` to devDependencies in `package.json`
- [ ] T041 [P] [US1] Add `typescript` to devDependencies in `package.json`
- [ ] T042 [P] [US1] Remove `@nuxt/vite-builder` from devDependencies in `package.json` (bundled in Nuxt 4)

### Part D: Configuration Updates

- [ ] T043 [US1] Update `tsconfig.json` to extend `.nuxt/tsconfig.app` instead of `.nuxt/tsconfig.json`
- [ ] T044 [US1] Add `typecheck` script to `package.json` (`"typecheck": "nuxt typecheck"`)
- [ ] T045 [US1] Remove `future.compatibilityVersion` from `src/nuxt.config.ts` (no longer needed)
- [ ] T046 [US1] Verify `srcDir: currentDir` configuration preserved in `src/nuxt.config.ts`

### Part E: Install and Test

- [ ] T047 [US1] Clean all artifacts (`rm -rf node_modules .nuxt .output package-lock.json`)
- [ ] T048 [US1] Fresh install of updated dependencies (`npm install`)
- [ ] T049 [US1] Regenerate Nuxt types (`npm run postinstall`)
- [ ] T050 [US1] Start dev server and verify it starts (`npm run dev`)
- [ ] T051 [US1] Verify homepage loads in browser without errors
- [ ] T052 [US1] Check Nuxt version in terminal output (should show 4.x.x)
- [ ] T053 [US1] Run production build (`npm run build`)
- [ ] T054 [US1] Compare build time to baseline (should be ≤120% per SC-002)
- [ ] T055 [US1] Run preview server (`npm run preview`)
- [ ] T055a [US1] Verify environment variables and runtime config by checking preview mode loads `.env` values and `runtimeConfig` is accessible
- [ ] T056 [US1] Test preview server renders homepage correctly

### Part F: Type Checking

- [ ] T057 [US1] Run TypeScript type checking (`npm run typecheck`)
- [ ] T058 [US1] Document number of type errors in `migration-status.json` (~130 expected per research findings)
- [ ] T059 [US1] Fix critical type errors that block functionality (undefined property access, incorrect types causing runtime errors, breaking API contracts)
- [ ] T060 [US1] Document non-critical type errors (style preferences, overly strict checks) in `migration-status.json` for incremental post-migration resolution

### Part G: Validation

- [ ] T061 [US1] Run full test suite (`npx vitest run --coverage`)
- [ ] T062 [US1] Verify 100% test pass rate (SC-003)
- [ ] T063 [US1] Verify test coverage ≥ baseline (SC-003)
- [ ] T064 [US1] Run token validation (`npm run validate:tokens`)
- [ ] T065 [US1] Run CSS linting (`npm run lint:css`)
- [ ] T066 [US1] Run ESLint (`npx eslint src --ext .ts,.vue`)
- [ ] T067 [US1] Verify dev server starts in ≤30 seconds (SC-001)
- [ ] T068 [US1] Commit core upgrade with message "Upgrade to Nuxt 4.0.0 and compatible modules"

**Checkpoint**: Nuxt 4 core upgrade complete - User Story 2 (Feature Validation) can now begin

---

## Phase 4: User Story 2 - Zero Regression in Features (Priority: P2)

**Goal**: Validate all existing features work exactly as before - zero functional regressions

**Independent Test**: All components render, all content loads, all composables work, all validation scripts pass

### Part A: Component Validation (13 DS Components)

- [ ] T069 [P] [US2] Navigate to `/docs/components/ccmButton` and verify component renders correctly
- [ ] T070 [P] [US2] Navigate to `/docs/components/ccmCard` and verify component renders correctly
- [ ] T071 [P] [US2] Navigate to `/docs/components/ccmChip` and verify component renders correctly
- [ ] T072 [P] [US2] Navigate to `/docs/components/ccmFormField` and verify component renders correctly
- [ ] T073 [P] [US2] Navigate to `/docs/components/ccmToggleButton` and verify component renders correctly
- [ ] T074 [P] [US2] Navigate to `/docs/components/ccmMenu` and verify component renders correctly
- [ ] T075 [P] [US2] Navigate to `/docs/components/ccmMenuItem` and verify component renders correctly
- [ ] T076 [P] [US2] Navigate to `/docs/components/ccmMenuButton` and verify component renders correctly
- [ ] T077 [P] [US2] Navigate to `/docs/components/ccmSection` and verify component renders correctly
- [ ] T078 [P] [US2] Navigate to `/docs/components/ccmHero` and verify component renders correctly
- [ ] T079 [P] [US2] Navigate to `/docs/components/ccmTopbar` and verify component renders correctly
- [ ] T080 [P] [US2] Navigate to `/docs/components/ccmFooter` and verify component renders correctly
- [ ] T081 [P] [US2] Navigate to `/docs/components/ccmByLine` and verify component renders correctly
- [ ] T082 [US2] Document component validation results in `specs/001-nuxt4-migration/validation-results.md`

### Part B: Interactive Component Testing

- [ ] T083 [P] [US2] Test button clicks on ccmButton demo page
- [ ] T084 [P] [US2] Test hover states on ccmCard demo page
- [ ] T085 [P] [US2] Test form field inputs on ccmFormField demo page
- [ ] T086 [P] [US2] Test toggle interactions on ccmToggleButton demo page
- [ ] T087 [P] [US2] Test menu open/close on ccmMenu demo page
- [ ] T088 [US2] Verify zero console errors during all interactions (SC-009)
- [ ] T089 [US2] Take screenshots of all 13 component demo pages for before/after comparison

### Part C: Content Collection Validation

- [ ] T090 [P] [US2] Navigate to blog collection pages and verify content loads
- [ ] T091 [P] [US2] Navigate to docs collection pages and verify content loads
- [ ] T092 [P] [US2] Verify markdown formatting renders correctly
- [ ] T093 [P] [US2] Verify frontmatter metadata displays correctly
- [ ] T094 [P] [US2] Test content navigation works (prev/next links)
- [ ] T095 [US2] Verify content loads in ≤2 seconds on Fast 3G simulation (SC-005)
- [ ] T096 [US2] Document content validation results in `validation-results.md`

### Part D: Composable Validation

- [ ] T097 [P] [US2] Test `useContentItem` composable by visiting content-driven pages
- [ ] T098 [P] [US2] Test `useContentStream` composable by visiting collection listing pages
- [ ] T099 [P] [US2] Test `useSlugify` composable by checking URL generation
- [ ] T100 [US2] Verify composables return correctly typed data
- [ ] T101 [US2] Document composable validation results in `validation-results.md`

### Part E: Validation Scripts

- [ ] T102 [US2] Run token validation and verify zero errors (`npm run validate:tokens`)
- [ ] T103 [US2] Run CSS linting and verify zero errors (`npm run lint:css`)
- [ ] T104 [US2] Verify validation scripts execute without modification (SC-006)
- [ ] T105 [US2] Document validation script results in `validation-results.md`

### Part F: SSR and Hydration

- [ ] T106 [US2] Navigate to multiple pages and verify SSR renders correctly
- [ ] T107 [US2] Check browser console for hydration mismatch errors
- [ ] T108 [US2] Verify page source shows server-rendered HTML
- [ ] T109 [US2] Verify client-side hydration completes without errors (SC-011)
- [ ] T110 [US2] Document SSR validation results in `validation-results.md`

### Part G: Module Integration Health

- [ ] T111 [P] [US2] Test @nuxt/content queries by viewing content pages
- [ ] T112 [P] [US2] Test @nuxt/eslint by running `npx eslint src --ext .ts,.vue`
- [ ] T113 [P] [US2] Test @pinia/nuxt by verifying stores work correctly
- [ ] T114 [P] [US2] Test @nuxt/test-utils by running `npx vitest run`
- [ ] T115 [US2] Verify all module integrations report as healthy (SC-010)
- [ ] T116 [US2] Document module health check results in `validation-results.md`

### Part H: Third-Party Library Testing

- [ ] T117 [P] [US2] Find usage of `vue-carousel` in codebase and test functionality
- [ ] T118 [P] [US2] Find usage of `vue3-youtube` in codebase and test video embed
- [ ] T119 [P] [US2] Find usage of `@vimeo/player` in codebase and test player
- [ ] T120 [US2] Document third-party library compatibility in `migration-status.json`
- [ ] T121 [US2] Create tracking document for any incompatible modules (if found)

### Part I: Final Validation

- [ ] T122 [US2] Verify zero console errors across all primary user flows (SC-009)
- [ ] T123 [US2] Complete validation results documentation in `validation-results.md`
- [ ] T124 [US2] Update success criteria status for SC-001 through SC-010
- [ ] T125 [US2] Commit validation results with message "Complete feature regression validation - zero regressions found"

**Checkpoint**: All features validated - User Story 3 (Performance Measurement) can now begin

---

## Phase 5: User Story 3 - Improved Developer Experience (Priority: P3)

**Goal**: Measure and document performance improvements and developer experience enhancements

**Independent Test**: Performance metrics show improvements or stability, documentation captures learnings

### Part A: Performance Measurement

- [ ] T126 [P] [US3] Measure new dev server start time and compare to baseline
- [ ] T127 [P] [US3] Measure new production build time and compare to baseline
- [ ] T128 [P] [US3] Measure new bundle size and calculate percentage increase
- [ ] T129 [P] [US3] Run Lighthouse audit for TTFB measurement
- [ ] T130 [P] [US3] Run Lighthouse audit for LCP score
- [ ] T131 [P] [US3] Test HMR performance by editing a component and timing update
- [ ] T132 [US3] Create performance comparison table in `specs/001-nuxt4-migration/performance-comparison.md`

### Part B: Developer Experience Validation

- [ ] T133 [P] [US3] Test TypeScript inference in IDE (verify autocomplete works)
- [ ] T134 [P] [US3] Test Nuxt DevTools functionality
- [ ] T135 [P] [US3] Verify better error messages in development
- [ ] T136 [P] [US3] Test improved data fetching patterns
- [ ] T137 [US3] Document DX improvements in `performance-comparison.md`

### Part C: Success Criteria Final Validation

- [ ] T138 [US3] Validate SC-001: Dev server starts in ≤30 seconds
- [ ] T139 [US3] Validate SC-002: Build time ≤120% of baseline
- [ ] T140 [US3] Validate SC-003: Tests pass, coverage ≥ baseline
- [ ] T141 [US3] Validate SC-004: Components render without regression
- [ ] T142 [US3] Validate SC-005: Content loads in ≤2 seconds
- [ ] T143 [US3] Validate SC-006: Validation scripts pass
- [ ] T144 [US3] Validate SC-007: Bundle size increase ≤10%
- [ ] T145 [US3] Validate SC-008: TTFB ≤600ms
- [ ] T146 [US3] Validate SC-009: Zero console errors
- [ ] T147 [US3] Validate SC-010: Module integrations healthy
- [ ] T148 [US3] Update all success criteria status to PASSED in `validation-results.md`

### Part D: Performance Documentation

- [ ] T149 [US3] Calculate build time improvement percentage
- [ ] T150 [US3] Document expected 20-30% build time improvement from research
- [ ] T151 [US3] Create before/after comparison summary
- [ ] T152 [US3] Commit performance analysis with message "Document Nuxt 4 performance improvements"

**Checkpoint**: All success criteria validated - Migration ready for completion

---

## Phase 6: Polish & Documentation

**Purpose**: Finalize migration documentation and prepare for merge

- [ ] T153 [P] Update `CLAUDE.md` with Nuxt 4 version information
- [ ] T154 [P] Create migration lessons learned document in `specs/001-nuxt4-migration/lessons-learned.md`
- [ ] T155 [P] Document any module compatibility issues encountered
- [ ] T156 [P] Document type checking strategy for ~130 type errors
- [ ] T157 Update `specs/001-nuxt4-migration/README.md` with final status
- [ ] T158 Review all documentation for accuracy and completeness
- [ ] T159 Create final commit with message "Complete Nuxt 4 migration - all success criteria met"
- [ ] T160 Push feature branch to remote repository for PR creation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - establishes baseline
- **User Story 1 (Phase 3)**: Depends on Foundational completion - core upgrade
- **User Story 2 (Phase 4)**: Depends on User Story 1 completion - validates upgrade
- **User Story 3 (Phase 5)**: Depends on User Story 2 completion - measures improvements
- **Polish (Phase 6)**: Depends on all user stories complete

### User Story Dependencies

- **User Story 1 (P1)**: Core Framework Upgrade
  - Must complete before US2 and US3
  - Blocks all validation work

- **User Story 2 (P2)**: Zero Regression Validation
  - Depends on US1 (can't validate without upgrade)
  - Must complete before US3 (performance measurement needs validated system)

- **User Story 3 (P3)**: Performance Measurement
  - Depends on US1 and US2 (needs upgraded and validated system)
  - Independent of future work

### Within Each User Story

**User Story 1 (Core Upgrade)**:
1. Compatibility mode testing (T019-T026)
2. Breaking change resolution (T027-T032)
3. Full upgrade (T033-T042)
4. Configuration updates (T043-T046)
5. Install and test (T047-T056)
6. Type checking (T057-T060)
7. Validation (T061-T068)

**User Story 2 (Feature Validation)**:
1. Component validation (T069-T089) - all can run in parallel
2. Content validation (T090-T096) - can run in parallel with components
3. Composable validation (T097-T101) - can run in parallel with above
4. Validation scripts (T102-T105) - can run in parallel with above
5. SSR validation (T106-T110) - sequential after page tests
6. Module health (T111-T116) - can run in parallel with above
7. Third-party testing (T117-T121) - can run in parallel
8. Final validation (T122-T125) - sequential, summarizes all results

**User Story 3 (Performance Measurement)**:
1. Performance measurement (T126-T132) - all can run in parallel
2. DX validation (T133-T137) - can run in parallel with measurements
3. Success criteria validation (T138-T148) - sequential, validates all SC
4. Documentation (T149-T152) - sequential after validation

### Parallel Opportunities

#### Setup Phase
- T003, T004, T005 can run in parallel

#### Foundational Phase (Baseline Measurement)
- T006 through T016 can all run in parallel (different measurements)

#### User Story 1 - Breaking Changes
- T027, T028, T029 can run in parallel (different files)
- T034 through T042 can run in parallel (package.json updates)

#### User Story 2 - Component Validation
- T069 through T081 can ALL run in parallel (13 independent component checks)
- T083 through T087 can run in parallel (interactive testing)
- T090 through T095 can run in parallel with component tests
- T097 through T099 can run in parallel with above
- T102 through T104 can run in parallel with above
- T111 through T114 can run in parallel
- T117 through T119 can run in parallel

#### User Story 3 - Performance Measurement
- T126 through T131 can ALL run in parallel (independent measurements)
- T133 through T137 can run in parallel

#### Polish Phase
- T153 through T156 can run in parallel

---

## Parallel Example: User Story 2 (Feature Validation)

```bash
# Launch all component validation tasks together:
Task: "Navigate to /docs/components/ccmButton and verify"
Task: "Navigate to /docs/components/ccmCard and verify"
Task: "Navigate to /docs/components/ccmChip and verify"
# ... all 13 components ...

# Simultaneously run content validation:
Task: "Navigate to blog collection pages"
Task: "Navigate to docs collection pages"

# And composable validation:
Task: "Test useContentItem composable"
Task: "Test useContentStream composable"
Task: "Test useSlugify composable"
```

**Result**: 13 component checks + 6 content checks + 3 composable checks = 22 tasks in parallel

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational Baseline (T006-T018)
3. Complete Phase 3: User Story 1 - Core Upgrade (T019-T068)
4. **STOP and VALIDATE**:
   - Dev server starts successfully
   - Homepage loads without errors
   - Production build completes
   - Tests pass
5. **MVP COMPLETE**: Nuxt 4 is running

### Incremental Delivery

1. Complete Setup + Foundational → Baseline established
2. Add User Story 1 → Test core upgrade → **DEPLOY/DEMO** (Nuxt 4 running!)
3. Add User Story 2 → Validate features → **DEPLOY/DEMO** (Zero regressions confirmed!)
4. Add User Story 3 → Measure performance → **DEPLOY/DEMO** (Performance improvements documented!)
5. Each story adds validation without breaking previous work

### Sequential Execution (Recommended for Migration)

**Week 1**:
- Day 1-2: Setup + Baseline (Phase 1-2)
- Day 3-4: Core Upgrade (Phase 3 - US1)
- Day 5: Feature Validation starts (Phase 4 - US2)

**Week 2**:
- Day 1-2: Complete Feature Validation (Phase 4 - US2)
- Day 3: Performance Measurement (Phase 5 - US3)
- Day 4: Polish & Documentation (Phase 6)
- Day 5: PR creation and review

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story (US1, US2, US3)
- Each user story must complete fully before next story begins (strict dependency)
- No rollback option - all issues fixed incrementally per clarification Q3
- No deadline - complete when all success criteria validated per clarification Q5
- Existing test suite validates functionality - no new tests created
- Document all findings in migration-status.json and validation-results.md
- Commit after each major milestone (compatibility mode, full upgrade, validation complete)
- Stop at each checkpoint to validate independently before proceeding

---

**Total Tasks**: 161
**Tasks per User Story**:
- Setup: 5 tasks
- Foundational: 13 tasks (baseline measurement)
- User Story 1 (P1): 51 tasks (core upgrade)
- User Story 2 (P2): 57 tasks (feature validation)
- User Story 3 (P3): 27 tasks (performance measurement)
- Polish: 8 tasks (documentation)

**Parallel Opportunities**: 75+ tasks can run in parallel (all marked with [P])

**Suggested MVP Scope**: Complete through Phase 3 (User Story 1) for functional Nuxt 4 upgrade

**Independent Test Criteria**:
- **US1**: Dev server starts, homepage loads, build succeeds
- **US2**: All components render, content loads, composables work, tests pass
- **US3**: Performance metrics measured, improvements documented, all SC validated
