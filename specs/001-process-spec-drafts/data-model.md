# Phase 1 Data Model — Directory & Configuration Topology

## 1. Target Directory Schema

```
repo/
├── src/                        # New Nuxt application root (configured via nuxt.config.ts srcDir)
│   ├── components/             # Auto-imported Vue components (`ccm*`)
│   ├── composables/            # Composition API utilities & Pinia stores
│   ├── content/                # Markdown/JSON content (Nuxt Content)
│   ├── layouts/                # App-wide layout shells
│   ├── pages/                  # File-based routes (minimal orchestration only)
│   ├── plugins/                # Nuxt/Pinia plugins
│   ├── public/                 # Static assets served by Vercel/Netlify
│   ├── server/                 # API routes & middleware
│   ├── tests/                  # Vitest specs mirroring source structure
│   ├── utils/                  # Shared TS helpers
│   ├── nuxt.config.ts          # (moved) Exports configuration with `srcDir`
│   ├── content.config.ts       # (moved) Configuration for @nuxt/content
│   └── postcss.config.js       # (moved) Styling pipeline configuration
├── package.json                # Remains at repo root
├── package-lock.json           # Remains at repo root
├── .env                        # Remains at repo root (example only)
├── .nuxt/                      # Generated, remains at repo root
├── .output/                    # Generated, remains at repo root
├── dist/                       # Generated, remains at repo root
├── specs/                      # Governance and planning artifacts (stays at root)
└── (other docs & tooling)      # `_process/`, `.specify/`, `.claude/`, `.codex/`, `.cursor/`, `.gemini/`, AGENTS.md, CLAUDE.md, README.md
```

## 2. Configuration Relationships

| Artifact | Source Location | Consumes | Produces / Effects | Notes |
|----------|-----------------|----------|--------------------|-------|
| `src/nuxt.config.ts` | `src/` | Nuxt CLI, build, dev server | Defines `srcDir`, component auto-import, CSS pipeline | Update `srcDir: 'src'`, adjust `css` entries to `~/public/css/styles.css`. |
| `src/content.config.ts` | `src/` | @nuxt/content module | Configures content source directories | Ensure relative imports still resolve when file sits inside `src/`. |
| `src/postcss.config.js` | `src/` | Vite/PostCSS | Applies layered CSS pipeline | Needs export path update if referencing relative files. |
| `tsconfig.json` | repo root | TypeScript, IDEs | Extends `.nuxt/tsconfig.json` | Ensure `.nuxt` path unchanged; consider adding `compilerOptions.baseUrl: "./src"` and `paths`. |
| `eslint.config.mjs` | repo root | ESLint | Provides lint rules | Confirm relative references to `./.nuxt` remain valid; may need `languageOptions.parserOptions.tsconfigRootDir`. |
| `vitest.config.*` | (none yet) | Vitest | Test runner config | If we adopt explicit config, ensure root configured to `src`. If using Nuxt test utils, pass `rootDir`. |

## 3. Optional Directory Decision Matrix (Phase 1 Output)

| Directory / File | Target Location | Rationale | Follow-up Actions |
|------------------|-----------------|-----------|-------------------|
| `.nuxt/` | Repo root | Required for tsconfig extension & tooling caches | Document cleanup commands in quickstart. |
| `.output/` | Repo root | Nuxt deploy output (Nitro) expects root-level | Ensure `.gitignore` still covers new path. |
| `dist/` | Repo root | `nuxt generate` output; default location | Document per-environment publish steps. |
| `node_modules/` | Repo root | Package managers expect root-level | No change. |
| `.gitattributes`, `.gitignore` | Repo root | Repo-wide behaviour | No change; update ignore patterns referencing new structure. |
| `.env` | Repo root (ignored) | Environment variable loading via Nitro/nuxt | Provide `.env.example` guidance if needed. |
| `specs/` | Repo root | Clarification mandates governance files stay at root | Not part of migration. |

## 4. Dependency Graph (High-Level)

```
Nuxt CLI (dev/build/test)
 ├─ consumes package.json scripts (root)
 ├─ loads tsconfig.json (root) → extends .nuxt/tsconfig.json (root)
 ├─ loads src/nuxt.config.ts
 │    ├─ references src/components/, src/composables/, src/public/
 │    └─ configures @nuxt/content (src/content)
 ├─ loads src/content.config.ts → reads src/content/**
 ├─ loads src/postcss.config.js → reads src/public/css/**
 └─ test runner (Vitest) → auto-imports from src/tests/** + Nuxt layers
```

## 5. Migration Sequence (Summary)

1. Create `src/` and move required directories & config files.
2. Update `nuxt.config.ts` with `srcDir: 'src'` (and `rootDir` if needed), adjust CSS paths, component directories, and Nitro server directory references.
3. Update TypeScript, ESLint, and Vitest configs to respect `src/` base.
4. Update documentation (README, AGENTS.md, CLAUDE.md) to describe new layout and highlight root-retained directories.
5. Validate build/dev/test commands locally; run static asset checks on Vercel & Netlify.
6. Provide rollback notes and update decision matrix for optional directories.

## 6. Acceptance Traceability

- **FR-001 → Sections 1 & 5**: Layout diagram plus migration sequence cover relocation requirement.
- **FR-002 → Sections 2 & 5**: Configuration mapping enumerates all updates.
- **FR-005 → Section 3**: Decision matrix satisfies optional directory documentation.
- **SC-003/004 → Sections 4 & 5**: Graph + sequence feed into validation steps recorded in tasks.
