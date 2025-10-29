# Implementation Plan: Vue-Docgen Component Documentation System

**Branch**: `002-vue-docgen-docs` | **Date**: 2025-10-28 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-vue-docgen-docs/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command.

## Summary

Build an auto-documentation system that extracts component metadata from JSDoc comments within Vue SFC files using `vue-docgen-api`, renders live interactive examples, auto-generates props tables, and displays all documentation through a single generic template at `/docs/[componentName]`. Documentation lives entirely in component files—no separate markdown files required. Parsing occurs at build time for production (cached metadata) and on-demand during development (live updates).

## Technical Context

**Language/Version**: TypeScript via Nuxt 3.16 (Vue 3.5)
**Primary Dependencies**: `vue-docgen-api` (NEW), Nuxt 3, @nuxt/content, PostCSS
**Parser Stack**: This feature uses `vue-docgen-api` as the underlying parsing engine to extract component metadata from Vue SFC files. The `nuxt-component-meta` package (also installed) provides Nuxt-specific integration and build hooks for pre-generation. Implementation tasks reference both: `vue-docgen-api` handles runtime parsing logic, while `nuxt-component-meta` manages build-time caching and module configuration.
**Storage**: File-based component metadata cache (build-time), Component source files in `src/components/ds/`
**Testing**: Vitest through `@nuxt/test-utils` with parser utility and documentation page coverage ≥80%
**Target Platform**: Client-rendered Nuxt site with SSR support for documentation pages
**Project Type**: Single web application with integrated documentation system
**Performance Goals**: On-demand parsing <2s per component (dev), build-time parsing negligible overhead (prod), bundle size increase <50 kB gzipped
**Constraints**: Maintain `src/public/css` layer order, Vue 3.5 + Nuxt 3.16 compatibility for `vue-docgen-api`, no separate markdown files in `src/content/docs/components/`
**Scale/Scope**: All design system components in `src/components/ds/` (ccmButton, ccmCard, etc.) with generic documentation template

### Build vs. Development Parsing Strategy

**Environment Detection**:
```typescript
// In src/utils/parseComponentDocs.ts
const isDevelopment = process.env.NODE_ENV === 'development'
const useCache = !isDevelopment && process.server

if (useCache) {
  // Production: Load from pre-generated cache
  const cachedPath = `.nuxt/component-metadata/${componentName}.json`
  return await import(cachedPath)
} else {
  // Development: Parse on-demand with file watcher
  return await parseWithDocgen(componentName)
}
```

**Build-time Generation**:
- Nuxt hook: `build:before` (via nuxt-component-meta module)
- Scans: `src/components/ds/*.vue`
- Output: `.nuxt/component-metadata/<componentName>.json`

**Development-time Parsing**:
- Trigger: First access to `/docs/[component]` route
- Cache: In-memory Map with file watcher invalidation
- Timeout: 2s max (SC-006)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Component-First Pages**: ✅ PASS - Generic documentation template at `src/pages/docs/[component].vue` orchestrates parsing and rendering through composables. UI for docs page uses existing `ccm*` components for layout and display. Component files themselves (`src/components/ds/*.vue`) contain JSDoc documentation but remain pure component implementations.

- **Layered Styling Discipline**: ✅ PASS - Documentation page styling uses existing `src/public/css` layers and CUBE CSS utilities. No new design tokens required. Component examples render using component's own scoped styles. Syntax highlighting for code blocks defers to existing or documented token additions.

- **Content as Source of Truth**: ⚠️ PARTIAL - Component metadata (descriptions, prop details, examples) lives in JSDoc comments within component source files rather than `src/content/`. This is intentional—treating component files as the source of truth for component documentation. Static help text (error messages, labels) on documentation page itself must come from i18n or config, not hard-coded. *Justification: Component-as-documentation-source is the core feature premise; eliminates duplication between code and separate markdown files.*

- **Testable Delivery**: ✅ PASS - Test strategy targets ≥80% coverage for parser utility and documentation page logic. Feature requires `npm run build && npm run preview` validation with bundle size verification (<50 kB gzipped increase). Vitest specs will cover: parser metadata extraction, error handling for missing/invalid components, props table generation accuracy.

