---
title: ccmCard
description: "Documentation scaffold for ccmCard"
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.966Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-card-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-card.md
dataHash: f755d21af292c4d2bedb66ce8b4725d400b11282880dd8f41cc26955bcb9c6bb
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
| `to` | `string` | `-` | Destination path or absolute URL for the card link.
Use app-relative routes (e.g., "/blog/post") or full URLs (e.g., "https://example.com"). | No |
| `title` | `string` | `-` | Human-readable title used for the link's aria-label and the image alt text.
Also used to generate a stable id for the CTA description. | No |
| `image` | `string` | `-` | Image URL used by the default image rendering. Provide this when not supplying the #image slot. | No |
| `action` | `string` | `''` | CTA copy rendered in the `action` area and referenced by aria-describedby.
Provide a short, imperative phrase (e.g., "Read more →"). | No |
| `size` | `string` | `'l'` | Spacing scale key controlling internal padding and gaps.
Valid values typically include: "s", "m", "l", "xl". Default is "l". | No |
| `backgroundColor` | `string` | `'color-primary-tint-20'` | Design token name (without the var(--) wrapper) controlling the image area's background color.
Example: "color-neutral-tint-90" → applied as var(--color-neutral-tint-90). | No |

## States
- TODO: Document states and their behaviors.

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/organisms/ccmCard.vue`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-card-demo.vue`

## Changelog
- 2025-11-03T01:19:36.966Z: Generated scaffold via `component-docs` v1.0.0.