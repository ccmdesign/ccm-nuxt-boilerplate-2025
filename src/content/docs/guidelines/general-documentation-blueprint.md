---
title: General Documentation Blueprint
description: LLM-optimized documentation structure for all non-component documentation
published: true
status: Ready
priority: High
category: Guidelines
hero:
  brow: Guidelines
  title: General Documentation Blueprint
  tagline: LLM-optimized documentation structure for all non-component documentation
version: 1.0.0
last_updated: 2025-10-23
---

# General Documentation Blueprint

**Purpose**: This document defines the canonical structure for all non-component documentation pages in `src/content/docs/`. The structure is optimized for LLM consumption while remaining highly functional for human developers.

**Scope**: All documentation pages in `src/content/docs/` excluding component-specific documentation

**Related Documents**:
- [Component Documentation Blueprint](./component-documentation-blueprint.md) - For component docs
- Research: `_process/support/docs/doc-page-structuere.md` - Academic foundation

---

## Core Principles

### 1. Machine-Readable First, Human-Readable Always
- Use structured YAML frontmatter for metadata
- Provide semantic hierarchy with clear H2/H3 headings
- Each page is self-contained and context-complete
- No "see above" or "see below" references

### 2. Document Type Drives Structure
- Different types of documentation have different needs
- Use appropriate template for the document type
- Maintain consistency within document type
- Include document type in frontmatter

### 3. Progressive Disclosure
- Most critical information first
- Quick reference at top for procedural docs
- Deep dives come after overview
- Related resources at bottom

### 4. Explicit Over Implicit
- Never assume prior knowledge
- Define all terms, relationships, and dependencies inline
- Provide complete context in every major section
- Link to related docs, don't reference vaguely

---

## Document Types

This blueprint covers 9 distinct documentation types. Choose the appropriate type for your content:

| Type | Purpose | Examples | When to Use |
|------|---------|----------|-------------|
| **Standards** | Prescriptive rules that MUST be followed | component-standards.md | Canonical implementation requirements |
| **ADR** (Architectural Decision Records) | Document design decisions with context | component-design-decisions.md | Architecture choices, trade-offs |
| **Comprehensive Guide** | Complete how-to for complex topics | component-development-guide.md | Onboarding, complex workflows |
| **Quick Reference** | Fast lookup cheat sheet | component-architecture-quick-reference.md | Developer speed, daily reference |
| **Tutorial** | Task-oriented step-by-step guide | tokens/guide.md | Learning a specific skill |
| **API Reference** | Complete technical reference | tokens/reference.md | Complete listing of available options |
| **Technical Architecture** | System design deep-dive | tokens/architecture.md | Understanding how systems work |
| **Runbook** | Maintenance and troubleshooting | tokens/maintenance.md | Operations, debugging |
| **Utility Reference** | Tool or utility documentation | utilities/everylayout.md | CSS utilities, helper functions |

---

## Frontmatter Standards

All documentation pages MUST have consistent frontmatter:

```yaml
---
title: Page Title
description: Brief one-sentence description (80 chars max)
published: true
status: draft | active | canonical | deprecated
category: Guidelines | Tokens | Utilities | Architecture
type: standard | adr | guide | reference | tutorial | architecture | runbook | utility
version: 1.0.0
last_updated: 2025-10-23
author: Team Name or Individual
tags: [token, css, architecture]
hero:
  brow: Category Name
  title: Display Title
  tagline: Brief tagline for hero display
related_docs: [file-name-1.md, file-name-2.md]
---
```

**Field Definitions**:
- `title`: Page title (50 chars max)
- `description`: SEO-friendly one-sentence description
- `status`: Document lifecycle state
  - `draft` - Work in progress, subject to change
  - `active` - Complete and current, actively maintained
  - `canonical` - Authoritative source of truth
  - `deprecated` - No longer current, see alternative
- `category`: Primary category for organization
- `type`: Document type from table above
- `version`: Semantic versioning (MAJOR.MINOR.PATCH)
- `last_updated`: ISO date format (YYYY-MM-DD)
- `author`: Maintainer or original author
- `tags`: Searchable keywords (3-7 recommended)
- `hero`: Display metadata for hero component
- `related_docs`: List of related documentation files

---

## Type 1: Standards Documentation

**Purpose**: Define non-negotiable, prescriptive rules that must be followed

**Example**: [component-standards.md](../component-standards.md)

### Structure

