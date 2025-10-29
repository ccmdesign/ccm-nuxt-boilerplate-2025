# Implementation Tasks: Vue-Docgen Component Documentation System

**Branch**: `002-vue-docgen-docs` | **Date**: 2025-10-28
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Overview

This document provides actionable implementation tasks organized by user story to enable independent, incremental delivery. Each phase represents a complete, testable increment of functionality.

**Total Tasks**: 40 (includes 7 test tasks + 2 build validation tasks)
**Phases**: 5 (Setup, Foundational, 3 User Stories)
**MVP Scope**: Phase 1-3 (User Story 1: Inline Documentation with ≥80% test coverage)

---

## Phase 1: Setup & Installation

**Goal**: Install dependencies and configure project infrastructure for component documentation system.

**Tasks**:

- [ ] T001 Install vue-docgen-api package (core parser engine) in package.json
- [ ] T002 Install nuxt-component-meta package (Nuxt integration layer) in package.json
- [ ] T003 [P] Configure Vite alias for Vue runtime compiler in src/nuxt.config.ts
- [ ] T004 [P] Configure nuxt-component-meta module in src/nuxt.config.ts
- [ ] T005 [P] Configure Shiki syntax highlighting in src/nuxt.config.ts content.highlight section
- [ ] T006 Add src/.nuxt/component-metadata/ to .gitignore

**Acceptance**: All packages installed, nuxt.config.ts updated with runtime compiler alias and module configuration, project builds without errors.

---

## Phase 2: Foundational Infrastructure

**Goal**: Build core parsing and caching infrastructure that all user stories depend on.

**Blocking Prerequisites**: These tasks MUST be completed before any user story implementation.

**Tasks**:

- [ ] T007 Create TypeScript interfaces in src/utils/types/component-docs.ts (ComponentMetadata, PropDefinition, ExampleBlock, CustomTags, ParseError)
- [ ] T008 [P] Implement parseComponentDocs utility in src/utils/parseComponentDocs.ts with vue-docgen-api integration and environment detection (production: load cached JSON, development: parse on-demand)
- [ ] T009 [P] Implement development file watcher for cache invalidation in src/utils/parseComponentDocs.ts
- [ ] T010 [P] Implement custom tag processing (extract @example blocks, parse @standards) in src/utils/parseComponentDocs.ts
- [ ] T011 [P] Implement error handling for missing components and parse failures in src/utils/parseComponentDocs.ts
- [ ] T012 Create useComponentDocs composable in src/composables/useComponentDocs.ts with loading/error states
- [ ] T012a Create test fixtures directory and sample components in src/tests/docs/fixtures/
- [ ] T012b Write Vitest spec for parseComponentDocs with valid component (returns complete metadata)
- [ ] T012c Write Vitest spec for parseComponentDocs with missing component (returns error object)
- [ ] T012d Write Vitest spec for parseComponentDocs with syntax errors (returns partial metadata + parseError flag)
- [ ] T012e Write Vitest spec for custom tag extraction (@component, @category, @standards, @example)
- [ ] T012f Write Vitest spec for prop parsing accuracy (types, defaults, required, descriptions)
- [ ] T012g Write Vitest spec for useComponentDocs composable loading/error states

**Acceptance**: parseComponentDocs utility successfully parses a sample component file and returns ComponentMetadata object. Development file watcher detects component changes and invalidates cache. useComponentDocs composable provides reactive documentation state. **Vitest coverage ≥80% for parser utility and composables (FR-010).**

---

## Phase 3: User Story 1 - Component Developer Documents Inline (P1)

**User Story**: A developer creates or updates a design system component and documents it entirely within the component file using JSDoc comments. The documentation includes the component description, prop descriptions, and multiple live usage examples—all in a single source file.

**Independent Test**: Add JSDoc comments to one component (e.g., ccmButton) and verify the component file contains all necessary documentation metadata without requiring any separate markdown files.

### Tasks

