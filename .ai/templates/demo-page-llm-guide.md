# Demo Page Authoring Guide

## Mission
- Build a Nuxt page in `src/pages/docs/demos/` that exercises every public prop, slot, and state of one design system component (`ccm*`).
- Favor clarity over flourish: short sections, obvious labels, minimal interactivity unless it showcases a behaviour.

## Preflight Checklist
- Read the component docs in `src/content/docs/components/` to list props, slots, and supported tokens.
- Inspect the component file in `src/components/ds/` to confirm enum values (variants, sizes, colors, etc.).
- Decide whether the component behaves inline, block, or as a layout container. This choice drives `.cluster`, `.stack`, or `.grid` usage.

## File Skeleton
```
<script setup lang="ts">
definePageMeta({
  layout: 'default',
  hero: {
    brow: 'Component demos',
    title: 'Component Name demos',
    tagline: 'Interactive coverage of the component API',
    size: 'l'
  }
})
</script>

<template>
  <ccmSection>
    <!-- sections go here -->
  </ccmSection>
</template>
```
- Add more `<ccmSection>` blocks as needed (one section per prop group is ideal).
- Avoid additional scripts unless you need reactive state for toggles (keep it lean).

## Section Patterns
- **Variants / Sizes / Colors:**
  - Inline components (buttons, chips, toggles): wrap the example set in `<div class="cluster" data-space="xs">` (or omit `data-space` if default spacing fits).
  - Block components (form-field, accordion): use `<div class="stack">` so each example spans a full line.
  - Layout / container components (card, grid): use `<div class="grid">` with enough children to show layout behaviour.
- **Slot Content:** Provide explicit markup that demonstrates slot usage; wrap in `.stack` to keep samples separated.
- **Stateful Props:** For booleans like `disabled`, show both true/false versions side by side in the same cluster/stack.
- **ARIA / A11y Flags:** If the component exposes ARIA-related props, include at least one example highlighting them and note their effect in surrounding text.

## Documentation Sync
- Generated fragments live in `src/pages/docs/demos/_docs/ccm-<component>.html`. Treat them as build artifacts—never edit by hand.
- Regenerate a fragment with `npm run docs:sync -- <component>` (accepts names like `ccm-button`, `ccmButton`, or a path). Use `npm run docs:sync -- --all` when you need a full refresh.
- `npm run dev` runs the docs watcher in parallel, so fragments refresh automatically while you work. The manual command is mainly for CI or one-off updates.
- In a demo page:
  - Import the fragment: `import documentationHtml from './_docs/ccm-button.html?raw'`
  - Expose it in `<script setup>`: `const documentationFragment = documentationHtml`
  - Render it inside a final section:
```
<ccmSection>
  <div class="stack">
    <h2>Documentation</h2>
    <div v-html="documentationFragment" />
  </div>
</ccmSection>
```
- The fragment already wraps each JSDoc block in `<article>` elements with paragraphs and description lists. Just inject it; do not parse, reorder, or reformat the content.

## Content Rules
- Keep headings sequential (`<h2>` inside each `ccmSection`). Name sections after the prop or concept you are demonstrating.
- Example labels should be literal and explain the state, e.g. `Disabled (primary)` or `Size: xl`.
- Use semantic HTML inside slots—`<label>`, `<p>`, `<ul>`—to convey intent.
- No lorem ipsum; prefer short, meaningful copy tied to the component.

## Layout Heuristics
- `.cluster` = horizontally grouped inline elements (buttons, chips). Switch to `.stack` if the content wraps awkwardly on small widths.
- `.stack` = vertical list of block elements (form fields, accordions, anything full-width).
- `.grid` = multi-column components that are supposed to lay out cards/panels. Apply `data-columns` attributes only if the component requires it.
- You can nest layout utilities: e.g. a `.stack` containing multiple `.cluster` blocks for grouped controls.

## Optional Interactivity
- Only introduce reactive state when it teaches a behaviour (toggling `disabled`, switching `aria-pressed`, etc.).
- Keep state local via `ref`/`reactive`, log actions with `console.log` only if the component benefits from visible feedback. Prefer inline text feedback instead of complex widgets.

## Finishing Pass
- Confirm each prop value from the component API is represented at least once.
- Ensure the page renders without warnings when Nuxt loads (no missing imports, no duplicate IDs).
- Check spacing: clusters should not overflow; stacks should not feel cramped.
- Keep `<style scoped>` blocks empty unless you need a one-off layout helper (rare). If you add styles, document why in a comment.

## Delivery Checklist
- File saved at `src/pages/docs/demos/ccm-<component>-demo.vue`.
- Hero metadata references the component by name.
- Sections cover: variants, colors/theme options, sizes, slot usage, stateful props, and layout behaviours relevant to the component.
- Layout utilities (`cluster`, `stack`, `grid`) match the component’s natural display characteristics.

