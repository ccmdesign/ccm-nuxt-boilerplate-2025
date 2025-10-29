/**
 * Type Definitions: Component Documentation System
 *
 * Complete TypeScript interfaces for component metadata extracted
 * from JSDoc comments and Vue SFC structure.
 */

/**
 * Complete component documentation metadata
 */
export interface ComponentMetadata {
  /** Component display name (e.g., "ccmButton") */
  displayName: string

  /** Component description from JSDoc comment block */
  description?: string

  /** Props extracted from defineProps with JSDoc descriptions */
  props?: PropDefinition[]

  /** Usage examples from @example JSDoc tags */
  examples?: ExampleBlock[]

  /** Custom JSDoc tags (@component, @category, @standards) */
  tags?: CustomTags

  /** Slot definitions with descriptions */
  slots?: SlotDefinition[]

  /** Emitted events from defineEmits */
  events?: EventDefinition[]

  /** Absolute path to component source file */
  filePath: string

  /** Parse error details (if parsing failed) */
  parseError?: ParseError
}

/**
 * Single prop definition from defineProps
 */
export interface PropDefinition {
  /** Prop name */
  name: string

  /**
   * Type annotation
   * Can be: String, Number, Boolean, Object, Array, Function, Symbol, or custom PropType
   */
  type: string | PropType

  /** Whether prop is required (default: false) */
  required: boolean

  /** Default value (null if no default) */
  default: any

  /** Prop description from JSDoc comment */
  description?: string

  /** Additional JSDoc tags for this prop (@values, @ignore, etc.) */
  tags?: BlockTag[]
}

/**
 * Prop type enumeration
 */
export type PropType =
  | 'String'
  | 'Number'
  | 'Boolean'
  | 'Object'
  | 'Array'
  | 'Function'
  | 'Symbol'
  | 'Date'
  | 'Promise'

/**
 * Single usage example from @example JSDoc tag
 */
export interface ExampleBlock {
  /** Example title/label (first line of @example content) */
  title: string

  /** Vue template code (remaining lines of @example content) */
  code: string

  /**
   * Whether code successfully compiles
   * Default: true, set to false if compilation fails
   */
  compilable?: boolean

  /** Compilation error message (if compilable is false) */
  error?: string
}

/**
 * Project-specific custom JSDoc tags
 */
export interface CustomTags {
  /** Component name override (@component ccmButton) */
  component?: BlockTag[]

  /** Component category (@category ds/buttons) */
  category?: BlockTag[]

  /** Applicable component standards (@standards Standard 1, Standard 2) */
  standards?: BlockTag[]

  /** Raw @example tags (processed separately into ExampleBlock[]) */
  example?: BlockTag[]

  /** Any other custom tags */
  [key: string]: BlockTag[] | undefined
}

/**
 * Generic JSDoc tag structure from vue-docgen-api
 */
export interface BlockTag {
  /** Tag name without @ prefix (e.g., "component", "category") */
  title: string

  /** Tag content/value */
  content: string

  /** Optional additional description */
  description?: string
}

/**
 * Parse error details when vue-docgen-api fails
 */
export interface ParseError {
  /** Error message from parser */
  message: string

  /** Error code (e.g., SYNTAX_ERROR, FILE_NOT_FOUND) */
  code?: string

  /** Whether partial metadata was extracted despite error */
  partial: boolean

  /** Additional error context (stack trace, line numbers, etc.) */
  details?: {
    line?: number
    column?: number
    source?: string
    stack?: string
  }
}

/**
 * Slot definition with name and description
 */
export interface SlotDefinition {
  /** Slot name (default: "default") */
  name: string

  /** Slot purpose from JSDoc or inline comment */
  description?: string

  /** Slot props/bindings exposed to parent */
  bindings?: SlotBinding[]
}

/**
 * Slot binding/prop exposed to parent
 */
export interface SlotBinding {
  /** Binding name */
  name: string

  /** Binding type */
  type?: string

  /** Binding description */
  description?: string
}

/**
 * Emitted event definition from defineEmits
 */
export interface EventDefinition {
  /** Event name (e.g., "click", "change") */
  name: string

  /** Event description from JSDoc */
  description?: string

  /** Event payload type */
  type?: string

  /** Event payload properties */
  properties?: EventProperty[]
}

/**
 * Event payload property
 */
export interface EventProperty {
  /** Property name */
  name: string

  /** Property type */
  type: string

  /** Property description */
  description?: string
}

/**
 * Cache entry for development mode
 * @internal
 */
export interface CacheEntry {
  /** Cached component metadata */
  metadata: ComponentMetadata

  /** Timestamp when cached */
  timestamp: number

  /** Component file path (for invalidation) */
  filePath: string
}

/**
 * Parser configuration options
 * @internal
 */
export interface ParserOptions {
  /** Path aliases (e.g., { '@': '/src' }) */
  alias?: Record<string, string>

  /** Module resolution paths */
  modules?: string[]

  /** Enable JSX parsing */
  jsx?: boolean

  /** Custom handlers for advanced parsing */
  handlers?: any[]
}
