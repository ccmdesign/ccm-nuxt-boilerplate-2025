# CLAUDE.md

Guidance for Claude Code when collaborating on this repository.

## Project Snapshot
- **Framework**: Nuxt 3.16 (Vue 3.5, SSR enabled)
- **Source Root**: All application code lives in `src/`
- **Content System**: `@nuxt/content` driving Markdown collections under `src/content/`
- **Styling**: Layered CSS served from `src/public/css/styles.css` (each imported file wraps declarations in `@layer`)
- **Testing**: Vitest via `@nuxt/test-utils`

## Essential Commands
```
npm install             # install dependencies
npm run postinstall     # regenerate .nuxt types (nuxt prepare)
npm run dev             # start HMR dev server (Nuxt chooses a free port)
npm run build           # build production bundle into .output/
npm run preview         # serve latest build via node .output/server/index.mjs
npx vitest run --coverage   # run test suite with coverage (requires @vitest/coverage-v8)
npx eslint src --ext .ts,.vue  # lint application code
```

## Directory Overview
- `src/pages/`: File-based routes; keep orchestration only, delegate UI to components
- `src/layouts/`: Shell layouts that wrap page content
- `src/components/ds/`: Design system components prefixed `ccm`
- `src/components/content/`: Content primitives (CTA signup, prose helpers, callouts)
- `src/composables/`: Composition utilities (`useContentItem`, `useContentStream`, etc.)
- `src/content/`: Markdown sources (`blog/`, `ui-library/`, etc.) defined via `content.config.ts`
- `src/public/`: Static assets + layered CSS (`styles.css` and imported tokens/themes/utils)
- `src/server/`: Nitro API routes (e.g., `api/contact.post.ts`)
- `src/tests/`: Vitest specs mirroring the source tree
- `specs/`: Implementation plans, tasks, research (remains at repo root)
- `.nuxt/`, `.output/`, `dist/`: Generated artefacts kept at root (ignored)

## Configuration Notes
- `src/nuxt.config.ts` sets `rootDir`/`srcDir`, registers global CSS, PostCSS plugins, and component auto-imports.
- PostCSS plugins (`postcss-import`, `postcss-preset-env`) are defined via the `postcss` section in `src/nuxt.config.ts`; there is no standalone `postcss.config.js`.
- `content.config.ts` resolves Markdown collections from `src/content/` using absolute paths.
- ESLint config lives at the repository root (`eslint.config.mjs`) and expects `tsconfig.json` with `baseUrl = "./src"`.

## Styling Layers
- `styles.css` declares `@layer reset, defaults, tokens, themes, components, utils, overrides;`
- Each imported file (e.g., `base/reset.css`, `tokens/*.css`, `themes/default/*.css`, utilities) wraps its contents in the appropriate `@layer` block.
- When adding new CSS modules, ensure they declare the target layer to maintain cascade ordering.

## Content Workflow
- Collections (`blog`, `casestudies`, `services`, `uilibrary`) are defined in `content.config.ts` with schemas enforced via Zod.
- Markdown files reside in `src/content/<collection>/` and provide frontmatter for UI metadata (title, brow, published flag, etc.).
- Use `queryCollection('<name>')` in pages/composables to fetch filtered content.

## Testing Discipline
- Keep specs under `src/tests/` mirroring the source path (e.g., `src/tests/config/srcDir.spec.ts`).
- Coverage uses the V8 provider; remember to add specs when updating composables or runtime logic.
- When adding new directories, ensure vitest configuration (if introduced) resolves the correct root (`src/`).

## Checklist for Changes
1. Update or create relevant specs in `src/tests/` before implementing significant logic.
2. Run `npx vitest run --coverage` and `npx eslint src --ext .ts,.vue`.
3. For migrations touching configuration or content, run `npm run build` followed by `npm run preview` to confirm production behaviour.
4. Document changes or follow-up actions in `/specs/001-process-spec-drafts/tasks.md` when expanding the feature scope.

Refer to `/specs/001-process-spec-drafts/quickstart.md` for onboarding details and rollback instructions.
