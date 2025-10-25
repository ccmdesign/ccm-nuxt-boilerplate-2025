# Create Component

Creates a complete component from a specification draft, generating:
1. Component file (`src/components/ds/ccm{ComponentName}.vue`)
2. Documentation page (`src/content/docs/components/ccm{ComponentName}.md`)
3. Demo page (`src/pages/docs/components/ccm{ComponentName}-demo.vue`)

## Usage

```bash
/create-component <draft-file-or-component-name>
```

**Arguments:**
- `<draft-file-or-component-name>`: Either:
  - Path to spec draft file: `_process/spec-drafts/component-specs/button-group-draft.md`
  - Component name: `button-group` or `ccmButtonGroup`

## Examples

```bash
# Using draft file path
/create-component _process/spec-drafts/component-specs/button-group-draft.md

# Using component name (looks for draft automatically)
/create-component button-group
/create-component ccmButtonGroup
```

---

## Workflow

### Step 1: Locate and Read Specification Draft

1. **If argument is a file path**: Read the file directly
2. **If argument is a component name**: Search for draft file:
   - Try `_process/spec-drafts/component-specs/{name}-draft.md`
   - Try `_process/spec-drafts/component-specs/ccm{Name}-draft.md`
   - Try glob pattern: `_process/spec-drafts/component-specs/*{name}*.md`

3. **If no draft found**: ERROR and stop
   - Message: "No draft specification found for '{name}'. Please create a draft first using /component-draft"

### Step 2: Extract Component Information from Draft

Parse the draft file to extract:

**Required fields:**
- Component name (from "Component Name:" section)
- Component purpose (from "Purpose:" section)
- Component props (from "Component API" section)
- Component slots (from "Slots" section)
- Component variants (from "Variants" section)
- CSS variables (from "CSS Variable Naming" section)
- Design tokens (from "Design Token Integration" section)
- Accessibility requirements (from "Accessibility Requirements" section)
- Usage examples (from "Usage Examples" section)

**Optional fields:**
- Reference link (from "Reference:" section)
- Events (from "Events" section if present)

### Step 3: Generate Component File

Create `src/components/ds/ccm{ComponentName}.vue`

**Use the "Component Template Structure" section from the draft as the base.**

**Requirements** (verify against [Component Standards](src/content/docs/guidelines/component-standards.md)):
- ✅ All 10 component standards must be met
- ✅ CSS variables use `--_ccm-{component}-*` pattern (Standard 1)
- ✅ Props map to CSS variables via `:style` binding (Standard 2)
- ✅ `defineOptions({ inheritAttrs })` with env check (Standard 3)
- ✅ `<style scoped>` with root class (Standard 4)
- ✅ ARIA attributes for accessibility (Standard 5)
- ✅ Props organized by category with comments (Standard 6)
- ✅ All props are used (Standard 7)
- ✅ Production-ready defaults (Standard 8)
- ✅ Functional slot fallbacks (Standard 9)
- ✅ Positional slot naming (Standard 10)

**Template to use:**
```vue
<template>
  {/* Extract from "Component Template Structure" section of draft */}
</template>

<script setup>
{/* Use props, computed, and logic from draft */}
</script>

<style scoped>
{/* Use CSS from draft */}
</style>
```

**Important notes:**
- Copy the COMPLETE template from the draft spec
- Ensure all props are organized by category (Structural, Content, Visual, Accessibility, Behavior)
- Verify all CSS variables follow naming convention
- Include all variants with attribute selectors
- Add TypeScript interfaces if props use objects

### Step 4: Generate Documentation Page

Create `src/content/docs/components/ccm{ComponentName}.md`

**Use** [Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md) **structure**.

**Source content from draft**:
- Frontmatter: Use "Initial Documentation Draft" section frontmatter from draft
- Overview: Use "Overview" section from draft
- When to Use: Use "Use Cases" section from draft
- Variants & Configuration: Use "Component API" section from draft
- CSS Variables & Styling: Use "CSS Variable Naming" and "Design Token Integration" sections
- Usage Examples: Use "Usage Examples" section from draft
- Accessibility: Use "Accessibility Requirements" section from draft
- Props Reference: Generate table from "Component API" section
- Slots Reference: Use "Slots" section from draft
- Related Components: Use "Related Components" section from draft

