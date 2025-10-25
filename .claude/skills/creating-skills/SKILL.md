---
name: creating-skills
description: Guides creation of new Claude Code skills following Anthropic best practices. Helps with naming, structure, descriptions, progressive disclosure, and evaluation. Use when creating new skills or improving existing ones.
---

# Creating Skills

Guide Claude through creating effective skills that follow Anthropic's best practices.

## Core Principles

**Conciseness is critical**: Only add context Claude doesn't already have. Challenge each piece of information - does Claude really need this explanation?

**Appropriate freedom levels**:
- **High freedom** (text instructions): Multiple valid approaches, context-dependent decisions
- **Medium freedom** (pseudocode/scripts with parameters): Preferred pattern exists, some variation acceptable
- **Low freedom** (specific scripts): Operations are fragile, consistency critical

## Skill Creation Workflow

Copy this checklist and track progress:

```
Skill Creation Progress:
- [ ] Step 1: Identify the problem and use cases
- [ ] Step 2: Design name and description
- [ ] Step 3: Structure the skill content
- [ ] Step 4: Apply progressive disclosure (if needed)
- [ ] Step 5: Create evaluations
- [ ] Step 6: Test and iterate
```

### Step 1: Identify the problem

Ask clarifying questions:
- What specific problem does this skill solve?
- What context does Claude repeatedly need?
- What are 2-3 concrete use cases?
- Does this justify a skill vs. a simple prompt?

**Skip creating a skill if**:
- Only a single, straightforward task
- Trivial and provides no organizational benefit
- Can be completed in less than 3 trivial steps
- Purely conversational or informational

### Step 2: Design name and description

**Naming conventions**:
- Use gerund form (verb + -ing): `processing-pdfs`, `analyzing-spreadsheets`
- Maximum 64 characters
- Lowercase letters, numbers, and hyphens only
- No XML tags, no reserved words (anthropic, claude)
- Avoid vague names: `helper`, `utils`, `tools`

**Description requirements** (CRITICAL):
- Write in **third person** (not "I can help" or "You can use")
- Include **what it does** AND **when to use it**
- Be specific and include key trigger terms
- Maximum 1024 characters
- No XML tags

**Good description examples**:

```yaml
description: Extract text and tables from PDF files, fill forms, merge documents. Use when working with PDF files or when the user mentions PDFs, forms, or document extraction.
```

```yaml
description: Generate descriptive commit messages by analyzing git diffs. Use when the user asks for help writing commit messages or reviewing staged changes.
```

**Bad descriptions** (too vague):

```yaml
description: Helps with documents
description: Processes data
```

### Step 3: Structure the skill content

**Keep SKILL.md under 500 lines** for optimal performance.

**Basic structure**:

```markdown
---
name: skill-name
description: What it does and when to use it
---

# Skill Title

## Quick start
[Most common use case with minimal example]

## Key workflows
[Step-by-step processes for main tasks]

## Advanced features
[Link to additional files if needed]
```

**Apply these guidelines**:
- Assume Claude is already smart - don't over-explain
- Use consistent terminology throughout
- Provide concrete examples, not abstract descriptions
- Include templates when output format matters
- Add workflows with clear steps for complex tasks
- Implement feedback loops (run validator → fix → repeat)

### Step 4: Apply progressive disclosure (if needed)

When approaching 500 lines, split content into separate files:

**Pattern 1: High-level guide with references**

```markdown
# Main Skill

## Quick start
[Basic usage here in SKILL.md]

## Advanced features
**Form filling**: See [FORMS.md](FORMS.md) for complete guide
**API reference**: See [REFERENCE.md](REFERENCE.md) for all methods
```

**Pattern 2: Domain-specific organization**

```
skill-name/
├── SKILL.md (overview and navigation)
└── reference/
    ├── domain-a.md
    ├── domain-b.md
    └── domain-c.md
```

**IMPORTANT**: Keep references **one level deep** from SKILL.md. Avoid deeply nested references.

**For longer reference files**: Include table of contents at top (if >100 lines).

### Step 5: Create evaluations

**Create evaluations BEFORE writing extensive documentation.**

Build 3 test scenarios that verify the skill works:

