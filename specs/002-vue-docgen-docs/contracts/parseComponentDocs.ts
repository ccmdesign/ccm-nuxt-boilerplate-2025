/**
 * Parser Utility Contract: parseComponentDocs
 *
 * Core utility function for extracting component documentation metadata
 * from Vue SFC files using vue-docgen-api.
 */

import type {
  ComponentMetadata,
  PropDefinition,
  ExampleBlock,
  CustomTags,
  BlockTag,
  ParseError
} from './types'

/**
 * Parse component documentation from Vue SFC file
 *
 * @param componentName - Component name without extension (e.g., "ccmButton")
 * @returns Promise resolving to ComponentMetadata or error object
 *
 * Behavior:
 * - Development: Parse on-demand, cache in memory, invalidate on file change
 * - Production: Read from pre-generated build-time cache
 * - Error: Return partial metadata with parseError field if parsing fails
 * - Not Found: Return error object with message "Component not found"
 */
export async function parseComponentDocs(
  componentName: string
): Promise<ComponentMetadata | { error: string; details?: any }>

/**
 * Initialize file watcher for development cache invalidation
 *
 * @internal
 * Only called in development mode. Watches src/components/ds/*.vue
 * and invalidates cache entries when files change.
 */
function initWatcher(): void

/**
 * Extract custom JSDoc tags into structured format
 *
 * @param rawTags - Raw tags object from vue-docgen-api
 * @returns Processed CustomTags with example blocks and parsed standards
 *
 * Processing:
 * - @example tags → ExampleBlock[] with title and code separated
 * - @standards tag → comma-separated list parsed into array
 * - @component, @category → passed through as-is
 */
function processCustomTags(rawTags: Record<string, BlockTag[]>): {
  customTags: CustomTags
  examples: ExampleBlock[]
}

/**
 * Validate template syntax for @example block
 *
 * @param code - Vue template string from @example tag
 * @returns Validation result with compilable flag and optional error
 *
 * Validation:
 * - Check for disallowed patterns (<script>, eval())
 * - Verify component names are in ALLOWED_COMPONENTS whitelist
 * - Return compilable: true if valid, false with error message if invalid
 */
function validateTemplate(code: string): {
  compilable: boolean
  error?: string
}

/**
 * Allowed component names in @example blocks (security whitelist)
 */
const ALLOWED_COMPONENTS: readonly string[] = [
  'ccmButton',
  'ccmCard',
  'ccmChip',
  'ccmBadge',
  'ccmInput',
  'ccmTextarea',
  'ccmSelect',
  'ccmCheckbox',
  'ccmRadio',
  'ccmSwitch',
  'ccmModal',
  'ccmToast',
  'ccmTooltip',
  'ccmAccordion',
  'ccmTabs',
  'ccmTable'
]
