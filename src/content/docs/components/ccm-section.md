---
title: ccmSection
description: "Layout section component with flexible content areas and optional side images. Provides a structured container for page sections with configurable padding and background. Supports three content slots (default, left, right) for flexible layouts. When image props are provided, they render in the left/right slots automatically. Uses semantic design tokens for consistent spacing and theming across the application. Follows all 10 Component Standards with positional slot naming and CSS variable patterns."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.974Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-section-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-section.md
dataHash: 371e58a745a130bc40669671a096bd0a2b5e7baa88b5c8ffa315a35d594837d2
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Layout section component with flexible content areas and optional side images.

Provides a structured container for page sections with configurable padding and background.
Supports three content slots (default, left, right) for flexible layouts. When image props
are provided, they render in the left/right slots automatically. Uses semantic design tokens
for consistent spacing and theming across the application.

Follows all 10 Component Standards with positional slot naming and CSS variable patterns.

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
| `size` | `string` | `'l'` | Padding size using design token scale (s, m, l, xl, 2xl). Controls vertical padding via --space-{size} token. | No |
| `backgroundColor` | `string` | `'transparent'` | Background color token name (e.g., 'color-surface', 'color-primary'). Maps to --{backgroundColor} CSS variable. | No |
| `fullWidth` | `boolean` | `false` | When true, section spans full viewport width. When false, content is constrained to container max-width. | No |
| `imageLeft` | `string` | `''` | Source URL for left-side image. Renders in #left slot when provided. | No |
| `imageLeftAlt` | `string` | `''` | Alt text for left-side image. Required for accessibility when imageLeft is provided. | No |
| `imageRight` | `string` | `''` | Source URL for right-side image. Renders in #right slot when provided. | No |
| `imageRightAlt` | `string` | `''` | Alt text for right-side image. Required for accessibility when imageRight is provided. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/organisms/ccmSection.vue`
- Primary tag: `ccmSection`
- Category: `ds-layout`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-section-demo.vue`

## Changelog
- 2025-11-03T01:19:36.974Z: Generated scaffold via `component-docs` v1.0.0.