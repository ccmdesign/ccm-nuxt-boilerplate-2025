# LLM-First Design System Documentation Structure

## Executive Summary

This document outlines a component documentation structure optimized for LLM consumption while remaining highly functional for human readers. The approach prioritizes **structured data**, **semantic clarity**, and **contextual completeness** over visual presentation.

---

## Core Principles

### 1. **Machine-Readable First, Human-Readable Always**
- Use structured formats (JSON, Markdown, YAML frontmatter)
- Provide semantic hierarchy with clear headings
- Each page must be self-contained and context-complete

### 2. **Explicit Over Implicit**
- Never assume prior knowledge
- Define all terms and relationships
- Provide complete context in every section

### 3. **Structured Data as Source of Truth**
- Maintain component metadata in JSON/YAML
- Use consistent schemas across all components
- Enable programmatic access to all documentation

### 4. **One Concern Per Section**
- Each section answers exactly one question
- Avoid mixing topics (e.g., usage with styling)
- Clear, descriptive section headings

---

## Component Page Structure

### **Metadata Block** (YAML frontmatter or JSON)
```yaml
---
component_name: "Button"
component_id: "btn-001"
category: "Actions"
status: "stable" # stable | beta | deprecated
version: "2.1.0"
last_updated: "2025-10-23"
a11y_compliant: true
platforms: ["web", "mobile"]
dependencies: []
related_components: ["IconButton", "Link"]
keywords: ["CTA", "submit", "action", "click"]
---
```

**Purpose**: Enables LLMs to quickly assess component relevance, relationships, and stability.

---

### 1. **Overview** (Required)
**What it is and why it exists**

```markdown
## Overview

The Button component is a clickable element that triggers an action or event. It is the primary component for user interactions that result in immediate responses (form submissions, navigation, dialogs).

**Primary use case**: Triggering immediate actions
**Key principle**: Use buttons for actions, links for navigation
```

**LLM Optimization**:
- First sentence defines WHAT it is
- Second sentence explains PRIMARY purpose
- Include key decision principle upfront

---

### 2. **When to Use** (Required)
**Clear decision criteria**

```markdown
## When to Use

Use Button when:
- The user needs to trigger an immediate action (submit, save, confirm)
- The action causes a state change in the application
- The action opens/closes UI elements (modals, dropdowns)
- The interaction should be keyboard accessible via Enter/Space

Do NOT use Button when:
- Navigating to a different URL (use Link instead)
- Toggling between states (use Toggle or Checkbox)
- Selecting from options (use Radio or Checkbox)
- The action is purely informational (use Text or Badge)
```

**LLM Optimization**:
- Provide positive AND negative criteria
- Use comparisons with alternative components
- Include specific examples

---

### 3. **When NOT to Use** (Required)
**Anti-patterns and alternatives**

```markdown
## When NOT to Use

### ❌ Don't use for navigation
**Why**: Buttons indicate actions, not navigation. This confuses screen readers and breaks semantic HTML.
**Use instead**: Link component
**Example**: "View Profile" should be a link, not a button

### ❌ Don't use for form labels
**Why**: Buttons are actionable elements, not descriptive text
**Use instead**: Label component or Text
**Example**: Field labels should use <label>, not buttons styled as text

### ❌ Don't nest buttons inside buttons
**Why**: Invalid HTML and unpredictable behavior
**Use instead**: Restructure your UI or use a single button with icons
**Example**: Card with action - make the entire card clickable or use a single button
```

**LLM Optimization**:
- Each anti-pattern includes WHY it's wrong
- Provides the correct alternative
- Concrete examples for each scenario

---

### 4. **Variants** (Required)
**All available configurations**

```markdown
## Variants

### Visual Variants
- `primary`: High emphasis, primary action (one per screen)
- `secondary`: Medium emphasis, secondary actions
- `tertiary`: Low emphasis, optional actions
- `destructive`: Irreversible or dangerous actions (delete, remove)
- `ghost`: Minimal visual weight, subtle actions

### Size Variants
- `small`: 32px height, compact layouts
- `medium`: 40px height (default)
- `large`: 48px height, prominent CTAs

### State Variants
- `default`: Normal interactive state
- `hover`: Visual feedback on pointer hover
- `focus`: Keyboard focus indicator
- `active`: Pressed state
- `disabled`: Non-interactive state
- `loading`: Action in progress

**Variant Selection Decision Tree**:
1. Is this the primary action? → Use `primary`
2. Is this a secondary action? → Use `secondary`
3. Is this destructive? → Use `destructive`
4. Is this subtle/optional? → Use `ghost` or `tertiary`
```