```markdown
---
title: {System} Standards
status: canonical
type: standard
---

# {System} Standards

Canonical standards for {what this covers}. These rules MUST be followed for {context}.

---

## Standard 1: {Standard Name}

**Rule:** {One sentence rule statement}

**Pattern:**
```{language}
{code example showing correct pattern}
```

**Rationale:**
- {Reason 1}
- {Reason 2}
- {Reason 3}

**Examples:**
```{language}
{Good example}
```

**Anti-pattern:**
```{language}
{What NOT to do}
```

---

## Standard 2: {Standard Name}

{Repeat structure}

---

## Enforcement

These standards apply to:
- ✅ {Context 1}
- ✅ {Context 2}
- ✅ {Context 3}

**Review Checklist:**
When reviewing {what}, verify ALL standards are met:
1. [ ] Standard 1 description
2. [ ] Standard 2 description
3. [ ] Standard N description

---

**Document Version:** {version}
**Last Updated:** {date}
**Status:** Canonical Reference
**Changelog:** {recent changes}
**Related:** [Links to related standards]
```

### LLM Optimization Notes

- **Numbered standards**: Clear hierarchy, easy to reference
- **Rule statement first**: Immediate clarity on requirement
- **Rationale section**: Explains WHY, not just WHAT
- **Both examples and anti-patterns**: Shows correct and incorrect
- **Enforcement checklist**: Actionable verification steps
- **Version tracking**: Enables change detection

### Key Sections (Required)

1. **Standard N**: Each standard gets its own H2 section
2. **Enforcement**: How to verify compliance
3. **Changelog**: Track changes over time

---

## Type 2: Architectural Decision Records (ADR)

**Purpose**: Document design decisions with full context, rationale, and consequences

**Example**: [component-design-decisions.md](../component-design-decisions.md)

### Structure

```markdown
---
title: {System} Design Decisions
status: active
type: adr
---

# {System} Design Decisions

Documentation of architectural decisions and patterns for {what system}.

---

## Decision Log

### DD-001: {Decision Title}

**Date:** YYYY-MM-DD
**Status:** Proposed | Accepted | Deprecated | Superseded
**Context:** {One sentence context}

#### Problem

{2-3 paragraphs explaining the problem or challenge that required a decision}

Key questions:
- {Question 1}
- {Question 2}

#### Decision

{Clear statement of what was decided}

```{language}
{Code example showing the decision in practice}
```

#### Rationale

{Explanation of why this decision was made}

1. **{Reason category 1}**: {Explanation}
2. **{Reason category 2}**: {Explanation}
3. **{Reason category 3}**: {Explanation}

#### Consequences

**Positive:**
- {Benefit 1}
- {Benefit 2}

**Negative:**
- {Trade-off 1}
- {Trade-off 2}

**Neutral:**
- {Observation 1}

#### Alternatives Considered

**Option A: {Name}**
- Pros: {pros}
- Cons: {cons}
- Why rejected: {reason}

**Option B: {Name}**
- Pros: {pros}
- Cons: {cons}
- Why rejected: {reason}

#### Examples

**Development scenario:**
```{language}
{How it works in development}
```

**Production scenario:**
```{language}
{How it works in production}
```

#### Related Decisions
- See DD-002 for {related topic}
- Supersedes DD-001 ({reason})

---

## Pattern Templates

{Reusable patterns that emerged from decisions}

### Pattern Name

```{language}
{Complete code template}
```

---

## Open Questions

1. {Question that needs future decision}
2. {Question that needs future decision}

---

## References

- [Internal Doc](./relative-link.md) - {Why relevant}
- [External Link](https://example.com) - {Why relevant}

---

**Document Version:** {version}
**Last Updated:** {date}
**Maintainers:** {team or person}
```

### LLM Optimization Notes

- **Decision ID (DD-XXX)**: Unique identifier for referencing
- **Status field**: Shows current state of decision
- **Structured sections**: Problem → Decision → Rationale → Consequences
- **Alternatives section**: Shows what was considered and why rejected
- **Examples for scenarios**: Shows decision in different contexts
- **Open questions**: Transparent about unknowns

### Key Sections (Required)

1. **Problem**: Context and challenge
2. **Decision**: What was decided
3. **Rationale**: Why it was decided
4. **Consequences**: Positive, negative, and neutral impacts
5. **Alternatives Considered**: Other options and why rejected

---

## Type 3: Comprehensive Guide

**Purpose**: Complete how-to guide for complex topics with multiple sections

**Example**: [component-development-guide.md](../component-development-guide.md)

### Structure

