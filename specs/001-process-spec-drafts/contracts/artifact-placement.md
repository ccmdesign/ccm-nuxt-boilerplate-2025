# Artifact Placement Contract

## Purpose
Define authoritative locations for directories and files after moving the Nuxt application under `src/`. This contract is treated as non-negotiable unless the constitution is amended.

## Directories/File Locations

| Artifact | Final Location | Notes |
|----------|----------------|-------|
| `components/`, `composables/`, `content/`, `layouts/`, `pages/`, `plugins/`, `public/`, `server/`, `tests/`, `utils/` | `src/<name>/` | All Nuxt-managed source directories live inside `src/`. |
| `nuxt.config.ts`, `content.config.ts`, `postcss.config.js` | `src/` | Update configuration to reference `srcDir: 'src'` and adjust imports accordingly. |
| `.nuxt/`, `.output/`, `dist/` | Repository root | Generated outputs remain at root for CLI/tooling compatibility and clarified in `/clarify`. |
| `package.json`, `package-lock.json`, `.env` | Repository root | Required by npm and runtime loaders; must not move. |
| `specs/`, `_process/`, `.claude`, `.codex`, `.cursor`, `.gemini`, `.specify`, AGENTS.md, CLAUDE.md, README.md | Repository root | Governance/LLM resources remain outside `src/`. |
| `.gitattributes`, `.gitignore`, `node_modules/` | Repository root | Repo-wide configuration; ensure ignore patterns capture relocated directories. |

## Enforcement Checklist
- [ ] Update `src/nuxt.config.ts` with `srcDir` and verify component auto-import paths.
- [ ] Confirm `tsconfig.json` and ESLint symbol resolution works with `./src` base URL.
- [ ] Ensure `.gitignore` includes new `src/` paths if necessary (e.g., `src/public/build` artefacts).
- [ ] Document directory layout in README, AGENTS.md, CLAUDE.md.
- [ ] Add regression tasks in `tasks.md` to verify root artefacts remain untouched.

## Change Control
Any deviation (e.g., moving `public/` back to root) requires revisiting clarifications and updating this contract alongside the constitution.
