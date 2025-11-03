---
title: ccmButton
description: "Primary button component following all 10 Component Standards. A versatile button component that supports multiple variants, sizes, and colors. Can render as button, link (NuxtLink), or anchor based on props. Includes full accessibility support with proper ARIA attributes and keyboard navigation. Uses semantic color tokens for variants. Sizes follow s/m/l/xl scale. See Component Design Decisions for full rationale."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.919Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-button-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-button.md
dataHash: 615eeb39b6c09e81cb03173a94a4cff9e8d1810acc503f5f3bfb23fa451e1793
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Primary button component following all 10 Component Standards.

A versatile button component that supports multiple variants, sizes, and colors.
Can render as button, link (NuxtLink), or anchor based on props. Includes full
accessibility support with proper ARIA attributes and keyboard navigation.

Uses semantic color tokens for variants. Sizes follow s/m/l/xl scale.
See Component Design Decisions for full rationale.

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
| `is` | `string` | `'button'` | HTML tag to render when not using to/href. Defaults to 'button' for standard button behavior. | No |
| `to` | `string|object` | `null` | Internal route for NuxtLink navigation. When provided, renders as NuxtLink component. | No |
| `href` | `string` | `null` | External URL for anchor link. When provided, renders as <a> tag with href attribute. | No |
| `label` | `string` | `''` | Button text label used as fallback when slot is empty. Takes precedence over slot content for accessibility. | No |
| `size` | `string` | `'m'` | Button size following the s/m/l/xl scale. Controls padding and font size. Valid values: s, m, l, xl | No |
| `color` | `string` | `'base'` | Color theme using semantic design tokens. Valid values: primary, secondary, base, accent, white, success, fail, warning, info | No |
| `backgroundColor` | `string` | `'transparent'` | Custom background color override using CSS custom property name (without -- prefix). Use 'transparent' for default behavior. | No |
| `variant` | `string` | `'primary'` | Visual style variant affecting appearance. Valid values: primary (filled), secondary (outlined), ghost (no border), link (text-only), unstyled (no styles) | No |
| `ariaLabel` | `string` | `null` | Custom aria-label for screen readers. Overrides automatic label generation. Use for buttons with icon-only content. | No |
| `isPressed` | `boolean` | `null` | Toggle button pressed state. Set to true/false for toggle buttons, null for non-toggle buttons. Controls aria-pressed attribute. | No |
| `isExpanded` | `boolean` | `null` | Expandable button expanded state. Set to true/false for expandable buttons, null for non-expandable buttons. Controls aria-expanded attribute. | No |
| `disabled` | `boolean` | `false` | Disable the button and prevent all interactions. Sets aria-disabled and removes pointer events. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmButton.vue`
- Primary tag: `ccmButton`
- Category: `atom`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-button-demo.vue`

## Changelog
- 2025-11-03T01:19:36.919Z: Generated scaffold via `component-docs` v1.0.0.