**LLM Optimization**:
- Each variant includes WHEN to use it
- Provides decision tree for selection
- Describes functional purpose, not just appearance

---

### 5. **Anatomy** (Required)
**Component structure and parts**

```markdown
## Anatomy

```
[Icon] [Label] [Badge]
  ↓       ↓       ↓
 Optional Required Optional
```

### Required Elements
- **Label**: Text describing the action (required for accessibility)
  - Format: Verb + Noun (e.g., "Save Draft", "Delete Item")
  - Max length: 25 characters recommended
  - Must be visible to screen readers

### Optional Elements
- **Leading Icon**: Visual reinforcement of action
  - Size: 16px or 20px based on button size
  - Position: 8px left padding from label
- **Trailing Icon**: Indicates additional interaction (dropdown, external)
- **Badge**: Numeric indicator (notifications, count)
```

**LLM Optimization**:
- Explicit required vs optional designation
- Technical specifications for each part
- Accessibility implications noted

---

### 6. **Props/Parameters** (Required for code-based systems)
**API definition in structured format**

```markdown
## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'destructive' \| 'ghost'` | `'secondary'` | No | Visual style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | No | Button size |
| `disabled` | `boolean` | `false` | No | Disables interaction |
| `loading` | `boolean` | `false` | No | Shows loading state |
| `fullWidth` | `boolean` | `false` | No | Expands to container width |
| `icon` | `IconComponent` | `undefined` | No | Leading icon component |
| `iconPosition` | `'leading' \| 'trailing'` | `'leading'` | No | Icon placement |
| `onClick` | `(event: MouseEvent) => void` | - | Yes | Click handler function |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | No | HTML button type |
| `ariaLabel` | `string` | - | No | Accessible label override |
| `ariaDescribedBy` | `string` | - | No | ID of describing element |

### Prop Combinations That Should Not Be Used
- `disabled={true}` + `loading={true}` → Redundant, use only `loading`
- `variant="destructive"` + `type="submit"` → Dangerous, use explicit confirmation instead
```

**LLM Optimization**:
- Complete type definitions
- Explicit defaults
- Documents invalid combinations
- Accessibility props included

---

### 7. **Usage Examples** (Required)
**Complete, runnable code with context**

```markdown
## Usage Examples

### Example 1: Primary Action in Form
**Context**: Submit button for a login form
**Why this pattern**: Primary action, form submission, loading state needed

```tsx
import { Button } from '@/components/Button';
import { useState } from 'react';

function LoginForm() {
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // API call logic
    await loginUser();
    setLoading(false);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" name="email" />
      <input type="password" name="password" />
      <Button
        type="submit"
        variant="primary"
        loading={loading}
        fullWidth
      >
        Sign In
      </Button>
    </form>
  );
}
```

**Key decisions in this example**:
- `variant="primary"` because it's the main form action
- `type="submit"` to trigger form submission
- `loading` state prevents double-submission
- `fullWidth` for mobile-friendly layout

### Example 2: Destructive Action with Confirmation
**Context**: Delete button that requires confirmation
**Why this pattern**: Prevents accidental data loss

```tsx
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { useState } from 'react';

function DeleteAccountButton() {
  const [showConfirm, setShowConfirm] = useState(false);
  
  return (
    <>
      <Button
        variant="destructive"
        onClick={() => setShowConfirm(true)}
        icon={<TrashIcon />}
      >
        Delete Account
      </Button>
      
      {showConfirm && (
        <Dialog
          title="Delete Account?"
          message="This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
```

**Key decisions in this example**:
- `variant="destructive"` signals dangerous action
- Confirmation dialog prevents accidents
- Icon reinforces the destructive nature
```

**LLM Optimization**:
- Complete, importable code
- Explains WHY each choice was made
- Includes all necessary imports
- Shows realistic state management
- Context paragraph explains the scenario

---

### 8. **Accessibility** (Required)
**Complete a11y requirements**

```markdown
## Accessibility

