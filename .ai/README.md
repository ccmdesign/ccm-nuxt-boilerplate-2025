# AI Agent Navigation Guide

**Purpose**: This directory provides interpretation guides that teach AI agents HOW to navigate and use this codebase effectively.

**Key Principle**: `.ai/` files teach **HOW to interpret and apply** standards, while `src/content/docs/` defines **WHAT the standards are**.

**Last Updated**: 2025-10-28

---

## Quick Start

When starting any task in this codebase:

1. **Read this file first** - Understand the navigation system
2. **Identify your task type** - Use the decision tree below
3. **Follow the workflow** - Reference the appropriate guides
4. **Consult living documentation** - `src/content/docs/` for WHAT, implementation for HOW

---

## Documentation Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│  .ai/                         → HOW (Interpretation Guides)      │
│  ├── README.md                → How to navigate the codebase    │
│  ├── component-system.md      → How to use component standards  │
│  ├── styling.md               → How to apply CUBE CSS & tokens  │
│  ├── workflows.md             → How to execute common tasks     │
│  └── commands.md              → How to use CLI commands         │
│                                                                  │
│  ↓ EXPLAINS HOW TO USE (references with context)               │
│                                                                  │
│  src/content/docs/guidelines/ → WHAT (Standards & Rules)        │
│  ├── general-implementation-guidelines.md → Composition-first   │
│  ├── component-standards.md   → All component standards         │
│  ├── component-design-decisions.md → Design rationale           │
│  └── demo-page-blueprint.md   → Demo page requirements          │
│                                                                  │
│  src/content/docs/components/ → WHAT (Component Documentation)  │
│  └── *.md                     → Individual component docs       │
│                                                                  │
│  src/components/ds/           → IMPLEMENTATION (Source of Truth)│
│  ├── atoms/**/*.vue           → Actual atom implementations     │
│  ├── molecules/**/*.vue       → Actual molecule implementations │
│  └── organisms/**/*.vue       → Actual organism implementations │
└─────────────────────────────────────────────────────────────────┘
```

---

## Available Interpretation Guides

- [architecture.md](./architecture.md) - HOW to understand repository structure
- [component-system.md](./component-system.md) - HOW to use component standards & guidelines
- [styling.md](./styling.md) - HOW to apply CUBE CSS and design tokens
- [workflows.md](./workflows.md) - HOW to execute common development workflows
- [commands.md](./commands.md) - HOW to use npm scripts and CLI commands
- [testing.md](./testing.md) - HOW to write and run tests
- [templates/](./templates/) - Templates for consistency

---

## Task-Based Navigation: "Where Do I Look?"

### Task Type: Creating/Modifying UI Features

**Decision Tree**:

1. **Start Here**: [general-implementation-guidelines.md](../src/content/docs/guidelines/general-implementation-guidelines.md)
   - Learn the **composition-first** philosophy
   - Understand the decision tree: DS Components → Utilities → Tokens → Custom CSS
   - This is **MANDATORY reading** before implementing any UI

2. **Check What Exists**:
   - Browse [src/components/ds/](../src/components/ds/) for existing components
   - Review [component documentation](../src/content/docs/components/) for component APIs
   - Use [component-system.md](./component-system.md) to understand how to read component files

3. **If Creating New Components**:
   - Read [component-standards.md](../src/content/docs/guidelines/component-standards.md) - All 8 standards MUST be met
   - Reference [component-system.md](./component-system.md) for step-by-step workflow
   - Check [demo-page-blueprint.md](../src/content/docs/guidelines/demo-page-blueprint.md) for demo requirements

4. **For Styling**:
   - Read [styling.md](./styling.md) to understand HOW to apply CUBE CSS
   - Reference design tokens in `src/public/css/tokens/`
   - Use semantic tokens first, primitives only when necessary

### Other Task Types

| Task Type | Primary Guide | Living Docs Reference |
|-----------|---------------|----------------------|
| Understanding structure | [architecture.md](./architecture.md) | `src/` directory |
| Running commands | [commands.md](./commands.md) | `package.json` |
| Common workflows | [workflows.md](./workflows.md) | Guidelines |
| Writing tests | [testing.md](./testing.md) | `src/tests/` |
| Styling | [styling.md](./styling.md) | Token files |

---

## AI Agent Workflow

**Standard Process for Any Task**:

```
1. Identify task type (use decision tree above)
   ↓
2. Read relevant .ai/*.md guide to understand HOW to approach task
   ↓
3. Follow links to src/content/docs/guidelines/ to learn WHAT the standards are
   ↓
4. Reference src/components/ds/**/*.vue to see WHAT exists and HOW it's implemented
   ↓
5. Apply knowledge to complete task
   ↓
6. Validate work (see workflows.md for validation steps)
```

---

## Relationship to Other AI Agent Directories

This repository supports multiple AI agent systems:

- **`.ai/`** (this directory) - **Shared knowledge base** for all AI agents
- **`.claude/`** - Claude Code-specific commands and skills
- **`.codex/`** - Codex prompts and commands
- **`.factory/`** - Factory commands and docs
- **`.cursor/`** - Cursor rules (currently empty)
- **`.gemini/`** - Gemini config (currently empty)

**Root-level files**:
- [CLAUDE.md](../CLAUDE.md) - Claude Code-specific instructions
- [AGENTS.md](../AGENTS.md) - General agent guidelines
- [GEMINI.md](../GEMINI.md) - Gemini-specific instructions

**How They Relate**:
- All agent systems should reference `.ai/` for shared knowledge
- Agent-specific directories contain system-specific commands/skills
- Root-level files provide system-specific configuration and entry points

---

## Key Principles to Remember

1. **HOW vs WHAT**: `.ai/` teaches HOW, `src/content/docs/` defines WHAT
2. **Composition First**: Always try to use existing components before creating new ones
3. **Standards are Non-Negotiable**: All 8 component standards MUST be met
4. **Living Documentation**: `src/content/docs/` and `src/components/ds/` are source of truth
5. **Semantic Tokens First**: Use semantic tokens (`--color-primary`) over primitives
6. **CUBE CSS Layers**: Respect layer ordering

---

## Validation

Run `npm run validate:ai-instructions` to check consistency across all AI instruction files.

Results are generated in [validation-report.md](./validation-report.md).

---

**Remember**: This is an interpretation guide. It teaches you HOW to navigate and use the codebase. Always reference the living documentation in `src/content/docs/` for the authoritative WHAT.
