---
title: LLM Component Generation Guide
description: Single-source checklist for LLMs to plan, implement, and document ccm DS components.
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: LLM Component Generation Guide
  tagline: Plan → Implement → Document with strict compliance
version: 1.0.0
last_updated: 2025-10-30
---

# LLM Component Generation Guide

Authoritative protocol for generating Design System components (`src/components/ds/`). Use this when instructing an LLM to create or update any `ccm*` component so the result is compliant and works with the docs pipeline.

---

## Canonical References

Follow these documents. Do not contradict them.

- Component Standards (10 rules) → [component-standards.md](./component-standards.md)
- Component Development Guide → [component-development-guide.md](./component-development-guide.md)
- Component Documentation Blueprint (docblock spec) → [component-documentation-blueprint.md](./component-documentation-blueprint.md)
- Component Architecture Quick Reference → [component-architecture-quick-reference.md](./component-architecture-quick-reference.md)
- Component Design Decisions → [component-design-decisions.md](./component-design-decisions.md)
- General Implementation Guidelines → [general-implementation-guidelines.md](./general-implementation-guidelines.md)

---

## Execution Protocol (Plan → Implement → Document)

### 1) Plan

- Decide tier = Design System (Tier 1). If needs business logic/data shaping, use a wrapper instead (see Architecture Quick Reference → Wrapper Decision).
- Adopt Slot>Prop pattern (Development Guide) with sensible fallbacks.
- Choose valid `size` scale (`s | m | l | xl`). Only use `xs` for micro-components and document it.
- Identify props by category: Structural, Content (single object), Visual, Accessibility, Behavior (Standards 6).
- Define CSS variable contract using `--_ccm-{component}-{property}` (Standard 1). Prefer variable composition over utilities inside DS components.
- Variants are semantic via attribute selectors; tokens map through inline `:style` → `cssVars` (Standard 2).
- A11y: plan `aria-*` fallbacks (Standard 5). Decide events and payloads.

### 2) Implement

- File location and name: `src/components/ds/ccm{Name}.vue`; component name in PascalCase.
- Script: `<script setup lang="ts">`.
- Add `defineOptions({ inheritAttrs: import.meta.env.PROD ? false : true })` (Standard 3).
- Place component-level JSDoc block after imports and before any `defineOptions/defineProps/defineEmits` (Documentation Blueprint). Ensure:
  - `@component` matches filename (e.g., `ccmButton`)
  - `@category` (e.g., `atom`, `layout`, `navigation`)
  - `@standards all-10`
  - ≥2 `@example` blocks with compilable Vue snippets
- Props:
  - Use TypeScript and `PropType` for objects/unions
  - Group with inline comments per category (Standards 6)
  - Provide production-ready defaults (Standard 8)
  - Ensure every prop is used (Standard 7)
- Content pattern: accept a single `content` object for display data (Development Guide → Single Content Object Pattern).
- Emits: `defineEmits<...>()` with JSDoc per event and typed payload.
- Computed `cssVars` mapping visual props to tokens (Standard 2). Variants via `[variant='…']` only.
- Template:
  - Root class `.ccm-{kebab}` and `<style scoped>` (Standard 4)
  - Positional slots: `top`, default, `bottom` (Standard 10). Use HTML comments above slots to describe purpose.
  - Use fallbacks (Standard 9). Keep logic out of template; use computeds.
- Utilities: avoid inside DS except for genuine exceptions; compose via CSS variables (Development Guide & General Guidelines).

### 3) Document (Inline, parser-friendly)

- Component-level JSDoc: 1–2 sentence summary; capabilities/a11y; tags as above.
- Props: JSDoc above each prop explaining behavior, valid values, defaults, slot interactions.
- Slots: HTML comments above each `<slot>` describing purpose, conditions, and fallbacks.
- Events: JSDoc for each event detailing when it fires and payload structure.
- Examples: at least two `@example` blocks covering core variant/size/slot patterns; snippets must be self-contained and compilable (Blueprint). Prefer only `ccm*` components in examples.

---

## Acceptance Criteria (Must Pass)

- Standards: All 10 Component Standards satisfied.
- Docs Blueprint: Docblock placed correctly; `@component` matches file; `@category`, `@standards`, ≥2 `@example` blocks present.
- API:
  - Props organized by category with TS types and defaults
  - `content` object pattern used for data; visual/behavioral props separate
  - All props are used (no dead props)
  - Emits typed with JSDoc
  - A11y fallbacks implemented (`aria-*`)
- Styling:
  - Internal variables follow `--_ccm-{component}-{property}`
  - Tokens mapped via `cssVars`; variants via attributes only
  - `.ccm-{name}` root with `<style scoped>`
- Slots: Positional naming with descriptive HTML comments and sensible fallbacks.
- Build/Docs:
  - Examples compile
  - Docs route renders tables for props/slots/events and examples

---

## Output Requirements for LLMs

- Create or edit exactly one file in `src/components/ds/`: `ccm{Name}.vue`.
- Use `<script setup lang="ts">` and environment-based `inheritAttrs`.
- Include component-level JSDoc with required tags and examples.
- Include prop JSDoc, slot comments, and event JSDoc.
- Ensure CSS variables and attribute variants follow Standards.
- Do not introduce wrapper logic, data fetching, or heavy utilities inside DS components.

---

## Quick Checklist (Copy/Paste)

- [ ] File at `src/components/ds/ccm{Name}.vue` with `<script setup lang="ts">`
- [ ] `defineOptions({ inheritAttrs: import.meta.env.PROD ? false : true })`
- [ ] Docblock after imports with `@component`, `@category`, `@standards all-10`, ≥2 `@example`
- [ ] Props grouped by category, TS typed, defaults present, all used
- [ ] Single `content` object for data; visual tokens via `cssVars`
- [ ] Events typed + JSDoc; A11y fallbacks implemented
- [ ] Slots: `top`, default, `bottom` with HTML comments and fallbacks
- [ ] CSS variables: `--_ccm-{component}-*`; variants via attributes; `<style scoped>`
- [ ] Examples compile and docs page renders without parser warnings

---

## When in Doubt

- Re-read: Standards, Development Guide, and Documentation Blueprint.
- Prefer composition via CSS variables; avoid unnecessary wrappers.
- Keep templates declarative; move logic to computeds or composables.