### Requirements
✅ Must have accessible name (visible label or aria-label)
✅ Must be keyboard accessible (Tab to focus, Enter/Space to activate)
✅ Must have visible focus indicator (outline or ring)
✅ Must have sufficient color contrast (4.5:1 minimum)
✅ Must communicate state changes to screen readers
✅ Loading state must announce "Loading" to screen readers

### ARIA Implementation
```tsx
// Minimum required for accessibility
<button
  type="button"
  aria-label="Save draft"  // If no visible label
  aria-describedby="save-help-text"  // Optional description
  aria-busy={loading}  // Announces loading state
  aria-disabled={disabled}  // Screen reader announcement
  disabled={disabled}  // Also prevents interaction
>
  Save Draft
</button>
```

### Screen Reader Announcements
- Default button: Announces "Save Draft, button"
- Disabled button: Announces "Save Draft, button, disabled"
- Loading button: Announces "Loading, Save Draft, button"
- With description: Announces "Save Draft, button, [description text]"

### Keyboard Interactions
| Key | Action |
|-----|--------|
| Tab | Moves focus to button |
| Shift + Tab | Moves focus to previous element |
| Enter | Activates button |
| Space | Activates button |

### Testing Checklist
- [ ] Can be accessed via keyboard only
- [ ] Has visible focus indicator
- [ ] Screen reader announces correctly
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Works with browser zoom up to 200%
- [ ] Loading state is announced
```

**LLM Optimization**:
- Checklist format for verification
- Code examples show correct implementation
- Explains WHAT screen readers announce
- Includes testing criteria

---

### 9. **Content Guidelines** (Required)
**Writing rules for labels**

```markdown
## Content Guidelines

### Button Labels

#### ✅ DO
- Start with a verb: "Save Changes", "Delete Item", "Send Message"
- Be specific: "Download PDF" not "Download"
- Keep short: 1-3 words ideal, 25 characters maximum
- Use sentence case: "Save draft" not "Save Draft"
- Match action consequence: "Delete account" not "Remove"

#### ❌ DON'T
- Use "Click here" or "Click to..." (redundant)
- End with punctuation
- Use vague labels: "Submit", "OK", "Continue"
- Use ALL CAPS (except acronyms like "PDF")
- Combine multiple actions: "Save and Close"

### Label Decision Tree
1. Is there only one possible action? → Use verb only ("Save", "Submit")
2. Are there multiple similar actions? → Add object ("Save Draft" vs "Save and Publish")
3. Is context obvious? → Use short form ("Save")
4. Is context unclear? → Add clarification ("Save Changes")

### Examples by Context

| Context | ❌ Avoid | ✅ Use | Why |
|---------|----------|--------|-----|
| Saving form | "Submit" | "Save Profile" | Specific about what's being saved |
| Deleting item | "OK" | "Delete Photo" | Clear about consequence |
| Confirmation | "Yes" | "Confirm Purchase" | States the action being confirmed |
| Download | "Click Here" | "Download Invoice" | Describes what will be downloaded |
```

**LLM Optimization**:
- Decision tree for common scenarios
- Side-by-side good/bad examples
- Explains rationale for each rule

---

### 10. **Behavior** (Required)
**Interaction patterns and state changes**

```markdown

## Behavior

### Click/Tap Interaction
1. User hovers → Button shows hover state (if pointer device)
2. User clicks/taps → Button shows active state
3. onClick handler executes
4. Button returns to default or shows result state (success/error)

### Loading State Behavior
- Button becomes non-interactive
- Label remains visible
- Spinner appears (replacing icon if present)
- `aria-busy="true"` announces to screen readers
- Cannot be interrupted by user

### Disabled State Behavior
- Not focusable via keyboard
- No hover effects
- Cursor shows "not-allowed"
- Cannot be clicked
- Appears visually de-emphasized

### State Transitions
```
Default → Hover → Active → Loading → Success
   ↓        ↓        ↓                    ↓
Disabled ← Focus ← Default ← ─ ─ ─ ─ ─ ─ ┘
```

