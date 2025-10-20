# Feature Specification: Design Token System Consolidation

**Feature Branch**: `feature/design-token-consolidation`
**Created**: 2025-10-20
**Status**: Draft
**Input**: Internal audit of design-token setup (Codex IDE request)

---

## Problem Statement
- Token cascade mixes legacy `--*-color` variables with newer `--color-*` primitives, leaving utilities unresolved and styles brittle (e.g., `src/public/css/utils/color-utils-color.css:1-120`).
- Generated tint/shade maps depend on undefined primitives (`src/public/css/tokens/primitive-colors-shades-and-tints.css:98-344`), causing invalid computed values and blocking theme work.
- Semantic token layers (`semantic-colors.css`, `semantic-spacing.css`, `semantic-misc.css`) are either referencing missing primitives or empty, forcing components (e.g., `src/components/ds/ccmButton.vue`) to couple directly to primitives.

## Goals & Success Metrics
- **G1**: Provide a single, self-consistent token surface (primitive → semantic → theme) consumed by utilities and components without undefined variable warnings.
- **G2**: Automate token generation so tint/shade/alpha maps regenerate from source primitives, preventing drift.
- **G3**: Enable theme scoping (light/dark/future brand palettes) by isolating theme overrides behind semantic tokens.

## Non-Goals
- Do not redesign component visuals or introduce a new design language.
- Do not migrate away from CSS custom properties or change PostCSS tooling.

---

## Proposed Changes

### Architecture / Code Layout
- Consolidate token sources under `src/public/css/tokens/`, remove redundant `src/public/css/vars/` files, and update utilities to import semantic tokens.
- Define semantic spacing/misc tokens and refactor DS components (`src/components/ds/*.vue`) to consume them.
- Introduce theme-scoped layers (`[data-theme="brand-a"]`, `[data-theme="brand-b"]`) to support multi-brand designs.
The token system will be structured in three distinct, hierarchical layers, with generated CSS artifacts for each.

1.  **Primitive Tokens (`src/tokens/primitive/*.json`)**
    -   **Purpose**: The raw, context-agnostic values of the design system. They should have no semantic meaning.
    -   **Structure**: Grouped by category (e.g., `color.json`, `space.json`, `font.json`).
    -   **Example**: `blue-500: #3B82F6`, `space-4: 1rem`.
    -   **Output**: `_generated/tokens-primitive.css` containing root-level custom properties like `--color-blue-500`.

2.  **Semantic Tokens (`src/tokens/semantic/*.json`)**
    -   **Purpose**: To give context-specific names to primitive values. Components and utilities should **only** consume semantic tokens.
    -   **Structure**: Grouped by domain (e.g., `color.json`, `border.json`, `typography.json`).
    -   **Example**: `color-background-primary: "{color.base.white.value}"`, `border-radius-interactive: "{space.2.value}"`.
    -   **Output**: `_generated/tokens-semantic.css` containing root-level custom properties like `--color-background-primary`.

3.  **Theme Tokens (`src/tokens/theme/*.json`)**
    -   **Purpose**: To support multi-brand designs by mapping semantic tokens to brand-specific primitive values. Each theme represents a unique brand identity (e.g., a client's color palette).
    -   **Structure**: One file per theme (e.g., `brand-a.json`, `client-b.json`).
    -   **Example**: In `brand-a.json`, `color-interactive-primary: "{color.brand.green-500.value}"` might override a default blue.
    -   **Output**: `_generated/theme-brand-a.css` containing rules scoped to a theme selector (e.g., `[data-theme="brand-a"]`) that override semantic tokens.

### Tooling & Configuration
- Add a lightweight generator script (Node/Style Dictionary) to produce tint/shade/alpha artifacts from a canonical JSON/HCL source checked into `src/public/css/tokens/_generated/`.
- Update `package.json` scripts to include `npm run tokens:build`/`tokens:watch` and ensure `npm run build` depends on fresh token output.

### Telemetry & Observability
- No new telemetry required; token pipeline will log to console during build.

### Security & Compliance
- No new secrets or external services introduced; ensure remote font URLs remain unchanged.

### Docs & Developer Experience
- Document token structure and generation workflow in `src/content/ui-library/` plus `README.md` developer section.
- Provide a mapping table (primitive → semantic → usage) for component authors.

---

## Implementation Plan
1. Create canonical token source (e.g., `tokens.config.json`) and generator script producing primitives/semantic/theme CSS; replace manual files.
2. Refactor utilities/components to consume semantic tokens; delete legacy `src/public/css/vars/*.css`.
3. Add theme scopes and update documentation/tests; run `npm run build` and lint to verify no undefined variables.
1.  **Setup & Generation**:
    -   Choose token generator tool (e.g., Style Dictionary).
    -   Define the canonical token source file(s) (e.g., `src/tokens/primitive.json`, `src/tokens/semantic.json`).
    -   Write the generator script to output primitive, semantic, and theme CSS files to `src/public/css/tokens/_generated/`.
    -   Integrate the script into `package.json` as `tokens:build` and `tokens:watch`.
2.  **Integration & Refactoring**:
    -   Update `nuxt.config.ts` (or equivalent) to import the newly generated token files.
    -   Systematically refactor all `.vue` components and `.css` utility files to use semantic tokens (e.g., `--color-text-primary`) instead of primitives or legacy variables.
    -   Delete legacy token files from `src/public/css/vars/` and `src/public/css/tokens/` once all references are removed.
3.  **Theming & Validation**:
    -   Implement theme-switching logic using brand-specific selectors (e.g., `[data-theme="brand-a"]`, `[data-theme="brand-b"]`) in the generated theme CSS. The default theme will not require a selector.
    -   Update documentation in `src/content/ui-library/` and the root `README.md`.
    -   Run a full build (`npm run build`) and linters to ensure no undefined variables remain.

## Validation Plan
- Run `npm run tokens:build`, `npm run build`, and `npx eslint . --ext .ts,.js,.vue`.
- Add a Vitest smoke test or static analysis to assert key CSS custom properties exist.
- Add a Vitest test (`test/tokens.spec.ts`) to parse the generated CSS and assert that key semantic tokens (e.g., `--color-background-default`) are defined and not `initial` or `undefined`.
- Manually verify theme switching between different brands (e.g., default vs. brand-a) in `npm run dev`.

## Risks & Mitigations
- **Risk**: Components might rely on legacy token names.  
  **Mitigation**: Grep for `--*-color` usage before removal; provide migration map.
- **Risk**: Generated CSS could balloon bundle size.  
  **Mitigation**: Scope generator to only needed tint/shade steps; tree-shake unused layers.

## Dependencies & Coordination
- Align with design stakeholders on canonical palette and spacing scales.
- Coordinate with docs/content owners for updated UI-library pages.

## Open Questions
- Should theme tokens support per-component overrides or only global scope? **Recommendation**: Start with global scope to maintain consistency. Component-level overrides can be added later if a strong use case emerges.
- Which generator tool (Style Dictionary vs. custom script) best fits repository constraints?

## Appendix (Optional)
- Reference audit notes (`_process/spec-drafts/component-documentation.md`, `src/content/ui-library/components/` entries) for current component usage.

---

> **Authoring Notes**
> - Keep prose tight; avoid filler. Replace bracketed prompts and delete unused sections before sharing.
> - If the work widens beyond a single user story or touches critical ingestion flows, escalate to the full spec checklist before implementation.
> - Store finalized drafts under `_process/spec-drafts/` using kebab-case filenames (e.g., `src-directory-consolidation.md`). Do not overwrite `_process/_spec-draft-template.md`.