```markdown
---
title: {Topic} Guide
status: active
type: guide
---

# {Topic} Guide

Comprehensive guidelines for {what this covers}.

---

## Table of Contents

1. [{Section 1}](#{anchor-1})
2. [{Section 2}](#{anchor-2})
3. [{Section N}](#{anchor-n})

---

## {Section 1}: Overview

**Purpose**: {What this section covers}

### Key Concepts

```
{ASCII diagram or visual representation if applicable}
```

{2-3 paragraphs explaining core concepts}

### Key Principle: {Principle Name}

{Explanation of fundamental principle}

---

## {Section 2}: Core Concepts

### Concept 1

**Definition**: {Clear definition}

**When to use:**
- {Criterion 1}
- {Criterion 2}

**When NOT to use:**
- {Anti-criterion 1}
- {Anti-criterion 2}

**Example:**
```{language}
{Complete code example}
```

### Concept 2

{Repeat structure}

---

## {Section 3}: Patterns

### Pattern 1: {Pattern Name}

**Use case**: {What problem this solves}

**Structure:**
```{language}
{Code pattern with comments}
```

**Key principles:**
1. {Principle 1}
2. {Principle 2}

**Anti-pattern:**
```{language}
// DON'T: {what to avoid}
{bad example}
```

**Correct pattern:**
```{language}
// DO: {what to do instead}
{good example}
```

### Pattern 2: {Pattern Name}

{Repeat structure}

---

## {Section 4}: Decision Trees

### "When should I {do X}?"

```
START: {Initial question}

┌────────────────────────────────────┐
│ {First decision point}            │
└────────────────────────────────────┘
         ↓ YES                ↓ NO
    ┌─────────┐         ┌─────────┐
    │ Do X    │         │ Check Y │
    └─────────┘         └─────────┘
```

{Explanation of decision tree}

---

## {Section N}: Quick Reference

### Pattern Cheat Sheet

```{language}
{Quick code snippet 1}

{Quick code snippet 2}

{Quick code snippet 3}
```

### Common Tasks

| Task | Solution |
|------|----------|
| {Task 1} | {One-line solution} |
| {Task 2} | {One-line solution} |

---

## Related Documentation

- [Related Doc 1](./link.md) - {Why relevant}
- [Related Doc 2](./link.md) - {Why relevant}

---

**Document Version:** {version}
**Last Updated:** {date}
**Status:** {status}
**Maintainer:** {team}
```

### LLM Optimization Notes

- **Table of contents**: Quick navigation to any section
- **Purpose statement**: Each major section has explicit purpose
- **Decision trees**: Visual decision-making support
- **Pattern vs Anti-pattern**: Shows correct and incorrect side-by-side
- **Quick reference at end**: Fast lookup for experienced users
- **Complete examples**: All code is runnable, not pseudocode

### Key Sections (Required)

1. **Table of Contents**: Linked navigation
2. **Overview**: High-level concepts
3. **Core Concepts**: Detailed explanations
4. **Patterns**: Reusable solutions
5. **Decision Trees**: Help with choices
6. **Quick Reference**: Fast lookup

---

## Type 4: Quick Reference / Cheat Sheet

**Purpose**: Fast lookup guide with minimal prose, maximum code

**Example**: [component-architecture-quick-reference.md](../component-architecture-quick-reference.md)

### Structure

```markdown
---
title: {Topic} Quick Reference
status: active
type: reference
---

# {Topic} - Quick Reference

Fast lookup guide for {what}.

---

## Directory Structure

```
{ASCII tree showing structure}
```

---

## When to {Do X}

### ✅ Do X If:

1. **{Criterion 1}**: {Brief explanation}
2. **{Criterion 2}**: {Brief explanation}

### ❌ Don't Do X If:

1. **{Anti-criterion 1}**: {Brief explanation}
2. **{Anti-criterion 2}**: {Brief explanation}

---

## Decision Flowchart

```
{Question}?
    ↓
    ├─ {Condition 1}? → YES: {Action A}
    ├─ {Condition 2}? → YES: {Action B}
    └─ Otherwise → {Action C}
```

---

## Patterns

### Pattern 1

**Location:** {Where this is used}
**Purpose:** {What it does}
**Example:** {Component name}

```{language}
{Minimal code example}
```

**Key Points:**
- ✅ {Do this}
- ✅ {Do this}
- ❌ {Don't do this}

### Pattern 2

{Repeat structure}

---

## Common Tasks

| Task | Solution |
|------|----------|
| {Task} | {One-liner or brief code} |

---

## Quick Checklist

### {Context} Checklist
- [ ] {Item 1}
- [ ] {Item 2}
- [ ] {Item 3}

---

## Related Documentation

- [Full Guide](./full-guide.md) - Complete comprehensive guide
- [Standards](./standards.md) - Canonical rules

---

**Last Updated:** {date}
**Version:** {version}
```

### LLM Optimization Notes

- **Minimal prose**: Maximum density, no fluff
- **Visual separators**: Clear sections with lots of headings
- **Checklists**: Actionable verification
- **Tables for quick lookup**: Scannable format
- **Flowcharts**: Visual decision-making
- **Links to full docs**: For deep dives

