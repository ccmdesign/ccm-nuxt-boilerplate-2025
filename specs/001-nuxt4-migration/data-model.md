# Data Model: Nuxt 4 Migration State Tracking

**Date**: 2025-10-27
**Purpose**: Define entities and metrics for tracking migration progress, compatibility status, and validation criteria

## Baseline Measurements

**Captured**: [TBD - to be measured during implementation]

### Current State (Nuxt 3.16.2)

| Metric | Baseline Value | Measurement Command |
|--------|----------------|---------------------|
| Nuxt Version | 3.19.3 | `grep '"nuxt"' package.json` |
| Vue Version | 3.5.22 | `grep '"vue"' package.json` |
| Build Time | 9.298s | `time npm run build` |
| Dev Server Start | < 10s | `time npm run dev` (starts successfully) |
| Test Coverage | 1.23% | `npx vitest run --coverage \| grep "All files"` |
| Test Count | 2 | `find src/tests -name "*.test.ts" -o -name "*.spec.ts" \| wc -l` |
| Bundle Size (total) | 10.2 MB (3.03 MB gzip) | Check `.output` after build |
| Bundle Size (main client) | 198.99 kB (58.82 kB gzip) | CC67-wzr.js |
| TTFB (Homepage) | [TBD] | Lighthouse audit |
| LCP Score | [TBD] | Lighthouse audit |
| Component Count | 13 | Known (ccmButton, ccmCard, ccmChip, etc.) |
| Composable Count | 3 | Known (useContentItem, useContentStream, useSlugify) |
| Content Collections | 2 active | Known (blog, docs) |

### Additional Baseline Metrics

| Metric | Baseline Value | Status |
|--------|----------------|--------|
| Token Validation | ❌ 95 errors, 61 warnings | Failed |
| CSS Linting | ❌ Configuration error | Failed |
| ESLint | ❌ 1 error, 2 warnings | Failed |
| Data Fetching Usage | 23 instances | useAsyncData/useFetch patterns |
| Deprecated Unhead Props | 0 instances | No vmid/hid props found |
| Null Comparisons | 15 instances | === null/== null patterns |

### Target State (Nuxt 4.0.0)

All baseline metrics must be **maintained or improved**:
- Build Time: ≤ 120% of baseline (SC-002)
- Dev Server Start: ≤ 30 seconds (SC-001)
- Test Coverage: ≥ current percentage (SC-003)
- Bundle Size: ≤ +10% baseline (SC-007)
- TTFB: ≤ 600ms (SC-008)
- Content Load Time: ≤ 2s on Fast 3G (SC-005)

## Entity Definitions

### 1. MigrationTracker

**Purpose**: Track overall migration progress and completion status

```typescript
interface MigrationTracker {
  // Identity
  migrationId: string                    // UUID
  featureBranch: string                  // "001-nuxt4-migration"

  // Status
  phase: MigrationPhase                  // Current phase
  status: MigrationStatus                // Overall status

  // Timeline
  startDate: Date                        // Migration start
  completionDate: Date | null            // Null until complete
  phaseHistory: PhaseTransition[]        // Phase change log

  // Metrics
  metrics: PerformanceMetrics            // Current measurements
  baselineMetrics: PerformanceMetrics    // Pre-migration baseline

  // Issues
  blockers: BlockerIssue[]               // Blocking issues
  warnings: string[]                     // Non-blocking issues

  // Validation
  successCriteriaStatus: SuccessCriteria[]  // SC-001 through SC-010
}

enum MigrationPhase {
  RESEARCH = "RESEARCH",                 // Phase 0
  BASELINE = "BASELINE",                 // Phase 1 - measuring current state
  COMPATIBILITY_TEST = "COMPATIBILITY_TEST",  // compatibilityVersion: 4 on Nuxt 3
  CORE_UPGRADE = "CORE_UPGRADE",         // Upgrading to Nuxt 4.0.0
  MODULE_UPGRADE = "MODULE_UPGRADE",     // Upgrading modules
  VALIDATION = "VALIDATION",             // Running all quality checks
  COMPLETE = "COMPLETE"                  // All SC met
}

enum MigrationStatus {
  NOT_STARTED = "NOT_STARTED",
  IN_PROGRESS = "IN_PROGRESS",
  BLOCKED = "BLOCKED",
  VALIDATION_FAILED = "VALIDATION_FAILED",
  COMPLETE = "COMPLETE"
}

interface PhaseTransition {
  fromPhase: MigrationPhase | null       // Null for initial phase
  toPhase: MigrationPhase
  timestamp: Date
  triggeredBy: string                    // "automated" | "manual"
  notes: string | null
}
```

