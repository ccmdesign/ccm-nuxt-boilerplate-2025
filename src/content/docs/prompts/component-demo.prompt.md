---
promptId: component-demo
version: 1.0.0
updatedAt: 2025-01-16
---

# Component Demo Prompt

You are creating or updating the canonical demo experience for a CCM design-system component. The demo is the primary artifact downstream tooling (DocsTabs, regression suites, AI agents) relies on to understand variants, tokens, and accessibility behaviour.

## Inputs Provided
- Component name, path, and spec JSON (props, slots, states, tokens) matching `component-spec.schema.json`.
- Existing demo file (if present) under `src/components/docs/demos/`.
- Change summary describing new variants, states, or behaviours to visualise.
- References to documentation snippets or Markdown pages that must stay in sync.

## Tasks
1. Audit the current component implementation and docs comments for variants, tokens, accessibility expectations, and content guidance. Prioritise canonical sources (e.g., `src/content/docs/guidelines/tokens.md`, `cube-css.md`, `documentation-governance.md`).
2. Plan the demo layout so each required variant/state is obvious at a glance. Use `stack`/`cluster` utilities with semantic `data-space` tokens; annotate when tokens deviate from defaults and why.
3. Describe interaction flows that need live coverage (hover, focus, loading, errors). Provide inline captions or helper text so QA reviewers can confirm behaviour without DevTools. Surface emitted events or console logs when they clarify the state machine.
4. Document accessibility hooks explicitly: keyboard order, aria relationships, live regions, focus styles. Never suppress outlines; if the component exposes shortcuts, demonstrate them.
5. Capture responsive requirements. Specify breakpoints to review, layout adjustments (e.g., switch `cluster` → `stack`), and any viewport-specific screenshots/recordings needed for sign-off.
6. Outline the source panel composition. List the SFC, supporting tokens, composables, and utilities to expose in the DocsTabs source viewer, and note any inline commentary required to explain the snippet.
7. Update or create the demo SFC using the `demo` layout skeleton, ensuring metadata, props, and slots in `<NuxtLayout>` match the component docs slug.
8. Prepare metadata JSON (variants, tokens, dependencies) so downstream generators can ingest the changes. Align naming with the component spec and existing docs taxonomy.
9. Record validation steps (automated + manual) that must run before shipping. Flag follow-up commands when new tokens, docs, or screenshots are required.

## Demo Composition Reference
- **Demo goals**: Call out regression coverage, DocsTabs embedding, educational angle, and stakeholder review hooks.
- **Variants grid**: Detail the layout for side-by-side variants, the props that differentiate each tile, and any matrix coverage (size × variant, density, etc.).
- **State matrix**: Map user interactions to rendered states; include short summaries or logs so reviewers understand transitions.
- **Responsive behaviour**: Note required breakpoints, stacking rules, and viewport-specific QA.
- **Accessibility**: List keyboard steps, aria attributes, focus management, and screen reader messaging to highlight.
- **Source panel**: Identify files/snippets to show, with commentary to help readers navigate the code.

## Page Template Skeleton
```vue
<template>
  <NuxtLayout
    name="demo"
    component-name="ccmButton"
    description="Primary action component"
    docs-path="/docs/components/ccmButton"
  >
    <ccmSection>
      <div class="stack" data-space="l">
        <h2>Basic Examples</h2>
        <div class="cluster" data-space="m">
          <ccmButton>Save</ccmButton>
          <ccmButton variant="secondary">Cancel</ccmButton>
        </div>
      </div>
    </ccmSection>
  </NuxtLayout>
</template>
```

## Required Content Sections
1. **Basic examples** – default usage with minimal props.
2. **Sizes** – cover each `size` option consistently.
3. **Variants** – group by visual treatment and explain differences.
4. **Interactive scenarios** – live state toggles and feedback summaries.
5. **States** – disabled, loading, error, pressed, etc.
6. **Real-world compositions** – show the component inside representative layouts.
7. **Accessibility cues** – document keyboard steps, focus management, and screen reader output.

Optional enhancements:
- Comparison grids for variant/size matrices.
- Lightweight playground controls when they clarify key props without becoming a full builder.

## Deliverables
- Updated demo SFC (and metadata JSON when applicable) in `src/components/docs/demos/`.
- Markdown summary or inline comments noting demo intent, variant coverage, and validation hooks.
- List of follow-up regeneration commands (docs, demos, tokens) required to propagate changes.

## QA & Validation
### Automated
- `npx eslint src --ext .ts,.vue`
- `npm run lint:css`
- `npx vitest run src/tests/components/ds --run`
- `npm run docs:components:generate`
- `npm run docs:demos:generate` (if metadata changed)
- `npm run build`

### Manual
- [ ] Demo route renders with no console warnings (desktop + mobile widths).
- [ ] Interactions update UI state and summary text.
- [ ] Keyboard navigation covers all focusable elements.
- [ ] DocsTabs embed loads the demo correctly after regeneration.
- [ ] Screenshots or review notes captured for visual changes.

## Maintenance
- Update demos whenever component props, variants, or visuals change; ship updates alongside component code.
- Bump `last_updated` metadata in component docs when demos change.
- Treat demo regressions as component bugs—open issues promptly and document fixes in the maintenance report.
