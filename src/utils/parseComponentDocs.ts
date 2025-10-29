import { readFileSync } from 'fs'
import { resolve } from 'path'
import { parse } from 'vue-docgen-api'

export interface ComponentDoc {
  displayName: string
  description: string
  props: PropDoc[]
  examples: ExampleDoc[]
  tags: {
    component?: string
    category?: string
    standards?: string
  }
}

export interface PropDoc {
  name: string
  description: string
  type: string
  required: boolean
  defaultValue?: string
}

export interface ExampleDoc {
  title: string
  description?: string
  code: string
}

// Cache for development mode
const cache = new Map<string, ComponentDoc>()

export async function parseComponentDocs(componentName: string): Promise<ComponentDoc> {
  // Check cache first (development mode)
  if (cache.has(componentName)) {
    return cache.get(componentName)!
  }

  try {
    // Try different filename variations
    const possibleNames = [
      componentName,                    // as-is (ccmButton)
      componentName.charAt(0).toUpperCase() + componentName.slice(1), // capitalize first letter
      componentName.replace(/-([a-z])/g, (g) => g[1].toUpperCase()), // kebab to Pascal (ccm-button -> ccmButton)
    ]
    
    let componentPath = null
    let parsed = null
    
    for (const name of possibleNames) {
      const path = resolve(process.cwd(), 'src/components/ds', `${name}.vue`)
      try {
        // Check if file exists by trying to read it
        readFileSync(path)
        componentPath = path
        parsed = await parse(componentPath)
        break
      } catch {
        // File doesn't exist, try next variation
        continue
      }
    }
    
    if (!parsed) {
      throw new Error(`Component file not found for: ${componentName}`)
    }
    
    // Extract custom tags
    const customTags = extractCustomTags(parsed.tags || {})
    
    // Transform props
    const props = parsed.props?.map(prop => ({
      name: prop.name,
      description: prop.description || '',
      type: formatType(prop.type),
      required: prop.required || false,
      defaultValue: prop.defaultValue?.value
    })) || []

    // Transform examples
    const examples = customTags.examples || []

    // Build component doc
    const componentDoc: ComponentDoc = {
      displayName: parsed.displayName || componentName,
      description: parsed.description || '',
      props,
      examples,
      tags: {
        component: customTags.component,
        category: customTags.category,
        standards: customTags.standards
      }
    }

    // Cache the result
    cache.set(componentName, componentDoc)
    
    return componentDoc
  } catch (error) {
    console.error(`Failed to parse component ${componentName}:`, error)
    
    // Return fallback data
    return {
      displayName: componentName,
      description: `Component documentation for ${componentName}`,
      props: [],
      examples: [],
      tags: {
        component: componentName,
        category: 'ds-component',
        standards: 'all-10'
      }
    }
  }
}

function extractCustomTags(tags: Record<string, any[]>): {
  component?: string
  category?: string
  standards?: string
  examples: ExampleDoc[]
} {
  const result: {
    component?: string
    category?: string
    standards?: string
    examples: ExampleDoc[]
  } = {
    examples: []
  }

  // Extract standard tags
  if (tags.component) {
    result.component = tags.component[0]?.description
  }
  
  if (tags.category) {
    result.category = tags.category[0]?.description
  }
  
  if (tags.standards) {
    result.standards = tags.standards[0]?.description
  }

  // Extract examples
  if (tags.example) {
    result.examples = tags.example.map((example: any) => ({
      title: example.title || 'Example',
      description: example.description,
      code: example.code || example.description || ''
    }))
  }

  return result
}

function formatType(type: any): string {
  if (!type) return 'unknown'
  
  if (type.name) {
    if (type.name === 'Array') {
      return `${type.name}<${type.elements?.map((e: any) => e.name).join(' | ') || 'any'}>`
    }
    
    if (type.name === 'union') {
      return type.elements?.map((e: any) => e.name).join(' | ') || 'unknown'
    }
    
    return type.name
  }
  
  return 'unknown'
}
