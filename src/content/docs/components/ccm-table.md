---
title: ccmTable
description: "Accessible, token-driven table with slot-first API and data-driven fallback. Renders semantic table markup. When the default slot is provided, it renders the given table structure as-is. Otherwise, it can render a simple table from a 2D data structure via the `data` prop. Visuals are controlled via CSS tokens."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.977Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-table-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-table.md
dataHash: b6376622ef1d4e1213ab8faa77e6f0fbe0145c38760a215a123ac9d35d18c069
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Accessible, token-driven table with slot-first API and data-driven fallback.

Renders semantic table markup. When the default slot is provided, it renders
the given table structure as-is. Otherwise, it can render a simple table from
a 2D data structure via the `data` prop. Visuals are controlled via CSS tokens.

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
| `data` | `TableData` | `undefined` | _Add description_ | No |
| `caption` | `string` | `null` | _Add description_ | No |
| `rowHeaders` | `boolean` | `false` | _Add description_ | No |
| `backgroundColor` | `string` | `null` | Token base name (e.g., "brand"). Derives header/body backgrounds automatically. | No |
| `color` | `string` | `'color-base'` | Text color token (e.g., "color-base"). | No |
| `borderColor` | `string` | `'color-base'` | Border color token base (e.g., "color-base"). | No |
| `borderRadius` | `string` | `'0'` | Border radius for outer table box. | No |
| `padding` | `string` | `'var(--space-s)'` | Cell padding for th/td (applies block and inline). | No |
| `variant` | `string` | `'primary'` | _Add description_ | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/organisms/ccmTable.vue`
- Primary tag: `ccmTable`
- Category: `molecule`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-table-demo.vue`

## Changelog
- 2025-11-03T01:19:36.977Z: Generated scaffold via `component-docs` v1.0.0.