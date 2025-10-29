# Testing Approach

## Test Framework

- **Test Runner**: Vitest
- **Testing Library**: @nuxt/test-utils
- **Coverage Provider**: V8
- **Test Location**: `src/tests/`

## Test Organization

### Directory Structure
```
src/tests/
├── config/              # Configuration tests
│   └── nuxt-config.spec.ts
├── tokens/              # Token validation tests
│   └── token-consistency.spec.ts
├── components/          # Component tests (mirror src/components)
│   ├── ds/
│   │   └── ccm-button.spec.ts
│   └── content/
│       └── prose-section.spec.ts
├── composables/         # Composable tests
│   └── use-content-stream.spec.ts
├── utils/               # Utility function tests
│   └── format-date.spec.ts
└── server/              # API route tests
    └── contact.spec.ts
```

### Test Naming Convention
- Use `.spec.ts` suffix
- Mirror source structure
- Name files after the module being tested

## Running Tests

### Development Mode
```bash
npx vitest                    # Watch mode with HMR
```

### CI Mode
```bash
npx vitest run                # Single run
npx vitest run --coverage     # With coverage report
```

### Coverage Configuration
Coverage is configured in `vitest.config.ts`:
- Thresholds: 80% statements, 80% branches, 80% functions, 80% lines
- Reports: HTML, text, and lcov formats
- Excludes: configuration files, test files, types

## Test Types

### 1. Unit Tests
Test individual functions and components in isolation.

**Example: Component Test**
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@nuxt/test-utils'
import ccmButton from '~/components/ds/ccmButton.vue'

describe('ccmButton', () => {
  it('renders with default props', () => {
    const wrapper = mount(ccmButton)
    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.classes()).toContain('ccm-button')
  })

  it('applies size variant correctly', async () => {
    const wrapper = mount(ccmButton, {
      props: { size: 'l' }
    })
    expect(wrapper.attributes('style')).toContain('--_ccm-button-size: var(--size-l)')
  })
})
```

### 2. Integration Tests
Test multiple components working together.

**Example: Integration Test**
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@nuxt/test-utils'
import ccmMenu from '~/components/ds/ccmMenu.vue'
import ccmMenuItem from '~/components/ds/ccmMenuItem.vue'

describe('Menu Integration', () => {
  it('renders menu with items', () => {
    const wrapper = mount(ccmMenu, {
      slots: {
        default: [
          h(ccmMenuItem, { label: 'Item 1' }),
          h(ccmMenuItem, { label: 'Item 2' })
        ]
      }
    })
    expect(wrapper.findAll('.ccm-menu-item')).toHaveLength(2)
  })
})
```

### 3. End-to-End Tests
Test complete user workflows (using Playwright or Cypress).

### 4. Token Validation Tests
Validate design token consistency.

**Example: Token Test**
```typescript
import { describe, it, expect } from 'vitest'
import { validateTokenConsistency } from '~/tests/utils/token-validator'

describe('Token Validation', () => {
  it('all tokens are defined before use', () => {
    const result = validateTokenConsistency()
    expect(result.errors).toHaveLength(0)
  })

  it('semantic tokens reference primitive tokens', () => {
    const result = validateTokenConsistency()
    expect(result.undefinedReferences).toHaveLength(0)
  })
})
```

## Test Utilities

### Component Testing
```typescript
// Test utility for component mounting
import { mount } from '@nuxt/test-utils'

export function mountComponent(component, options = {}) {
  return mount(component, {
    ...options,
    global: {
      plugins: []
    }
  })
}
```

### Token Validation
```typescript
// Token validation utility
export function validateTokenConsistency() {
  // Implementation for checking token definitions
  return {
    errors: [],
    warnings: [],
    undefinedReferences: []
  }
}
```

## Testing Best Practices

### 1. Test Structure
Use AAA pattern (Arrange, Act, Assert):

```typescript
it('should do something', () => {
  // Arrange
  const props = { size: 'l' }
  
  // Act
  const wrapper = mount(ccmButton, { props })
  
  // Assert
  expect(wrapper.attributes('style')).toContain('var(--size-l)')
})
```

### 2. Test Coverage
- Aim for 80% coverage across all categories
- Focus on testing public APIs, not implementation details
- Test error conditions and edge cases

### 3. Component Testing
- Test props, slots, and events
- Test accessibility attributes
- Test responsive behavior
- Test integration with other components

### 4. Mock Strategy
- Mock external dependencies
- Use Nuxt's test utilities for proper context
- Mock API responses for server tests

### 5. Test Data
- Use consistent test data
- Avoid hardcoded values that might change
- Use factories for complex objects

## Current Test Suites

### Config Tests (`src/tests/config/`)
- Validates Nuxt configuration
- Checks module registration
- Ensures proper plugin setup

### Token Tests (`src/tests/tokens/`)
- Validates token consistency
- Checks semantic token references
- Ensures proper token definitions

## Quality Assurance Integration

Testing is part of the overall QA workflow:

```bash
# Complete QA checklist
npx vitest run --coverage        # Run tests with coverage
npx eslint src --ext .ts,.vue    # Lint code
npm run lint:css                 # Lint CSS
npm run validate:tokens          # Validate tokens
npm run build                    # Build production
npm run preview                  # Preview build
```

## Adding New Tests

### When to Add Tests
- New components: Always add component tests
- New composables: Always add unit tests
- New utilities: Always add unit tests
- Bug fixes: Add regression tests
- Features: Add integration tests

### Test Template
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@nuxt/test-utils'

describe('ComponentName', () => {
  // Test default props
  it('renders with default props', () => {
    // Test implementation
  })

  // Test prop variations
  it('handles prop changes', () => {
    // Test implementation
  })

  // Test slots
  it('renders slot content', () => {
    // Test implementation
  })

  // Test events
  it('emits events correctly', () => {
    // Test implementation
  })

  // Test accessibility
  it('meets accessibility requirements', () => {
    // Test implementation
  })
})
```

## Continuous Integration

Tests run automatically in CI:
- All tests must pass
- Coverage thresholds must be met
- No new test failures allowed
- Coverage reports uploaded to coverage service
