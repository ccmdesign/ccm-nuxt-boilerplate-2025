# Maintenance Guide

Long-term stewardship for the CCM design system. Use this playbook to manage versions, retire legacy APIs, and keep documentation synchronized with the code. Source always wins: defer to `${PATH_DS_COMPONENTS}`, `${PATH_DS_DEMOS}`, and generated assets when conflicts arise.

---

## 1. Key Inputs

- `${PATH_COMPONENT_MIGRATION_CHECKLIST}` – Canonical steps for migrating components to new standards.
- `${PATH_DOCS_COMPONENT_OVERVIEWS}` – Markdown overviews with `version` and `status` frontmatter.
- `${PATH_COMPONENT_DOCS_OUTPUT}` – Generated JSON payloads describing props/slots/events.
- `${PATH_SCRIPTS_DOCS}` – Tooling (e.g., `generate-component-docs.ts`) that must be re-run after API changes.
- `${PATH_DOCS_GUIDELINES}` – Human-facing manuals that need updates when policies shift.

Keep these references open when planning maintenance tasks; they are the audit trail for the DS.

---

## 2. Versioning Policy

1. **Version Scheme** – Use `YYYY.MM.increment` (e.g., `2025.11.0`). Increment the final number when shipping multiple updates in a month.
2. **Dual Source** – Record the version in two places:
   - Component JSDoc (`@version` tag on the SFC) once the generator supports it.
   - Overview frontmatter (`version:` in `${PATH_DOCS_COMPONENT_OVERVIEWS}`).
3. **Changelog Section** – Each overview Markdown must include a `## Changelog` section with bullet entries:
   ```markdown
   ## Changelog
   - 2025-11-02 • Added `baseUrl` prop to support JSON-LD absolute URLs.
   ```
4. **Release Note** – Summaries of major shifts go into `_process/spec-drafts/` or the docs status index so humans can track history.

If the component API changes without a version bump, block the merge until the version is updated.

---

## 3. Deprecation & Removal Flow

1. **Proposal** – Document the intent in `_process/spec-drafts/` and loop in design + engineering leads.
2. **Mark as Deprecated** – Add a `deprecated: true` flag (once schema supports it) or note in the overview’s Changelog, and update `${PATH_DOCS_COMPONENT_STANDARDS}` / `${PATH_DOCS_GUIDELINES}` with the new guidance.
3. **Communicate** – Notify consumers via release notes and update any downstream content components.
4. **Sunset** – Remove the SFC, demo, overview Markdown, and generated JSON in one PR. Update the component status matrix and mark the change in the Maintenance report.

Never leave dead demos or docs behind; they confuse agents and humans alike.

---

## 4. Automation & Audit Schedule

| Frequency | Task | Command / Artifact |
| --- | --- | --- |
| Every DS PR | Regenerate docs assets | `node ${PATH_SCRIPTS_DOCS}/generate-component-docs.ts` |
| Weekly | Run validation suite | `npm run lint`, `npm run typecheck`, `npx vitest run`, `npm run validate:tokens` |
| Monthly | Docs pipeline audit | Execute the script planned in `_process/spec-drafts/docs-spec/docs-pipeline-evaluation.md`, review `_process/components-list.md` against `${PATH_UTILS_DS_REGISTRY}`. |
| Quarterly | Token/design review | Coordinate with design to reconfirm semantic tokens and utilities still match standards; update `${PATH_DOCS_TOKENS}` / `${PATH_DOCS_UTILITIES}` accordingly. |

Track results in the maintenance report (see below) to prevent drift.

---

## 5. Incident Response

1. **Detection** – Broken docs, missing demos, or generator failures are usually spotted via QA, user reports, or CI.
2. **Immediate Actions**
   - Re-run docs generator to ensure assets are fresh.
   - Roll back to the previous working version if the bug shipped (use Git revert on the offending component/demo/docs files).
   - Restore the overview Markdown and status fields to the prior version.
3. **Escalation** – Loop in component owners and the documentation lead. For high-severity regressions (blocked release, broken accessible flow), open an incident entry in the project tracker and document steps in `_process/spec-drafts/`.
4. **Postmortem** – Update this guide or the relevant blueprint with lessons learned, especially if automation failed to catch the issue.

---

## 6. Reporting Template

Maintain a monthly summary (append to `_process/maintenance-report-YYYY.md` or similar):

```
## 2025-11 Maintenance Snapshot
- Coverage: 12/12 DS components have demos + overviews
- Versions updated: ccmBreadcrumb 2025.11.1 (JSON-LD fixes)
- Pending migrations: ccmTable accessibility overhaul (see spec #123)
- Docs debt: component-standards.md needs alignment with new token categories
- Next actions: Run docs audit, coordinate with design on new utilities
```

Share this with stakeholders to keep priorities aligned.

---

## 7. Cleanup & Migration Notes

- When moving instructions out of `_process/` or `.ai/`, ensure the new docs in `${PATH_DOCS_GUIDELINES}` contain the content and add deprecation stubs in the old files.
- Use `${PATH_DOCS_COMPONENT_OVERVIEWS}` versions to cross-check against actual component releases; if a component moved but its overview remains, flag it in the audit report.
- Before deleting any doc/demo, verify no tests, scripts, or content components import it (search for the slug via `rg`). Update references to the new location if necessary.

---

Consistent maintenance keeps the DS trustworthy. Treat this playbook as mandatory—if you find a scenario it doesn’t cover, update the guide and notify the team so the next maintainer has a clear path.