---
title: ccmBreadcrumb
description: "Documentation scaffold for ccmBreadcrumb"
status: draft
promptId: component-docs
promptVersion: 1.0.0
promptRunId: component-docs-1762132776885
lastPromptRun: 2025-11-03T01:19:36.908Z
componentVersion: 0.0.0
demoComponent: src/components/docs/demos/ccm-breadcrumb-demo.vue
legacySource: ../../../../_process/docs-deprecated/components/ccm-breadcrumb.md
dataHash: e08be0d317ea1e447ae7fcdbc7b08e0f97885c89c420a86106495242e4583c12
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
| `is` | `string` | `'nav'` | Root element tag rendered by `<component>`. Defaults to `nav` for landmark semantics; switch to `div`
when placing the breadcrumb inside an existing `nav` or header. | No |
| `items` | `BreadcrumbItem[]` | `() => []` | Ordered set of breadcrumb items. The final entry is surfaced as the current page (`aria-current`).
Provide `ariaLabel` when the visual label would be ambiguous or truncated. | No |
| `size` | `string` | `'s'` | Link size forwarded to `ccmButton` (link variant). `s` keeps breadcrumbs compact; `m` aligns with hero headers
and increases spacing tokens applied to the `.cluster` wrapper. | No |
| `variant` | `string` | `'default'` | Layout variant controlling line wrapping. Use `default` to keep all items on one line; use `wrap` to allow
multi-line breadcrumbs for deep IA while keeping tokens intact. | No |
| `separator` | `string` | `'chevron'` | Separator presentation. `chevron` uses an icon glyph, `slash` renders `/`, and `custom` defers entirely to the
`#separator` slot. Custom separators should follow iconography rules from the design system. | No |
| `iconName` | `string` | `'chevron_right'` | Icon glyph used when `separator` is `chevron`. Must map to a material/icon font name recognised by the `.icon` utility. | No |
| `itemPaddingInline` | `string` | `'2xs'` | Space token applied to inline padding on link items (`var(--space-{token})`). Reference semantic keys in
the tokens guideline to ensure consistency across navigation components. | No |
| `ariaLabel` | `string` | `'Breadcrumbs'` | Aria-label describing the breadcrumb navigation. Override when multiple breadcrumb regions exist on a page
(e.g., admin + marketing shells) to keep landmarks unique. | No |
| `includeJsonLd` | `boolean` | `true` | Toggles schema.org `BreadcrumbList` JSON-LD injection via `useHead`. Disable when another breadcrumb script
already exists to avoid duplicate structured data in the document head. | No |
| `baseUrl` | `string | null` | `null` | Absolute site origin used to convert relative `to`/`href` values into canonical URLs inside the JSON-LD payload.
Provide `null` to leave relative paths untouched (search engines may warn if they remain relative). | No |

## States
- TODO: Document states and their behaviors.

## Variants
- TODO: Document variants once defined in component metadata.

## Accessibility
- TODO: Record keyboard interactions, ARIA attributes, and announcements.

## Content
- TODO: Provide tone, copy, and localization guidance.

## Implementation
- Component source: `src/components/ds/molecules/ccmBreadcrumb.vue`
- TODO: Document shared composables or utilities.

## Demo
- Demo component reference: `src/components/docs/demos/ccm-breadcrumb-demo.vue`

## Changelog
- 2025-11-03T01:19:36.909Z: Generated scaffold via `component-docs` v1.0.0.