# Repository Architecture Guide

**Purpose**: Teach AI agents HOW to understand and navigate the repository structure.

**For WHAT the codebase contains**: See files in `src/` directory and [CLAUDE.md](../CLAUDE.md)

---

## Repository Organization

### Root-Level Structure

```
/                                              # Repository root
├── .ai/                                       # Shared AI knowledge base
├── .claude/                                   # Claude Code commands & skills
├── .codex/                                    # Codex prompts
├── .factory/                                  # Factory commands & docs
├── .cursor/                                   # Cursor rules (currently empty)
├── .gemini/                                   # Gemini commands (TOML format)
├── src/                                       # All application code
│   ├── components/
│   │   ├── ds/                               # Design system components (ccm-prefixed)
│   │   └── content/                          # Content-specific components
│   ├── composables/                          # Vue composition utilities
│   ├── content/                              # Markdown collections
│   │   ├── blog/                             # Blog posts
│   │   └── docs/                             # Documentation
│   ├── layouts/                              # Page layout templates
│   ├── pages/                                # File-based routing
│   ├── public/                               # Static assets + CSS
│   │   └── css/                              # Layered CSS structure
│   ├── server/                               # Nitro API routes
│   ├── tests/                                # Vitest test suites
│   └── utils/                                # TypeScript utilities
├── _process/                                  # Planning & project management
│   ├── spec-drafts/                          # Active specifications
│   ├── _archives/                            # Historical documentation
│   └── _templates/                           # Spec templates
├── scripts/                                  # Build and utility scripts
├── CLAUDE.md                                 # Claude Code instructions
├── AGENTS.md                                 # General agent guidelines
├── GEMINI.md                                 # Gemini instructions
├── content.config.ts                         # Content collections configuration
├── eslint.config.mjs                         # ESLint configuration
├── nuxt.config.ts                            # Nuxt configuration
├── package.json                              # Dependencies and scripts
└── tsconfig.json                             # TypeScript configuration
```

## Configuration Files

### Nuxt Configuration (`src/nuxt.config.ts`)
- Sets `rootDir` and `srcDir` to point to `src/`
- Registers global CSS and PostCSS plugins
- Configures component auto-imports
- Defines PostCSS plugins (no separate `postcss.config.js`)

### Content Configuration (`content.config.ts`)
- Located at repository root
- Defines collections using absolute paths to `src/content/`
- Enforces schemas via Zod validation
- Configured collections: `blog`, `docs`, `casestudies`, `services`, `uilibrary`

### ESLint Configuration (`eslint.config.mjs`)
- Located at repository root
- Extends `@nuxt/eslint` configuration
- Works with TypeScript configuration

### TypeScript Configuration (`tsconfig.json`)
- Sets `baseUrl = "./src"`
- Configured for Nuxt 3 and Vue 3.5

## Key Architectural Decisions

### Source Directory (`src/`)
All application code lives under `src/` to separate concerns:
- Clean separation from configuration and documentation
- Easier to navigate and understand project structure
- Consistent with modern web development practices

### Content Management
- Powered by `@nuxt/content` v3
- Markdown files with frontmatter
- Schema validation via Zod
- Query via `queryCollection('<name>')`

### CSS Architecture
- Layered CSS methodology (CUBE CSS)
- Styles served from `src/public/css/styles.css`
- Token system with primitive and semantic tokens
- PostCSS processing configured in Nuxt

### Testing Organization
- Vitest as test runner
- Tests mirror source structure in `src/tests/`
- Coverage reporting via V8
- Current suites: `config/`, `tokens/`

## File Naming Conventions

### Components
- Design system: `ccm<ComponentName>.vue` (PascalCase)
- Content components: `componentName.vue` (camelCase)

### Composables
- Use `use` prefix: `useContentStream.ts`
- CamelCase naming

### Utilities
- CamelCase: `formatDate.ts`

### Test Files
- Use `.spec.ts` suffix
- Mirror source structure

