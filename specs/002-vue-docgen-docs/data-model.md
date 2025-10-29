# Data Model: Vue-Docgen Component Documentation System

**Branch**: `002-vue-docgen-docs` | **Date**: 2025-10-28

## Overview

This document defines the data structures for component documentation metadata extracted from JSDoc comments and `defineProps` definitions. All entities are derived from `vue-docgen-api` output with custom extensions for project-specific tags.

---

## Core Entities

### ComponentMetadata

**Description**: Complete documentation metadata for a single component, extracted from JSDoc and Vue SFC structure.

**Source**: `vue-docgen-api` parse output + custom tag processing

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `displayName` | `string` | Yes | Component name (e.g., "ccmButton") |
| `description` | `string` | No | Component description from JSDoc comment block |
| `props` | `PropDefinition[]` | No | Array of prop definitions from `defineProps` |
| `examples` | `ExampleBlock[]` | No | Array of usage examples from `@example` tags |
| `tags` | `CustomTags` | No | Custom JSDoc tags (@component, @category, @standards) |
| `slots` | `SlotDefinition[]` | No | Slot definitions with descriptions |
| `events` | `EventDefinition[]` | No | Emitted events from `defineEmits` |
| `filePath` | `string` | Yes | Absolute path to component source file |
| `parseError` | `ParseError` | No | Parse failure details (if partial parse) |

**Validation Rules**:
- `displayName` must match component filename (case-insensitive)
- At least one of: `description`, `props`, `examples`, `tags` must be present
- If `parseError` exists, at least one other field should have partial data

**State Transitions**:
- Initial: Raw component file
- Parsed: Metadata extracted successfully
- Cached: Metadata stored in build-time cache or memory
- Error: Parse failed with partial data or complete failure

**Example**:
```json
{
  "displayName": "ccmButton",
  "description": "Primary interactive button component with multiple variants",
  "props": [
    {
      "name": "label",
      "type": "String",
      "required": true,
      "default": null,
      "description": "Button text label"
    },
    {
      "name": "variant",
      "type": "String",
      "required": false,
      "default": "'primary'",
      "description": "Visual variant (primary, secondary, ghost)"
    }
  ],
  "examples": [
    {
      "title": "Basic Usage",
      "code": "<ccmButton label=\"Click me\" />"
    }
  ],
  "tags": {
    "component": [{ "title": "component", "content": "ccmButton" }],
    "category": [{ "title": "category", "content": "ds/buttons" }],
    "standards": [{ "title": "standards", "content": "Standard 1, Standard 2" }]
  },
  "filePath": "/src/components/ds/ccmButton.vue"
}
```

---

### PropDefinition

**Description**: Single prop definition extracted from `defineProps`, including type, default, and JSDoc description.

**Source**: `vue-docgen-api` props parser + inline JSDoc comments

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | Yes | Prop name (e.g., "label", "variant") |
| `type` | `string \| PropType` | Yes | Type annotation (String, Number, Boolean, Object, Array, or PropType) |
| `required` | `boolean` | Yes | Whether prop is required (default: false) |
| `default` | `any` | No | Default value (null if no default) |
| `description` | `string` | No | Prop description from JSDoc comment |
| `tags` | `BlockTag[]` | No | Additional JSDoc tags for this prop (e.g., @values, @ignore) |

**Validation Rules**:
- `name` must be valid JavaScript identifier
- `type` must be one of: String, Number, Boolean, Object, Array, Function, Symbol, or custom PropType
- If `required` is true, `default` must be null
- `description` should be present for all public props

**Example**:
```json
{
  "name": "variant",
  "type": "String",
  "required": false,
  "default": "'primary'",
  "description": "Visual variant: primary, secondary, ghost",
  "tags": [
    { "title": "values", "content": "primary, secondary, ghost" }
  ]
}
```

---

### ExampleBlock

**Description**: Single usage example from JSDoc `@example` tag, containing title and Vue template code.

**Source**: `@example` JSDoc tags with custom title extraction

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | `string` | Yes | Example title/label (first line of @example content) |
| `code` | `string` | Yes | Vue template code (remaining lines of @example content) |
| `compilable` | `boolean` | No | Whether code successfully compiles (default: true, set to false on error) |
| `error` | `string` | No | Compilation error message (if `compilable` is false) |

