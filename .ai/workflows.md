# Development Workflows

## Core Development Workflow

### 1. Setup
```bash
git clone <repository>
cd <repository>
npm install
npm run postinstall          # Regenerate .nuxt types
```

### 2. Development
```bash
npm run dev                  # Start dev server (chooses free port)
```
- Open browser to displayed URL
- HMR enabled for fast development
- Nuxt dev tools available

### 3. Quality Assurance
```bash
# Run all QA checks
npx vitest run --coverage    # Tests with coverage
npx eslint src --ext .ts,.vue # Lint TypeScript/Vue
npm run lint:css             # Lint CSS/Vue styles
npm run validate:tokens      # Validate design tokens
```

### 4. Build Verification
```bash
npm run build                # Production build
npm run preview              # Serve production build
```

### 5. Git Workflow
```bash
git add .
git commit -m "feat: add new component"
git push                     # Create PR if required
```

## Component Development Workflow

### 1. Research Phase
- Review existing components in `src/components/ds/`
- Check [Component Standards](src/content/docs/guidelines/component-standards.md)
- Review [General Implementation Guidelines](src/content/docs/guidelines/general-implementation-guidelines.md)

### 2. Decision Phase
Follow the decision tree:
1. **DS Components** → Can existing components solve the need?
2. **Utility Classes** → Can CSS utilities solve the need?
3. **Design Tokens** → Can tokens solve the need?
4. **Custom CSS** → Only if nothing else works

### 3. Implementation Phase
```bash
# Create component
mkdir -p src/components/ds
touch src/components/ds/ccmNewComponent.vue

# Create demo page
mkdir -p src/pages/demos
touch src/pages/demos/ccm-new-component.vue
```

### 4. Validation Phase
```bash
# Validate component standards
# Use Component Validator skill

# Run tests
npx vitest run

# Check linting
npx eslint src --ext .ts,.vue
npm run lint:css
```

### 5. Documentation Phase
- Complete demo page with all examples
- Add component documentation
- Update component index if needed

## Content Creation Workflow

### 1. Content Structure
```
src/content/
├── blog/
│   ├── 2025-01-01-post-title.md
│   └── index.md (optional)
└── docs/
    ├── getting-started.md
    └── components/
        └── button.md
```

### 2. Frontmatter Schema
Content is validated via Zod schemas in `content.config.ts`:

```yaml
---
title: "Content Title"
description: "Content description"
date: "2025-01-01"
tags: ["tag1", "tag2"]
published: true
---
```

### 3. Content Query
```vue
<script setup lang="ts">
// Query content collection
const { data: posts } = await queryCollection('blog').all()
</script>
```

## Quality Assurance Workflow

### Pre-Commit Checklist
```bash
# 1. Tests pass
npx vitest run

# 2. Code linting passes
npx eslint src --ext .ts,.vue

# 3. CSS linting passes
npm run lint:css

# 4. Tokens are consistent (if touched)
npm run validate:tokens

# 5. Build succeeds
npm run build
```

### Pre-Pull Request Checklist
1. **Code Review**: Peer review completed
2. **Tests**: All tests pass with adequate coverage
3. **Documentation**: Updated for any changes
4. **Accessibility**: Components meet a11y standards
5. **Performance**: No performance regressions
6. **Browser Testing**: Tested in target browsers

## Token Management Workflow

### 1. Adding Tokens
```css
/* Add to appropriate token file */
:root {
  --color-new-token: #value;
  --space-new-token: 1rem;
}
```

### 2. Semantic Tokens
```css
/* Add semantic alias */
:root {
  --color-component-background: var(--color-new-token);
}
```

### 3. Validation
```bash
npm run validate:tokens      # Check consistency
npm run validate:tokens:fix  # Auto-fix issues
```

### 4. Documentation
- Update token documentation
- Add usage examples
- Update component references

## Migration Workflow

### Nuxt 4 Migration
Current project is migrating to Nuxt 4:
1. Update dependencies in `package.json`
2. Update configuration in `nuxt.config.ts`
3. Test all components and pages
4. Update documentation
5. Validate build process

### Component Migration
When updating components to new standards:
1. Review [Component Migration Checklist](_process/spec-drafts/component-migration-checklist.md)
2. Update CSS variable naming
3. Implement style binding
4. Add missing props
5. Update demo pages
6. Run validation

## Debugging Workflow

### 1. Development Issues
```bash
# Check Nuxt configuration
npm run dev --verbose

# Check TypeScript
npx nuxi typecheck

# Check build
npm run build --debug
```

### 2. Style Issues
```bash
# Validate tokens
npm run validate:tokens

# Check CSS
npm run lint:css

# Inspect in browser
# Use dev tools to check CSS variables
```

### 3. Test Issues
```bash
# Run specific test
npx vitest run path/to/test.spec.ts

# Run with coverage
npx vitest run --coverage

# Debug mode
npx vitest run --inspect
```

## Release Workflow

### 1. Preparation
```bash
# Ensure all tests pass
npx vitest run --coverage

# Validate build
npm run build

# Check version
npm version patch|minor|major
```

### 2. Release
```bash
# Create release commit
git commit -m "chore: release v1.2.3"

# Create tag
git tag v1.2.3

# Push
git push origin main --tags
```

### 3. Deployment
- Build process automatically triggered
- Deployment to staging/production
- Smoke testing of deployed version

## Emergency Workflow

### Hotfix Process
1. **Create hotfix branch** from main
2. **Implement fix** with minimal changes
3. **Test thoroughly** including regression tests
4. **Merge to main** bypassing normal PR process
5. **Tag and release** immediately
6. **Backport** to develop branch if needed

### Rollback Process
1. **Identify problematic commit**
2. **Revert commit** on main branch
3. **Tag and release** rollback version
4. **Deploy rollback** immediately
5. **Investigate root cause** separately

## Documentation Workflow

### 1. Component Documentation
- Demo page with examples
- Props documentation
- Slots documentation
- Events documentation
- Accessibility notes

### 2. API Documentation
- Server routes documented
- Request/response schemas
- Error handling
- Authentication requirements

### 3. Process Documentation
- Update `_process/spec-drafts/` for new processes
- Archive outdated documentation
- Maintain templates for common documents

## Tool-Specific Workflows

### Claude Code Workflow
1. Use Component Builder skill for new components
2. Use Component Validator for compliance checks
3. Use Demo Page Builder for documentation
4. Reference CLAUDE.md for project-specific guidance

### Factory Workflow
1. Use Factory commands for speckit processes
2. Follow specification-driven development
3. Validate against component standards
4. Use shared knowledge base for consistency

### Cursor/Gemini Workflow
1. Reference shared knowledge base in `.ai/`
2. Follow component development standards
3. Use appropriate agent for specific tasks
4. Maintain consistency with other agents