### Key Sections (Required)

1. **Decision criteria**: Clear yes/no guidance
2. **Flowcharts**: Visual decision support
3. **Patterns**: Code snippets with brief context
4. **Checklists**: Verification steps

---

## Type 5: Tutorial / How-To Guide

**Purpose**: Task-oriented step-by-step guide for learning a skill

**Example**: [tokens/guide.md](../tokens/guide.md)

### Structure

```markdown
---
title: {Topic} Guide
status: active
type: tutorial
---

# {Topic} Usage Guide

Learn how to {accomplish task} in your {context}.

## Quick Start

### In {Context 1}

```{language}
{Minimal working example with comments}
```

### In {Context 2}

```{language}
{Another minimal working example}
```

---

## Core Concepts

### Concept 1: {Name}

**Purpose**: {What this is for}

**How it works:**
{2-3 sentences explaining the concept}

**Example:**
```{language}
{Code showing concept in action}
```

**When to use:**
- {Use case 1}
- {Use case 2}

### Concept 2: {Name}

{Repeat structure}

---

## Common Patterns

### Pattern 1: {Use Case Name}

**Context**: {When you'd use this pattern}

**Implementation:**
```{language}
{Complete code example}
```

**Explanation:**
- `{line 1}` - {What this does}
- `{line 2}` - {What this does}

**Variations:**
- For {scenario}, use {variation}
- For {scenario}, use {variation}

### Pattern 2: {Use Case Name}

{Repeat structure}

---

## Decision Tree: Which {X} to Use?

```
Need {something}?
├─ Is it {type 1}?
│  ├─ {Option A} → {recommendation}
│  ├─ {Option B} → {recommendation}
│  └─ {Option C} → {recommendation}
│
├─ Is it {type 2}?
│  └─ {recommendation}
│
└─ Otherwise → {fallback}
```

---

## What NOT to Do

### ❌ Anti-pattern 1

```{language}
// DON'T: {explanation}
{bad code}
```

**Why this is bad:**
- {Reason 1}
- {Reason 2}

**Correct approach:**
```{language}
// DO: {explanation}
{good code}
```

### ❌ Anti-pattern 2

{Repeat structure}

---

## Best Practices

1. **{Practice 1}**: {Explanation and why}
2. **{Practice 2}**: {Explanation and why}
3. **{Practice 3}**: {Explanation and why}

---

## FAQ

**Q: {Common question}?**
A: {Clear answer with example if applicable}

**Q: {Common question}?**
A: {Clear answer}

```{language}
{Code example if relevant}
```

---

## Related Resources

- [Reference](./reference.md) - Complete listing
- [Architecture](./architecture.md) - How it works

---

**Last Updated:** {date}
```

### LLM Optimization Notes

- **Quick Start first**: Get running immediately
- **Progressive complexity**: Simple to advanced
- **Complete examples**: All code is copy-paste ready
- **Explanations after code**: Code first, explanation second
- **Decision trees**: Help choose the right approach
- **What NOT to do**: Common mistakes and corrections
- **FAQ section**: Addresses common confusion

### Key Sections (Required)

1. **Quick Start**: Immediate working example
2. **Core Concepts**: Fundamental understanding
3. **Common Patterns**: Real-world usage
4. **What NOT to Do**: Anti-patterns
5. **FAQ**: Common questions

---

## Type 6: API Reference

**Purpose**: Complete technical reference with exhaustive listings

**Example**: [tokens/reference.md](../tokens/reference.md)

### Structure

```markdown
---
title: {System} Reference
status: active
type: reference
---

# {System} Reference

Complete reference of all available {what}.

## Quick Index

- [{Category 1}](#{anchor-1}) - {Brief description}
- [{Category 2}](#{anchor-2}) - {Brief description}
- [{Category N}](#{anchor-n}) - {Brief description}

---

## {Category 1}

**Usage:** `{how to reference}`

{Brief description of category}

### {Subcategory 1}

| Token/API | Value/Type | Use Case |
|-----------|------------|----------|
| `{item-1}` | {value} | {when to use} |
| `{item-2}` | {value} | {when to use} |
| `{item-3}` | {value} | {when to use} |

### {Subcategory 2}

{Repeat table structure}

### Variants

{If applicable, list all variants}

**{Variant Type 1}:** `{pattern}`
- `{specific-1}` - {description}
- `{specific-2}` - {description}

**{Variant Type 2}:** `{pattern}`
- `{specific-1}` - {description}
- `{specific-2}` - {description}

### Example Combinations

```{language}
/* {Use case 1} */
{example-1}