### Focus Management
- Button receives focus when tabbed to
- Focus is NOT removed on click (remains for keyboard users)
- Loading state maintains focus
- Disabled buttons cannot receive focus
```

**LLM Optimization**:
- State machine diagram
- Sequential interaction flow
- Explains what happens at each step

---

### 11. **Responsive Behavior** (If applicable)
**How component adapts across viewports**

```markdown
## Responsive Behavior

### Mobile (< 768px)
- Minimum touch target: 44x44px (iOS) / 48x48px (Android)
- Increase button padding for easier tapping
- Consider full-width buttons in modals/forms
- Stack multiple buttons vertically with 12px gap

### Tablet (768px - 1024px)
- Use default sizing
- Side-by-side buttons acceptable
- Maintain minimum 8px gap between adjacent buttons

### Desktop (> 1024px)
- Use default sizing
- Group related buttons with 8px gap
- Align buttons right in forms (primary action last)

### Button Group Responsive Patterns

**Mobile**:
```tsx
<ButtonGroup orientation="vertical" fullWidth>
  <Button variant="primary">Save Changes</Button>
  <Button variant="secondary">Cancel</Button>
</ButtonGroup>
```

**Desktop**:
```tsx
<ButtonGroup orientation="horizontal" alignment="right">
  <Button variant="secondary">Cancel</Button>
  <Button variant="primary">Save Changes</Button>
</ButtonGroup>
```
```

**LLM Optimization**:
- Explicit breakpoints with pixel values
- Different patterns for different devices
- Code examples show implementation

---

### 12. **Design Tokens** (Required)
**Visual specifications in structured format**

```json
{
  "button": {
    "sizes": {
      "small": {
        "height": "32px",
        "paddingX": "12px",
        "paddingY": "6px",
        "fontSize": "14px",
        "lineHeight": "20px",
        "iconSize": "16px"
      },
      "medium": {
        "height": "40px",
        "paddingX": "16px",
        "paddingY": "10px",
        "fontSize": "16px",
        "lineHeight": "20px",
        "iconSize": "20px"
      },
      "large": {
        "height": "48px",
        "paddingX": "20px",
        "paddingY": "14px",
        "fontSize": "18px",
        "lineHeight": "20px",
        "iconSize": "24px"
      }
    },
    "variants": {
      "primary": {
        "background": "{color.primary.500}",
        "backgroundHover": "{color.primary.600}",
        "backgroundActive": "{color.primary.700}",
        "backgroundDisabled": "{color.neutral.100}",
        "text": "{color.white}",
        "textDisabled": "{color.neutral.400}",
        "border": "none"
      },
      "secondary": {
        "background": "{color.neutral.100}",
        "backgroundHover": "{color.neutral.200}",
        "backgroundActive": "{color.neutral.300}",
        "text": "{color.neutral.900}",
        "border": "1px solid {color.neutral.300}"
      }
    },
    "spacing": {
      "iconGap": "8px",
      "groupGap": "8px",
      "stackGap": "12px"
    },
    "animation": {
      "transition": "all 150ms cubic-bezier(0.4, 0, 0.2, 1)"
    }
  }
}
```

**LLM Optimization**:
- Machine-readable JSON format
- References to token system
- Complete specification for each variant

---

### 13. **Related Components** (Required)
**Component relationships and alternatives**

```markdown
## Related Components

### Alternatives (Choose Instead)
- **Link**: For navigation to different URLs
- **IconButton**: For icon-only actions in tight spaces
- **Toggle**: For binary state changes
- **MenuButton**: For revealing a menu of options

### Compositions (Use Together)
- **ButtonGroup**: Grouping related actions
- **Tooltip**: Additional context on hover
- **Badge**: Numeric indicators on buttons
- **Icon**: Visual reinforcement of action

### Decision Matrix

| If you need... | Use... | Not... |
|----------------|--------|---------|
| Navigate to URL | Link | Button |
| Icon only, no label | IconButton | Button with icon |
| Toggle between states | Toggle/Switch | Button |
| Choose from options | Select/Dropdown | Button |
| Open context menu | MenuButton | Button + Menu |
| Split primary + options | SplitButton | Multiple buttons |
```

**LLM Optimization**:
- Clear alternatives for common confusion
- Decision matrix for selection
- Shows relationships between components

---

### 14. **Migration/Changelog** (If updating)
**Version history and breaking changes**

```markdown
## Changelog

