---
title: Tokens Governance
description: Policies for creating, validating, releasing, and rolling back CCM design tokens.
category: Guidelines
type: governance
status: canonical
published: true
priority: High
version: 2025.11
last_updated: 2025-11-02
author: Design System Tokens Team
tags:
  - tokens
  - governance
  - design-system
hero:
  brow: Guidelines
  title: Tokens Governance
  tagline: Keep CCM’s semantic tokens reliable across components, utilities, and themes
related_docs:
  - styling-cube-css.md
  - component-standards.md
  - component-development.md
  - documentation-governance.md
---

# Tokens Governance

Design tokens are the foundation of the CCM design system. This guide covers architecture, change management, validation, and incident response so tokens stay trustworthy for components, utilities, docs, and agents.

---

## 1. Token Architecture Overview

### File Structure

```
src/public/css/tokens/
├── primitive-colors.css
├── primitive-colors-shades-and-tints.css
├── semantic-colors.css
├── semantic-colors-shades-and-tints.css
├── semantic-space.css
├── semantic-typography.css (in semantic-misc.css)
└── fonts.css
```

- **Primitive tokens** – Base HSL definitions and generated tints/shades.
- **Semantic tokens** – Intent-driven aliases referenced by components and utilities.
- **Variants** – Tints/shades/alpha for both primitive and semantic colors using `color-mix`.
- **Themes** – Overrides live in `public/css/themes/theme.css`; they modify HSL values.

### Naming Conventions

- Colors: `--color-{intent}` (e.g., `--color-primary`, `--color-success`)
- Spacing: `--space-{scale}` (`3xs`–`3xl`)
- Typography: `--font-family-*`, `--font-weight-*`, `--font-size-*`
- Component internals: `--_ccm-{component}-{property}` (documented in `${PATH_DOCS_COMPONENT_OVERVIEWS}`)

Tokens must stay lowercase, hyphen-delimited, and describe intent rather than presentation (e.g., `--color-surface-elevated`, not `--color-gray-100`).

---

## 2. Change Management Process

1. **Request Intake**
   - Create a spec or ticket with rationale, design references, accessibility considerations, and consumers.
   - Confirm semantic naming with design ops and DS engineering.
   - For cross-functional changes (docs/demos/components), include maintainers in review.
2. **Implementation**
   - Add or update tokens in the appropriate file(s).
   - Generate tint/shade/alpha variants for colors using automation (see appendix script).
   - Update docs in `${PATH_DOCS_TOKENS}` and relevant component guides.
3. **Validation**
   - Run `npm run validate:tokens` and `npm run lint:css`.
   - `npx eslint src --ext .ts,.vue,.md` to ensure example snippets compile.
   - Update demos and DocsTabs if affected components rely on the token.
4. **Review & Approval**
   - Token owners + DS maintainers review the PR; design sign-off required for visual tokens.
   - QA verifies no regressions in key demos.
5. **Release**
   - Update version/changelog in `${PATH_DOCS_TOKENS}` and any impacted component docs.
   - Communicate changes to stakeholders (design, engineering, docs, AI enablement).
   - Sync `${PATH_AI_ROOT}` so agents reference updated names.

---

## 3. Validation & Tooling

| Tool | Command | Purpose |
| --- | --- | --- |
| Token validator | `npm run validate:tokens` | Checks for undefined references, duplicate names, missing variants. |
| CSS lint | `npm run lint:css` | Ensures syntax correctness across token files. |
| Docs generator | `node ${PATH_SCRIPTS_DOCS}/generate-component-docs.ts` | Catch component doc regressions after token changes. |
| Link validator | `node ${PATH_SCRIPTS_DOCS}/validate-links.mjs` | Optional but recommended when docs change. |

Automate these commands in CI for any PR touching `src/public/css/tokens/**`.

---

## 4. Consumption Guidelines

- **Semantic-first rule** – Components, demos, utilities, and docs must reference semantic tokens. If a semantic token doesn’t exist, propose one before using primitives.
- **Mapping** – Document how new tokens should be consumed (component variants, utility classes, docs callouts).
- **Utilities** – When adding tokens, update utility classes (`public/css/utils/**`) if they expose the intent (e.g., `bg:component-accent`).
- **Documentation** – Update `${PATH_DOCS_TOKENS}/guide` and component overviews with usage examples.
- **Testing** – Add integration tests or visual checks if the token influences critical UI.

---

## 5. Theming & Future-proofing

- Overriding theme HSL values (`--hsl-primary`, `--hsl-secondary`) automatically updates semantic tokens.
- When adding semantics, design them so alternative themes can map the intent (e.g., avoid color names in token naming).
- Keep dark mode considerations in mind—document expected behavior even if the alternate theme isn’t active yet.
- If a token should vary by context (surface vs. interactive), create separate semantics rather than reusing one token.

---

## 6. Incident Response & Rollback

### Severity Levels

- **P0** – Token change breaks production UI or accessibility. Action: immediate rollback.
- **P1** – Visual regression with mitigations available (e.g., only affects demos). Action: hotfix within 24 hours.
- **P2** – Minor alignment or documentation issue. Action: fix in next sprint.

### Rollback Procedure

1. Identify offending commit with `git bisect` or token validation logs.
2. Revert token files and dependent docs using `git revert` or `git checkout`.
3. Run validation commands to confirm state is clean.
4. Publish hotfix PR with context and follow-up plan.
5. Notify stakeholders and log the incident in `_process/spec-drafts/token-incident-log.md` (create if missing).

### Communication Checklist

- What broke and who is impacted.
- Temporary mitigation instructions for consumers (if necessary).
- ETA for permanent fix and owner.

---

## Appendices

### Token Release Checklist

```
- [ ] Spec approved by design ops + DS engineering
- [ ] Token added with variants and documented examples
- [ ] Utilities & component overrides updated (if applicable)
- [ ] Docs updated in `${PATH_DOCS_TOKENS}` and related component guides
- [ ] Validation commands executed with output attached
- [ ] Demos refreshed and QA sign-off obtained
- [ ] AI mirrors updated (`${PATH_AI_ROOT}`)
- [ ] Version, last_updated, and changelog bumped
```

### Ownership Matrix

| Area | Owner | Escalation |
| --- | --- | --- |
| Semantic color palette | Design ops + DS engineering | Token working group |
| Spacing scale | Front-end platform | DS engineering lead |
| Typography tokens | Brand/design | Design ops representative |
| Utilities & CSS tooling | Front-end platform | Engineering manager |

### Automation Snippet (Generate Variants)

```python
# generate-token-variants.py
import sys

color = sys.argv[1]
percentages = [2, 5, 11, 20, 30, 40, 50, 60, 70, 73, 80, 85, 90, 98]

print(f"/* {color} tints */")
for pct in percentages:
    print(f"--color-{color}-tint-{pct}: color-mix(in srgb, var(--color-white), var(--color-{color}) {pct}%);")

print(f"\n/* {color} shades */")
for pct in percentages:
    print(f"--color-{color}-shade-{pct}: color-mix(in srgb, var(--color-black), var(--color-{color}) {pct}%);")
```

Run with `python3 generate-token-variants.py highlight` to bootstrap new token variants.

### Glossary

- **Semantic token** – Intent-driven CSS custom property used by components.
- **Primitive token** – Base color/spacing value used to build semantics.
- **Variant** – Tint/shade/alpha derived from a base token.
- **Theme override** – HSL adjustment that recolors semantics across the system.

Consistent governance keeps tokens predictable and reduces downstream churn in components, docs, and tooling. Treat this guide as the contract for all token work.

