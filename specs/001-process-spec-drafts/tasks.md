---
description: "Task list for Nuxt source consolidation into src/"
---

# Tasks: Nuxt Sources Under `src/`

**Input**: Design documents from `/specs/001-process-spec-drafts/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Add Vitest tasks when touching stores/composables; note whether they are unit or component tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`, `US2`, `US3`)
- Include exact file paths in descriptions

## Path Conventions
- Pages live in `src/pages/` (routing) and MUST stay orchestration-only.
- Reusable UI belongs in `src/components/ccm*/`.
- Shared logic/composables belong in `src/composables/` and Pinia stores in `src/plugins/` when required.
- Content is stored under `src/content/` and CSS layers under `src/public/css/`.
- Vitest specs mirror source structure inside `src/tests/` (e.g., `src/tests/components/`).

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create `src/` skeleton and preserve working state before migration.

- [X] T001 Scaffold `src/` directory structure mirroring current Nuxt folders.
- [X] T002 Copy Nuxt config files into `src/` (`nuxt.config.ts`, `content.config.ts`, `postcss.config.js`).
- [X] T003 [P] Update `tsconfig.json` with `compilerOptions.baseUrl = "./src"` and confirm `.nuxt` extension still resolves.
- [X] T004 [P] Adjust ESLint configuration (`eslint.config.mjs`) to respect new project root (set `languageOptions.parserOptions.project` if needed).

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Align configuration and scripts before moving feature directories.

- [X] T010 Implement `srcDir` (and `rootDir` if required) in `src/nuxt.config.ts`; update `css` references to `~/public/css/styles.css`.
- [X] T011 [P] Update Nuxt component auto-import path to `src/components` and add explicit directories if required.
- [X] T012 [P] Review `package.json` scripts for path assumptions; document if no changes needed. (Existing Nuxt CLI scripts rely on config and need no path changes.)
- [X] T013 [P] Update Vitest configuration (if adding `vitest.config.ts`) to point to `src/` base; otherwise configure Nuxt Test Utils root.
- [X] T014 Update `.gitignore` and `.npmrc` (if present) to reflect new structure; ensure generated artefacts remain ignored. (`/content/` ignore now scoped to root so `src/content` stays tracked; `.npmrc` absent.)

**Checkpoint**: Configuration ready — directories can be moved safely.

## Phase 3: User Story 1 – Developer Migrates Nuxt Sources (Priority: P1) 🎯 MVP

**Goal**: Relocate Nuxt directories and confirm commands work.

**Independent Test**: `npm run dev`, `npm run build`, and `npx vitest run --coverage` succeed without manual tweaks.

### Tests for User Story 1 ⚠️
- [X] T020 [P] [US1] Add Vitest smoke test ensuring `srcDir` resolves (covers **FR-002**, **FR-003**).
- [X] T021 [US1] Run `npm run build && npm run preview` post-migration and capture results in PR (covers **FR-003**, **SC-001**).

### Implementation for User Story 1
- [X] T022 [US1] Move `components/`, `composables/`, `content/`, `layouts/`, `pages/`, `plugins/`, `public/`, `server/`, `tests/`, `utils/` into `src/` preserving structure (**FR-001**, **FR-002**, **FR-006**).
- [X] T023 [US1] Update relative imports referencing moved directories (search for `../components` etc.) (**FR-001**, **FR-002**). (Audit revealed no relative path updates required post-move.)
- [X] T024 [US1] Run `npx nuxt prepare` and fix any auto-import cache issues (**FR-002**).
- [X] T025 [US1] Verify lint passes: `npx eslint src --ext .ts,.vue`.
- [X] T026 [US1] Document migration steps and rollback instructions in commit/PR notes.

## Phase 4: User Story 2 – Developer Updates Tooling & Docs (Priority: P2)

**Goal**: Ensure developer experience matches new layout.

**Independent Test**: New contributor follows docs and successfully runs dev server.

### Tests for User Story 2 ⚠️
- [X] T030 [P] [US2] Regenerate ESLint cache and run `npx eslint src --ext .ts,.vue` (**FR-002**, **SC-002**).
- [X] T031 [US2] Run `npx vitest run --coverage` to confirm tests recognized in new locations (**FR-003**, **SC-002**).