/* {Use case 2} */
{example-2}

/* {Use case 3} */
{example-3}
```

---

## {Category 2}

{Repeat structure}

---

## Resolution Examples

{If applicable - show how items resolve or work together}

### Example 1: {Scenario}

```
User writes:    {input}
Resolves to:    {step 1}
Then to:        {step 2}
Renders as:     {final output}
```

### Example 2: {Scenario}

{Repeat structure}

---

## Statistics

```
{Category 1}: {count} items
{Category 2}: {count} items

Total: {total count}
```

---

## How to Use This Reference

1. **Need {X}?** → Check [{Category}](#{anchor})
2. **Need {Y}?** → Check [{Category}](#{anchor})
3. **Want to understand {Z}?** → Check [{Section}](#{anchor})

---

## See Also

- [Usage Guide](./guide.md) - How to use these
- [Architecture](./architecture.md) - How they work
- [Maintenance](./maintenance.md) - Troubleshooting

---

**Last Updated:** {date}
```

### LLM Optimization Notes

- **Quick Index at top**: Fast navigation
- **Tables for data**: Highly structured, scannable
- **Exhaustive listings**: Complete, not selective
- **Example combinations**: Show how items work together
- **Resolution examples**: Explain complex relationships
- **Statistics**: Quantify the system
- **How to use section**: Meta-guidance

### Key Sections (Required)

1. **Quick Index**: Fast navigation
2. **Category Tables**: Complete listings
3. **Variants**: All available options
4. **Example Combinations**: Real usage
5. **Statistics**: System metrics

---

## Type 7: Technical Architecture

**Purpose**: Deep-dive into system design, how it works internally

**Example**: [tokens/architecture.md](../tokens/architecture.md)

### Structure

```markdown
---
title: {System} Architecture
status: active
type: architecture
---

# {System} Architecture

Complete technical reference for the {system} design and architecture.

---

## Layer Architecture

```
{ASCII diagram showing layers and relationships}

┌─────────────────────────────────────┐
│ Layer 1 (Top)                      │
│ ├─ Component A                     │
│ └─ Component B                     │
├─────────────────────────────────────┤
│ Layer 2 (Middle)                   │
│ └─ Component C                     │
├─────────────────────────────────────┤
│ Layer 3 (Bottom)                   │
│ └─ Foundation                      │
└─────────────────────────────────────┘
```

**Key Insight:** {Most important architectural principle}

---

## Design Principles

### Principle 1: {Name}

**Statement**: {One sentence principle}

**Rationale**: {Why this principle exists}

**Implications:**
- {Implication 1}
- {Implication 2}

**Example:**
```{language}
{Code showing principle in action}
```

### Principle 2: {Name}

{Repeat structure}

---

## Component Architecture

### Component 1: {Name}

**File:** `{path/to/file}`

**Purpose**: {What this component does}

**Structure:**
```{language}
{Code showing structure}
```

**Key Features:**
- {Feature 1} - {explanation}
- {Feature 2} - {explanation}

**Dependencies:**
- {Dependency 1}
- {Dependency 2}

### Component 2: {Name}

{Repeat structure}

---

## Resolution/Flow Examples

{Show how data/requests/etc flow through system}

### Example 1: {Scenario}

**Flow:**
```
1. {Step 1} → {where/what}
2. {Step 2} → {where/what}
3. {Step 3} → {where/what}
4. **Result:** {final output}
```

**Detailed explanation:**
{Paragraph explaining the flow}

### Example 2: {Scenario}

{Repeat structure}

---

## Common Patterns

### Pattern 1: {Use Case}

**When to use:** {Scenario}

**Implementation:**
```{language}
{Code example}
```

**How it works:**
1. {Step 1}
2. {Step 2}
3. {Step 3}

### Pattern 2: {Use Case}

{Repeat structure}

---

## Decision Trees

### "Which {component} should I use?"

```
START: {Question}

┌────────────────────────────────┐
│ {First decision point}        │
└────────────────────────────────┘
         ↓ YES           ↓ NO
    ┌─────────┐    ┌─────────┐
    │ Use A   │    │ Check B │
    └─────────┘    └─────────┘
```

---

## File Structure

```
{Directory tree showing organization}
path/to/
├── file1.ext              ({Purpose})
├── file2.ext              ({Purpose})
└── directory/
    └── file3.ext          ({Purpose})
