# Implementation Plan: Nuxt 4 Migration

**Branch**: `001-nuxt4-migration` | **Date**: 2025-10-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-nuxt4-migration/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command.

## Summary

Migrate the ccm-nuxt-boilerplate from Nuxt 3.16 to Nuxt 4.x while preserving the custom `/src` directory structure (or restructuring to standard layout if required), maintaining zero functional regressions across all 13 design system components, content collections, custom composables, and build tooling. This is a framework upgrade with no rollback option, quality-focused completion (no deadline), and incremental issue resolution.

**Technical Approach**:
1. Research Nuxt 4 compatibility for custom `srcDir` configuration and all critical modules
2. Establish baseline measurements (build time, test coverage, bundle size, performance)
3. Upgrade core framework and compatible modules incrementally
4. Handle incompatible modules per 30-day resolution strategy
5. Restructure directories if `srcDir` unsupported (move `src/` to root)
6. Validate all 10 success criteria before considering migration complete
7. Document all changes, module compatibility status, and migration learnings

## Technical Context

**Language/Version**: TypeScript via Nuxt 4.x (upgrading from 3.16.2), Vue 3.x
**Primary Dependencies**:
- **Core**: Nuxt 4.x (from 3.16.2), Vue 3.x (from 3.5.13)
- **Modules**: @nuxt/content, @nuxt/eslint, @pinia/nuxt, @nuxt/test-utils (all need Nuxt 4 compatibility verification)
- **Testing**: Vitest through @nuxt/test-utils
- **Build**: PostCSS with postcss-import and postcss-preset-env
- **Third-party**: vue-carousel, vue3-youtube, @vimeo/player (compatibility unknown)

**Storage**: File-based content in `src/content/` (or `content/` if restructured)
**Testing**: Vitest through @nuxt/test-utils (`npx vitest run --coverage`)
**Target Platform**: SSR-enabled Nuxt application with client-side hydration
**Project Type**: Design system + content-driven web application
**Performance Goals**: Maintain or improve current baselines:
- Development server start: ≤30 seconds
- Production build: ≤120% of current baseline
- Content page load: ≤2 seconds on Fast 3G
- TTFB: ≤600ms
- Bundle size increase: ≤10%

**Constraints**:
- Custom `/src` directory structure must be preserved OR project restructured to standard layout
- CUBE CSS layer order must be maintained (reset → defaults → tokens → themes → components → utils → overrides)
- Zero functional regressions acceptable
- No rollback option - all issues fixed incrementally
- No specific deadline - complete when all criteria met
- Security validation via existing test coverage only

**Scale/Scope**:
- 13 design system components (ccmButton, ccmCard, ccmChip, ccmFormField, ccmToggleButton, ccmMenu, ccmMenuItem, ccmMenuButton, ccmSection, ccmHero, ccmTopbar, ccmFooter, ccmByLine)
- 2 active content collections (blog, docs)
- 3 custom composables (useContentItem, useContentStream, useSlugify)
- Custom validation scripts (validate:tokens, lint:css)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **Component-First Pages**: Migration does NOT modify page orchestration patterns. All existing `src/pages/` files will continue to delegate UI to `src/components/ccm*.vue` components. No new components added by migration itself.

✅ **Layered Styling Discipline**: Migration preserves existing `src/public/css` layer structure. PostCSS configuration will be updated if required by Nuxt 4, but layer ordering (reset → defaults → tokens → themes → components → utils → overrides) must remain intact.

✅ **Content as Source of Truth**: Migration does NOT modify content sourcing patterns. All copy and data continue to originate from `@nuxt/content` collections or runtime config. No hard-coded strings introduced.

✅ **Testable Delivery**: Migration includes comprehensive validation:
- All existing Vitest specs must pass (SC-003)
- `npm run build && npm run preview` must succeed (SC-002, SC-009)
- Design token validation and CSS linting must pass (SC-006)
- Manual QA of all 13 component demo pages (SC-004)

✅ **Configuration & Observability**: Migration updates `nuxt.config.ts` (or `src/nuxt.config.ts`) for Nuxt 4 compatibility. Runtime configuration patterns preserved. Module compatibility tracking document created for observability of resolution progress.

