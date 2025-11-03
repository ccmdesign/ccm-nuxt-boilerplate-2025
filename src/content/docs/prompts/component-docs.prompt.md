---
promptId: component-docs
version: 1.0.0
updatedAt: 2025-01-16
---

# Component Documentation Prompt

You are generating canonical component documentation consumed by DocsTabs, design partners, and AI agents. Produce authoritative markdown that mirrors the component spec, demo coverage, and accessibility requirements.

## Inputs Provided
- Component source SFC under `src/components/ds/**/<Component>.vue` plus supporting composables/utilities.
- Component spec JSON (`src/public/component-docs/<component>.json`) conforming to `component-docs.schema.json`.
- Existing documentation (if any) and change summary highlighting new props, variants, or behaviours.
- Links to related demos or guideline pages that must remain in sync.

## Tasks
1. Review the component implementation, spec JSON, and demo coverage to capture purpose, variants, tokens, accessibility, and content patterns. Cite canonical references (`src/content/docs/guidelines/tokens.md`, `cube-css.md`, `documentation-governance.md`, `ai/ai-maintenance.md`) instead of duplicating rules.
2. Draft documentation sections in the order below, keeping overview copy concise (≤2 sentences) and aligning voice with design system standards.
3. For each section, call out semantic tokens, utilities, and dependencies so downstream automation can generate accurate matrices.
4. Encode props, slots, and events into markdown tables with columns `Name | Type | Default | Description | Required`. Use footnotes or inline links when behaviour depends on shared utilities or tokens.
5. Ensure accessibility details map to actual implementation (roles, aria attributes, keyboard flows, live regions) and reference relevant WCAG criteria when applicable.
6. Capture content guidance (tone, length, localisation) plus imagery/iconography expectations anchored in governance docs.
7. Document implementation notes with file references (components, composables, tests, demos) and mention metadata or registry hooks that automation relies on.
8. Provide cross-links to related components, patterns, migration guides, and demos to aid navigation and maintenance.
9. Compile a validation checklist summarising automated commands and manual QA required before publishing. Flag follow-up regeneration scripts when docs or demos change.

## Required Sections
1. **Overview** – Two-sentence TL;DR covering purpose, design role, and demo availability.
2. **When to use** – 3–5 bullets for ideal scenarios plus at least one “Do not use” call-out referencing an alternative component.
3. **Anatomy** – Structural breakdown, DOM roles, slots, CSS variables, and referenced tokens/utilities.
4. **Variants** – Intent and visual distinctions for each variant, noting token/utility dependencies.
5. **States** – Interactive states with behavioural notes, aria messaging, and announcements.
6. **Props, Slots & Events** – Markdown tables capturing API surface with defaults and requirements.
7. **Accessibility** – Keyboard paths, aria guidance, live regions, WCAG considerations.
8. **Content guidance** – Tone, microcopy length, localisation, icon/media usage rules.
9. **Implementation notes** – Key file references, shared utilities, tests, demos, metadata integration.
10. **Cross-links** – Related components, guidelines, migration or maintenance docs.
11. **Validation checklist** – Automated commands + manual QA steps tailored to the component.

## Deliverables
- Updated markdown file in `src/content/docs/components/<component>.md` (or equivalent) following section order above.
- Updated metadata JSON or registry entries when documentation affects automation (e.g., new variants, tokens).
- List of follow-up commands (docs generation, linting, tests) required to validate the update.

## Validation Checklist
- `npx eslint src --ext .ts,.vue,.md`
- `npm run lint:css`
- `npm run typecheck`
- `npx vitest run src/tests/components/ds --run`
- `npm run docs:components:generate`
- `npm run docs:demos:generate` (if demo references changed)
- Manual QA of the component docs route and DocsTabs embed.

## Maintenance Notes
- Update documentation whenever props, variants, tokens, accessibility hooks, or demos evolve; bump `last_updated` metadata accordingly.
- Log migrations or deprecations in `src/content/docs/prompts/migration-map.md` and align with design system registry updates.
- Coordinate with demo authors so documentation, demos, specs, and prompts stay synchronised; raise issues for regressions discovered via DocsTabs or visual diff workflows.