```

---

## Performance Considerations

### {Consideration 1}

**Impact:** {What this affects}

**Optimization:**
```{language}
{Code showing optimization}
```

**Trade-offs:**
- {Trade-off 1}
- {Trade-off 2}

---

## Common Issues & Solutions

### Issue: {Problem description}

**Causes:**
- {Cause 1}
- {Cause 2}

**Fix:**
1. {Step 1}
2. {Step 2}
3. {Step 3}

### Issue: {Problem description}

{Repeat structure}

---

## Related Documents

- [Usage Guide](./guide.md) - How to use
- [Reference](./reference.md) - Complete API
- [Maintenance](./maintenance.md) - Troubleshooting

---

**Last Updated:** {date}
```

### LLM Optimization Notes

- **Visual diagrams**: ASCII art for architecture
- **Layer clarity**: Explicit hierarchy
- **Flow examples**: Show how things work end-to-end
- **File structure**: Physical organization
- **Performance section**: Optimization guidance
- **Issue resolution**: Common problems and fixes

### Key Sections (Required)

1. **Layer Architecture**: Visual system overview
2. **Design Principles**: Core architectural decisions
3. **Component Architecture**: Detailed components
4. **Resolution/Flow Examples**: How it works
5. **File Structure**: Physical organization

---

## Type 8: Runbook / Maintenance Guide

**Purpose**: Operational procedures, troubleshooting, maintenance

**Example**: [tokens/maintenance.md](../tokens/maintenance.md)

### Structure

```markdown
---
title: {System} Maintenance Runbook
status: active
type: runbook
---

# {System} Maintenance Runbook

Quick reference guide for maintaining and troubleshooting {system}.

## Daily Maintenance

### Before Starting Work

```bash
# {What this command does}
{command}

# {What this command does}
{command}
```

### During Development

**If you encounter {problem}:**

```bash
# {Solution description}
{command}

# Common causes:
# 1. {Cause 1}
# 2. {Cause 2}
```

---

## Common Tasks

### Task 1: {Task Name}

**Quick version (< 5 minutes):**

1. **{Step 1}:**
```bash
{command}
```

2. **{Step 2}:**
```{language}
{code or command}
```

3. **Verify:**
```bash
{verification command}
```

**Full version ({time estimate}):**

See detailed checklist: `{path/to/checklist.md}`

### Task 2: {Task Name}

{Repeat structure}

---

## Troubleshooting

### Problem: {Problem description}

**Error:** `{Error message text}`

**Solution:**
1. {Step 1}
   ```bash
   {command if applicable}
   ```
2. {Step 2}
3. {Step 3}

**Verification:**
```bash
{command to verify fix}
```

### Problem: {Problem description}

{Repeat structure}

---

## Maintenance Schedules

### Daily
- [ ] {Task 1}
- [ ] {Task 2}

### Weekly
- [ ] {Task 1}
  ```bash
  {command}
  ```
- [ ] {Task 2}

### Monthly
- [ ] {Task 1}
- [ ] {Task 2}

### Quarterly
- [ ] {Task 1}
- [ ] {Task 2}

---

## Emergency Procedures

### {System} completely broken

```bash
# 1. {Step 1 description}
{command}

# 2. {Step 2 description}
{command}

# 3. {Step 3 description}
{command}
```

### {Critical scenario}

{Repeat structure with commands}

---

## Quick Reference

### Important Files

| File | Purpose |
|------|---------|
| `{path/to/file}` | {What it does} |
| `{path/to/file}` | {What it does} |

### Useful Commands

```bash
{command}               # {Description}
{command}               # {Description}
{command}               # {Description}
```

### Key URLs

- **{Resource}:** [{text}](./link.md)
- **{Resource}:** [{text}](./link.md)

---

## Performance Optimization

### Check {metric}

```bash
# {Command description}
{command}

# Expected result: {what to look for}
```

### Optimization 1

**Measure:**
```bash
{command to measure}
```

**Optimize:**
```bash
{command to optimize}
```

**Verify:**
```bash
{command to verify}
```

---

## Backup & Recovery

### Backup procedure

```bash
# {When to do this}
{backup command}

# {Additional context}
{additional command}
```

### Restore from backup

```bash
# {Scenario description}
{restore command}

# {Next steps}
{additional command}
```

---

## Getting Help

### Troubleshooting Checklist Order

1. **{Check 1}?** → {What to do}
2. **{Check 2}?** → {Command: `{command}`}
3. **{Check 3}?** → {What to do}
4. **Still stuck?** → {Where to get help}

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| {version} | {date} | {change summary} |
| {version} | {date} | {change summary} |

---

**Last Updated:** {date}
**Related:** [Guide](./guide.md) | [Reference](./reference.md) | [Architecture](./architecture.md)
```

### LLM Optimization Notes

- **Command-first**: All procedures show actual commands
- **Problem-solution format**: Clear troubleshooting paths
- **Checklist format**: Actionable steps
- **Time estimates**: Set expectations
- **Emergency procedures**: Critical paths highlighted
- **Quick reference**: Fast lookup section

