---
title: ccmChip
description: "Documentation scaffold for ccmChip"
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.931Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-chip-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-chip.md
dataHash: e4be0a71e7e6d5d521f6a5d48f095e0b6f2ee359abbd3da3025eb1eaa92bdf5a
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
| `is` | `string` | `'span'` | Root HTML tag when not interactive or link.
Use 'button' only when you need custom semantics; otherwise set `interactive`.
Defaults to 'span'. | No |
| `to` | `string` | `null` | NuxtLink target. When provided, chip renders as `NuxtLink` and emits `click` on activation.
Example: '/docs/ccm-chip'. | No |
| `label` | `string` | `''` | Fallback text label if default slot is empty. Also used for `aria-label`
when `ariaLabel` is not provided. | No |
| `iconBefore` | `string` | `''` | Optional inline content rendered before the label when `icon-before` slot is unused.
Provide a short text/icon glyph. | No |
| `iconAfter` | `string` | `''` | Optional inline content rendered after the label when `icon-after` slot is unused.
Ignored when `dismissible` is true (dismiss button is shown instead). | No |
| `size` | `string` | `'s'` | Visual size preset.
Valid values: 'xs' | 's' | 'm'. Defaults to 'm'. | No |
| `variant` | `string` | `'filled'` | Visual style variant.
Valid values: 'filled' | 'outlined' | 'minimal'. Defaults to 'filled'. | No |
| `color` | `string` | `'neutral'` | Semantic color token name.
Valid values: 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'. | No |
| `customColor` | `string` | `null` | Custom background color token name (without leading --). When set, overrides
variant/color mapping for background and uses a readable foreground.
Example: 'color-brand-500'. | No |
| `ariaLabel` | `string` | `null` | Explicit accessible name. Falls back to `label` or null when not provided. | No |
| `dismissible` | `boolean` | `false` | When true, displays a dismiss button and emits `dismiss` on activation. | No |
| `disabled` | `boolean` | `false` | Disables interaction and dims appearance. | No |
| `interactive` | `boolean` | `false` | Makes the chip keyboard/mouse interactive, rendering as a `button` when not a link. | No |

## States
- TODO: Document states and their behaviors.

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmChip.vue`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-chip-demo.vue`

## Changelog
- 2025-11-03T01:19:36.931Z: Generated scaffold via `component-docs` v1.0.0.