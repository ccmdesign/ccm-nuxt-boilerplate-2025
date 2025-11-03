---
title: ccmFooter
description: "Documentation scaffold for ccmFooter"
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.968Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-footer-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-footer.md
dataHash: 5a1f2e315f7a372a793c927dedc34a9e79eaad1fd262e6112651b82f23315cf8
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
- TODO: Provide overview narrative.

## Usage Scenarios
### Do
- TODO: Capture recommended scenarios.
### Don't
- TODO: Capture anti-patterns.

## Anatomy
- TODO: Describe structural regions and layout tokens.

## API
| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `backgroundColor` | `string` | `'transparent'` | Background color token name (without var()). When provided, the footer
background will use the CSS variable `--<token>` via `var(--<token>)`.
Examples: `color-neutral-950`, `color-primary-tint-20`.
Default `transparent` leaves background unchanged. | No |
| `size` | `string` | `'l'` | Vertical padding size scale applied via CSS variables.
Valid values: `xs`, `s`, `m`, `l`, `xl`, `2xl`, `3xl`. | No |

## States
- TODO: Document states and their behaviors.

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/organisms/ccmFooter.vue`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-footer-demo.vue`

## Changelog
- 2025-11-03T01:19:36.968Z: Generated scaffold via `component-docs` v1.0.0.