---
title: ccmFormGroup
description: "Container component for grouping related buttons with shared borders and spacing. Groups multiple button elements together, removing border radius between them and applying negative margins to create a visually connected button group. Supports semantic variants via attribute selectors and customizable spacing through design tokens. Includes accessibility support with ARIA roles and labels. Use for action groups, toolbar-style controls, or any context where buttons should appear as a single cohesive unit."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.942Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-form-group-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-form-group.md
dataHash: 1dcc815d038c6c995d497cb3ca274f39e9f7e66abaf119219b35e9c442ceb39f
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Container component for grouping related buttons with shared borders and spacing.

Groups multiple button elements together, removing border radius between them
and applying negative margins to create a visually connected button group.
Supports semantic variants via attribute selectors and customizable spacing
through design tokens. Includes accessibility support with ARIA roles and labels.

Use for action groups, toolbar-style controls, or any context where buttons
should appear as a single cohesive unit.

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
| `is` | `string` | `'div'` | Root HTML element tag for the group container. Common values: 'div', 'nav', 'section'. | No |
| `size` | `string` | `'m'` | Padding scale for the group container; uses space tokens (e.g., 2xs, xs, s, m, l). Maps to --_ccm-form-group-padding. | No |
| `variant` | `string` | `'default'` | Presentation style variant. Use attribute selectors in CSS to style variants (e.g., [variant='attached']). | No |
| `gap` | `string` | `'xs'` | Gap spacing between grouped buttons; uses space tokens (e.g., 2xs, xs, s, m, l). Maps to --_ccm-form-group-gap. | No |
| `backgroundColor` | `string` | `'transparent'` | Background color design token name (without -- prefix). Example: 'color-surface-subtle' or 'color-brand-500'. Maps to --_ccm-form-group-background-color. | No |
| `borderRadius` | `string` | `'m'` | Border radius token for outer corners (e.g., s, m, l, pill). Maps to --_ccm-form-group-border-radius. | No |
| `ariaLabel` | `string` | `null` | Accessible label for the group when no visible label exists. Recommended for toolbar or split button variants. | No |
| `role` | `string` | `null` | ARIA role for the container. Common values: 'group', 'toolbar'. Use 'toolbar' for action toolbars. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmFormGroup.vue`
- Primary tag: `ccmFormGroup`
- Category: `molecule`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-form-group-demo.vue`

## Changelog
- 2025-11-03T01:19:36.943Z: Generated scaffold via `component-docs` v1.0.0.