**Template structure:**

```markdown
---
{/* Use frontmatter from "Initial Documentation Draft" section */}
title: ccm{ComponentName}
description: {/* from draft */}
published: false
status: draft
priority: medium
category: {/* from draft */}
version: 0.1.0
last_updated: {/* current date */}
a11y_compliant: false
platforms: [web]
dependencies: []
related_components: []
keywords: []
demo_url: /docs/components/ccm{ComponentName}-demo
---

# ccm{ComponentName}

[🎨 View Live Demo](/docs/components/ccm{ComponentName}-demo)

{/* Follow Component Documentation Blueprint structure */}
{/* Extract content from corresponding draft sections */}
```

**Required sections** (Priority 1 from blueprint):
1. Frontmatter (with demo_url)
2. Overview
3. When to Use
4. Variants & Configuration
5. CSS Variables & Styling
6. Usage Examples
7. Accessibility
8. Props Reference
9. Slots Reference
10. Related Components
11. Design Tokens

### Step 5: Generate Demo Page

Create `src/pages/docs/components/ccm{ComponentName}-demo.vue`

**Use** [Demo Page Blueprint](src/content/docs/guidelines/demo-page-blueprint.md) **template**.

**Generate demo sections based on component features:**

1. **Hero** (always): Component name, description, link to docs
2. **Basic Examples** (always): Simple default usage
3. **Sizes** (if component has `size` prop): Show all sizes
4. **Variants** (if component has `variant` prop): Show all variants
5. **Interactive Examples** (if component has events or interactive features): Add state management
6. **States** (if component has disabled/loading/error states): Show all states
7. **Real-World Use Cases** (always): Extract from draft "Usage Examples" or "Use Cases"
8. **Comparison Grid** (optional): Size × variant comparison

**Template structure:**

```vue
<template>
  <div class="demo-page">
    <!-- Hero -->
    <ccmHero>
      <template #top>
        <ccmTopbar />
      </template>

      <hgroup>
        <p class="brow">Component Demo</p>
        <h1>ccm{ComponentName}</h1>
        <p class="tagline">{/* description from draft */}</p>
      </hgroup>

      <template #bottom>
        <div class="demo-page__hero-actions">
          <NuxtLink to="/docs/components/ccm{ComponentName}" class="demo-page__docs-link">
            📖 View Documentation
          </NuxtLink>
        </div>
      </template>
    </ccmHero>

    <!-- Main Content -->
    <ccmSection>
      <div class="demo-container">
        {/* Generate sections based on component features */}
      </div>
    </ccmSection>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

{/* Generate state management based on interactive features */}
</script>

<style scoped>
{/* Use standard demo page CSS from blueprint */}
</style>
```

**Use ALL standard CSS classes from Demo Page Blueprint** (IMPORTANT):
- `.demo-page`
- `.demo-container`
- `.demo-section`
- `.demo-section h2`
- `.demo-section h3`
- `.demo-section__description`
- `.demo-group`
- `.demo-comparison-grid`
- `.demo-comparison-row`
- `.demo-comparison-label`
- `.demo-state`
- `.demo-reset-button`
- `.demo-page__hero-actions`
- `.demo-page__docs-link`

### Step 6: Verification & Summary

After creating all 3 files, verify:

**Component File Verification:**
- [ ] All 10 component standards met
- [ ] File created at `src/components/ds/ccm{ComponentName}.vue`
- [ ] Template matches spec draft
- [ ] All props defined and used
- [ ] CSS variables follow naming convention
- [ ] Accessibility attributes included

**Documentation Page Verification:**
- [ ] File created at `src/content/docs/components/ccm{ComponentName}.md`
- [ ] Frontmatter complete with demo_url
- [ ] All Priority 1 sections present
- [ ] Usage examples included
- [ ] Props reference table complete
- [ ] Link to demo page included

**Demo Page Verification:**
- [ ] File created at `src/pages/docs/components/ccm{ComponentName}-demo.vue`
- [ ] Hero section with docs link
- [ ] All applicable demo sections included
- [ ] Standard CSS classes used
- [ ] Interactive state managed correctly
- [ ] Responsive styles included