- **Configuration & Observability**: ✅ PASS - No runtime config changes required beyond package installation. Parser utility includes structured error logging for parse failures (syntax errors, missing files). Build-time parsing logs component count and failures. Development mode logs on-demand parse timing for performance monitoring.

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
```
repo/
├── src/
│   ├── components/         # Auto-imported `ccm*` Vue SFCs
│   ├── composables/        # Shared composable logic and store helpers
│   ├── content/            # Markdown/JSON source managed by @nuxt/content
│   ├── layouts/            # Frame-level wrappers
│   ├── pages/              # File-based routes (orchestrate composables only)
│   ├── plugins/            # Nuxt/Pinia plugins
│   ├── public/             # Static assets + layered CSS
│   ├── server/             # API routes and middleware
│   ├── tests/              # Vitest specs mirroring source directories
│   └── utils/              # TypeScript helpers
├── content.config.ts       # Proxies export from src/content.config.ts
├── nuxt.config.ts          # Proxies export from src/nuxt.config.ts
└── specs/                  # Governance artifacts retained at repo root
```

**Structure Decision**: This feature touches:
- `src/pages/docs/[component].vue` - Generic documentation template (NEW)
- `src/components/ds/` - Source of component metadata via JSDoc (existing files, add JSDoc comments)
- `src/composables/useComponentDocs.ts` - Parser utility wrapper composable (NEW)
- `src/utils/parseComponentDocs.ts` - Core parsing logic using `vue-docgen-api` (NEW)
- `src/tests/docs/` - Vitest specs for parser and documentation page (NEW)
- `src/.nuxt/component-metadata/` - Build-time cached metadata (generated, gitignored)

**Deviation**: Component documentation does NOT live in `src/content/docs/components/` as typical content. Instead, JSDoc comments within component files serve as the documentation source. This is intentional—it's the core feature requirement to keep documentation co-located with component code.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Content as Source of Truth (PARTIAL) | Component metadata must live in JSDoc within component files, not separate markdown in `src/content/` | Separate markdown files would duplicate prop types, create sync issues between code and docs, and violate the core feature premise of "documentation entirely within component files" (FR-001) |

---

## Post-Design Constitution Re-check

*Re-evaluated after Phase 1 design completion*

- **Component-First Pages**: ✅ PASS - Documentation page design follows pattern: `src/pages/docs/[component].vue` orchestrates via composables, uses ccm* components for UI, no business logic in page file. Component files contain only JSDoc documentation metadata, remain pure implementations.

- **Layered Styling Discipline**: ✅ PASS - Documentation page uses CUBE CSS utilities (`.padding-block:l`, `.stack:m`, etc.). Props table, examples, and code blocks styled with utility classes. Shiki syntax highlighting uses existing theme tokens. No new design tokens required. Component examples render with component's scoped styles.

- **Content as Source of Truth**: ⚠️ PARTIAL (unchanged) - JSDoc comments in component files serve as documentation source (intentional deviation per feature requirements). Documentation page static text (labels, error messages) can use i18n or config. No hard-coded editable content. *Justification remains valid.*

- **Testable Delivery**: ✅ PASS - Design includes comprehensive Vitest test strategy: parser utility tests (metadata extraction, error handling), composable tests (loading states, cache invalidation), documentation page tests (rendering, error states). Target ≥80% coverage documented in quickstart.md. Build validation step (`npm run build && npm run preview`) included in workflows.

- **Configuration & Observability**: ✅ PASS - Parser configuration via `nuxt.config.ts` (nuxt-component-meta module options). Build hook integration for pre-generation. Structured error logging for parse failures (includes file path, error code, partial data flag). Development mode logs parse timing. No runtime config changes beyond package installation.

**Gate Status**: ✅ **PASS** - All constitution principles satisfied. Single justified partial deviation (Content as Source of Truth) documented in Complexity Tracking.

## Known Limitations & Edge Cases

*Documented constraints for initial release*

### Out of Scope for v1
- **Circular component dependencies**: Components that reference each other may cause parsing loops. Workaround: Document dependencies manually or use lazy loading patterns. Future enhancement: dependency graph analysis.
- **Dynamic/runtime-only props**: Props added via `v-bind="$attrs"` or computed at runtime cannot be parsed from static analysis. Only props explicitly defined in `defineProps` are supported.

### Edge Case Handling (Implemented)
- **Missing component file**: Documentation page displays "Documentation not found. Add JSDoc comments to this component." (FR-009)
- **Invalid JSDoc syntax**: Parser returns partial metadata with `parseError` flag; docs page shows partial content + warning banner (FR-002b)
- **Invalid `@example` template**: Example renders as code block with "This example contains syntax errors and cannot be rendered" banner (FR-004a)

*Reference: spec.md Edge Cases section (lines 69-75)*
