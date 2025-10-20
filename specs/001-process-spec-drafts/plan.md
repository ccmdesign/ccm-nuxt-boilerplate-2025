# Implementation Plan: Nuxt Sources Under `src/`

**Branch**: `001-process-spec-drafts` | **Date**: 2025-10-20 | **Spec**: `/Users/claudiomendonca/Documents/GitHub/ccm-nuxt-boilerplate-2025/specs/001-process-spec-drafts/spec.md`  
**Input**: Feature specification from `/specs/001-process-spec-drafts/spec.md`

## Summary

Relocate the Nuxt 3 application into a consolidated `src/` directory while keeping governance and documentation artifacts at the repository root. The migration must preserve build/test behaviour, refresh tooling and documentation, and codify decisions for optional directories and deployment environments (Vercel, Netlify). Work is gated by constitution principles that enforce component-first architecture, layered styling, and provable testing. Clarifications captured on 2025-10-20 establish that build artifacts, package manifests, environment files, and `specs/` stay at the repo root.

## Technical Context

**Language/Version**: TypeScript via Nuxt 3 (Vue 3.5)  
**Primary Dependencies**: Nuxt 3, @nuxt/content, Pinia, Axios, PostCSS  
**Storage**: File-based content in `content/` (no external database)  
**Testing**: Vitest through `@nuxt/test-utils` (`npx vitest`, `npx vitest run --coverage`)  
**Target Platform**: Client-rendered Nuxt site served from static or edge hosting  
**Project Type**: Single web application  
**Performance Goals**: Ship features that keep LCP < 2.5s on Fast 3G for top-level routes  
**Constraints**: Maintain `public/css` layer order, avoid unapproved bundle bloat (>50 kB gzip)  
**Scale/Scope**: Marketing and content pages with reusable `ccm*` components  
**Additional Inputs**: No supplemental implementation details were provided with this `/plan` request.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Component-First Pages**: Plan confines `pages/` files to orchestration and delegates UI into `components/ccm*.vue`.  
- **Layered Styling Discipline**: Styling plan respects `public/css` layer structure and scoped PostCSS usage.  
- **Content as Source of Truth**: Copy and data originate from `@nuxt/content` or runtime config, not hard-coded strings.  
- **Testable Delivery**: Test strategy includes Vitest coverage and a `npm run build && npm run preview` validation step.  
- **Configuration & Observability**: Runtime config changes flow through `nuxt.config.ts` and include logging/error-handling updates.

## Project Structure

### Documentation (this feature)

```
/specs/001-process-spec-drafts/
├── plan.md              # Implementation plan (this file)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (API/runtime contracts or decision matrix)
└── tasks.md             # Phase 2 output
```

### Source Code (post-migration target)
```
repo/
├── src/
│   ├── components/             # Auto-imported `ccm*` Vue SFCs
│   ├── composables/            # Shared composable logic and store helpers
│   ├── content/                # Markdown/JSON source managed by @nuxt/content
│   ├── layouts/                # Frame-level wrappers
│   ├── pages/                  # File-based routes (orchestrate composables only)
│   ├── plugins/                # Nuxt/Pinia plugins
│   ├── public/                 # Static assets required by Nuxt build (served via Vercel/Netlify)
│   ├── server/                 # API routes and middleware
│   ├── tests/                  # Vitest specs mirroring source directories
│   └── utils/                  # TypeScript helpers
├── content.config.ts           # Relocated to src/content.config.ts
├── nuxt.config.ts              # Relocated to src/nuxt.config.ts (with path updates)
├── postcss.config.js           # Relocated to src/postcss.config.js
├── package.json                # Stays at repo root
├── package-lock.json           # Stays at repo root
├── .env                        # Stays at repo root (example file only)
├── .nuxt/, .output/, dist/     # Generated outputs that remain at repo root
└── specs/, docs, tooling       # Governance + LLM folders retained at repo root
```

**Structure Decision**: Migrate Nuxt-managed directories and configs into `src/` while keeping build artifacts, package manifests, `.env`, and governance docs (`specs/`, `_process/`, `.specify/`, AGENTS.md, CLAUDE.md, README.md) at root per clarifications. Plan must update Nuxt/Vite aliases, TypeScript paths, ESLint config, Vitest config, and deployment workflows to respect the new `src/` base path.

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## Phase 0 – Research & Discovery

**Objectives**
- Catalogue every path-sensitive configuration (Nuxt aliases, Vite resolve, tsconfig `paths`, ESLint `parserOptions`, Vitest config, CI scripts).
- Inventory optional directories/files (e.g., `.nuxt`, `.output`, `dist`, `node_modules`, `.gitattributes`, `.gitignore`) and gather constraints from Nuxt docs and deployment providers.
- Confirm Vercel and Netlify expectations for static assets when `public/` lives under `src/`.

