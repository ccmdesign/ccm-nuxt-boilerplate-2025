# Feature Specification: Vue-Docgen Component Documentation System

**Feature Branch**: `002-vue-docgen-docs`
**Created**: 2025-10-28
**Status**: Draft
**Input**: User description: "@_process/spec-drafts/docs-spec/kss-vue-approach.md"
**Constitution Reference**: Align scope with Component-First Pages, Layered Styling Discipline, Content as Source of Truth, Testable Delivery, and Configuration & Observability.

## Clarifications

### Session 2025-10-28

- Q: When a developer navigates to `/docs/[componentName]` but the component file has no JSDoc comments or is missing entirely, what should the documentation page display? → A: Display a friendly message: "Documentation not found. Add JSDoc comments to this component." with a link to documentation guidelines
- Q: When an `@example` block contains invalid Vue template syntax that cannot be compiled, how should the documentation page handle it? → A: Display the example code in a code block with a warning banner: "This example contains syntax errors and cannot be rendered"
- Q: When `vue-docgen-api` fails to parse a component due to syntax errors in the Vue file itself, what should happen? → A: Show partial documentation (props table if available, source code) with a warning banner: "Parsing incomplete due to syntax errors. Some documentation may be missing."
- Q: When should component metadata be parsed and cached? → A: Parse at build time for production, on-demand for development

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Component Developer Documents Inline (Priority: P1)

A developer creates or updates a design system component and documents it entirely within the component file using JSDoc comments. The documentation includes the component description, prop descriptions, and multiple live usage examples—all in a single source file.

**Why this priority**: This is the foundation of the system. Without inline documentation, there's nothing to parse or display. This delivers immediate value by eliminating documentation duplication and keeping docs close to code.

**Independent Test**: Can be fully tested by adding JSDoc comments to one component (e.g., ccmButton) and verifying the component file contains all necessary documentation metadata without requiring any separate markdown files.

**Acceptance Scenarios**:

1. **Given** a new DS component file, **When** the developer adds JSDoc with `@component`, `@category`, `@standards`, and `@example` tags, **Then** the component file contains all documentation needed for rendering
2. **Given** a component with `defineProps`, **When** the developer adds JSDoc comments above each prop, **Then** prop descriptions are available for auto-documentation
3. **Given** multiple usage examples, **When** the developer adds multiple `@example` blocks in JSDoc, **Then** each example is clearly labeled and contains valid Vue template code

---

### User Story 2 - Documentation Consumer Views Live Demos (Priority: P2)

A developer or designer visits the documentation site to learn about a component. They see auto-generated prop tables, live interactive examples that render the actual component, and can view the complete source code—all on a single generic documentation page.

**Why this priority**: This is the primary consumption experience. It validates that the parsing and rendering system works correctly and provides value to documentation consumers.

**Independent Test**: Can be tested by navigating to `/docs/ccmButton` and verifying that: (1) component description displays, (2) examples render as live Vue components, (3) props table auto-generates from defineProps, (4) full source is viewable.

**Acceptance Scenarios**:

1. **Given** a component with JSDoc documentation, **When** a user navigates to `/docs/[componentName]`, **Then** the generic docs page renders with the component's metadata
2. **Given** JSDoc `@example` blocks, **When** the docs page loads, **Then** each example renders as a live, interactive Vue component instance
3. **Given** a component's `defineProps` definition, **When** the props table renders, **Then** all props display with their types, defaults, and JSDoc descriptions
4. **Given** a documented component, **When** the user expands "View Full Source", **Then** the complete component source code displays with syntax highlighting

---

### User Story 3 - System Parses and Caches Component Metadata (Priority: P3)

The system uses `vue-docgen-api` to parse component files, extracting JSDoc comments, prop definitions, and examples into structured metadata that feeds the generic documentation template. Parsing occurs at build time for production deployments (pre-generating static metadata for instant access) and on-demand during development (allowing live updates as components change).

**Why this priority**: This is the technical backbone enabling P1 and P2, but it's lower priority because it provides no direct user-facing value on its own. It should be developed after the documentation format (P1) is established.

**Independent Test**: Can be tested by calling the parser utility with a component name and verifying it returns a structured metadata object containing: displayName, description, props (with types and descriptions), examples (with titles and code), and tags.

**Acceptance Scenarios**:

1. **Given** a component file with JSDoc, **When** `parseComponentDocs(componentName)` is called, **Then** it returns structured metadata including description, props, examples, and tags
2. **Given** a component with custom JSDoc tags (`@component`, `@category`, `@standards`), **When** the parser runs, **Then** these custom tags are extracted and available in the metadata
3. **Given** prop definitions with JSDoc comments, **When** the parser runs, **Then** each prop's type, default, required status, and description are captured in the metadata

---

### Edge Cases

