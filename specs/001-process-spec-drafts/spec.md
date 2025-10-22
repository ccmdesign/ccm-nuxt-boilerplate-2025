# Feature Specification: CUBE CSS Implementation Roadmap

**Feature Branch**: `001-process-spec-drafts`  
**Created**: 2025-10-21  
**Status**: Draft  
**Input**: User description: "I want to evaluate what we have right now and see how far we are from a full implementation of kubecss. I'm pasting the link here and you should check the documentation for kubecss, and see what we need to do to implement that. 

I want to have a full-on kubecss implementation on this boilerplate."  
**Constitution Reference**: Align scope with Component-First Pages, Layered Styling Discipline, Content as Source of Truth, Testable Delivery, and Configuration & Observability.

## Clarifications

### Session 2025-10-21
- Q: We need to decide how to handle the Tailwind dependency from the Set Studio boilerplate. Which approach should this spec assume? → A: Keep Tailwind in the toolchain to generate utilities/custom properties just like the boilerplate
- Q: How should we incorporate the upstream `css-utils` scripts (e.g., `clamp-generator`, `tokens-to-tailwind`) into this migration? → A: Integrate both scripts into our build to auto-generate CSS variables and Tailwind config on every run
- Q: How should we treat the upstream Set Studio design-token JSON relative to our existing token files? → A: Replace our current tokens entirely with the upstream JSON as the single source of truth
- Q: What level of accessibility validation should this migration guarantee for the refactored components? → A: Manual WCAG 2.1 AA review for key pages plus spot automated checks
- Q: Which major area must remain out of scope for this CUBE CSS migration? → A: Content authoring workflows and Markdown schema updates stay out of scope; other changes allowed
- Q: Do any security or privacy changes accompany this CUBE CSS effort? → A: No security-impacting changes; existing auth/logging remain untouched
- Q: Should we add any observability or monitoring to detect regressions from this CUBE CSS migration? → A: Rely on existing build/test outputs; no new observability
- Q: Who is the primary persona responsible for maintaining the CUBE CSS layer once this migration lands? → A: Feature squads’ front-end developers on rotation
- Q: Are there any compliance or regulatory standards this CUBE CSS migration must explicitly account for? → A: No additional compliance constraints beyond existing project policies

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Adopt Set Studio CUBE baseline (Priority: P1)

A design system maintainer replaces the ad-hoc layer stack with the Set Studio CUBE boilerplate structure so our Nuxt build mirrors the reference implementation from `Set-Creative-Studio/cube-boilerplate`.

**Why this priority**: The upstream boilerplate codifies the canonical layer contract—without matching it, downstream migration work cannot align with CUBE CSS guidance at <https://cube.fyi>.  
**Independent Test**: Port `src/public/css/styles.css` (or successor) to ingest the upstream `global.css` contract, run `npm run dev`, and verify the generated CSS reproduces Composition, Utility, Block, and Exception layers with token variables intact.

**Acceptance Scenarios**:

1. **Given** our current cascade (`@layer reset, defaults, tokens, themes, components, utils, overrides`), **When** we port the upstream `global.css` ordering (`_process/support/cube-boilerplate-main/src/css/global.css` → `global/reset.css`, `global/variables.css`, `@import-glob` blocks/compositions/utilities), **Then** the Nuxt build outputs the four canonical CUBE layers in order with no regression to base typography or spacing tokens.
2. **Given** the Nuxt PostCSS pipeline, **When** we add support for `@import-glob` (or an equivalent bundling step) to mirror the boilerplate’s glob imports, **Then** `npm run build` succeeds without manual bundler tweaks and avoids duplicate CSS injection.

---

### User Story 2 - Port compositions, utilities, and tokens (Priority: P2)

A feature squad front-end developer on rotation migrates the Set Studio composition helpers (`cluster`, `switcher`, etc.), utilities, and design tokens so Vue components can rely on the same primitives documented on cube.fyi without bloating scoped styles.