- [ ] T013 [US1] Add JSDoc documentation to src/components/ds/ccmButton.vue with @component, @category, @standards tags
- [ ] T014 [US1] Add prop descriptions to ccmButton defineProps using JSDoc comments
- [ ] T015 [US1] Add three @example blocks to ccmButton JSDoc with titles and Vue template code
- [ ] T016 [P] [US1] Verify parseComponentDocs extracts displayName from ccmButton
- [ ] T017 [P] [US1] Verify parseComponentDocs extracts description from ccmButton JSDoc
- [ ] T018 [P] [US1] Verify parseComponentDocs extracts all props with types, defaults, and descriptions from ccmButton
- [ ] T019 [P] [US1] Verify parseComponentDocs extracts custom tags (@component, @category, @standards) from ccmButton
- [ ] T020 [P] [US1] Verify parseComponentDocs extracts all @example blocks with titles and code from ccmButton

**Acceptance Criteria**:
1. ✅ ccmButton.vue contains complete JSDoc documentation with @component, @category, @standards, and @example tags
2. ✅ All props have JSDoc descriptions above their definitions
3. ✅ Multiple @example blocks are clearly labeled with valid Vue template code
4. ✅ parseComponentDocs('ccmButton') returns ComponentMetadata with all fields populated
5. ✅ No separate markdown files required

**Dependencies**: Foundational infrastructure (Phase 2) must be complete.

---

## Phase 4: User Story 2 - Documentation Consumer Views Live Demos (P2)

**User Story**: A developer or designer visits the documentation site to learn about a component. They see auto-generated prop tables, live interactive examples that render the actual component, and can view the complete source code—all on a single generic documentation page.

**Independent Test**: Navigate to `/docs/ccmButton` and verify: (1) component description displays, (2) examples render as live Vue components, (3) props table auto-generates from defineProps, (4) full source is viewable.

### Tasks

- [ ] T021 [US2] Create documentation page template at src/pages/docs/[component].vue with route param handling
- [ ] T022 [US2] Implement loading state UI in src/pages/docs/[component].vue
- [ ] T023 [US2] Implement error state UI (component not found, parse failed) in src/pages/docs/[component].vue
- [ ] T024 [US2] Implement component header section (displayName, description, metadata badges) in src/pages/docs/[component].vue
- [ ] T025 [US2] Implement props table UI with columns (Name, Type, Required, Default, Description) in src/pages/docs/[component].vue
- [ ] T026 [US2] Create useExampleCompiler composable in src/composables/useExampleCompiler.ts for runtime template compilation
- [ ] T027 [US2] Implement example block rendering (live preview + code block) in src/pages/docs/[component].vue
- [ ] T028 [US2] Implement syntax highlighting for code blocks using Shiki in src/pages/docs/[component].vue
- [ ] T029 [US2] Implement "View Full Source" expandable section with syntax highlighting in src/pages/docs/[component].vue
- [ ] T030 [US2] Style documentation page using CUBE CSS utilities (padding-block:l, stack:m, etc.)

**Acceptance Criteria**:
1. ✅ Navigate to /docs/ccmButton displays component description and metadata
2. ✅ Props table auto-generates with all props, types, defaults, and descriptions
3. ✅ @example blocks render as live, interactive Vue component instances
4. ✅ Code blocks display with syntax highlighting (Shiki)
5. ✅ "View Full Source" section is expandable and shows full component code
6. ✅ Documentation page works for any component following the same pattern (generic template)

**Dependencies**: User Story 1 (Phase 3) must be complete (documented component required for testing).

---

## Phase 5: User Story 3 - System Parses and Caches Component Metadata (P3)

**User Story**: The system uses `vue-docgen-api` to parse component files, extracting JSDoc comments, prop definitions, and examples into structured metadata that feeds the generic documentation template. Parsing occurs at build time for production deployments (pre-generating static metadata for instant access) and on-demand during development (allowing live updates as components change).

**Independent Test**: Call parseComponentDocs utility with a component name and verify it returns structured metadata containing: displayName, description, props (with types and descriptions), examples (with titles and code), and tags.

### Tasks