**Output Summary:**

Provide a summary to the user:

```
✅ Component created successfully!

Files created:
1. Component: src/components/ds/ccm{ComponentName}.vue
2. Documentation: src/content/docs/components/ccm{ComponentName}.md
3. Demo: src/pages/docs/components/ccm{ComponentName}-demo.vue

Summary:
- Props: {count} ({list main props})
- Variants: {count} ({list variants})
- Slots: {count} ({list slots})
- Events: {count} ({list events if any})

Next steps:
1. Review generated files for accuracy
2. Test component in isolation
3. Run: npm run dev
4. Visit: http://localhost:3000/docs/components/ccm{ComponentName}-demo
5. Update documentation frontmatter: published: true, status: stable
6. Add component to component index/navigation
```

---

## Error Handling

### No Draft Found
```
❌ Error: No draft specification found for '{name}'

Searched:
- _process/spec-drafts/component-specs/{name}-draft.md
- _process/spec-drafts/component-specs/ccm{Name}-draft.md

Please create a draft first using:
/component-draft {name}
```

### File Already Exists
```
⚠️ Warning: Files already exist for '{componentName}'

Existing files:
- src/components/ds/ccm{ComponentName}.vue
- src/content/docs/components/ccm{ComponentName}.md
- src/pages/docs/components/ccm{ComponentName}-demo.vue

Overwrite? (y/n)
```

If user says **no**: Cancel and exit
If user says **yes**: Proceed with backup

**Backup pattern**: Move existing files to `_backup/{timestamp}/`

### Incomplete Draft Specification
```
⚠️ Warning: Draft specification is incomplete

Missing required sections:
- Component Template Structure
- Component API
- Usage Examples

Please complete the draft before generating component files.
```

### Invalid Component Name
```
❌ Error: Invalid component name '{name}'

Component names must:
- Start with 'ccm' (or will be prefixed automatically)
- Use PascalCase (ccmButton, ccmButtonGroup)
- Contain only alphanumeric characters
- Not contain spaces or special characters

Examples:
✅ ccmButton
✅ button (will become ccmButton)
✅ ccmButtonGroup
✅ button-group (will become ccmButtonGroup)
```

---

## Implementation Guidelines

### Parsing the Draft Spec

**Extract component name:**
```
Pattern: **Component Name:** `{name}`
Example: **Component Name:** `ccmButtonGroup`
```

**Extract props:**
```
Look for "Component API" section
Parse TypeScript-style prop definitions
Organize by category (Structural, Content, Visual, Accessibility, Behavior)
```

**Extract CSS variables:**
```
Look for "CSS Variable Naming" section
Extract all `--_ccm-{component}-*` variables
Map to design tokens
```

**Extract usage examples:**
```
Look for "Usage Examples" section
Extract code blocks with ```vue markers
Use first 3-5 examples for demo page
```

### Generating Prop Tables

For documentation markdown, generate tables:

```markdown
| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| size | String | 'm' | No | Size variant (s, m, l, xl) |
| variant | String | 'default' | No | Visual style variant |
```

### Generating Demo Sections

**Decision logic:**

```javascript
// If component has size prop
if (hasSizeProp) {
  generateSizesSection()
}

// If component has variant prop
if (hasVariantProp) {
  generateVariantsSection()
}

// If component has events
if (hasEvents) {
  generateInteractiveSection()
}

// If component has disabled/loading states
if (hasStates) {
  generateStatesSection()
}

// Always generate
generateBasicSection()
generateRealWorldSection()
```

---

## Related Documents

- [Component Standards](src/content/docs/guidelines/component-standards.md) - All 10 standards for components
- [Component Documentation Blueprint](src/content/docs/guidelines/component-documentation-blueprint.md) - Documentation structure
- [Demo Page Blueprint](src/content/docs/guidelines/demo-page-blueprint.md) - Demo page structure
- [Component Development Guide](src/content/docs/guidelines/component-development-guide.md) - Development patterns

---

## Notes

- This command **creates** files, it does not update existing components
- To update an existing component, manually edit the files
- The draft specification is the **single source of truth**
- All generated content should match the draft
- Any deviations from the draft should be documented in code comments