- When a component file doesn't exist or has no JSDoc comments, the documentation page displays a friendly message: "Documentation not found. Add JSDoc comments to this component." with a link to documentation guidelines.
- When an `@example` block contains invalid Vue template syntax, the documentation page displays the example code in a code block with a warning banner: "This example contains syntax errors and cannot be rendered".
- When `vue-docgen-api` fails to parse a component due to syntax errors in the Vue file, the documentation page shows partial documentation (props table if available, source code) with a warning banner: "Parsing incomplete due to syntax errors. Some documentation may be missing."
- How are circular component dependencies handled (e.g., components that reference each other)? **→ Out of scope for v1. See plan.md Known Limitations.**
- How does the system handle components with dynamic prop definitions or runtime-only props? **→ Out of scope for v1. Only static `defineProps` supported. See plan.md Known Limitations.**

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Component documentation MUST live entirely within component files (`src/components/ds/*.vue`) using JSDoc comments, with no separate markdown files required in `src/content/docs/components/`.
- **FR-002**: Parser utility MUST use `vue-docgen-api` to extract metadata from component files, returning structured data including: displayName, description, props (with types, defaults, descriptions), JSDoc tags, and example blocks.
- **FR-002a**: Component metadata parsing MUST occur at build time for production deployments (generating static cached metadata) and on-demand during development (allowing live updates without rebuilding).
- **FR-002b**: When `vue-docgen-api` fails to parse a component due to syntax errors in the Vue file, the system MUST return partial metadata (any successfully extracted information) and flag the parsing failure, allowing the documentation page to show partial documentation with a warning banner stating "Parsing incomplete due to syntax errors. Some documentation may be missing."
- **FR-003**: Documentation pages MUST use a single generic template (`src/pages/docs/[component].vue`) that dynamically renders any component's documentation based on parsed metadata.
- **FR-004**: Example blocks from JSDoc `@example` tags MUST render as live, interactive Vue component instances on the documentation page.
- **FR-004a**: When an `@example` block contains invalid Vue template syntax that cannot be compiled, the documentation page MUST display the example code in a code block with a warning banner stating "This example contains syntax errors and cannot be rendered".
- **FR-005**: Props table MUST auto-generate from `defineProps` definitions, displaying: prop name, type, required status, default value, and JSDoc description.
- **FR-006**: Component source code MUST be viewable on the docs page, syntax-highlighted and collapsed by default under a "View Full Source" expandable section.
- **FR-007**: JSDoc comments MUST support standard tags (`@component`, `@category`, `@standards`, `@example`) and extract them into the metadata structure.
- **FR-008**: Documentation pages MUST be accessible via the route pattern `/docs/[componentName]` where `componentName` matches the component filename without extension.
- **FR-009**: When a component file is missing or has no JSDoc comments, the documentation page MUST display a friendly message stating "Documentation not found. Add JSDoc comments to this component." with a link to documentation guidelines.
- **FR-010**: System MUST include Vitest coverage validating the parser utility correctly extracts metadata from sample component fixtures.
- **FR-011**: Feature MUST pass `npm run build && npm run preview` without introducing bundle size regressions or build errors.

### Key Entities

- **Component Metadata**: Structured representation of a component's documentation, including displayName, description, props array (name, type, default, required, description), examples array (title, code), and custom tags (component, category, standards).
- **Example Block**: A single usage example from JSDoc, containing a title and Vue template code that can be compiled and rendered as a live component instance.
- **Props Definition**: Auto-extracted from `defineProps`, containing for each prop: name, type (String, Number, Boolean, etc.), default value, required status, and JSDoc description.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Component developers can document a component entirely within its `.vue` file without creating or updating any markdown files in `src/content/docs/components/`.
- **SC-002**: Documentation consumers can view live, interactive examples of every documented component on a single generic documentation page accessible via `/docs/[componentName]`.
- **SC-003**: Props tables auto-generate from component source code with 100% accuracy (all props from `defineProps` appear with correct types and descriptions).
- **SC-004**: System supports all design system components in `src/components/ds/` (currently ccmButton, ccmCard, and others) using the same generic template without per-component customization.
- **SC-005**: `npm run build` completes without regressions, parses all component metadata successfully, and bundle size increase is under 50 kB gzipped compared to baseline (excluding `vue-docgen-api` as it runs only at build time for production).
- **SC-006**: In development mode, documentation updates reflect component changes without requiring a full rebuild (on-demand parsing completes within 2 seconds per component).
- **SC-007**: `npx vitest run --coverage` reports ≥ 80% coverage for the parser utility and documentation page logic.

## Assumptions

- Developers are familiar with JSDoc syntax and Vue 3 composition API patterns.
- All design system components follow the established component standards (see `src/content/docs/guidelines/component-standards.md`).
- `vue-docgen-api` is compatible with Vue 3.5 and Nuxt 3.16 (to be validated during implementation).
- Example blocks contain valid Vue template syntax that can be dynamically compiled and rendered.
- Components do not have complex circular dependencies that would prevent parsing.
- Documentation pages are primarily for internal development team use (not public-facing documentation requiring SEO optimization).
- On-demand parsing in development is acceptable with latency up to 2 seconds per component (allows live updates without rebuild).
- Production builds can afford the time to pre-parse all components (build-time parsing adds negligible overhead to existing build process).

## Dependencies

- Installation of `vue-docgen-api` package (core parsing engine for extracting JSDoc and component metadata).
- Installation of `nuxt-component-meta` package (Nuxt module providing build hooks and caching integration).
- Existing component standards and file structure in `src/components/ds/`.
- PostCSS and CUBE CSS infrastructure for styling documentation pages.
- Nuxt 3 file-based routing for `/docs/[component].vue` dynamic route.

## Out of Scope

- Migration of existing markdown documentation files (this spec focuses on the new system; migration is a separate effort).
- Support for documenting components outside `src/components/ds/` (e.g., content components, layout components).
- Multi-file examples or complex demo applications (only inline single-file examples).
- Syntax validation or linting of `@example` block content.
- Auto-detection of component categories from directory structure (categories must be manually specified via `@category` tag).
- Public-facing documentation site with SEO, search, or navigation features.
- Version history or changelog tracking for component documentation.