## Generated Directories (Git Ignored)

- `.nuxt/` - Nuxt build artifacts
- `.output/` - Production build output
- `dist/` - Static generation output
- `node_modules/` - Dependencies

## Process Management

- `_process/spec-drafts/` - Active specifications and planning
- `_process/_archives/` - Historical documentation
- `_process/_templates/` - Specification templates

These directories are temporary and should not be referenced in AI instructions.

---

## Navigation Guide

### How to Find Components

**Design System Components:**
```bash
# List all DS components
ls src/components/ds/

# Find specific component
find src/components/ds -name "ccmButton.vue"
```

**Content Components:**
```bash
# List all content components
ls src/components/content/

# Find specific component
find src/components/content -name "*.vue"
```

### How to Trace Code Paths

**Component Usage:**
```bash
# Find where a component is used
grep -r "ccmButton" src/
rg "ccmButton" src/  # If ripgrep available
```

**Token References:**
```bash
# Find where a token is used
grep -r "var(--color-primary)" src/
rg "var(--color-primary)" src/
```

**Composable Usage:**
```bash
# Find where a composable is imported
grep -r "useContentStream" src/
rg "useContentStream" src/
```

### How to Navigate Configuration

**Nuxt Configuration:**
- Main config: `src/nuxt.config.ts`
- Content config: `content.config.ts` (root level)
- TypeScript config: `tsconfig.json`

**Build Configuration:**
- ESLint: `eslint.config.mjs`
- Vitest: `vitest.config.ts`
- PostCSS: Configured in `nuxt.config.ts` (no separate file)

### How to Understand Build Process

**Development Build:**
```bash
npm run dev          # Starts development server
# Process:
# 1. Nuxt reads configuration
# 2. Loads modules and plugins
# 3. Builds Vite dev server
# 4. Enables HMR for fast development
```

**Production Build:**
```bash
npm run build        # Production build
# Process:
# 1. TypeScript compilation
# 2. Vue SFC compilation
# 3. CSS processing and bundling
# 4. Asset optimization
# 5. Server-side rendering setup
# Output: .output/ directory
```

**Static Generation:**
```bash
npm run generate     # Static site generation
# Process:
# 1. Pre-renders all routes
# 2. Generates static HTML
# 3. Optimizes assets for CDN
# Output: dist/ directory
```

### How to Debug Issues

**TypeScript Issues:**
```bash
npx nuxi typecheck   # Check TypeScript types
# Check tsconfig.json for configuration
# Look for type errors in .nuxt/types/
```

**Build Issues:**
```bash
npm run build --debug    # Verbose build output
# Check .nuxt/ for build artifacts
# Clear cache: rm -rf .nuxt/
```

**Style Issues:**
```bash
npm run validate:tokens  # Check token consistency
npm run lint:css         # Check CSS syntax
# Inspect CSS variables in browser dev tools
```

---

## Configuration File Guide

### Nuxt Configuration (`src/nuxt.config.ts`)

**Key Sections:**
```typescript
export default defineNuxtConfig({
  // Directory structure
  srcDir: 'src/',
  dir: {
    public: 'src/public'
  },
  
  // CSS configuration
  css: ['~/public/css/styles.css'],
  
  // PostCSS plugins (no separate config file)
  postcss: {
    plugins: {
      'postcss-import': {},
      'postcss-preset-env': {
        features: {
          'custom-properties': true,
          'nesting': true
        }
      }
    }
  },
  
  // Component auto-imports
  components: [
    {
      path: '~/components/ds',
      prefix: 'ccm'
    }
  ]
})
```

### Content Configuration (`content.config.ts`)

**Collection Definitions:**
```typescript
export default defineContentConfig({
  collections: {
    blog: {
      type: 'page',
      source: 'src/content/blog/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        tags: z.array(z.string()).optional()
      })
    },
    docs: {
      type: 'page',
      source: 'src/content/docs/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string()
      })
    }
  }
})
```