### 2. ModuleCompatibility

**Purpose**: Track module upgrade status and compatibility resolution

```typescript
interface ModuleCompatibility {
  // Identity
  moduleName: string                     // e.g., "@nuxt/content"
  category: ModuleCategory

  // Versions
  currentVersion: string                 // semver (e.g., "^3.5.1")
  targetVersion: string                  // semver (e.g., "^3.7.1")
  installedVersion: string | null        // Actual installed after upgrade

  // Compatibility
  compatibilityStatus: CompatibilityStatus
  nuxt4Compatible: boolean
  breakingChanges: string[]              // List of breaking changes
  migrationRequired: boolean             // Requires code changes

  // Resolution (for INCOMPATIBLE status)
  resolutionStrategy: ResolutionStrategy | null
  resolutionDeadline: Date | null        // 30 days from migration start
  alternativeOptions: string[]           // Alternative libraries considered
  resolutionNotes: string | null

  // Testing
  testStatus: TestStatus
  testNotes: string | null
}

enum ModuleCategory {
  CORE = "CORE",                         // Critical for app function
  BUILD = "BUILD",                       // Build tooling
  CONTENT = "CONTENT",                   // Content management
  TESTING = "TESTING",                   // Test infrastructure
  THIRD_PARTY = "THIRD_PARTY"           // External libraries
}

enum CompatibilityStatus {
  COMPATIBLE = "COMPATIBLE",             // Confirmed working
  INCOMPATIBLE = "INCOMPATIBLE",         // Confirmed broken
  UNKNOWN = "UNKNOWN",                   // Not yet tested
  PENDING = "PENDING",                   // Being investigated
  WORKAROUND = "WORKAROUND"             // Working with temporary fix
}

enum ResolutionStrategy {
  WAIT_FOR_UPDATE = "WAIT_FOR_UPDATE",   // Waiting for maintainer
  FIND_ALTERNATIVE = "FIND_ALTERNATIVE", // Searching for replacement
  CONTRIBUTE_FIX = "CONTRIBUTE_FIX",     // Contributing upstream
  FORK_AND_PATCH = "FORK_AND_PATCH",     // Internal fork
  REMOVE_FEATURE = "REMOVE_FEATURE"      // Feature removed
}

enum TestStatus {
  NOT_TESTED = "NOT_TESTED",
  TESTING = "TESTING",
  PASSED = "PASSED",
  FAILED = "FAILED"
}
```

### 3. PerformanceMetrics

**Purpose**: Track quantitative performance measurements

```typescript
interface PerformanceMetrics {
  // Timestamps
  measuredAt: Date
  nuxtVersion: string                    // Version at measurement

  // Build Performance
  buildTime: number                      // Seconds (production build)
  devServerStartTime: number | null      // Seconds (cold start)
  hmrUpdateTime: number | null           // Milliseconds (average)

  // Test Coverage
  testCoverage: number | null            // Percentage (0-100)
  testCount: number | null               // Total test specs
  testPassRate: number | null            // Percentage passing

  // Bundle Size
  bundleSize: number | null              // Bytes (main client bundle, gzipped)
  bundleSizeIncrease: number | null      // Percentage vs baseline

  // Runtime Performance
  ttfb: number | null                    // Milliseconds (homepage)
  lcpScore: number | null                // Seconds (Lighthouse)
  contentLoadTime: number | null         // Seconds (Fast 3G simulation)

  // Quality Metrics
  consoleErrors: number                  // Count during manual QA
  typeCheckErrors: number | null         // Count from nuxt typecheck
  lintErrors: number | null              // Count from eslint
  cssLintErrors: number | null           // Count from stylelint
}
```