**Validation Rules**:
- `title` must be non-empty
- `code` must contain valid Vue template syntax (validated during compilation)
- If `compilable` is false, `error` must be present

**State Transitions**:
- Extracted: Parsed from @example tag
- Validated: Template syntax checked
- Compiled: Runtime compiler generates render function
- Rendered: Component displayed on documentation page
- Error: Compilation failed, display code block with warning

**Example**:
```json
{
  "title": "Basic Button",
  "code": "<ccmButton label=\"Click me\" variant=\"primary\" />",
  "compilable": true
}
```

**Error Example**:
```json
{
  "title": "Invalid Syntax",
  "code": "<ccmButton label=\"Missing closing tag",
  "compilable": false,
  "error": "Template compilation failed: tag <ccmButton> has no matching end tag"
}
```

---

### CustomTags

**Description**: Project-specific JSDoc tags for component categorization and standards compliance.

**Source**: Custom `@component`, `@category`, `@standards` tags in JSDoc

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `component` | `BlockTag[]` | No | Component name override (e.g., @component ccmButton) |
| `category` | `BlockTag[]` | No | Component category (e.g., ds/buttons, ds/forms) |
| `standards` | `BlockTag[]` | No | Applicable component standards (comma-separated) |
| `example` | `BlockTag[]` | No | Raw @example tags (processed into ExampleBlock[]) |

**Validation Rules**:
- `category` should follow pattern `{namespace}/{subcategory}` (e.g., ds/buttons)
- `standards` content should be comma-separated list of standard names
- `component` should match `displayName` if present

**Example**:
```json
{
  "component": [{ "title": "component", "content": "ccmButton" }],
  "category": [{ "title": "category", "content": "ds/buttons" }],
  "standards": [{ "title": "standards", "content": "Standard 1, Standard 2, Standard 3" }]
}
```

---

### BlockTag

**Description**: Generic JSDoc tag structure from `vue-docgen-api`.

**Source**: `vue-docgen-api` tag parser

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | `string` | Yes | Tag name without @ prefix (e.g., "component", "category") |
| `content` | `string` | Yes | Tag content/value |
| `description` | `string` | No | Additional description (rarely used) |

**Example**:
```json
{
  "title": "category",
  "content": "ds/buttons",
  "description": "Design system button components"
}
```

---

### ParseError

**Description**: Parse failure details when `vue-docgen-api` encounters syntax errors or invalid component structure.

**Source**: Error handling in `parseComponentDocs` utility

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `message` | `string` | Yes | Error message from parser |
| `code` | `string` | No | Error code (e.g., SYNTAX_ERROR, FILE_NOT_FOUND) |
| `partial` | `boolean` | Yes | Whether partial metadata was extracted |
| `details` | `any` | No | Additional error context (stack trace, line numbers) |

**Example**:
```json
{
  "message": "Parsing incomplete due to syntax errors in component file",
  "code": "SYNTAX_ERROR",
  "partial": true,
  "details": {
    "line": 42,
    "column": 15,
    "source": "Unexpected token '}'"
  }
}
```

---

### SlotDefinition

**Description**: Slot definition with name and description (extracted by `vue-docgen-api`).

**Source**: `<slot>` tags in component template + JSDoc comments

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | Yes | Slot name (default: "default") |
| `description` | `string` | No | Slot purpose from JSDoc or inline comment |
| `bindings` | `SlotBinding[]` | No | Slot props/bindings exposed to parent |

**Example**:
```json
{
  "name": "default",
  "description": "Button content (overrides label prop)",
  "bindings": []
}
```

---

### EventDefinition

**Description**: Emitted event definition from `defineEmits`.

**Source**: `vue-docgen-api` events parser

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | Yes | Event name (e.g., "click", "change") |
| `description` | `string` | No | Event description from JSDoc |
| `type` | `string` | No | Event payload type |

**Example**:
```json
{
  "name": "click",
  "description": "Emitted when button is clicked",
  "type": "MouseEvent"
}
```

---

## Relationships

