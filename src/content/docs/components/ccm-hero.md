---
title: ccmHero
description: "Hero section component for page headers and landing sections. A flexible banner component that provides structured slots for top navigation, main content, and bottom metadata. Supports multiple layout variants (default, minimal, full-screen) and size-based spacing. Uses semantic HTML with role=\"banner\" for accessibility. Default variant uses 16:7 aspect ratio. Minimal removes aspect ratio constraints. Full-screen variant stretches to 100vh for immersive landing experiences."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.972Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-hero-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-hero.md
dataHash: c680f3f742812fa7f6ec10abaa27afbaf185ecfb8e081d549f88f72dad72ff97
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Hero section component for page headers and landing sections.

A flexible banner component that provides structured slots for top navigation, main content,
and bottom metadata. Supports multiple layout variants (default, minimal, full-screen) and
size-based spacing. Uses semantic HTML with role="banner" for accessibility.

Default variant uses 16:7 aspect ratio. Minimal removes aspect ratio constraints.
Full-screen variant stretches to 100vh for immersive landing experiences.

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
| `brow` | `string` | `''` | Optional eyebrow text displayed above the main title. Renders as h4 when provided. | No |
| `title` | `string` | `''` | Main hero heading text. Renders as h1 when provided. Falls back to default slot if not provided. | No |
| `tagline` | `string` | `''` | Supporting tagline text displayed below the title. Renders as h3 when provided. | No |
| `backgroundColor` | `string` | `''` | Custom background color using CSS custom property name (without -- prefix). Overrides default background. | No |
| `size` | `string` | `'l'` | Padding size following the s/m/l/xl scale. Controls vertical padding via --space-{size} token. Valid values: s, m, l, xl | No |
| `variant` | `string` | `'default'` | Layout variant affecting aspect ratio and height. Valid values: default (16:7 aspect), minimal (auto height), full-screen (100vh) | No |
| `hideTop` | `boolean` | `false` | Hide the top section (top-bar and top slots). When true, top navigation and related content is hidden. | No |
| `hideBottom` | `boolean` | `true` | Hide the bottom section (bottom slot). When true, bottom metadata and CTAs are hidden. Defaults to true. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/organisms/ccmHero.vue`
- Primary tag: `ccmHero`
- Category: `organism`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-hero-demo.vue`

## Changelog
- 2025-11-03T01:19:36.972Z: Generated scaffold via `component-docs` v1.0.0.