### TypeScript Configuration (`tsconfig.json`)

**Important Settings:**
```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "~/*": ["./"],
      "@/*": ["./"]
    },
    "types": ["@nuxt/types"]
  }
}
```

---

## Build Process Explanation

### Development Workflow

1. **File Changes Detected**
   - Nuxt watches for file changes
   - Triggers appropriate rebuild

2. **TypeScript Compilation**
   - TS files compiled to JavaScript
   - Type checking performed
   - Auto-generated types updated

3. **Vue SFC Processing**
   - `<template>` compiled to render functions
   - `<script>` processed with TypeScript
   - `<style>` extracted and processed

4. **CSS Processing**
   - PostCSS plugins applied
   - CSS variables resolved
   - Layers ordered correctly

5. **Hot Module Replacement**
   - Only changed modules updated
   - Component state preserved
   - Fast refresh in browser

### Production Build Workflow

1. **Code Analysis**
   - Dependency graph built
   - Unused code identified
   - Bundle optimization planned

2. **Compilation**
   - TypeScript to JavaScript
   - Vue SFCs to optimized JS
   - CSS to minified stylesheets

3. **Asset Processing**
   - Images optimized
   - Fonts bundled
   - Static assets copied

4. **Bundle Creation**
   - JavaScript bundles created
   - CSS bundles extracted
   - Source maps generated

5. **Server Setup**
   - SSR server built
   - API routes compiled
   - Middleware configured

### Static Generation Workflow

1. **Route Discovery**
   - File-based routes identified
   - Dynamic routes analyzed
   - Prerender targets determined

2. **HTML Generation**
   - Each route rendered to HTML
   - Client-side hydration added
   - Meta tags generated

3. **Asset Optimization**
   - Images converted to WebP
   - CSS and JS minified
   - Gzip compression applied

4. **CDN Preparation**
   - Static assets organized
   - Cache headers set
   - CDN-friendly structure created

---

## Common Navigation Patterns

### Finding Related Files

**Component and Demo:**
```bash
# Component
src/components/ds/ccmButton.vue

# Demo page
src/pages/demos/ccm-button.vue

# Test file
src/tests/components/ds/ccm-button.spec.ts
```

**Content and Query:**
```bash
# Content file
src/content/docs/guidelines/component-standards.md

# Query in page
const { data } = await queryCollection('docs').path('/guidelines/component-standards').all()
```

**Token and Usage:**
```bash
# Token definition
src/public/css/tokens/colors.css

# Component usage
--_ccm-button-background: var(--color-primary);
```

### Understanding File Relationships

**Pages → Components → Tokens:**
```
src/pages/index.vue
  └─ imports src/components/ds/ccmHero.vue
      └─ uses src/public/css/tokens/colors.css
```

**Composables → Pages:**
```
src/composables/useContentStream.ts
  └─ imported by src/pages/blog/index.vue
```

**Content → Pages:**
```
src/content/blog/post.md
  └─ queried by src/pages/blog/[slug].vue
```

---

## Architecture Decision Rationale

### Why `src/` Directory?
- **Separation of Concerns**: Clean separation from config files
- **Scalability**: Easy to navigate as project grows
- **Convention**: Follows modern web development practices
- **Tooling**: Better support from build tools and IDEs

### Why CUBE CSS?
- **Composition**: Encourages component composition
- **Utility**: Provides utility-first approach
- **Block**: Supports component-based styling
- **Element**: Enables fine-grained control
- **Layers**: Maintains cascade order

### Why Design Tokens?
- **Consistency**: Ensures design consistency
- **Maintainability**: Single source of truth
- **Theming**: Enables easy theme switching
- **Automation**: Supports automated validation

### Why Content Collections?
- **Type Safety**: Schema validation with Zod
- **Performance**: Optimized querying
- **Flexibility**: Multiple collection types
- **Integration**: Native Nuxt integration