### v2.1.0 (2025-10-23) - Current
**Added**:
- New `ghost` variant for minimal button style
- `iconPosition` prop for trailing icon placement

**Changed**:
- Loading spinner size now matches icon size

**Migration from v2.0**:
No breaking changes, backward compatible.

### v2.0.0 (2025-08-15)
**BREAKING CHANGES**:
- Removed `outlined` variant → Use `secondary` instead
- Renamed `danger` → `destructive`
- Changed `isLoading` → `loading`

**Migration from v1.x**:
```tsx
// v1.x
<Button variant="outlined" danger isLoading>

// v2.x
<Button variant="destructive" loading>
```

Why these changes:
- Simplified variant system (3 variants → more semantic naming)
- Aligned prop naming with industry standards
- Removed redundant `outlined` (secondary achieves same goal)
```

**LLM Optimization**:
- Clear breaking changes section
- Side-by-side migration examples
- Explains rationale for changes

---

## Metadata Schema Definition

For consistency across all components, use this JSON schema:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["component_name", "component_id", "category", "status", "version"],
  "properties": {
    "component_name": {
      "type": "string",
      "description": "Display name of the component"
    },
    "component_id": {
      "type": "string",
      "pattern": "^[a-z]+-[0-9]+$",
      "description": "Unique identifier (e.g., btn-001)"
    },
    "category": {
      "type": "string",
      "enum": ["Actions", "Inputs", "Layout", "Navigation", "Feedback", "Data Display", "Overlay"],
      "description": "Primary category"
    },
    "status": {
      "type": "string",
      "enum": ["stable", "beta", "alpha", "deprecated"],
      "description": "Component maturity level"
    },
    "version": {
      "type": "string",
      "pattern": "^[0-9]+\\.[0-9]+\\.[0-9]+$",
      "description": "Semantic version"
    },
    "last_updated": {
      "type": "string",
      "format": "date",
      "description": "ISO 8601 date"
    },
    "a11y_compliant": {
      "type": "boolean",
      "description": "WCAG 2.1 AA compliance"
    },
    "platforms": {
      "type": "array",
      "items": {
        "type": "string",
        "enum": ["web", "ios", "android", "desktop"]
      }
    },
    "dependencies": {
      "type": "array",
      "items": {"type": "string"},
      "description": "Required component dependencies"
    },
    "related_components": {
      "type": "array",
      "items": {"type": "string"},
      "description": "Frequently used together"
    },
    "keywords": {
      "type": "array",
      "items": {"type": "string"},
      "description": "Search terms"
    }
  }
}
```

---

## File Format Recommendations

### Primary Format: Markdown + YAML Frontmatter
**Why**: Best balance of human readability and machine parseability

```markdown
---
component_name: "Button"
component_id: "btn-001"
[...metadata...]
---

# Button

## Overview
[content]
```

### Supplementary Formats

1. **JSON Schema** (`component.schema.json`)
   - Props/parameters definition
   - For automated validation and IDE autocomplete

2. **Design Tokens** (`button.tokens.json`)
   - Visual specifications
   - For design tool integration

3. **Examples** (`button.examples.tsx`)
   - Runnable code examples
   - For documentation playground

---

## Directory Structure

```
design-system/
├── components/
│   ├── button/
│   │   ├── button.md                 # Main documentation
│   │   ├── button.schema.json        # Props schema
│   │   ├── button.tokens.json        # Design tokens
│   │   ├── button.examples.tsx       # Code examples
│   │   └── button.test.a11y.ts      # Accessibility tests
│   ├── input/
│   │   └── [same structure]
│   └── [other components]/
├── patterns/
│   └── form-validation/
│       └── form-validation.md
├── foundations/
│   ├── color/
│   ├── typography/
│   └── spacing/
└── guidelines/
    ├── accessibility.md
    ├── content-guidelines.md
    └── responsive-design.md
```

---

## LLM Optimization Checklist

For every component page, ensure:

