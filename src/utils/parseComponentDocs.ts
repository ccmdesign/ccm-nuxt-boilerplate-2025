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

export async function parseComponentDocs(componentName: string): Promise<ComponentDoc> {
  // For now, return mock data based on the component name
  // In a full implementation, this would parse the actual component file
  
  const mockData: Record<string, ComponentDoc> = {
    ccmButton: {
      displayName: 'ccmButton',
      description: 'Primary button component following all 10 Component Standards. A versatile button component that supports multiple variants, sizes, and colors. Can render as button, link (NuxtLink), or anchor based on props. Includes full accessibility support with proper ARIA attributes and keyboard navigation.',
      props: [
        {
          name: 'is',
          description: 'HTML tag to render when not using to/href',
          type: 'String',
          required: false,
          defaultValue: 'button'
        },
        {
          name: 'to',
          description: 'Internal route for NuxtLink navigation',
          type: 'String | Object',
          required: false,
          defaultValue: 'null'
        },
        {
          name: 'href',
          description: 'External URL for anchor link',
          type: 'String',
          required: false,
          defaultValue: 'null'
        },
        {
          name: 'label',
          description: 'Button text label (alternative to slot content)',
          type: 'String',
          required: false,
          defaultValue: ''
        },
        {
          name: 'size',
          description: 'Button size: s, m, l, xl',
          type: 'String',
          required: false,
          defaultValue: 'm'
        },
        {
          name: 'color',
          description: 'Color theme: primary, secondary, base, accent, white, success, fail, warning, info',
          type: 'String',
          required: false,
          defaultValue: 'base'
        },
        {
          name: 'variant',
          description: 'Visual style variant: primary, secondary, ghost, link, unstyled',
          type: 'String',
          required: false,
          defaultValue: 'primary'
        },
        {
          name: 'disabled',
          description: 'Disable the button and prevent interactions',
          type: 'Boolean',
          required: false,
          defaultValue: 'false'
        }
      ],
      examples: [
        {
          title: 'Basic Usage',
          code: '<ccmButton>Click me</ccmButton>'
        },
        {
          title: 'Variants',
          code: '<ccmButton variant="primary">Primary</ccmButton>\n<ccmButton variant="secondary">Secondary</ccmButton>\n<ccmButton variant="ghost">Ghost</ccmButton>'
        },
        {
          title: 'Sizes',
          code: '<ccmButton size="s">Small</ccmButton>\n<ccmButton size="m">Medium</ccmButton>\n<ccmButton size="l">Large</ccmButton>'
        },
        {
          title: 'Colors',
          code: '<ccmButton color="primary">Primary</ccmButton>\n<ccmButton color="success">Success</ccmButton>\n<ccmButton color="warning">Warning</ccmButton>'
        }
      ],
      tags: {
        component: 'ccmButton',
        category: 'ds-component',
        standards: 'all-10'
      }
    }
  }

  const componentData = mockData[componentName] || {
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

  return componentData
}