- [ ] T031 [US3] Implement build-time metadata generation script using nuxt-component-meta in src/nuxt.config.ts hooks.build:before
- [ ] T032 [US3] Verify on-demand parsing in development completes within 2 seconds per component
- [ ] T033 [US3] Verify build-time parsing generates cached metadata in src/.nuxt/component-metadata/ for all components
- [ ] T034 [US3] Run `npm run build && npm run preview` to validate production build succeeds without errors
- [ ] T035 [US3] Verify bundle size increase is <50 KB gzipped compared to baseline (use build stats or `npm run build -- --analyze` if available)

**Acceptance Criteria**:
1. ✅ parseComponentDocs('ccmButton') returns structured ComponentMetadata object
2. ✅ Custom JSDoc tags (@component, @category, @standards) are extracted and available in metadata.tags
3. ✅ Prop definitions with JSDoc comments include type, default, required status, and description
4. ✅ Development mode: On-demand parsing completes <2s, file watcher invalidates cache on changes
5. ✅ Production mode: Build-time parsing generates JSON files in src/.nuxt/component-metadata/
6. ✅ Build succeeds with metadata for all components, bundle size increase <50 KB gzipped (T034-T035)
7. ✅ `npm run preview` serves documentation pages correctly (T034)

**Dependencies**: User Story 2 (Phase 4) must be complete to validate full end-to-end workflow.

---

## Dependencies & Execution Order

### Story Completion Order

```
Phase 1: Setup & Installation (T001-T006)
         ↓
Phase 2: Foundational Infrastructure (T007-T012) [BLOCKING]
         ↓
Phase 3: User Story 1 - Inline Documentation (T013-T020)
         ↓
Phase 4: User Story 2 - Documentation Page (T021-T030)
         ↓
Phase 5: User Story 3 - Caching System (T031-T033)
```

### Task Dependencies Within Phases

**Phase 1**: All tasks are independent (can run in parallel)

**Phase 2**:
- T007 must complete before T008-T012
- T008-T011 can run in parallel after T007
- T012 depends on T008
- T012a-T012g can run in parallel after T012 completes

**Phase 3**:
- T013-T015 are sequential (document component first)
- T016-T020 can run in parallel after T015 (all verification tasks)

**Phase 4**:
- T021 must complete before T022-T030
- T022-T025, T027-T030 can be implemented in parallel
- T026 must complete before T027

**Phase 5**:
- T031-T033 are independent (can run in parallel)

---

## Parallel Execution Opportunities

### Phase 1 (Setup) - 5 parallel tasks
```
T003, T004, T005 can all run simultaneously (different config sections)
```

### Phase 2 (Foundational) - 4 parallel tasks after T007, 7 parallel test tasks after T012
```
After T007: T008, T009, T010, T011 can all run simultaneously (different functions in same file)
After T012: T012a, T012b, T012c, T012d, T012e, T012f, T012g can all run simultaneously
```

### Phase 3 (User Story 1) - 5 parallel verification tasks
```
After T015: T016, T017, T018, T019, T020 can all run simultaneously
```

### Phase 4 (User Story 2) - Multiple parallel UI tasks
```
After T021: T022, T023, T024, T025 (UI sections)
After T026: T027, T028, T029, T030 (rendering sections)
```

### Phase 5 (User Story 3) - 5 parallel tasks
```
T031, T032, T033, T034, T035 can all run simultaneously (different validation scenarios)
```

---

## Implementation Strategy

### MVP Scope (Recommended First Iteration)

**Phases**: 1-3 (Setup + Foundational + User Story 1)
**Tasks**: T001-T020 (27 tasks including tests)
**Deliverable**: Component developers can document components inline with JSDoc, parser extracts all metadata correctly, ≥80% test coverage achieved

**Validation**:
- JSDoc documentation complete for ccmButton
- parseComponentDocs('ccmButton') returns full ComponentMetadata
- No markdown files required
- Developer workflow established

### Incremental Delivery

**Iteration 1** (MVP):
- Phase 1: Setup (T001-T006)
- Phase 2: Foundational (T007-T012g, includes tests)
- Phase 3: User Story 1 (T013-T020)
- **Deliverable**: Inline documentation system working, parser validated, ≥80% test coverage