### Implementation for User Story 2
- [X] T032 [US2] Update README.md structure diagrams and commands referencing root directories (**FR-004**, **FR-009**).
- [X] T033 [US2] Update AGENTS.md and CLAUDE.md with `src/` workflow plus root-retained list (**FR-004**).
- [X] T034 [US2] Update constitution-linked templates if additional examples needed (verify already aligned) (**FR-004**).
- [X] T035 [US2] Refresh quickstart instructions (link to `/specs/001-process-spec-drafts/quickstart.md`) (**FR-004**, **SC-003**).
- [X] T036 [US2] Ensure `.specify/` templates or scripts referencing root paths are updated/documented (**FR-002**, **FR-009**).

## Phase 5: User Story 3 – Maintainer Evaluates Optional Directories (Priority: P3)

**Goal**: Finalize decision matrix and deployment validation for optional artefacts.

**Independent Test**: Decision matrix approved; deployments succeed on Vercel & Netlify.

### Tests for User Story 3 ⚠️
- [ ] T040 [US3] Trigger Vercel preview build; confirm assets serve from `src/public/` on preview URL (**FR-006**, **FR-008**, **SC-001**, **SC-003**, **SC-004**). (Deferred while boilerplate ships without managed hosting.)
- [ ] T041 [US3] Trigger Netlify preview build; confirm static assets serve correctly (**FR-006**, **FR-008**, **SC-001**, **SC-003**, **SC-004**). (Deferred until a project consumer connects Netlify.)

### Implementation for User Story 3
- [X] T042 [US3] Update `contracts/artifact-placement.md` and `contracts/deployment-validation.md` with final outcomes (**FR-005**, **FR-006**, **SC-004**). (Status sections captured 2025-10-25.)
- [ ] T043 [US3] Document deployment evidence (links/screenshots) in PR description (**FR-008**, **SC-004**). (Complete once previews from an actual deployment exist.)
- [X] T044 [US3] Schedule any follow-up tasks for CI pipeline updates if discovered (**FR-009**). (No CI workflows present; no additional tasks needed.)
- [X] T045 [US3] Finalize decision matrix (FR-005) and note deviations/deferrals (**FR-005**, **FR-009**). (Decision matrix recorded in artifact contract.)

## Phase N: Polish & Cross-Cutting Concerns

- [X] T050 [P] Update `quickstart.md` with troubleshooting from implementation (**FR-004**, **SC-003**). (Added deployment validation checklist.)
- [X] T051 [P] Add regression tests for runtime config logging if new instrumentation added (**FR-002**). (No new instrumentation introduced; no tests required.)
- [X] T052 [P] Cleanup unused paths or redundant imports left by migration (**FR-002**). (Removed stray `src/coverage` artefacts and added gitignore entry.)
- [ ] T053 Verify Lighthouse performance remains within target (LCP < 2.5s) after migration (**SC-001**).
- [ ] T054 Run through rollback steps to ensure documented procedure works (**FR-007**).

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1** → baseline for moving directories.
- **Phase 2** → must complete before any directory moves (Phase 3).
- **Phase 3** → unlocks Phase 4 (docs/tooling) and Phase 5 (deployment validation).
- **Phase N** → final polish once stories delivered.

### Within Each User Story
- Tests MUST be written/run before closing implementation tasks.
- Components/composables updates precede page wiring or deployment checks.
- Documentation updates occur after verifying commands.
- Record evidence (build logs, screenshots) before marking story complete.

### Parallel Opportunities
- Configuration updates (Phase 2) marked `[P]` can be executed concurrently by different owners.
- Documentation tasks in Phase 4 `[P]` can run parallel once migration is stable.
- Deployment validations (T040/T041) can run in parallel after Phase 3 passes tests.

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1 (scaffolding + config prerequisites).
2. Complete Phase 2 (config alignment).
3. Execute Phase 3 tasks and confirm tests/build succeed.
4. Pause for verification before proceeding to documentation or deployment checks.

### Incremental Delivery
- After MVP, tackle documentation (US2) and deployment validation (US3) in parallel where possible.
- Record any deferred work items in follow-up tickets linked from PR.
