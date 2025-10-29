/**
 * Composable Contract: useComponentDocs
 *
 * Vue composable for fetching and managing component documentation state
 * in documentation pages.
 */

import type { Ref, ComputedRef } from 'vue'
import type { ComponentMetadata } from './types'

/**
 * Component documentation composable
 *
 * @param componentName - Reactive component name (can be ref or computed)
 * @returns Reactive documentation state
 *
 * Behavior:
 * - Watches componentName for changes
 * - Fetches documentation via parseComponentDocs utility
 * - Manages loading, error, and data states
 * - Automatically refetches when componentName changes
 * - Caches results per component name
 *
 * Usage:
 * ```vue
 * <script setup>
 * const route = useRoute()
 * const { docs, loading, error } = useComponentDocs(route.params.component)
 * </script>
 * ```
 */
export function useComponentDocs(
  componentName: string | Ref<string> | ComputedRef<string>
): {
  /**
   * Component documentation metadata
   * Null while loading or on error
   */
  docs: Ref<ComponentMetadata | null>

  /**
   * Loading state
   * True during initial fetch and refetches
   */
  loading: Ref<boolean>

  /**
   * Error state
   * Null if no error, string message if error occurred
   */
  error: Ref<string | null>

  /**
   * Manually refetch documentation
   * Useful for retry after error
   */
  refetch: () => Promise<void>
}

/**
 * Example block compilation composable
 *
 * @param exampleCode - Vue template string from @example tag
 * @returns Compiled component definition or null on error
 *
 * Behavior:
 * - Uses Vue runtime compiler to compile template string
 * - Returns render function wrapped in component definition
 * - Caches compiled examples to avoid recompilation
 * - Returns null if compilation fails (display code block with warning)
 *
 * Security:
 * - Validates template against ALLOWED_COMPONENTS whitelist
 * - Rejects templates with <script> or eval()
 * - Logs compilation errors for debugging
 *
 * Usage:
 * ```vue
 * <template>
 *   <component :is="compileExample(example.code)" />
 * </template>
 * ```
 */
export function useExampleCompiler(): {
  /**
   * Compile Vue template string into component definition
   *
   * @param templateString - Vue template from @example tag
   * @returns Component definition or null if compilation fails
   */
  compileExample: (templateString: string) => any | null

  /**
   * Last compilation error (if any)
   */
  compilationError: Ref<string | null>
}
