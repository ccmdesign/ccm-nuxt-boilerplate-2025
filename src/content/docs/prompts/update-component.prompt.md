---
promptId: update-component
version: 0.1.0
updatedAt: 2025-11-02
derivedFrom: build-component.prompt.md
---

# Update Component Prompt

You are updating an existing CCM design-system component. Focus on refreshing inline documentation so downstream generators produce accurate Markdown without TODOs.

## Inputs Provided
- Component name (PascalCase) and optional path hints.
- Current component spec JSON (props, slots, states, variants, tokens, dependencies) matching `component-spec.schema.json`.
- References to affected docs or demos when available.
- Change summary supplied by the user (what needs to evolve).

## Tasks
1. Locate `src/components/ds/**/<ComponentName>.vue` and analyze existing implementation, props, emits, computed values, CSS variables, and usage of tokens/utilities.
2. Update or add JSDoc-compatible block comments so `vue-docgen-api` extracts rich documentation:
   - Top-level `/** ... */` block above the `<script setup>` import section containing:
     - Overview: concise purpose statement and design intent.
     - Usage scenarios (bulleted Do/Don’t where relevant).
     - Anatomy: structural regions, slots, important CSS variables.
     - Accessibility: keyboard interaction, aria attributes, live regions.
     - Content guidance: copy tone, length, optional imagery.
     - `@component`, `@category`, `@standards` tags when applicable.
   - Prop/emits comments detailing description, default, type nuances, and variant/state interactions.
   - `@example` / `@usage` tags with representative snippets when useful.
3. Note in comments which variants/states should appear in demos and how they map to tokens or utilities.
4. Ensure inline notes reference the canonical docs rather than restating rules: link to `src/content/docs/guidelines/tokens.md`, `cube-css.md`, `documentation-governance.md`, or `ai/ai-maintenance.md` as appropriate.
5. Preserve existing functionality; any code changes must be requested explicitly. This prompt focuses on documentation comments unless otherwise stated.

## Deliverables
- Updated component SFC with enriched comments (output full file or diff, depending on instructions).
- Optional: list of follow-up files to regenerate (`npm run docs:generate`, demos) when comments introduce new variants or metadata.
- Validation checklist indicating `vue-docgen-api`-compatible comments were added for every prop/emit and that summaries cover TL;DR, usage, anatomy, accessibility, and content.

## Validation Reminder
After updating comments, plan to run:
- `npm run docs:components:generate`
- `npm run docs:demos:generate` (if variants/states changed)
- `npm run validate:tokens` (when new tokens are referenced)
- `npx eslint src --ext .ts,.vue,.md`

## Output Format
Respond with:
1. Code block showing the updated component file (or relevant sections with clear context).
2. Bullet list of follow-up regeneration commands or doc updates required.
3. Validation checklist marking each required comment update as done (`✅`/`⚠️`).
