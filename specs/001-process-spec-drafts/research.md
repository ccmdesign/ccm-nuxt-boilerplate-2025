# Phase 0 Research — Nuxt Sources Under `src/`

## Objective
Establish the factual basis and constraints for relocating the Nuxt 3 application into a new `src/` directory while keeping governance artifacts at the repository root. The research focuses on path-sensitive tooling, deployment behaviours (Vercel & Netlify), and directories called out in the clarification log.

## Current Repository Snapshot (2025-10-20)

- Nuxt entry points live at repository root (`nuxt.config.ts`, `content.config.ts`, `postcss.config.js`, `components/`, `pages/`, etc.).
- Build artefacts: `.nuxt/`, `.output/`, `dist/` (when generated). All are ignored by git and live at root.
- Package manifests (`package.json`, `package-lock.json`) and `.env` (ignored) reside at root.
- Governance / documentation directories already mandated to stay at root: `_process/`, `.specify/`, `.claude/`, `.codex/`, `.cursor/`, `.gemini/`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `specs/`.
- No `src/` directory currently exists; paths in code assume root-based layout.

## Path-Sensitive Configuration Inventory

| File | Relevant Entries | Notes for Migration |
|------|------------------|---------------------|
| `nuxt.config.ts` | `css: ['public/css/styles.css']`, `components: [{ path: '~/components' }]` | Must set `srcDir` & adjust CSS path once assets move under `src/public`. |
| `content.config.ts` | (default, unmodified) | Needs evaluation once relocated to `src/content.config.ts`. |
| `postcss.config.js` | References `postcss` plugins only | File can move to `src/postcss.config.js` with no path changes. |
| `package.json` | Scripts (`nuxt dev`, `nuxt build`, `nuxt generate`, `nuxt preview`) | Nuxt CLI accepts `--cwd`; instead plan to set `rootDir`/`srcDir` in config to avoid script changes. |
| `eslint.config.mjs` | Imports from `./.nuxt/eslint.config.mjs` | After relocation ensure `.nuxt` remains at root so relative path still valid. |
| `tsconfig.json` | Extends `./.nuxt/tsconfig.json` | Works so long as `.nuxt` stays at root; no additional paths defined. |
| `.specify/templates/*` | Reference root-level directories (`components/`, `content/`) | Already updated by constitution sync; confirm final plan/tasks align. |

## Optional Directory Assessment (Clarification Scope)

- `.nuxt/`, `.output/`, `dist/`: per clarifications, remain at repo root; Nuxt defaults expect this and ESLint/tsconfig references rely on root-level `.nuxt`.
- `node_modules/`: stays at root—Nuxt CLI and package managers expect root.
- `.gitattributes`, `.gitignore`: stay at root for repository-wide effect.
- `.env`: stays at root; quickstart must instruct copying example env if needed.

## Deployment Notes

- **Vercel**: Supports Nuxt 3 with `rootDir` and `srcDir`. Static assets served from `/public`. When `srcDir` is set, assets must be referenced relative to project root; plan needs verification step ensuring Vercel picks up `src/public`.
- **Netlify**: Similar expectation—`public/` contents published when using Nuxt adapter. Need build command check (currently `npm run build`). Document manual verification for both platforms.

## Risks Identified

1. **Auto-import Discovery Breakage** — If `components`/`composables` moves without updating `nuxt.config.ts` `srcDir` or `components` path, Nuxt will fail. *Mitigation:* configure `srcDir`, run `nuxt prepare`, add regression tests.
2. **Asset Serving on Vercel/Netlify** — Relocating `public/` might stop static assets. *Mitigation:* include platform checks in Phase 1 contracts and Phase 2 tasks.
3. **Third-Party Documentation Drift** — README, AGENTS.md, CLAUDE.md currently reference root-level structure. *Mitigation:* track updates in Phase 2 tasks.
4. **CI/CD Path Drift** — Pipelines (none observed) might reference root directories. *Mitigation:* confirm presence of `.github/workflows` or other CI scripts; record follow-ups if found.

## Outstanding Questions (to resolve in Phase 1)

- Whether to author a migration script vs manual git move; depends on maintainer preference and CI coverage.
- If any static imports (e.g., `require('../public/asset.png')`) rely on old paths—requires repository search once directories move.
- Confirm there are no custom Vite plugins referencing absolute paths; current config shows empty object, but double-check before implementation.

## References

- Nuxt `srcDir` documentation: https://nuxt.com/docs/guide/directory-structure/nuxt
- Vercel Nuxt guide: https://vercel.com/docs/frameworks/nuxt
- Netlify Nuxt guide: https://docs.netlify.com/integrations/frameworks/nuxt/
- Constitution v1.0.0: `/.specify/memory/constitution.md`