```json
{
  "skills": ["skill-name"],
  "query": "Specific task to test",
  "files": ["test-files/input.txt"],
  "expected_behavior": [
    "Successfully performs primary action",
    "Handles edge cases correctly",
    "Produces expected output format"
  ]
}
```

### Step 6: Test and iterate

1. **Test with intended models**: Haiku, Sonnet, Opus have different needs
2. **Use with Claude B**: Fresh instance with skill loaded on real tasks
3. **Observe behavior**: Note where Claude struggles, succeeds, or makes unexpected choices
4. **Refine with Claude A**: Share observations and improve the skill
5. **Gather team feedback**: Have others use it and incorporate their insights

## Content Guidelines

### Avoid time-sensitive information

**Bad** (will become wrong):
```markdown
If you're doing this before August 2025, use the old API.
```

**Good** (use old patterns section):
```markdown
## Current method
Use the v2 API endpoint: `api.example.com/v2/messages`

## Old patterns
<details>
<summary>Legacy v1 API (deprecated 2025-08)</summary>
The v1 API used: `api.example.com/v1/messages`
This endpoint is no longer supported.
</details>
```

### Common patterns to use

**Template pattern** (for strict requirements):

````markdown
## Report structure

ALWAYS use this exact template structure:

```markdown
# [Analysis Title]

## Executive summary
[One-paragraph overview]

## Key findings
- Finding 1 with supporting data
```
````

**Examples pattern** (shows input/output pairs):

````markdown
## Commit message format

**Example 1:**
Input: Added user authentication with JWT tokens
Output:
```
feat(auth): implement JWT-based authentication

Add login endpoint and token validation middleware
```
````

**Conditional workflow pattern**:

```markdown
1. Determine the modification type:

   **Creating new content?** → Follow "Creation workflow" below
   **Editing existing content?** → Follow "Editing workflow" below
```

## Skills with Executable Code

If including utility scripts:

**Directory structure**:
```
skill-name/
├── SKILL.md
├── reference.md
└── scripts/
    ├── analyze.py
    ├── validate.py
    └── process.py
```

**Key guidelines**:
- Scripts should solve problems, not punt to Claude
- Handle errors explicitly with helpful messages
- Document why configuration values are chosen (no "voodoo constants")
- Make execution intent clear: "Run `analyze.py`" vs "See `analyze.py` for algorithm"
- List required packages and verify availability
- Use forward slashes in all paths (not backslashes)

**Package dependencies**:
- List required packages in SKILL.md
- Verify they're available in claude.ai or API environment
- Include installation instructions

## Quality Checklist

Before finalizing a skill:

**Core quality**:
- [ ] Description is specific with key terms and trigger conditions
- [ ] SKILL.md body is under 500 lines
- [ ] No time-sensitive information (or in "old patterns" section)
- [ ] Consistent terminology throughout
- [ ] Examples are concrete, not abstract
- [ ] File references are one level deep
- [ ] Workflows have clear steps

**If includes code/scripts**:
- [ ] Scripts solve problems rather than punt to Claude
- [ ] Error handling is explicit and helpful
- [ ] Required packages listed and verified
- [ ] No Windows-style paths (all forward slashes)
- [ ] Validation steps for critical operations

**Testing**:
- [ ] At least 3 evaluations created
- [ ] Tested with real usage scenarios
- [ ] Iteratively refined based on observations

## Anti-patterns to Avoid

- ❌ **Too verbose**: Don't explain what Claude already knows (what PDFs are, how libraries work)
- ❌ **Vague descriptions**: "Helps with documents" vs "Extract text and tables from PDF files"
- ❌ **Wrong point of view**: Use third person ("Processes files"), not first ("I can help") or second ("You can use")
- ❌ **Too many options**: Provide default approach with escape hatch, not list of 5 libraries
- ❌ **Deep nesting**: Keep all references one level from SKILL.md
- ❌ **Assumptions**: Don't assume tools/packages are installed without listing them
- ❌ **Windows paths**: Use forward slashes everywhere
- ❌ **Magic numbers**: Document why configuration values are chosen

## Reference

Full best practices: [skill-best-practices.md](../../_process/support/skill-best-practices.md)