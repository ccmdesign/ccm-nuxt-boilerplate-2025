export default defineEventHandler(async (event) => {
  const componentName = getRouterParam(event, 'component')
  
  if (!componentName) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Component name is required'
    })
  }

  // For now, return a simple mock response
  return {
    displayName: componentName,
    description: `Mock description for ${componentName}`,
    props: [
      {
        name: 'example',
        description: 'Example prop',
        type: 'String',
        required: false,
        defaultValue: 'default'
      }
    ],
    examples: [
      {
        title: 'Basic Usage',
        code: `<${componentName}>Example</${componentName}>`
      }
    ],
    tags: {
      component: componentName,
      category: 'ds-component',
      standards: 'all-10'
    }
  }
})
