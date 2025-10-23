we want to update the content/component documentation to add a few guidelines on component design and development:

1. Component markup is meant for presentation.
2. Avoid adding too many logic in the markup. 
3. Computed properties are better than ternary expressions ex: `attr="var ? true : false"`
4. Generalist logic should be abstracted to composables to simplify components (ex: slugify)
5. Components should receive a single data object for content, that maps all it's data fields. This data object needs validation and fallback for gracefully degradation.
6. Component inner elements should make use of composition utilities (everylayout.css). Avoid writing new css if we can reuse existing utilities. 
7. Utility classes are not to be used like Tailwind, where we compose css at in the class string. Utility classes are meant for exception. Check Exception documentation in CUBE CSS
8. In most cases, components should receive data/content already treated and ready for display. They should not be massaging data inside the component. There will be exceptions for this rule, but they should not be too frequent. Ex: we should have a slugify composable. A component could use this composable to garantee a slug fallback for a required field. 