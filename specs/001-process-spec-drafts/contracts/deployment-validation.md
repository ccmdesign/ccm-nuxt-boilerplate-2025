# Deployment Validation Contract

## Purpose
Guarantee that Vercel and Netlify continue to serve static assets and execute Nuxt builds after the project adopts `src/` as its source root.

## Environments in Scope
- Vercel (current production deployment) — must pass preview build and serve assets from `/src/public`.
- Netlify (current production deployment) — must pass production build (`npm run build`) and serve assets from `/src/public`.

## Validation Steps
1. **Pre-flight**
   - Ensure repository has been migrated to `src/` and tests (`npx vitest run --coverage`) pass locally.
   - Commit changes and push feature branch.
2. **Vercel Preview**
   - Trigger preview deployment.
   - Confirm build log recognizes `src/nuxt.config.ts` and `srcDir` setting.
   - Visit preview URL, inspect static assets (CSS, images) load with 200 status.
3. **Netlify Preview/Deploy**
   - Run `netlify build` or trigger preview deploy.
   - Verify `dist/` or `.output/` is generated at root and assets under `src/public` are copied.
   - Load preview site, confirm assets (including fonts) load successfully.
4. **Regression Capture**
   - Document verification evidence (links or screenshots) in PR description.
   - If failures occur, capture logs and raise follow-up tasks.

## Acceptance Criteria
- Both platforms serve assets from the relocated `src/public/` without manual symlinks.
- Deployment configurations require no additional CLI flags beyond existing scripts (`npm run build`).
- Any discovered platform-specific adjustments (e.g., Netlify build settings) are recorded in `quickstart.md` and `tasks.md`.

## Status (2025-10-25)
- `npm run build` produces `.output/public/{css,assets,favicon.ico,robots.txt}`, confirming Nuxt copies files from `src/public` during the Node preset build.
- Vercel preview validation is pending; deployment access is not available in this workspace. Trigger a preview build from the feature branch and attach logs/screenshots to the PR.
- Netlify preview validation is pending for the same reason; run a preview deployment (or `netlify build`) and capture evidence for the PR checklist.
- Quickstart and tasks now reference these follow-up checks so maintainers can complete validation after pushing the branch.

## Rollback Plan
If either deployment cannot be adjusted promptly:
- Recreate original layout via documented rollback steps.
- File a follow-up task with root cause analysis and next steps.