**Constitution Compliance**: ✅ PASS - No violations. Migration is infrastructure-focused and preserves all architectural patterns.

## Project Structure

### Documentation (this feature)

```
specs/001-nuxt4-migration/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output: Nuxt 4 compatibility research
├── data-model.md        # Phase 1 output: Migration state tracking model
├── quickstart.md        # Phase 1 output: Migration execution guide
├── contracts/           # Phase 1 output: Module compatibility contracts
│   └── module-compatibility.json  # Structured module version requirements
├── checklists/          # Quality validation checklists
│   └── requirements.md  # Specification quality checklist (completed)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

**Current Structure** (if `srcDir` supported):
```
repo/
├── src/
│   ├── components/         # 13 DS components - NO CHANGES expected
│   ├── composables/        # 3 custom composables - NO CHANGES expected
│   ├── content/            # blog/ and docs/ collections - NO CHANGES expected
│   ├── layouts/            # Layout wrappers - NO CHANGES expected
│   ├── pages/              # File-based routes - NO CHANGES expected
│   ├── public/css/         # CUBE CSS layers - NO CHANGES expected
│   ├── server/             # API routes - NO CHANGES expected
│   ├── tests/              # Vitest specs - NO CHANGES expected
│   ├── nuxt.config.ts      # WILL BE UPDATED for Nuxt 4 syntax
│   └── content.config.ts   # MAY BE UPDATED if @nuxt/content has breaking changes
├── package.json            # WILL BE UPDATED with new versions
├── tsconfig.json           # MAY BE UPDATED for Nuxt 4 types
└── specs/                  # Migration documentation
```

**Alternative Structure** (if `srcDir` NOT supported - per clarification Q2):
```
repo/
├── components/             # Moved from src/components/
├── composables/            # Moved from src/composables/
├── content/                # Moved from src/content/
├── layouts/                # Moved from src/layouts/
├── pages/                  # Moved from src/pages/
├── public/                 # Merged src/public/ → public/
├── server/                 # Moved from src/server/
├── tests/                  # Moved from src/tests/
├── nuxt.config.ts          # Updated from src/nuxt.config.ts (rootDir/srcDir removed)
├── content.config.ts       # Updated from src/content.config.ts
├── package.json            # WILL BE UPDATED with new versions
├── tsconfig.json           # WILL BE UPDATED (baseUrl changed from "./src" to ".")
└── specs/                  # Migration documentation
```

**Structure Decision**: The final structure depends on Nuxt 4's support for custom `srcDir` configuration (Phase 0 research). If supported, current structure is preserved. If deprecated, full project restructuring required per clarification Q2 decision.

**Touched Areas**:
- **Configuration**: `package.json`, `nuxt.config.ts`, `content.config.ts`, `tsconfig.json`
- **Build Tooling**: PostCSS configuration (embedded in nuxt.config.ts)
- **All Source Directories**: Potentially moved if restructuring required
- **Tests**: All existing specs must pass without modification
- **Documentation**: Migration tracking, compatibility status, lessons learned

## Complexity Tracking

*This section tracks justified deviations from constitution principles.*

**No violations** - Migration preserves all architectural patterns and adds no new complexity.

## Phase 0: Research & Discovery

**Objective**: Resolve all unknowns about Nuxt 4 compatibility, module ecosystem, and migration requirements before making changes.

### Research Tasks

1. **Nuxt 4 Core Compatibility** (CRITICAL)
   - Verify latest stable Nuxt 4 release version
   - Confirm custom `srcDir` configuration support status
   - Document breaking changes from Nuxt 3.16 to Nuxt 4.x
   - Identify deprecated APIs used in current codebase
   - Research Vue 3.x version requirements for Nuxt 4

2. **Module Compatibility Assessment** (CRITICAL)
   - **@nuxt/content**: Check Nuxt 4 compatibility, schema changes, breaking changes
   - **@nuxt/eslint**: Check Nuxt 4 compatibility, configuration changes
   - **@pinia/nuxt**: Check Nuxt 4 compatibility, API changes
   - **@nuxt/test-utils**: Check Nuxt 4 compatibility, Vitest integration changes
   - **@nuxt/vite-builder**: Bundled with Nuxt 4 or separate dependency?
   - **Third-party libraries**: vue-carousel, vue3-youtube, @vimeo/player compatibility

3. **Build Tooling Compatibility** (HIGH)
   - PostCSS plugin syntax changes in Nuxt 4
   - Vite version compatibility and configuration changes
   - TypeScript configuration updates required
   - ESLint configuration changes (@nuxt/eslint integration)

4. **Feature Compatibility** (MEDIUM)
   - Experimental features status: `clientFallback` support in Nuxt 4
   - File-based routing changes
   - Component auto-import mechanism changes
   - Layout system changes
   - Server routes and Nitro 2.x changes

5. **Migration Best Practices** (MEDIUM)
   - Official Nuxt 4 migration guide review
   - Community migration experiences and common pitfalls
   - Recommended upgrade path (direct vs incremental)
   - Rollback strategy alternatives (despite no-rollback decision)

**Output**: `research.md` documenting all findings with:
- Decision: What approach to take
- Rationale: Why this approach chosen
- Alternatives considered: Other options evaluated
- Risks identified: Known issues and mitigation strategies

## Phase 1: Design & Baseline

**Prerequisites**: `research.md` complete with all NEEDS CLARIFICATION resolved

**Objective**: Establish migration baseline, design migration state tracking, and create execution contracts.

### Design Artifacts

1. **Baseline Measurements** (`data-model.md` section)
   - Current Nuxt version: 3.16.2
   - Current build time: [TBD - measure during implementation]
   - Current test coverage: [TBD - capture from vitest --coverage]
   - Current bundle size: [TBD - measure from build output]
   - Current TTFB: [TBD - measure with Lighthouse]
   - Component count: 13 design system components
   - Test count: [TBD - count existing specs]

2. **Migration State Model** (`data-model.md`)

   **Entity: MigrationTracker**
   - `phase`: enum (RESEARCH, BASELINE, CORE_UPGRADE, MODULE_UPGRADE, VALIDATION, COMPLETE)
   - `startDate`: timestamp
   - `completionDate`: timestamp | null
   - `blockers`: BlockerIssue[]
   - `metrics`: PerformanceMetrics

   **Entity: ModuleCompatibility**
   - `moduleName`: string
   - `currentVersion`: semver
   - `targetVersion`: semver
   - `compatibilityStatus`: enum (COMPATIBLE, INCOMPATIBLE, UNKNOWN, PENDING)
   - `breakingChanges`: string[]
   - `migrationRequired`: boolean
   - `resolutionDeadline`: date (30 days from migration start)
   - `alternativeOptions`: string[]

   **Entity: PerformanceMetrics**
   - `buildTime`: number (seconds)
   - `testCoverage`: number (percentage)
   - `bundleSize`: number (bytes)
   - `ttfb`: number (milliseconds)
   - `lcpScore`: number (seconds)

   **Entity: BlockerIssue**
   - `id`: string
   - `severity`: enum (CRITICAL, HIGH, MEDIUM, LOW)
   - `description`: string
   - `affectedArea`: string (component, module, build, etc.)
   - `resolutionStatus`: enum (OPEN, IN_PROGRESS, RESOLVED, WORKAROUND)
   - `resolution`: string | null

3. **Module Compatibility Contract** (`contracts/module-compatibility.json`)

   JSON schema defining:
   - Required module versions for Nuxt 4
   - Optional module versions
   - Incompatible module fallback strategies
   - Breaking change documentation references

4. **Migration Execution Guide** (`quickstart.md`)

   Step-by-step migration execution:
   - Pre-migration checklist
   - Baseline measurement commands
   - Core upgrade sequence
   - Module upgrade sequence
   - Validation checkpoints
   - Issue resolution workflow
   - Completion criteria verification

### Agent Context Update

Run: `.specify/scripts/bash/update-agent-context.sh claude`

Add new technology context:
- Nuxt 4.x migration patterns
- Module compatibility validation approaches
- Framework upgrade best practices

**Output**:
- `data-model.md` with migration state entities
- `contracts/module-compatibility.json` with version requirements
- `quickstart.md` with execution guide
- Updated `.claude/context.md` (or equivalent agent context file)

## Phase 2: Task Planning

**Prerequisites**: Phase 0 and Phase 1 complete

**Objective**: Generate dependency-ordered tasks in `tasks.md`

**Process**: Execute `/speckit.tasks` command to:
- Break down migration into atomic, testable tasks
- Order tasks by dependency (baseline → research verification → core upgrade → module upgrade → validation)
- Assign each task to appropriate user story priority
- Define acceptance criteria for each task
- Identify parallel vs sequential work

**Output**: `tasks.md` (created by `/speckit.tasks`, NOT by this command)

## Success Criteria Mapping

Each success criterion from spec.md maps to specific validation tasks:

| ID | Success Criterion | Validation Method |
|----|------------------|-------------------|
| SC-001 | Dev server starts in ≤30s | Time `npm run dev` from cold start |
| SC-002 | Build completes in ≤120% baseline | Compare `npm run build` time to baseline |
| SC-003 | All tests pass, coverage maintained | Run `npx vitest run --coverage`, compare percentages |
| SC-004 | Components render without regression | Manual QA of 13 demo pages, screenshot comparison |
| SC-005 | Content loads in ≤2s on Fast 3G | Lighthouse audit on sample blog/docs pages |
| SC-006 | Token & CSS validation pass | Run `npm run validate:tokens && npm run lint:css` |
| SC-007 | Bundle size increase ≤10% | Compare production build output to baseline |
| SC-008 | TTFB ≤600ms | Lighthouse audit, server response time measurement |
| SC-009 | Zero console errors | Manual browser console inspection across flows |
| SC-010 | Module integrations healthy | Verify @nuxt/content queries, ESLint runs, Pinia stores, tests execute |

## Risk Mitigation

**High-Risk Areas** (from clarifications and edge cases):

1. **Custom `/src` Directory Deprecation**
   - **Mitigation**: Phase 0 research validates support early
   - **Fallback**: Full restructuring per clarification Q2 (Option B)
   - **Impact**: High effort (all paths/imports/configs updated)

2. **Module Incompatibility** (Clarification Q1)
   - **Mitigation**: Phase 0 assesses all modules before upgrade
   - **Fallback**: 30-day resolution window to find alternatives or contribute fixes
   - **Impact**: Medium (may require alternative libraries or feature adjustments)

3. **PostCSS Configuration Changes**
   - **Mitigation**: Research PostCSS syntax changes in Nuxt 4
   - **Fallback**: Update plugin configuration to new syntax
   - **Impact**: Low (configuration change only, layer order preserved)

4. **TypeScript Type Conflicts**
   - **Mitigation**: Incremental upgrade allows early type checking
   - **Fallback**: Update type definitions, adjust tsconfig.json
   - **Impact**: Low (type adjustments only, no runtime impact)

5. **No Rollback Option** (Clarification Q3)
   - **Mitigation**: Thorough Phase 0 research reduces surprises
   - **Strategy**: All issues fixed incrementally, feature branch preserved
   - **Impact**: High commitment (must resolve all issues before merge)

## Next Steps

1. **Immediate**: Execute Phase 0 research tasks
2. **After Phase 0**: Review research.md findings and proceed to Phase 1 design
3. **After Phase 1**: Execute `/speckit.tasks` to generate implementation tasks
4. **After tasks.md**: Execute `/speckit.implement` to begin migration work

**Estimated Effort**: No deadline (per clarification Q5). Quality-focused completion when all 10 success criteria validated.

**Review Points**:
- Post-Phase 0: Validate `srcDir` support decision and module compatibility
- Post-Phase 1: Review baseline metrics and migration state design
- Post-Core Upgrade: Validate dev server starts and basic functionality works
- Post-Module Upgrade: Validate all integrations healthy
- Pre-Completion: Validate all 10 success criteria met

---

**Generated**: 2025-10-27
**Status**: Phase 0 - Research Required
**Next Command**: Begin Phase 0 research tasks