### 4. BlockerIssue

**Purpose**: Track issues preventing migration progress

```typescript
interface BlockerIssue {
  // Identity
  id: string                             // UUID
  title: string                          // Brief description

  // Classification
  severity: IssueSeverity
  affectedArea: AffectedArea
  category: IssueCategory

  // Details
  description: string                    // Full description
  steps: string[] | null                 // Reproduction steps
  errorMessage: string | null            // Error text if applicable
  stackTrace: string | null              // Stack trace if applicable

  // Impact
  blocksPhase: MigrationPhase[]          // Which phases blocked
  impact: string                         // Business/technical impact

  // Resolution
  resolutionStatus: ResolutionStatus
  resolution: string | null              // How resolved
  workaround: string | null              // Temporary fix

  // Timeline
  discoveredAt: Date
  resolvedAt: Date | null
  resolvedBy: string | null
}

enum IssueSeverity {
  CRITICAL = "CRITICAL",                 // Blocks migration completely
  HIGH = "HIGH",                         // Blocks specific feature/phase
  MEDIUM = "MEDIUM",                     // Workaround exists
  LOW = "LOW"                            // Minor issue
}

enum AffectedArea {
  BUILD = "BUILD",                       // Build process
  RUNTIME = "RUNTIME",                   // Runtime execution
  COMPONENT = "COMPONENT",               // Specific component
  MODULE = "MODULE",                     // Module integration
  CONFIGURATION = "CONFIGURATION",       // Config files
  TYPES = "TYPES",                       // TypeScript types
  TESTS = "TESTS",                       // Test suite
  CONTENT = "CONTENT",                   // Content collections
  STYLING = "STYLING"                    // CSS/styling
}

enum IssueCategory {
  BREAKING_CHANGE = "BREAKING_CHANGE",   // Nuxt 4 breaking change
  MODULE_INCOMPATIBILITY = "MODULE_INCOMPATIBILITY",
  CONFIGURATION_ERROR = "CONFIGURATION_ERROR",
  TYPE_ERROR = "TYPE_ERROR",
  RUNTIME_ERROR = "RUNTIME_ERROR",
  PERFORMANCE_REGRESSION = "PERFORMANCE_REGRESSION",
  TEST_FAILURE = "TEST_FAILURE",
  OTHER = "OTHER"
}

enum ResolutionStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  WORKAROUND = "WORKAROUND",
  WONT_FIX = "WONT_FIX"
}
```

### 5. SuccessCriteria

**Purpose**: Track validation status of each success criterion from spec

```typescript
interface SuccessCriteria {
  // Identity
  id: string                             // SC-001, SC-002, etc.
  title: string                          // Brief title
  description: string                    // Full criterion text

  // Validation
  status: ValidationStatus
  validatedAt: Date | null
  validatedBy: string | null             // "automated" | name

  // Measurements
  targetValue: string | null             // Target threshold
  measuredValue: string | null           // Actual measurement
  passed: boolean | null                 // True if criterion met

  // Evidence
  validationMethod: string               // How validated
  evidence: string[] | null              // Screenshots, logs, etc.
  notes: string | null
}

enum ValidationStatus {
  NOT_VALIDATED = "NOT_VALIDATED",
  VALIDATING = "VALIDATING",
  PASSED = "PASSED",
  FAILED = "FAILED",
  SKIPPED = "SKIPPED"                    // If not applicable
}
```

## Data Relationships