### Key Sections (Required)

1. **Daily Maintenance**: Regular procedures
2. **Common Tasks**: Frequent operations
3. **Troubleshooting**: Problem-solution pairs
4. **Emergency Procedures**: Critical scenarios
5. **Quick Reference**: Fast lookup

---

## Type 9: Utility Reference

**Purpose**: Document CSS utilities, helper functions, or tool libraries

**Example**: [utilities/everylayout.md](../utilities/everylayout.md)

### Structure

```markdown
---
title: {Utility Name}
status: active
type: utility
---

# {Utility Name}

{One sentence description of what this utility provides}

**File**: `{path/to/file}`

{Paragraph explaining the utility's purpose and scope}

---

## Core Patterns

### Pattern 1: {Name}

- **Purpose**: {What it does}
- **Base vars**: {CSS variables with defaults}
  - `{var-name}` (default `{value}`) - {description}
  - `{var-name}` (default `{value}`) - {description}
- **Data control**: `{attribute}` = `{options}`
- **Example**: `<div class="{class}" {attribute}="{value}">…</div>`

### Pattern 2: {Name}

{Repeat structure}

---

## Integration

### {Integration context}

{How this utility integrates with other systems}

**Token mapping:**
- `{attribute-value}` → `{CSS-variable}`
- `{attribute-value}` → `{CSS-variable}`

**Prefer:** {Guidance on best practices}

---

## Usage Examples

### Example 1: {Use Case}

```html
<!-- {Context description} -->
<div class="{class}" {attribute}="{value}">
  {content}
  <!-- {Comment explaining behavior} -->
</div>
```

### Example 2: {Use Case}

```html
<!-- {Context description} -->
<div class="{class}" {attribute}="{value}">
  {content}
</div>
```

### Example 3: Complex Example

```html
<!-- {Scenario description} -->
<div class="{outer-class}" {attribute}="{value}">
  <div class="{inner-class}">
    {content}
  </div>
</div>
```

---

## Implementation Notes

- {Note 1}
- {Note 2}
- {Note 3}

---

## API Reference

### Class: `{className}`

**CSS Variables:**
| Variable | Default | Purpose |
|----------|---------|---------|
| `{var}` | `{value}` | {description} |

**Attributes:**
| Attribute | Values | Effect |
|-----------|--------|--------|
| `{attr}` | `{values}` | {description} |

**HTML:**
```html
<div class="{className}" {attribute}="{value}">
  {content structure}
</div>
```

### Class: `{className2}`

{Repeat structure}

---

## Related Utilities

- [{Utility 1}](./link.md) - {Brief description}
- [{Utility 2}](./link.md) - {Brief description}

---

**Last Updated:** {date}
```

### LLM Optimization Notes

- **Pattern list upfront**: Quick overview
- **Data control explicit**: Show attribute API
- **Examples before API**: Usage before technical details
- **Integration section**: How it fits with other systems
- **Implementation notes**: Practical considerations

### Key Sections (Required)

1. **Core Patterns**: What utilities are available
2. **Integration**: How it works with other systems
3. **Usage Examples**: Real-world usage
4. **API Reference**: Complete technical details

---

## Cross-Cutting Concerns

### Linking Between Documents

**Use relative links:**
```markdown
[Component Standards](./component-standards.md)
[Token Reference](../tokens/reference.md)
[Usage Guide](../../docs/guide.md)
```

**Link context:**
Always provide context for why the link is relevant:
```markdown
❌ DON'T: See [this document](./other.md)
✅ DO: See [Component Standards](./component-standards.md) for implementation requirements
```

---

### Code Examples

**All code must be:**
- ✅ Complete (no pseudocode or ellipses unless in template)
- ✅ Runnable (copy-paste should work)
- ✅ Commented (explain non-obvious parts)
- ✅ Realistic (real-world examples, not toys)

**Language tags:**
Always specify language for syntax highlighting:
```markdown
```vue
{code here}
```
```

---

### Tables

**Use tables for:**
- Structured data (API reference, props, tokens)
- Comparisons (options, alternatives)
- Checklists (when cells need more context)
- Decision matrices

**Format:**
```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
```

---

### Diagrams

**ASCII diagrams for:**
- Architecture layers
- Decision trees
- Flow diagrams
- Directory structures

**Example:**
```
┌─────────────────┐
│ Component       │
├─────────────────┤
│ Layer 1         │
│ ├─ Part A       │
│ └─ Part B       │
└─────────────────┘
```

---

### Version Tracking

**All documents should track:**
- Version number (semantic versioning)
- Last updated date (ISO format: YYYY-MM-DD)
- Changelog for major docs
- Status (draft, active, canonical, deprecated)