- [ ] **Metadata block** present with all required fields
- [ ] **Self-contained**: No references to "see above" or "as mentioned"
- [ ] **Explicit relationships**: All dependencies and alternatives named
- [ ] **Complete examples**: All imports, full working code
- [ ] **Decision trees**: Help LLM choose between alternatives
- [ ] **Structured data**: JSON/YAML for machine-readable specs
- [ ] **Clear hierarchy**: H2 for major sections, H3 for subsections
- [ ] **Semantic keywords**: Use consistent terminology
- [ ] **Context in examples**: Explain WHY, not just WHAT
- [ ] **Anti-patterns documented**: Show what NOT to do
- [ ] **Accessibility complete**: All ARIA, keyboard, SR info
- [ ] **No ambiguity**: Define all terms, avoid jargon
- [ ] **Search-optimized**: Keywords in metadata and headings
- [ ] **Versioned**: Clear changelog with migration paths

---

## What to AVOID

### ❌ Avoid These Patterns:

1. **Fragmented information**
   - Bad: "See the accessibility section for keyboard navigation"
   - Good: Include keyboard nav in behavior section with link to a11y

2. **Implicit knowledge**
   - Bad: "Use the standard icon size"
   - Good: "Use 20px icon size (defined in design tokens)"

3. **Vague decision criteria**
   - Bad: "Use primary button for important actions"
   - Good: "Use primary button for the single most important action per screen"

4. **Incomplete examples**
   - Bad: `<Button>Click me</Button>`
   - Good: Full example with imports, state, and context

5. **Images without alt text**
   - Bad: `![](button-anatomy.png)`
   - Good: `![Diagram showing button anatomy with labeled parts: icon, label, and badge](button-anatomy.png)`

6. **Nested navigation**
   - Bad: Documentation that requires reading 5 pages to understand
   - Good: Each page is complete and self-contained

7. **Visual-only specifications**
   - Bad: "Buttons should look professional"
   - Good: "Primary button: 16px Roboto Medium, 40px height, 16px horizontal padding"

---

## Additional Sections (Optional but Recommended)

### 15. **Performance Considerations**
- Rendering cost
- Re-render optimization
- Bundle size impact

### 16. **Testing Guidelines**
- Unit test examples
- Integration test patterns
- Visual regression test setup

### 17. **Theming**
- How to customize for specific brands
- Token override patterns
- Dark mode considerations

### 18. **Internationalization**
- RTL support
- Text expansion considerations
- Cultural adaptations

### 19. **Browser Support**
- Supported browsers and versions
- Known issues and workarounds
- Polyfills required

### 20. **FAQ / Troubleshooting**
- Common issues
- Solutions to frequent problems
- Edge cases

---

## Implementation Tips

### For Maximum LLM Effectiveness:

1. **Use consistent section names** across all components
   - Don't use "How to Use" on Button and "Usage" on Input
   - Maintain identical H2 structure for pattern recognition

2. **Link liberally**
   - Link to related components
   - Link to patterns that use this component
   - Link to foundations (colors, spacing, etc.)

3. **Provide context in every section**
   - Each section should make sense if read in isolation
   - Don't rely on information from other sections

4. **Use structured data wherever possible**
   - Tables for props
   - JSON for tokens
   - YAML for metadata
   - Lists for requirements

5. **Include decision-making frameworks**
   - Decision trees
   - Comparison matrices
   - "If X, then Y" statements

6. **Write for scanning**
   - Bold key terms
   - Use tables for comparisons
   - Bullet points for lists
   - Code blocks for examples

7. **Maintain a glossary**
   - Define all technical terms
   - Link to glossary from first use
   - Keep definitions with component docs too

---

## Validation

To test if your documentation is LLM-ready:

1. **Can an LLM answer**: "When should I use Component X vs Component Y?"
2. **Can an LLM generate**: Complete, runnable code example
3. **Can an LLM identify**: All required props and their types
4. **Can an LLM explain**: Why a specific pattern is used
5. **Can an LLM list**: All accessibility requirements
6. **Can an LLM determine**: If a component is appropriate for a use case

If any answer is "no", the documentation needs more structure and context.

---

## Summary

This structure prioritizes:
- **Completeness**: Every question answered in one place
- **Clarity**: Explicit over implicit, specific over vague
- **Structure**: Machine-readable formats alongside prose
- **Context**: Each section is self-contained
- **Decisions**: Frameworks for choosing between options
- **Examples**: Complete, realistic, explained code

The goal is documentation that serves both human developers and AI coding agents equally well, enabling autonomous, accurate component selection and implementation.