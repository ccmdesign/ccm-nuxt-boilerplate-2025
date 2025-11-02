# Nuxt Content Authoring Guide

Authoritative instructions for creating and maintaining documentation inside `${PATH_DOCS_COMPONENT_OVERVIEWS}` and `${PATH_DOCS_GUIDELINES}`. All examples assume the files live under `src/content`, not the legacy `content` root. When in doubt, rely on the source files in `src/content/**` and the path tokens defined in `${PATH_AI_ROOT}/ai-guidelines-readme.md`.

---

## 1. Scope & Document Types

| Location | Purpose | Notes |
| --- | --- | --- |
| `${PATH_DOCS_COMPONENT_OVERVIEWS}` | One page per DS component, rendered via `<DocsTabs>` with demo/code/usage tabs. | Mirrors shipping components in `${PATH_DS_COMPONENTS}`. No stub pages allowed. |
| `${PATH_DOCS_GUIDELINES}` | Human-facing standards and playbooks (system overview, tokens, utilities, etc.). | Keep pages modular; one major topic per file. |
| `${PATH_DOCS_TOKENS}` & `${PATH_DOCS_UTILITIES}` | Domain-specific references for design tokens and layout utilities. | Link out from component docs rather than duplicating content. |

Always reference these directories using the path tokens; never hard-code `src/content/...` inside the prose.

---

## 2. Component Overview Template

Every entry in `${PATH_DOCS_COMPONENT_OVERVIEWS}` must:

1. Use `layout: default` (or the agreed docs layout) with no custom wrappers.
2. Include frontmatter describing the component. Mandatory keys:

```yaml
---
title: CCM Breadcrumb
componentId: ccmBreadcrumb
version: 2025.11.0
status:
  implementation: shipped
  docs: draft
  demo: shipped
demoPath: ${PATH_DS_DEMOS}/ccm-breadcrumb-demo
docsJson: ${PATH_COMPONENT_DOCS_OUTPUT}/ccm-breadcrumb.json
---
```

3. Render `<DocsTabs>` (or the successor component) in the Markdown body:

```markdown
<DocsTabs
  :component-id="frontmatter.componentId"
  :demo-path="frontmatter.demoPath"
  :docs-json="frontmatter.docsJson"
/>
```

4. Provide optional narrative sections (Overview, Usage, Variants, Accessibility, Changelog) **below** the tabs component. Use level-2 headings (##) for consistency. Keep content declarative and defer API details to the generated JSON.

5. Update `version` and `status` whenever implementation or docs meaningfully change. The changelog section must capture additions/removals in bullet form.

---

## 3. Authoring Workflow

1. **Plan**
   - Confirm the component exists (or will exist) in `${PATH_DS_COMPONENTS}`.
   - Gather generated metadata by running `node ${PATH_SCRIPTS_DOCS}/generate-component-docs.ts` after code changes.
   - Identify the demo path in `${PATH_DS_DEMOS}` (must follow `ccm-<name>-demo.vue`).

2. **Draft**
   - Create or update the Markdown file in `${PATH_DOCS_COMPONENT_OVERVIEWS}` using the frontmatter schema above.
   - Add concise body sections referencing tokens/utilities by their path tokens (for example, “Uses `${PATH_DOCS_TOKENS}/guide.md` color semantics”).

3. **Validate**
   - Run Nuxt in dev mode and load `/docs/components/<component>` to verify tabs render and the embedded demo works.
   - Follow `${PATH_AI_ROOT}/validation.md` for linting and link checks.

4. **Publish**
   - Update any index or navigation data (e.g., docs listing, component status page) when required.
   - Record version/commentary changes in the page’s Changelog section.

---

## 4. Tabs & Demo Integration

- Demos are imported directly; they must not rely on `definePageMeta` side effects. If the existing demo does, refactor to guard the call or extract an embeddable component.
- Match the `componentId` to the SFC file name without extension (`src/components/ds/**/ccmSomething.vue`).
- `docsJson` must target the JSON produced by `${PATH_UTILS_PARSE_COMPONENT_DOCS}` via the generation script; ensure the file exists before committing.
- If a component lacks a demo or JSON, block the merge and coordinate with component owners—empty tabs are not allowed.

---

## 5. Linking & Referencing Rules

- Always reference other docs using the `${PATH_*}` tokens. Example: “See `${PATH_DOCS_GUIDELINES}/component-standards.md` for the definitive standards list.”
- For intra-page anchors, use Markdown heading links (`[See Slots](#slots)`).
- Do not embed absolute URLs to local assets; leverage Nuxt Content’s asset handling if media is required.
- When referencing code, prefer short inline snippets or fenced blocks with minimal context. Long excerpts should point to the source file path instead.

---

## 6. QA & Validation Checklist

- `npm run lint` (Markdown lint hooks) and `npm run typecheck` (ensures frontmatter schemas stay valid).
- `node ${PATH_SCRIPTS_DOCS}/generate-component-docs.ts` to refresh usage data prior to review.
- Manual verification: load the Markdown page via `/docs/components/<slug>` and confirm:
  - Tabs render without console warnings.
  - Demo interactions match the standalone `/docs/demos/<slug>` behavior.
  - Links to standards/tokens resolve.
- Update the docs status matrix (e.g., `${PATH_DOCS_GUIDELINES}/general-documentation-blueprint.md` or dedicated index) if completion state changes.

Any failures should be documented in the PR or the `_process/docs-pipeline-evaluation.md` audit before proceeding.

---

## 7. Migration & Cleanup Notes

- Legacy `.ai/` content should be sunset only after its replacement page in `${PATH_DOCS_GUIDELINES}` or `${PATH_DOCS_COMPONENT_OVERVIEWS}` ships. Add a stub notice linking to the new location during transition.
- Coordinate major restructures with the docs pipeline audit (see `_process/spec-drafts/docs-spec/docs-pipeline-evaluation.md`) to keep inventories in sync.
- When removing a component, delete its overview Markdown, demo, and generated JSON in the same change. Update the status matrix and note the removal in the spec history.

---

Following this guide keeps the documentation pipeline deterministic: code drives generated metadata, and Nuxt Content surfaces the single canonical view for both LLMs and humans. If you encounter gaps, log them in `${PATH_AI_ROOT}/maintenance.md` and notify the docs owners before shipping exceptions.