**Why this priority**: The upstream boilerplate provides a vetted library of helpers aligned with the methodology; reusing them accelerates adoption and guarantees parity with official documentation.  
**Independent Test**: Import the upstream `src/css/compositions/*.css`, `src/css/utilities/*.css`, and token files into our `src/public/css/` hierarchy, then render sample layouts in Storybook or `/demo` routes to confirm identical behavior.

**Acceptance Scenarios**:

1. **Given** the upstream cluster/flow/grid/repel/sidebar/switcher/wrapper compositions in `_process/support/cube-boilerplate-main/src/css/compositions`, **When** they are ported into our `composition` layer and referenced in documentation, **Then** existing pages can replace bespoke layout CSS with those helpers without changing markup semantics.
2. **Given** the upstream utilities (e.g., spacing, typography, state) in `_process/support/cube-boilerplate-main/src/css/utilities`, **When** Vitest component tests run, **Then** they confirm utilities resolve the correct design tokens (color, spacing, typography) defined under `src/public/css/tokens` or their migrated equivalents.
3. **Given** the upstream JSON design tokens (`_process/support/cube-boilerplate-main/src/design-tokens/*.json`), **When** we reconcile them with our tokens, **Then** there is a documented mapping that proves parity or explains intentional deviations.

---

### User Story 3 - Refactor Vue blocks & exceptions with documented playbook (Priority: P3)

A Nuxt contributor refactors representative Vue components (e.g., hero, navigation, cards) into Block styles and documents how to handle sanctioned Exceptions following the guidance at <https://cube.fyi/block> and <https://cube.fyi/exception>.

**Why this priority**: Demonstrating Block/Exception patterns in real components plus documentation creates a repeatable playbook for future work.  
**Independent Test**: Update component styles to rely on shared Block CSS, add an example exception file mirroring the boilerplate, and publish a contributor guide so a new teammate can follow the process without prior CUBE experience.

**Acceptance Scenarios**:

1. **Given** refactored Vue components that now rely on shared Block CSS sourced from `_process/support/cube-boilerplate-main/src/css/blocks`, **When** automated tests and visual reviews run, **Then** they show Block modifiers (attributes, variant classes) replacing scoped CSS while any one-off overrides live in the Exception layer with justification.
2. **Given** documentation derived from cube.fyi principles and annotated with references to `_process/support/cube-boilerplate-main`, **When** a new contributor reads the guide, **Then** they can explain the purpose of each layer, know where to add new CSS, and understand how to request an Exception review.

---

### Edge Cases

