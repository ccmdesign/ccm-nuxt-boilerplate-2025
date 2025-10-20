# Feature Specification: Nuxt Sources Under `src/`

**Feature Branch**: `001-process-spec-drafts`  
**Created**: 2025-10-20  
**Status**: Draft  
**Input**: User description: "help me define a task to move all the source code for nuxt to a new folder called 'src'. We want to make sure everything runs form the src folder..."
**Constitution Reference**: Align scope with Component-First Pages, Layered Styling Discipline, Content as Source of Truth, Testable Delivery, and Configuration & Observability.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer migrates Nuxt sources (Priority: P1)

A maintainer relocates the Nuxt implementation into `src/` so the repository root remains documentation-oriented.

**Why this priority**: Without a working migration the project will not run, blocking every teammate.  
**Independent Test**: Running `npm run dev`, `npm run build`, and `npx vitest run` from repo root succeeds without manual tweaks after the move.

**Acceptance Scenarios**:

1. **Given** the project with existing directories, **When** the maintainer executes the migration script/commit, **Then** all required directories (`components/`, `composables/`, `content/`, `layouts/`, `pages/`, `plugins/`, `public/`, `server/`, `tests/`, `utils/`) and configs (`nuxt.config.ts`, `content.config.ts`, `postcss.config.js`) reside under `src/` with paths updated.
2. **Given** any import using `~/`, `@/`, or relative paths, **When** the project builds, **Then** Nuxt resolves them correctly from `src/` and ESLint/TypeScript report no missing modules.

---

### User Story 2 - Developer updates tooling & docs (Priority: P2)

A maintainer aligns developer tooling and documentation with the new structure.

**Why this priority**: Inaccurate docs or tooling causes confusion and failed pipelines.  
**Independent Test**: Newly onboarded devs follow README/AGENTS.md and land in the correct directories with lint/test scripts passing.

**Acceptance Scenarios**:

1. **Given** the repo after migration, **When** a dev reads README, AGENTS.md, and CLAUDE.md, **Then** the documented structure/reference paths point to `src/`.
2. **Given** linting, type-check, and test commands, **When** they run, **Then** config files (ESLint, Vitest, tsconfig, Nuxt auto-imports) point at `src/` without manual overrides.

---

### User Story 3 - Maintainer evaluates non-source directories (Priority: P3)

A maintainer reviews optional directories/files (e.g., `.nuxt/`, `.output/`, `dist/`, `node_modules/`) and documents whether they remain at root or move under `src/`.

**Why this priority**: Establishing a clear policy prevents future drift and broken tooling.  
**Independent Test**: The migration plan documents disposition for each optional directory with justification and required config changes (or explicit deferral).

**Acceptance Scenarios**:

1. **Given** the optional folders list, **When** the maintainer finalizes the migration plan, **Then** each item has an explicit decision (stay/move) plus rationale tied to Nuxt expectations.
2. **Given** build artifacts and package managers, **When** CI/CD or local builds run post-migration, **Then** artifact paths/ignore rules produce identical outputs as before.

---

### Edge Cases

- Ensure Nuxt auto-import scanning still discovers components/composables after path change (`src/components`, `src/composables`).
- Verify that static assets in `src/public/` deploy correctly on both Vercel and Netlify despite the relocated path.
- Confirm that relative content links within Markdown and `<img>` references remain valid after path updates.
- Validate that aliases defined in `tsconfig.json`, `nuxt.config.ts`, and `vitest.config` (if present) point to `src/`.
- Handle IDE and tooling caches (e.g., Volar, ESLint) that may have hardcoded root paths.

## Clarifications

### Session 2025-10-20
- Q: For which deployment environment must we explicitly verify static asset serving from the relocated `src/public/` directory? → A: Both Vercel and Netlify require validation

- Q: Should the generated `specs/` directory remain at the repository root or move under `src/` as part of this effort? → A: Keep `specs/` at the repository root with other governance docs

- Q: Where should `package.json`, `package-lock.json`, and `.env` reside after the migration? → A: Keep all three at the repository root

- Q: Post-migration, where should Nuxt build artifacts (`.nuxt`, `.output`, `dist`) live? → A: Keep them at the repository root (Nuxt defaults)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Relocate required Nuxt directories and config files into `src/` while maintaining their relative structure (e.g., `components/ccmHero.vue` → `src/components/ccmHero.vue`).
- **FR-002**: Update configuration references (Nuxt aliases, `tsconfig.json`, ESLint, Vitest, PostCSS, content module, Vite) so build/dev/test commands resolve modules from `src/`.
- **FR-003**: Ensure project commands (`npm run dev`, `npm run build`, `npm run preview`, `npm run generate`, `npx vitest run --coverage`) succeed after migration with no manual environment tweaks.
- **FR-004**: Revise documentation (README.md, AGENTS.md, CLAUDE.md, constitution-linked templates) to reflect the new source layout, noting explicitly that `_process/`, `.claude`, `.codex`, `.cursor`, `.gemini`, `.specify`, `AGENTS.md`, `CLAUDE.md`, `README.md`, and `specs/` remain at the repository root.
- **FR-005**: Produce a decision matrix for optional directories/files (.nuxt, .data, .output, dist, node_modules, .gitattributes, .gitignore) stating where they live post-migration and any required configuration follow-up, explicitly noting that `package.json`, `package-lock.json`, and `.env` remain at the repository root.
- **FR-006**: Validate that content-driven features (`@nuxt/content`, assets under `public/`, server routes) remain addressable via existing URLs, including previews and production builds.
- **FR-007**: Provide rollback instructions (or automated script) enabling maintainers to restore the previous layout if blockers emerge.

*Example of marking unclear requirements:*

- **FR-008**: Static assets MUST deploy correctly on both Vercel and Netlify after relocating to `src/public/`, using the existing `npm run build` workflow and captured preview evidence.
- **FR-009**: Audit all configured CI workflows (e.g., `.github/workflows/`) to ensure path references work with the `src/` layout, documenting any deferred pipeline updates.

### Key Entities *(include if feature involves data)*

- **SourceRoot (`src/`)**: Consolidated directory containing Nuxt application code, configs, and assets post-migration.
- **BuildArtifacts**: Generated output directories (`.nuxt`, `.output`, `dist`) whose placement impacts deployment tooling and gitignore entries.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `npm run dev` and `npm run build` succeed from repository root with no path warnings after relocating sources to `src/`.
- **SC-002**: `npx vitest run --coverage` reports ≥80% coverage for existing suites, proving test discovery still works.
- **SC-003**: Documentation updates merged alongside migration accurately depict the new structure (verified by maintainer checklist) and confirm static asset delivery on both Vercel and Netlify.
- **SC-004**: Optional directory disposition documented, and CI/CD (if configured) completes without referencing obsolete root paths.