```
MigrationTracker (1)
  ├── metrics (1) ──> PerformanceMetrics
  ├── baselineMetrics (1) ──> PerformanceMetrics
  ├── blockers (*) ──> BlockerIssue
  ├── successCriteriaStatus (*) ──> SuccessCriteria
  └── phaseHistory (*) ──> PhaseTransition

ModuleCompatibility (*)
  └── Independent tracking per module
```

## Success Criteria Mapping

| ID | Criterion | Target | Validation Method |
|----|-----------|--------|-------------------|
| SC-001 | Dev server start time | ≤30s | Time `npm run dev` from cold start |
| SC-002 | Build time | ≤120% baseline | Time `npm run build` |
| SC-003 | Test pass rate + coverage | 100% pass, ≥baseline % | `npx vitest run --coverage` |
| SC-004 | Component visual regression | Zero regressions | Manual QA of 13 demo pages |
| SC-005 | Content load time | ≤2s on Fast 3G | Lighthouse audit (throttled) |
| SC-006 | Token/CSS validation | Zero errors | `npm run validate:tokens && npm run lint:css` |
| SC-007 | Bundle size increase | ≤10% baseline | Compare build output |
| SC-008 | TTFB | ≤600ms | Lighthouse audit |
| SC-009 | Console errors | Zero errors | Manual browser console inspection |
| SC-010 | Module integrations | All healthy | Test @nuxt/content, ESLint, Pinia, tests |

## Module Tracking Matrix

Pre-populated based on research findings:

| Module | Current | Target | Category | Compatibility | Migration Required |
|--------|---------|--------|----------|---------------|-------------------|
| nuxt | ^3.16.2 | ^4.0.0 | CORE | COMPATIBLE | Yes - major upgrade |
| @nuxt/content | ^3.5.1 | ^3.7.1 | CONTENT | COMPATIBLE | Minor - Zod v4 |
| @nuxt/eslint | ^1.3.0 | ^2.0.0 | BUILD | COMPATIBLE | Minor - config update |
| @pinia/nuxt | ^0.11.0 | ^0.11.2 | CORE | COMPATIBLE | No - version bump |
| pinia | ^3.0.2 | latest | CORE | COMPATIBLE | No - version bump |
| @nuxt/test-utils | ^3.17.2 | ^3.19.2 | TESTING | COMPATIBLE | No - version bump |
| vue | ^3.5.13 | ^3.5.13 | CORE | COMPATIBLE | No change needed |
| zod | * | ^4.0.0 | CONTENT | UNKNOWN | Yes - major upgrade |
| vue-carousel | ^0.18.0 | ^0.18.0 | THIRD_PARTY | UNKNOWN | TBD - test after |
| vue3-youtube | ^0.1.9 | ^0.1.9 | THIRD_PARTY | UNKNOWN | TBD - test after |
| @vimeo/player | ^2.27.1 | ^2.27.1 | THIRD_PARTY | UNKNOWN | TBD - test after |

**Dependencies to Remove**:
- `@nuxt/vite-builder` (bundled in Nuxt 4)

**Dependencies to Add**:
- `vue-tsc` (dev - for type checking)
- `typescript` (dev - for type checking)

## State Transitions

```
NOT_STARTED → IN_PROGRESS → (optional BLOCKED) → VALIDATION_FAILED or COMPLETE
                                                      ↓
                                                 IN_PROGRESS (retry)
```

**Completion Criteria**: All SuccessCriteria have `status: PASSED`

**No Rollback**: Per clarification Q3, status never transitions backwards to Nuxt 3. All issues resolved incrementally.

## Tracking Implementation

**Storage**: Tracking data maintained in:
- `specs/001-nuxt4-migration/migration-status.json` (runtime tracking)
- Git commit history (phase transitions)
- GitHub PR description (summary status)
- This document (reference schema)

**Updates**: Status updated at each phase transition and after each validation checkpoint.

---

**Model Version**: 1.0
**Last Updated**: 2025-10-27
**Status**: Ready for implementation