```
ComponentMetadata
├── props: PropDefinition[]
├── examples: ExampleBlock[]
├── tags: CustomTags
│   ├── component: BlockTag[]
│   ├── category: BlockTag[]
│   └── standards: BlockTag[]
├── slots: SlotDefinition[]
├── events: EventDefinition[]
└── parseError: ParseError (optional)
```

---

## Data Flow

### Parse Workflow
1. **Input**: Component file path (e.g., `src/components/ds/ccmButton.vue`)
2. **Parse**: `vue-docgen-api` extracts metadata
3. **Transform**: Custom tag processing (extract examples, parse standards)
4. **Validate**: Check for required fields, syntax errors
5. **Cache**: Store in build-time cache (production) or memory (development)
6. **Output**: `ComponentMetadata` object

### Error Handling
- **Component Not Found**: Return `{ error: 'Component not found', displayName: componentName }`
- **Parse Failed (Complete)**: Return `{ error: 'Parse failed', parseError: {...} }`
- **Parse Failed (Partial)**: Return partial `ComponentMetadata` with `parseError` field
- **Invalid Example**: Mark `ExampleBlock.compilable = false` with error message

---

## Storage

### Development (Memory Cache)
- **Location**: JavaScript `Map` in `parseComponentDocs.ts`
- **Key**: Component name (e.g., "ccmButton")
- **Value**: `ComponentMetadata` object
- **Invalidation**: File watcher detects changes, deletes cache entry
- **Persistence**: None (cleared on server restart)

### Production (Build-Time Cache)
- **Location**: `src/.nuxt/component-metadata/{componentName}.json`
- **Format**: JSON
- **Generation**: `build:before` Nuxt hook
- **Size**: ~1-5 KB per component
- **Persistence**: Regenerated on every build

---

## Type Definitions (TypeScript)

```typescript
interface ComponentMetadata {
  displayName: string
  description?: string
  props?: PropDefinition[]
  examples?: ExampleBlock[]
  tags?: CustomTags
  slots?: SlotDefinition[]
  events?: EventDefinition[]
  filePath: string
  parseError?: ParseError
}

interface PropDefinition {
  name: string
  type: string | PropType
  required: boolean
  default: any
  description?: string
  tags?: BlockTag[]
}

interface ExampleBlock {
  title: string
  code: string
  compilable?: boolean
  error?: string
}

interface CustomTags {
  component?: BlockTag[]
  category?: BlockTag[]
  standards?: BlockTag[]
  example?: BlockTag[]
}

interface BlockTag {
  title: string
  content: string
  description?: string
}

interface ParseError {
  message: string
  code?: string
  partial: boolean
  details?: any
}

interface SlotDefinition {
  name: string
  description?: string
  bindings?: SlotBinding[]
}

interface EventDefinition {
  name: string
  description?: string
  type?: string
}

type PropType =
  | 'String'
  | 'Number'
  | 'Boolean'
  | 'Object'
  | 'Array'
  | 'Function'
  | 'Symbol'
```

---

## Migration Notes

### From Existing Markdown Docs
When migrating existing component documentation from `src/content/docs/components/*.md`:

1. **Extract Description**: First paragraph → JSDoc comment block
2. **Extract Props**: Props table → JSDoc comments above each prop in `defineProps`
3. **Extract Examples**: Code blocks → `@example` tags
4. **Extract Category**: Frontmatter → `@category` tag
5. **Extract Standards**: Custom metadata → `@standards` tag

### Example Migration
```markdown
<!-- src/content/docs/components/ccmButton.md -->
# ccmButton

Primary button component with multiple variants.

## Props
- label (String, required): Button text
- variant (String, default: 'primary'): Visual variant
```

**Migrates to**:
```vue
<!-- src/components/ds/ccmButton.vue -->
/**
 * Primary button component with multiple variants.
 *
 * @component ccmButton
 * @category ds/buttons
 * @standards Standard 1, Standard 2
 * @example Basic Usage
 * <ccmButton label="Click me" />
 */
<script setup lang="ts">
defineProps({
  /** Button text */
  label: {
    type: String,
    required: true
  },
  /** Visual variant (primary, secondary, ghost) */
  variant: {
    type: String,
    default: 'primary'
  }
})
</script>
```

---

**Document Version**: 1.0
**Last Updated**: 2025-10-28