- How do we load fallbacks when third-party components (e.g., `vue-carousel` or Tailwind utility layers from the upstream boilerplate) inject non-layered CSS that collides with the Block layer?
- What happens if a component requires a one-off exception (e.g., marketing landing override) — is there a documented Exception layer contract to contain it and a review workflow?
- How is the UX preserved when content-driven layouts (`@nuxt/content` Markdown) lack explicit Block wrappers and default to Composition utilities alone?
- How do we ensure the retained Tailwind toolchain mirrors upstream config, generates required custom properties, and avoids leaking unused utility classes into the final Nuxt bundle?
- How do we keep `_process/support/cube-boilerplate-main` in sync with upstream updates and document divergence when we intentionally deviate?
- How do we schedule updates for the integrated `css-utils` scripts to keep generated CSS variables and Tailwind config in sync with upstream token changes?
- If upstream `cube-boilerplate` releases new versions, when should we pull them into `_process/support` given we only update on-demand today?
- Content authoring workflows and Markdown schema changes remain out of scope; how do we guard against accidental edits to those areas during the migration?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Port the upstream `src/css/global.css` contract from `_process/support/cube-boilerplate-main` into our Nuxt pipeline so the canonical CUBE layer order (`composition`, `utilities`, `blocks`, `exceptions`) replaces the existing layered stack, documenting any deviations.
- **FR-002**: Replace our existing design token source of truth with `_process/support/cube-boilerplate-main/src/design-tokens/*.json`, regenerating derived CSS variables, fonts, and related assets directly from the upstream JSON.
- **FR-003**: Extract layout primitives (`cluster`, `switcher`, `sidebar`, `wrapper`, `grid`, `flow`, `repel`) into a Composition bundle (e.g., `src/public/css/composition/*.css`) and retire redundant rules currently defined in `base/everylayout.css`, crediting the upstream files as the source of truth.
- **FR-004**: Introduce a Blocks directory that maps Vue components to externalized Block CSS (e.g., `block-hero.css` for `ccmHero.vue`), using the naming and modifier patterns described at <https://cube.fyi/block> and sourcing initial implementations from `_process/support/cube-boilerplate-main/src/css/blocks`.
- **FR-005**: Provide a Utilities inventory that includes ported helpers from `_process/support/cube-boilerplate-main/src/css/utilities`, enforce via lint/tests that only documented utilities reach production, and expose them through content documentation.
- **FR-006**: Define an Exceptions policy and implementation (e.g., `src/public/css/exceptions/*.css`) inspired by <https://cube.fyi/exception> with a checklist for approval before shipping overrides and references to any upstream examples.
- **FR-007**: Update Nuxt/PostCSS configuration to support glob imports (e.g., `postcss-import-ext-glob` or Vite globbing) required by the upstream `@import-glob` statements, and ensure tree-shaking keeps bundle size within limits.
- **FR-008**: Integrate `_process/support/cube-boilerplate-main/src/css-utils/clamp-generator.js` and `tokens-to-tailwind.js` into our build pipeline so design tokens automatically emit CSS custom properties and Tailwind configuration on every run.
- **FR-009**: Update Vitest tests and/or snapshot checks so at least one component proves Block + Composition + Utility usage (e.g., verifying `ccm-hero` renders `composition-cluster` plus Block modifiers).
- **FR-010**: Provide contributor documentation (README section or design system notes) summarizing the core principles from cube.fyi, the mapping between upstream folders and our Nuxt directories, and how to extend each layer using `_process/support/cube-boilerplate-main` as the reference bundle.
- **FR-011**: Keep Tailwind in the toolchain to generate custom properties and sanctioned utilities exactly as in the upstream boilerplate, ensuring Nuxt bundling strips unused classes while preserving token exports.
- **FR-012**: Treat `_process/support/cube-boilerplate-main` as an on-demand reference; only pull upstream updates when a specific feature requires them, documenting any delta notes when syncs occur.

### Out of Scope

- Content authoring workflows, Markdown schema design, and other `_process/spec-drafts` authoring aids remain unchanged by this migration; any updates to those systems require a separate initiative.
- Security, authentication, authorization, and privacy controls remain as-is; the CUBE CSS migration must not modify existing headers, cookies, or logging pipelines.

### Key Entities *(include if feature involves data)*

- **CubeLayer**: Represents one of the four cascade layers (Composition, Utility, Block, Exception) with defined purpose, owners, and import order.
- **DesignToken**: Encapsulates semantic values (color, spacing, typography) consumed by utilities and blocks; must remain source of truth under `src/public/css/tokens` with traceability to `_process/support/cube-boilerplate-main/src/design-tokens`.
- **BlockComponent**: Vue component styled via the Block layer, exposing modifiers through attributes/classes and relying on Composition utilities for layout.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `npm run build` outputs a single CSS bundle whose cascade layers list `composition`, `utilities`, `blocks`, `exceptions` in the same order as `Set-Creative-Studio/cube-boilerplate`, confirmed via DevTools coverage.
- **SC-002**: Vitest suite includes at least one test asserting Block + Utility usage and overall CSS coverage maintains ≥80% for updated components.
- **SC-003**: Component authors can build a new sample page relying only on documented Composition/Utility helpers and Block styles, evidenced by a demo page or Storybook-style entry captured in docs.
- **SC-004**: Documentation updates publish the CUBE CSS contribution checklist, cite cube.fyi principles, reference `_process/support/cube-boilerplate-main` file locations, and peer review confirms no regressions in core layouts compared to the pre-migration baseline.
- **SC-005**: Manual WCAG 2.1 AA reviews cover the key pages touched by CUBE CSS migrations, and automated tools (axe/pa11y) spot-check components to ensure no new accessibility regressions.
- **SC-006**: No additional observability or monitoring is introduced; existing build/test signals remain the definitive guardrails for detecting regressions.
