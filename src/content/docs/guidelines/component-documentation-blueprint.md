---
title: Component Documentation Blueprint
description: Inline JSDoc documentation system for ccm design system components
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: Component Documentation Blueprint
  tagline: Inline docs that power live component pages
version: 2.0.0
last_updated: 2025-10-30
---

# Component Documentation Blueprint

**Purpose**: Defines the single-source-of-truth comment structure that powers the automated component documentation experience.

**Scope**: All design system components in `src/components/ds/`

**Related Documents**:
- [Component Standards](./component-standards.md)
- [Component Development Guide](./component-development-guide.md)
- [Vue DocGen Spec](../../../../specs/002-vue-docgen-docs/spec.md)

---

## Core Principles

- Inline comments are the documentation — no duplicate Markdown pages
- JSDoc must be parser-friendly: consistent formatting, no ad-hoc prose
- Every example is runnable Vue that renders on the docs page
- Prop organization and terminology mirror the Component Standards
- Anyone reading the component file gets the full story in seconds

---

## Documentation Anatomy

### Component-Level JSDoc Block

Place a single `/** … */` block after imports and before any `defineOptions/defineProps/defineEmits` calls. Keep it near the top of `<script setup>`. The block provides the human + machine readable overview for the component.

```vue
<script setup lang="ts">
/**
 * [One-sentence summary of the component]
 *
 * [1–2 sentences expanding on capabilities, accessibility, theming]
 * [Optional: additional implementation or usage context]
 *
 * @component ccmExample
 * @category atom | organism | ds-component | navigation | etc
 * @standards all-10 | Standard 1, Standard 5, Standard 7
 *
 * @example Example Title
 * <ccmExample />
 *
 * @example Another Title
 * <ccmExample variant="secondary">Label</ccmExample>
 */
```

**Required content**:
- First paragraph: concise description (1 sentence)
- Second paragraph: key behaviors, states, accessibility contracts
- Optional third paragraph: design rationale, composition notes

### Custom Tags

- `@component` — must match the filename (`ccmButton`). Used as the route slug.
- `@category` — aligns with design taxonomy (e.g., `atom`, `molecule`, `layout`, `navigation`). Pick the most specific value used across the docs.
- `@standards` — list the Component Standards satisfied (`all-10` or comma-separated identifiers).
- `@example` — title + renderable Vue snippet. Minimum of **two** examples covering core variations.
- Optional tags such as `@a11y`, `@performance`, or `@notes` are supported when additional context is useful.

### Example Blocks

Each `@example` becomes a live playground card.

```vue
/**
 * @example Sizes
 * <div class="example-grid">
 *   <ccmButton size="s">Small</ccmButton>
 *   <ccmButton size="m">Medium</ccmButton>
 *   <ccmButton size="l">Large</ccmButton>
 * </div>
 */
```

Best practices:
- Use descriptive titles (`"With Icons"`, `"Form Submit"`)
- Keep markup self-contained (no external script logic)
- Cover variants, sizes, interaction states, and slot usage
- Demonstrate interdependent components together (Tabs, Accordion)

### Prop Documentation

Document every prop inside `defineProps` with a JSDoc line comment. Group related props with inline `//` headings that match the Component Standards categories.

```ts
const props = defineProps({
  // Structural props
  /** Destination URL for NuxtLink navigation. Accepts path strings or route objects. */
  to: { type: [String, Object], default: null },

  // Content props
  /** Fallback text rendered when the default slot is empty. Also used for aria-label generation. */
  label: { type: String, default: '' },

  // Visual props
  /** Size token controlling padding and typography. Valid values: s, m, l, xl. */
  size: { type: String, default: 'm' },

  // Accessibility props
  /** Applies aria-pressed when acting as a toggle button. Set to null for non-toggle usage. */
  isPressed: { type: Boolean, default: null }
})
```

Guidelines:
- Explain the behavior, not just restate the prop name
- Enumerate valid values for enums / unions
- Clarify default behavior and interactions with slots or computed fallbacks
- Use multi-line comments when extra context prevents ambiguity

### Slots & Markup Notes

Describe slot purpose using HTML comments directly above the `<slot>` definition. The parser extracts these descriptions for the slots table.

```vue
<!-- Slot: default — Primary content (headings, body text). Falls back to props when empty. -->
<slot />

<!-- Slot: action — CTA button or icon displayed at the card footer. -->
<slot name="action">{{ action }}</slot>
```

If a slot has conditions, call them out (e.g., “Only rendered when `image` prop is provided”).

### Events (`defineEmits`)

Type your emits object and annotate each event with JSDoc so the docs render a full event table.

```ts
const emit = defineEmits<{
  /** Fired when the button is activated via click, Enter, or Space. */
  activate: [event: MouseEvent | KeyboardEvent]

  /** Emitted after the internal navigation completes. */
  navigated: [payload: { href: string }]
}>()
```

Mention payload structure and when developers should listen for it.

### Utility Composables & CSS Variables

When exposing helper composables or CSS variable contracts, add inline comments that explain why they exist.

```ts
// CSS variables exposed for theming. See Component Standards rule #1.
const cssVars = computed(() => ({
  '--_ccm-card-background': `var(--${props.backgroundColor})`
}))
```

These comments surface in generated reference sections that explain styling hooks.

---

## Implementation Workflow

1. Draft or update the component-level JSDoc block (description, tags, examples).
2. Audit `defineProps` and add/refresh JSDoc for every prop, grouped by category.
3. Add descriptive HTML comments for each slot or conditional markup region.
4. Type `defineEmits` and annotate each event payload.
5. Run through major states/variants and ensure there is an `@example` for each.
6. Save and regenerate docs locally (`npm run dev`) to confirm everything renders.

---

## Quality Checklist

- [ ] JSDoc block is present immediately after `<script setup>`
- [ ] Description clearly states purpose + key behavior
- [ ] `@component`, `@category`, and `@standards` tags are accurate
- [ ] ≥ 2 `@example` blocks with valid Vue markup and descriptive titles
- [ ] All props documented with meaningful explanations and valid values
- [ ] Slot comments exist for every exposed slot
- [ ] Events are typed and documented with payload details
- [ ] Custom CSS variable or composable hooks are explained when exposed
- [ ] No commented-out code or stale examples remain

---

## Validation

1. `npm run dev`
2. Visit `http://localhost:3000/docs/<component-name>`
3. Confirm description, prop table, slots, events, and examples render without parser warnings
4. Interact with each example to verify it matches the intended behavior

---

## Quick Reference

```vue
<script setup lang="ts">
/**
 * [Summary]
 *
 * [Details]
 *
 * @component ccmExample
 * @category atom
 * @standards all-10
 *
 * @example Basic Usage
 * <ccmExample />
 */

const props = defineProps({
  // Category
  /** Explanation */
  propName: { type: String, default: '' }
})

const emit = defineEmits<{
  /** When X happens */
  eventName: [payload: PayloadType]
}>()
</script>

<!-- Slot comments describe purpose & fallbacks -->
<slot />
```
