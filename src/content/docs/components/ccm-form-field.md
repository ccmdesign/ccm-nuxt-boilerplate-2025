---
title: ccmFormField
description: "Slot-first form field wrapper with labels, validation messages, and a11y wiring. Wraps any input/textarea/select via the default slot and provides automatic label association, aria-describedby wiring for help/validation messages, and consistent styles across sizes and validation states. Gracefully degrades by rendering a default text input when no slot content is provided."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.939Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-form-field-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-form-field.md
dataHash: 0e933b1ba48ce4c395e783dca49f60afaf51719822cc6fbe764f33143300e500
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Slot-first form field wrapper with labels, validation messages, and a11y wiring.

Wraps any input/textarea/select via the default slot and provides automatic
label association, aria-describedby wiring for help/validation messages, and
consistent styles across sizes and validation states. Gracefully degrades by
rendering a default text input when no slot content is provided.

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
| `id` | `string` | `null` | Custom element id for the input. If omitted, a stable id is auto-generated and associated with the label. | No |
| `labelPosition` | `string` | `'top'` | Label placement. Valid values: top (default), inline, hidden | No |
| `label` | `string` | `''` | Visible label text. When labelPosition="hidden", keep for a11y but hide visually; also consider aria-label on the input. | No |
| `helpText` | `string` | `''` | Helper text shown only in the default validation state. Included in aria-describedby. | No |
| `errorMessage` | `string` | `''` | Error message shown when validationState="error". Included in aria-describedby and sets aria-invalid. | No |
| `successMessage` | `string` | `''` | Success message shown when validationState="success". Included in aria-describedby. | No |
| `warningMessage` | `string` | `''` | Warning message shown when validationState="warning". Included in aria-describedby. | No |
| `size` | `string` | `'m'` | Control spacing and typography scale. Valid values: s, m, l, xl | No |
| `validationState` | `string` | `'default'` | Visual and a11y state. Valid values: default, success, error, warning | No |
| `required` | `boolean` | `false` | Adds a visual asterisk in the label. Use native required on the input to enforce validation. | No |
| `showValidationIcon` | `boolean` | `true` | Toggle the inline validation icon for non-default states. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmFormField.vue`
- Primary tag: `ccmFormField`
- Category: `ds-form`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-form-field-demo.vue`

## Changelog
- 2025-11-03T01:19:36.940Z: Generated scaffold via `component-docs` v1.0.0.