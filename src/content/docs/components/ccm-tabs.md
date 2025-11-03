---
title: ccmTabs
description: "Tabs component following all 10 Component Standards. A flexible tabs component that supports three configuration modes: JSON tabs prop, custom navigation/content slots, or auto-generated fallback navigation from content sections. Provides full keyboard navigation (Arrow keys, Home, End, Enter/Space) and comprehensive ARIA attributes for accessibility. Supports disabled tabs, external link detection, and programmatic tab selection. Style-agnostic design relies on CSS variables for visual customization."
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.960Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-tabs-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-tabs.md
dataHash: 458c6d2be22fa81ec1eb72dc72e4c117e8c71fff9654c3f36055911bc19a7d1d
---

## TL;DR
- TODO: Summarize key actions once prompt is executed.

## Overview
Tabs component following all 10 Component Standards.

A flexible tabs component that supports three configuration modes: JSON tabs prop,
custom navigation/content slots, or auto-generated fallback navigation from content sections.
Provides full keyboard navigation (Arrow keys, Home, End, Enter/Space) and comprehensive
ARIA attributes for accessibility.

Supports disabled tabs, external link detection, and programmatic tab selection.
Style-agnostic design relies on CSS variables for visual customization.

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
| `defaultTab` | `number` | `0` | Index of the initially active tab (0-based). Defaults to 0 (first tab). | No |
| `ariaLabel` | `string` | `'Tabs'` | ARIA label for the tablist element. Provides accessible name for screen readers. Defaults to 'Tabs'. | No |
| `tabs` | `TabData[]` | `null` | Array of tab objects for JSON-based configuration. Each tab object: { id?: string, label: string, content: string, name?: string, disabled?: boolean }.
When provided, automatically generates navigation and content panels. Takes priority over slots.
If null, component uses navigation/content slots or auto-generates navigation from content sections. | No |

## States
- Standard compliance: all-10

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmTabs.vue`
- Primary tag: `ccmTabs`
- Category: `molecule`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-tabs-demo.vue`

## Changelog
- 2025-11-03T01:19:36.960Z: Generated scaffold via `component-docs` v1.0.0.