**Iteration 2** (Documentation Page):
- Phase 4: User Story 2 (T021-T030)
- **Deliverable**: Documentation page rendering props tables and live examples at /docs/[component]

**Iteration 3** (Caching & Optimization):
- Phase 5: User Story 3 (T031-T035)
- **Deliverable**: Build-time caching, production-ready performance, build validation complete

---

## Testing Strategy

Tests are included in Phase 2 to satisfy constitution requirements and FR-010/SC-007.

### Test Tasks (Phase 2)
- T012a-T012g cover parser utility, error handling, and composable tests
- Target: ≥80% coverage for src/utils/parseComponentDocs.ts and src/composables/useComponentDocs.ts
- Test fixtures: Create sample components with valid/invalid JSDoc in src/tests/docs/fixtures/

### Additional Test Coverage (Phase 4)
- Test useExampleCompiler runtime compilation (success and error states)
- Test documentation page rendering with mocked ComponentMetadata
- Test error state UI rendering (missing component, parse failures, invalid examples)

**Coverage Target**: ≥80% for parser utility and composables (SC-007)
**Validation**: Run `npx vitest run --coverage` before Phase 3 completion

---

## Validation Checklist

### Pre-Implementation
- ✅ All planning artifacts reviewed (spec.md, plan.md, research.md, data-model.md)
- ✅ Constitution check passed (1 justified deviation documented)
- ✅ Dependencies identified (vue-docgen-api, nuxt-component-meta)
- ✅ Task breakdown complete with clear file paths

### Post-Implementation (Each Phase)
- ✅ All tasks in phase completed
- ✅ Independent test criteria met
- ✅ No regressions in existing functionality
- ✅ Branch merged or ready for next phase

### Final Validation
- ✅ All 3 user stories independently testable
- ✅ `npm run build && npm run preview` succeeds (T034, FR-011)
- ✅ Bundle size increase <50 KB gzipped verified via build stats (T035, SC-005)
- ✅ Documentation page accessible at /docs/[componentName] (SC-002)
- ✅ Props tables auto-generate with 100% accuracy (SC-003)
- ✅ Development mode parsing <2s per component (SC-006)
- ✅ Feature supports all DS components with generic template (SC-004)

---

## Key Files Reference

| File Path | Purpose | Phase |
|-----------|---------|-------|
| `src/utils/types/component-docs.ts` | TypeScript interfaces | Phase 2 |
| `src/utils/parseComponentDocs.ts` | Core parser utility | Phase 2 |
| `src/composables/useComponentDocs.ts` | Vue composable for docs | Phase 2 |
| `src/composables/useExampleCompiler.ts` | Runtime template compiler | Phase 4 |
| `src/pages/docs/[component].vue` | Generic documentation page | Phase 4 |
| `src/components/ds/ccmButton.vue` | Sample documented component | Phase 3 |
| `src/.nuxt/component-metadata/` | Build-time cache directory | Phase 5 |
| `src/nuxt.config.ts` | Configuration (runtime compiler, modules) | Phase 1 |

---

## Performance Targets

- **Development parsing**: <2s per component (first load)
- **Development caching**: <10ms (cached access)
- **Build-time parsing**: ~300ms per component (~6s for 20 components)
- **Bundle size impact**: <50 KB gzipped (runtime compiler + Shiki, lazy-loaded)
- **Production page load**: Instant (pre-generated metadata)

---

## Security & Constraints

**CSP Consideration**:
- Runtime compiler requires `unsafe-eval` (acceptable for internal docs)
- Plan for build-time pre-compilation if documentation becomes public-facing

**Script Setup Limitations**:
- Keep all props inline (no spread operators in defineProps)
- Add JSDoc comments directly above prop definitions
- Component descriptions via JSDoc above `<script setup>`

**CUBE CSS Discipline**:
- Use existing utility classes for documentation page layout
- No custom CSS unless absolutely necessary
- Leverage existing design tokens

---

**Document Version**: 1.0
**Last Updated**: 2025-10-28
**Status**: Ready for Implementation