**Key Activities**
- Review Nuxt 3 documentation for `srcDir`, `rootDir`, and deployment considerations.
- Inspect current repository scripts (`package.json` scripts, CI workflows if present).
- Document hosting behaviour for Vercel/Netlify with `src/public`.
- Produce risk register capturing build artifact placement and alias updates.

**Deliverable**: `/specs/001-process-spec-drafts/research.md`

## Phase 1 – Design, Data Model & Contracts

**Gate**: Constitution Check must remain green. If blockers emerge (e.g., alias conflicts), loop back to Phase 0 for deeper research.

**Objectives**
- Define the end-state directory structure and relocation steps.
- Specify config changes (Nuxt `srcDir`, Vite resolve, tsconfig baseUrl, ESLint root, Vitest project root).
- Establish decision matrix for optional directories/files, including rationale and follow-up actions.
- Draft developer quickstart updates for running the project post-migration.

**Artifacts**
- `/specs/001-process-spec-drafts/data-model.md`: Logical structure of directories/config assets plus relationships (e.g., how content modules reference `src/`).
- `/specs/001-process-spec-drafts/contracts/`: Markdown or JSON files capturing policies (e.g., `artifact-placement.md`, `deployment-checklist.md`).
- `/specs/001-process-spec-drafts/quickstart.md`: Step-by-step guide for developers after migration.

**Key Activities**
- Model dependency graph showing scripts/config referencing moved files.
- Outline migration sequence (copy, update imports, adjust configs, update docs).
- Document verification steps for Vercel/Netlify static assets and fallback strategy if expectations differ.

## Phase 2 – Implementation Tasks & Validation

**Objectives**
- Break down executable tasks grouped by user stories with parallel opportunities.
- Embed test-first requirements: update Vitest coverage, run `npm run build`, `npm run preview`, `npx vitest run --coverage`.
- Highlight documentation updates for README, AGENTS.md, CLAUDE.md, constitution-linked templates.

**Artifact**
- `/specs/001-process-spec-drafts/tasks.md`: Task list organized by phases/user stories, referencing exact paths under `src/`.

**Key Activities**
- Sequence migration tasks (relocate directories, update configs, run lint/test).
- Add validation tasks for Vercel and Netlify deployments (static assets, environment variables).
- Include rollback preparation task (archive original layout or script).

## Risks & Mitigations

- **Risk**: Nuxt auto-import fails after directory move.  
  **Mitigation**: Configure `srcDir` in `nuxt.config.ts`, run `nuxt prepare`, add regression tests in Phase 2.
- **Risk**: Deployment platforms fail to serve assets from `src/public`.  
  **Mitigation**: Phase 1 contracts include environment-specific verification; Phase 2 tasks add deployment dry-run and fallback instructions.
- **Risk**: CI workflows reference root-level paths.  
  **Mitigation**: Inventory workflows in Phase 0; update or document follow-ups in Phase 2 tasks.
- **Risk**: Developer tooling caches stale paths.  
  **Mitigation**: Quickstart includes cache invalidation (e.g., `rm -rf .nuxt`, IDE instructions).

## Open Questions & Assumptions

- **Assumption**: No additional CI workflows beyond repository default; confirm in Phase 0.  
- **Open Question**: Do we need automated script for migration vs manual commit? Address in Phase 1 design.  
- **Open Question**: Are there binary assets outside `public/` that require special handling (e.g., `static/`)? Research to confirm.
- **Assumption**: Current test suite relies solely on Vitest; if other frameworks exist, Phase 0 must document them.

## Progress Tracking

| Phase | Status | Owner Notes |
|-------|--------|-------------|
| Phase 0 – Research & Discovery | ✅ Completed | research.md created with config inventory and risk log |
| Phase 1 – Design, Data Model & Contracts | ✅ Completed | data-model.md, contracts/ artifacts, quickstart.md drafted |
| Phase 2 – Implementation Tasks & Validation | ✅ Completed | tasks.md generated with story-aligned task list |

*Update this table as phases complete. All boxes must be checked before handing off to execution.*

## References

- Feature specification: `/specs/001-process-spec-drafts/spec.md`
- Constitution: `/.specify/memory/constitution.md`
- Nuxt docs: https://nuxt.com/docs/getting-started/project-structure
- Vercel static assets: https://vercel.com/docs/frameworks/nuxt#static-files
- Netlify Nuxt guide: https://docs.netlify.com/integrations/frameworks/nuxt/