**Footer format:**
```markdown
---

**Document Version:** 1.2.0
**Last Updated:** 2025-10-23
**Status:** Active
**Changelog:** Added section on X, Updated Y for clarity
**Maintainer:** Design System Team
```

---

## Writing Style Guide

### Tone and Voice

- **Concise**: One idea per sentence
- **Active voice**: "The component renders..." not "The component is rendered..."
- **Present tense**: "The system provides..." not "The system will provide..."
- **Direct**: "Use X" not "You should use X" or "One should use X"
- **No jargon**: Define technical terms on first use

### Headings

- **H1**: Page title only (one per page)
- **H2**: Major sections
- **H3**: Subsections
- **H4**: Rarely (only if truly needed for hierarchy)

### Lists

**Use lists for:**
- Steps in a process (numbered)
- Requirements (checkboxes)
- Options (bulleted)
- Criteria (bulleted)

**Format:**
```markdown
1. First step
2. Second step
3. Third step

- Criterion 1
- Criterion 2

- [ ] Requirement 1
- [ ] Requirement 2
```

---

## Validation Checklist

Before marking documentation as complete, verify:

### Content Completeness
- [ ] Frontmatter includes all required fields
- [ ] Document type matches content structure
- [ ] All sections from template present (if applicable)
- [ ] Code examples are complete and runnable
- [ ] Links all resolve correctly

### LLM Optimization
- [ ] No "see above" or "see below" references
- [ ] All sections self-contained
- [ ] Decision trees for complex choices
- [ ] Examples before explanations
- [ ] Clear hierarchy with semantic headings

### Technical Accuracy
- [ ] Code examples tested and working
- [ ] File paths are correct
- [ ] Commands are correct and safe
- [ ] Version numbers accurate
- [ ] References to other docs valid

### Accessibility
- [ ] Tables have proper headers
- [ ] Code blocks have language specified
- [ ] Links have descriptive text
- [ ] ASCII diagrams are clear

---

## Document Type Selection Matrix

Use this matrix to choose the right document type:

| If you need to... | Use this type | Example |
|-------------------|---------------|---------|
| Define mandatory rules | Standards | component-standards.md |
| Document a design decision | ADR | component-design-decisions.md |
| Teach a complex topic | Comprehensive Guide | component-development-guide.md |
| Provide fast lookup | Quick Reference | component-architecture-quick-reference.md |
| Guide through a task | Tutorial | tokens/guide.md |
| List all available options | API Reference | tokens/reference.md |
| Explain how system works | Technical Architecture | tokens/architecture.md |
| Help with troubleshooting | Runbook | tokens/maintenance.md |
| Document a utility | Utility Reference | utilities/everylayout.md |

---

## Migration Guide

### Converting Existing Docs

When updating existing documentation to follow this blueprint:

1. **Identify document type** from the matrix above
2. **Add/update frontmatter** with required fields
3. **Restructure content** to match template sections
4. **Add LLM optimizations**:
   - Decision trees
   - Quick reference sections
   - Tables for structured data
   - Complete code examples
5. **Remove anti-patterns**:
   - "See above" references
   - Incomplete code examples
   - Missing context
   - Vague links
6. **Validate** against checklist

### Creating New Docs

1. **Choose document type** from matrix
2. **Copy appropriate template** from this blueprint
3. **Fill in all sections**
4. **Add to related docs** (update cross-references)
5. **Validate** against checklist

---

## Maintenance

### Regular Review Schedule

**Monthly:**
- [ ] Check for broken links
- [ ] Verify code examples still work
- [ ] Update "last_updated" dates for changed docs
- [ ] Review new docs for blueprint compliance

**Quarterly:**
- [ ] Review document types - are new types needed?
- [ ] Update blueprint based on lessons learned
- [ ] Consolidate similar documents if needed
- [ ] Archive deprecated documents

**Annually:**
- [ ] Major blueprint revision
- [ ] Reorganize categories if needed
- [ ] Update all examples to current practices

---

## Related Resources

### Internal Documentation
- [Component Documentation Blueprint](./component-documentation-blueprint.md) - For component-specific docs
- [Component Standards](./component-standards.md) - Canonical component rules
- [Token Reference](../tokens/reference.md) - Design token system

### External References
- Research document: `_process/support/docs/doc-page-structuere.md`
- Writing technical documentation: https://documentation.divio.com/
- Architectural Decision Records: https://adr.github.io/

---

**Document Status**: Canonical Blueprint
**Version**: 1.0.0
**Last Updated**: 2025-10-23
**Maintained By**: Documentation Team
**Review Cycle**: Quarterly or on major documentation needs change
