# Quickstart — Working with `src/`-based Nuxt Layout

## 1. Prerequisites
- Node.js ≥ 18 (matches Nuxt 3 requirement) and npm ≥ 9.
- Fresh clone or branch `001-process-spec-drafts`.
- Environment variables (if required) defined in `.env` at repository root (never move this file into `src/`).

## 2. Install & Prepare
```bash
npm install
npm run postinstall   # regenerates .nuxt/ after config changes
```

## 3. Project Structure Orientation
- All application code, assets, and Nuxt configs now live in `src/`.
- Governance & documentation (e.g., `specs/`, `_process/`, `.specify/`, AGENTS.md) remain at the repository root.
- Build artefacts (`.nuxt/`, `.output/`, `dist/`) continue to appear at the root; delete them with `rm -rf .nuxt .output dist` if caches become stale.

## 4. Common Commands
```bash
npm run dev        # Starts dev server with srcDir configured
npm run build      # Generates production artefacts into .output/ (root)
npm run preview    # Serves latest build
npx vitest run --coverage  # Executes Nuxt Test Utils suite
```

## 5. Verification Checklist (Post-migration)
- ✅ `npm run dev` boots without missing-module errors.
- ✅ Static assets under `src/public/` load locally (inspect browser network tab).
- ✅ `npm run build` + `npm run preview` succeed; `.output/` generated at root.
- ✅ `npx vitest run --coverage` reports ≥80% coverage and discovers relocated tests.
- ✅ Documentation (README, AGENTS.md, CLAUDE.md) mentions the `src/` layout and list of root-retained directories.
- ✅ Vercel & Netlify preview deployments serve assets correctly (publish check or deployment logs).

## 6. Troubleshooting Tips
- **Auto-import failures**: run `npx nuxt prepare` and confirm `srcDir` + `components` settings in `src/nuxt.config.ts`.
- **ESLint errors about missing tsconfig**: ensure `eslint.config.mjs` points to the repo root and `tsconfig.json` includes `compilerOptions.baseUrl = "./src"`.
- **Static assets missing**: verify the `public/` directory path in `src/nuxt.config.ts` and redeploy previews.
- **CI path mismatches**: update pipeline scripts to reference `src/` where applicable or document follow-up tasks in `tasks.md`.

## 7. Rollback (if required)
1. `git clean -fdx` to remove generated artefacts.
2. `git checkout HEAD~1 -- <moved paths>` to restore prior structure (or run scripted rollback if provided).
3. Re-run `npm install` and verify commands before merging rollback.
