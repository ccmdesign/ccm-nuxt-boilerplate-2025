# Component Specification Drafting Skill

**Skill Name:** `drafting-components`

## Purpose

Generates comprehensive component specification drafts following the project's 10 Component Standards and CUBE CSS methodology.

## When Claude triggers this skill

Claude will automatically use this skill when:
- User requests "component spec" or "component draft"
- User says "create a new component" with a component name
- User mentions "design a [component-name] component"
- User provides a reference implementation to adapt
- User explicitly invokes the skill

## What it does

1. **Reads prerequisites** - Component Standards, Documentation Blueprint, Design Decisions, example specs
2. **Analyzes references** (if provided) - Extracts patterns, adapts to our system, never copies
3. **Verifies design tokens** - Checks existing tokens first, only proposes new if necessary
4. **Generates specification** - Complete spec document with 20 sections
5. **Creates doc draft** - Initial documentation for official docs
6. **Provides summary** - Next steps and review items

## Output

Creates a specification document at:
```
_process/spec-drafts/component-specs/{component-name}-draft.md
```

## Key features

- ✅ **Concise**: References existing docs instead of duplicating (under 300 lines vs 500+ in slash command)
- ✅ **Progressive disclosure**: Directs Claude to read prerequisites on-demand
- ✅ **Workflow-driven**: 6-step checklist for tracking progress
- ✅ **Standards-compliant**: Enforces all 10 Component Standards
- ✅ **Token-aware**: Verifies existing tokens before proposing new ones
- ✅ **Reference-smart**: Learns from examples but reconstructs in our system

## Comparison to slash command

**Slash command** (`/component-draft`):
- 524 lines of detailed instructions
- User must explicitly invoke with `/component-draft`
- Contains full templates and examples inline

**Skill** (`drafting-components`):
- ~300 lines of concise workflow
- **Automatically triggered** by Claude when relevant
- References templates in existing docs (progressive disclosure)
- More maintainable (updates to standards automatically apply)
- Better token efficiency (docs loaded only when needed)

## Usage

**Automatic (recommended):**
```
User: "I need to create a breadcrumb component"
Claude: [Automatically triggers drafting-components skill]
```

**Manual:**
```
User: "Use the drafting-components skill to create a modal spec"
Claude: [Uses skill explicitly]
```

**With reference:**
```
User: "Create a tabs component based on this example: https://example.com/tabs"
Claude: [Triggers skill, analyzes reference, adapts patterns]
```

## Integration with other skills

- **Before implementation**: Use `drafting-components` to create spec
- **For implementation**: Use `building-components` skill (after spec approval)
- **For demo pages**: Use `building-demo-pages` skill
- **For validation**: Use `validating-components` skill

## Best practices followed

From [@skill-best-practices.md](_process/support/skill-best-practices.md):

1. ✅ **Concise** - Assumes Claude is smart, references docs
2. ✅ **Gerund naming** - "drafting-components"
3. ✅ **Effective description** - Includes what, when, and triggers
4. ✅ **Progressive disclosure** - Points to prerequisite docs
5. ✅ **Workflow with checklist** - 6-step trackable process
6. ✅ **Under 500 lines** - ~300 lines in SKILL.md
7. ✅ **Consistent terminology** - Matches project standards
8. ✅ **Clear degrees of freedom** - High for design, low for standards compliance

## Testing

Test this skill by asking Claude:
- "Create a dropdown component spec"
- "I need a breadcrumb component"
- "Design a tooltip based on this: [URL]"
- "Draft a specification for an accordion component"
