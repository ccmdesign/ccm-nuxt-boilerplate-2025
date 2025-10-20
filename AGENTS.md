# Repository Guidelines

## Project Structure & Module Organization
- `pages/` defines routes via Nuxt's file-based router; keep page logic lean and delegate UI into shared pieces under `components/`.
- `layouts/` centralizes frame-level templates, while `composables/` houses reusable composable logic (e.g. data fetching, stores) alongside Pinia stores configured in `plugins/`.
- `content/` stores Markdown and JSON powered by `@nuxt/content`; global assets live in `public/`, and static CSS/PostCSS utilities are configured in `postcss.config.js`.
- Server endpoints belong in `server/api/`, TypeScript helpers collect in `utils/`, and end-to-end or integration specs live in `tests/`.

## Build, Test, and Development Commands
- `npm run dev` — launches the Nuxt development server at `http://localhost:3000` with HMR.
- `npm run build` — creates a production bundle in `.output/` for deployment.
- `npm run generate` — produces a static site in `dist/`, useful for edge/CDN hosting.
- `npm run preview` — serves the latest build bundle locally to validate production behavior.
- After dependency changes, run `npm install && npm run postinstall` to regenerate the Nuxt layer via `nuxt prepare`.

## Coding Style & Naming Conventions
- Follow the Nuxt ESLint preset (`eslint.config.mjs`), targeting 2-space indentation, semicolon-free scripts, and single quotes in `.ts`/`.vue` files; lint locally with `npx eslint . --ext .ts,.js,.vue`.
- Author Vue SFCs with `<script setup lang="ts">`; name components in PascalCase (`HeroBanner.vue`), composables in camelCase prefixed with `use` (`useContentFeed.ts`), and Pinia stores as `useXStore`.
- Keep Nuxt page files lightweight; factor complex sections into subcomponents placed under `components/{feature}/`.

## Testing Guidelines
- Prefer Vitest via `@nuxt/test-utils`; place specs in `tests/` using the `*.spec.ts` suffix and mirror the source directory (`tests/components/HeroBanner.spec.ts`).
- Run `npx vitest` for watch mode during development and `npx vitest run --coverage` in CI, targeting meaningful coverage across stores, composables, and server routes.
- Mock external services (Axios, Vimeo, YouTube) to keep the suite deterministic.

## Commit & Pull Request Guidelines
- Match the existing history: short, imperative subjects under 65 characters (e.g. `Refine hero carousel timing`), optionally followed by a blank line and context.
- Reference related issues in the body using `Closes #123` when applicable and include before/after screenshots for UI changes.
- PRs should describe scope, testing performed (`npm run build`, `npx vitest run`), and highlight any new environment variables or migrations.

## Environment & Configuration
- Manage secrets through `.env`; never commit actual keys. Document required variables inside the PR description when adding new ones.
- Core behavior is centralized in `nuxt.config.ts` and `content.config.ts`; keep feature toggles or runtime config updates in those files rather than ad-hoc constants.
