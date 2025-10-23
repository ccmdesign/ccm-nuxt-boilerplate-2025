# Form Field Component Specification

**Component Name**: `ccmFormField.vue`
**Target Directory**: `src/components/ds/`
**Status**: Planning / Pre-Implementation
**Created**: 2025-10-22

---

## Overview

A comprehensive, accessible form field component that wraps native input elements with labels, validation, error messaging, and help text. The component will serve as the foundation for all form inputs in the design system, ensuring consistency and accessibility across the application.

### Key Features

- ✅ Support for all common input types (text, email, password, tel, number, url, search, date, etc.)
- ✅ Integrated label with flexible positioning (top, inline, floating)
- ✅ Validation state visualization (default, success, error, warning)
- ✅ Error and help text display
- ✅ Required field indicators
- ✅ Disabled and readonly states
- ✅ Size variants (s, m, l, xl)
- ✅ Full keyboard accessibility
- ✅ Screen reader optimized
- ✅ Design token integration

---

## Use Cases

1. **Contact Forms**: Email, name, message fields
2. **Authentication**: Login, signup, password reset forms
3. **User Profiles**: Account settings, profile updates
4. **Search Inputs**: Site search, filter inputs
5. **Data Entry**: Admin forms, content creation
6. **Newsletter Signups**: Single or multi-field forms

---

## Component API

### Props Organization

Following **Standard 6** (Prop Organization), props are categorized:

#### Structural Props

```vue
{
  // Input element configuration
  type: { type: String, default: 'text' },
  // Supported: text, email, password, tel, number, url, search, date,
  // datetime-local, time, month, week, color

  name: { type: String, required: true },
  // Form field name attribute (required for form submission)

  id: { type: String, default: null },
  // Auto-generated from name if not provided

  labelPosition: { type: String, default: 'top' },
  // Options: 'top', 'inline', 'floating', 'hidden'
}
```

#### Content Props

```vue
{
  label: { type: String, default: '' },
  // Field label text

  placeholder: { type: String, default: '' },
  // Input placeholder

  helpText: { type: String, default: '' },
  // Descriptive help text shown below input

  errorMessage: { type: String, default: '' },
  // Error message (displayed when validationState = 'error')

  successMessage: { type: String, default: '' },
  // Success message (displayed when validationState = 'success')
}
```

#### Visual Props

```vue
{
  size: { type: String, default: 'm' },
  // Options: 's', 'm', 'l', 'xl'
  // Controls padding, font-size, and spacing

  variant: { type: String, default: 'default' },
  // Options: 'default', 'minimal', 'outlined', 'filled'

  validationState: { type: String, default: 'default' },
  // Options: 'default', 'success', 'error', 'warning'
  // Controls border color, icon, and message display

  fullWidth: { type: Boolean, default: false },
  // Makes input stretch to 100% of parent width
}
```

#### Accessibility Props

```vue
{
  ariaLabel: { type: String, default: null },
  // Override aria-label (uses label by default)

  ariaDescribedBy: { type: String, default: null },
  // Additional aria-describedby IDs (help text ID auto-added)

  ariaRequired: { type: Boolean, default: null },
  // Explicitly set aria-required (auto-set when required=true)

  ariaInvalid: { type: Boolean, default: null },
  // Explicitly set aria-invalid (auto-set when validationState='error')
}
```

#### Behavior Props

```vue
{
  modelValue: { type: [String, Number], default: '' },
  // v-model binding value

  required: { type: Boolean, default: false },
  // Mark field as required

  disabled: { type: Boolean, default: false },
  // Disable input

  readonly: { type: Boolean, default: false },
  // Make input readonly

  autocomplete: { type: String, default: null },
  // Native autocomplete attribute

  pattern: { type: String, default: null },
  // Native pattern attribute for validation

  minlength: { type: Number, default: null },
  maxlength: { type: Number, default: null },
  min: { type: [Number, String], default: null },
  max: { type: [Number, String], default: null },
  step: { type: [Number, String], default: null },
  // Native HTML5 validation attributes

  showValidationIcon: { type: Boolean, default: true },
  // Display checkmark/error icon based on validation state
}
```

---

## CSS Custom Properties

Following **Standard 1** (CSS Variable Naming), all variables use `--_ccm-form-field-*` pattern:

### Default Variables

```css
.ccm-form-field {
  /* Spacing */
  --_ccm-form-field-padding-block: var(--space-xs);
  --_ccm-form-field-padding-inline: var(--space-s);
  --_ccm-form-field-gap: var(--space-2xs);

  /* Typography */
  --_ccm-form-field-font-family: var(--font-family-base);
  --_ccm-form-field-font-size: var(--size-0);
  --_ccm-form-field-font-weight: var(--font-weight-normal);
  --_ccm-form-field-line-height: 1.5;

  /* Label */
  --_ccm-form-field-label-font-size: var(--size--1);
  --_ccm-form-field-label-font-weight: var(--font-weight-semibold);
  --_ccm-form-field-label-color: var(--color-base);

  /* Input */
  --_ccm-form-field-background-color: var(--color-white);
  --_ccm-form-field-color: var(--color-base);
  --_ccm-form-field-border-width: 1px;
  --_ccm-form-field-border-style: solid;
  --_ccm-form-field-border-color: var(--color-base-tint-50);
  --_ccm-form-field-border-radius: var(--border-radius-m);

  /* Focus state */
  --_ccm-form-field-focus-border-color: var(--color-primary);
  --_ccm-form-field-focus-ring-width: 2px;
  --_ccm-form-field-focus-ring-offset: 2px;
  --_ccm-form-field-focus-ring-color: var(--color-primary);

  /* Validation states */
  --_ccm-form-field-success-color: var(--color-success);
  --_ccm-form-field-error-color: var(--color-fail);
  --_ccm-form-field-warning-color: var(--color-warning);

  /* Helper text */
  --_ccm-form-field-help-font-size: var(--size--2);
  --_ccm-form-field-help-color: var(--color-base-tint-30);

  /* Disabled state */
  --_ccm-form-field-disabled-opacity: 0.5;
  --_ccm-form-field-disabled-cursor: not-allowed;
}
```

---

## Template Structure

Following **Standards 2, 3, 4, 5**:

```vue
<template>
  <div
    class="ccm-form-field"
    :class="fieldClasses"
    :style="cssVars"
    :validation-state="validationState"
    :full-width="fullWidth || null"
  >
    <!-- Label -->
    <label
      v-if="label && labelPosition !== 'hidden'"
      :for="computedId"
      class="ccm-form-field__label"
      :data-position="labelPosition"
    >
      {{ label }}
      <span v-if="required" class="ccm-form-field__required" aria-label="required">*</span>
    </label>

    <!-- Input wrapper -->
    <div class="ccm-form-field__input-wrapper">
      <input
        :id="computedId"
        :type="type"
        :name="name"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :readonly="readonly"
        :autocomplete="autocomplete"
        :pattern="pattern"
        :minlength="minlength"
        :maxlength="maxlength"
        :min="min"
        :max="max"
        :step="step"
        :aria-label="computedAriaLabel"
        :aria-describedby="computedAriaDescribedBy"
        :aria-required="computedAriaRequired"
        :aria-invalid="computedAriaInvalid"
        class="ccm-form-field__input"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
      />

      <!-- Validation icon -->
      <span
        v-if="showValidationIcon && validationState !== 'default'"
        class="ccm-form-field__icon"
        :data-state="validationState"
        aria-hidden="true"
      >
        <slot name="icon">
          <!-- Default icons based on validation state -->
          <template v-if="validationState === 'success'">✓</template>
          <template v-else-if="validationState === 'error'">✕</template>
          <template v-else-if="validationState === 'warning'">⚠</template>
        </slot>
      </span>
    </div>

    <!-- Help text -->
    <span
      v-if="helpText && validationState === 'default'"
      :id="helpTextId"
      class="ccm-form-field__help"
    >
      {{ helpText }}
    </span>

    <!-- Success message -->
    <span
      v-if="successMessage && validationState === 'success'"
      :id="messageId"
      class="ccm-form-field__message ccm-form-field__message--success"
      role="status"
    >
      {{ successMessage }}
    </span>

    <!-- Error message -->
    <span
      v-if="errorMessage && validationState === 'error'"
      :id="messageId"
      class="ccm-form-field__message ccm-form-field__message--error"
      role="alert"
    >
      {{ errorMessage }}
    </span>
  </div>
</template>
```

---

## Script Setup

Following **Standards 3, 6, 7, 8**:

```vue
<script setup>
import { computed, ref } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Structural props
  type: { type: String, default: 'text' },
  name: { type: String, required: true },
  id: { type: String, default: null },
  labelPosition: { type: String, default: 'top' },

  // Content props
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  helpText: { type: String, default: '' },
  errorMessage: { type: String, default: '' },
  successMessage: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  validationState: { type: String, default: 'default' },
  fullWidth: { type: Boolean, default: false },

  // Accessibility props
  ariaLabel: { type: String, default: null },
  ariaDescribedBy: { type: String, default: null },
  ariaRequired: { type: Boolean, default: null },
  ariaInvalid: { type: Boolean, default: null },

  // Behavior props
  modelValue: { type: [String, Number], default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  autocomplete: { type: String, default: null },
  pattern: { type: String, default: null },
  minlength: { type: Number, default: null },
  maxlength: { type: Number, default: null },
  min: { type: [Number, String], default: null },
  max: { type: [Number, String], default: null },
  step: { type: [Number, String], default: null },
  showValidationIcon: { type: Boolean, default: true }
})

const emit = defineEmits(['update:modelValue', 'blur', 'focus', 'change'])

// Computed IDs for accessibility
const computedId = computed(() => props.id || `form-field-${props.name}`)
const helpTextId = computed(() => `${computedId.value}-help`)
const messageId = computed(() => `${computedId.value}-message`)

// Computed ARIA attributes
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) return props.ariaLabel
  if (props.labelPosition === 'hidden') return props.label
  return null
})

const computedAriaDescribedBy = computed(() => {
  const ids = []
  if (props.helpText) ids.push(helpTextId.value)
  if ((props.errorMessage || props.successMessage) && props.validationState !== 'default') {
    ids.push(messageId.value)
  }
  if (props.ariaDescribedBy) ids.push(props.ariaDescribedBy)
  return ids.length > 0 ? ids.join(' ') : null
})

const computedAriaRequired = computed(() => {
  return props.ariaRequired !== null ? props.ariaRequired : (props.required || null)
})

const computedAriaInvalid = computed(() => {
  return props.ariaInvalid !== null
    ? props.ariaInvalid
    : (props.validationState === 'error' || null)
})

// Style bindings
const cssVars = computed(() => ({
  '--_ccm-form-field-padding-block': `var(--space-${props.size === 's' ? '2xs' : props.size === 'm' ? 'xs' : props.size === 'l' ? 's' : 'm'})`,
  '--_ccm-form-field-padding-inline': `var(--space-${props.size === 's' ? 'xs' : props.size === 'm' ? 's' : props.size === 'l' ? 'm' : 'l'})`,
  '--_ccm-form-field-font-size': `var(--size-${props.size === 's' ? '-1' : props.size === 'm' ? '0' : props.size === 'l' ? '1' : '2'})`
}))

const fieldClasses = computed(() => ({
  [`ccm-form-field--${props.variant}`]: props.variant !== 'default',
  [`ccm-form-field--${props.size}`]: true,
  'ccm-form-field--disabled': props.disabled,
  'ccm-form-field--readonly': props.readonly
}))

// Event handlers
function handleInput(event) {
  emit('update:modelValue', event.target.value)
  emit('change', event.target.value)
}

function handleBlur(event) {
  emit('blur', event)
}

function handleFocus(event) {
  emit('focus', event)
}
</script>
```

---

## Accessibility Requirements

Following **Standard 5** (Accessibility):

### Required ARIA Attributes

1. **`aria-label`**:
   - Auto-set from `label` prop when `labelPosition="hidden"`
   - Can be overridden via `ariaLabel` prop

2. **`aria-describedby`**:
   - Auto-includes help text ID
   - Auto-includes message ID when validation state changes
   - Can be extended via `ariaDescribedBy` prop

3. **`aria-required`**:
   - Auto-set to `true` when `required={true}`
   - Can be overridden via `ariaRequired` prop

4. **`aria-invalid`**:
   - Auto-set to `true` when `validationState="error"`
   - Can be overridden via `ariaInvalid` prop

5. **`role="alert"`**:
   - Applied to error messages for screen reader announcements

6. **`role="status"`**:
   - Applied to success messages for screen reader announcements

### Keyboard Support

- **Tab**: Focus input field
- **Shift + Tab**: Move focus backwards
- **All native input interactions**: Preserved (text selection, copy/paste, etc.)

### Visual Focus Indicators

- Focus ring using `outline` with offset
- Customizable via `--_ccm-form-field-focus-ring-*` variables

---

## Validation States

The component supports 4 validation states:

### 1. Default
- No special styling
- Shows help text if provided
- Neutral border color

### 2. Success
- Green border color
- Checkmark icon (if `showValidationIcon={true}`)
- Success message displayed
- `role="status"` for screen readers

### 3. Error
- Red border color
- Error icon (if `showValidationIcon={true}`)
- Error message displayed
- `role="alert"` for screen readers
- `aria-invalid="true"` on input

### 4. Warning
- Orange/yellow border color
- Warning icon (if `showValidationIcon={true}`)
- Can show custom warning message (extend spec if needed)

---

## Size Variants

Following design token scale:

| Size | Font Size | Padding Block | Padding Inline |
|------|-----------|---------------|----------------|
| `s`  | `var(--size--1)` | `var(--space-2xs)` | `var(--space-xs)` |
| `m`  | `var(--size-0)` | `var(--space-xs)` | `var(--space-s)` |
| `l`  | `var(--size-1)` | `var(--space-s)` | `var(--space-m)` |
| `xl` | `var(--size-2)` | `var(--space-m)` | `var(--space-l)` |

---

## Label Positions

### `top` (default)
```
┌─────────────┐
│ Label *     │
├─────────────┤
│ Input       │
└─────────────┘
  Help text
```

### `inline`
```
┌──────────┬──────────┐
│ Label *  │ Input    │
└──────────┴──────────┘
  Help text
```

### `floating`
```
┌─────────────┐
│ ┌─Label──┐  │
│ │ Input  │  │
└─└──────��─┘──┘
  Help text
```

### `hidden`
```
┌─────────────┐
│ Input       │  (aria-label from label prop)
└─────────────┘
  Help text
```

---

## Usage Examples

### Basic Text Input

```vue
<ccmFormField
  name="email"
  type="email"
  label="Email Address"
  placeholder="you@example.com"
  required
  help-text="We'll never share your email"
  v-model="email"
/>
```

### With Validation Error

```vue
<ccmFormField
  name="password"
  type="password"
  label="Password"
  validation-state="error"
  error-message="Password must be at least 8 characters"
  required
  v-model="password"
/>
```

### With Success State

```vue
<ccmFormField
  name="username"
  type="text"
  label="Username"
  validation-state="success"
  success-message="Username is available!"
  v-model="username"
/>
```

### Inline Label

```vue
<ccmFormField
  name="subscribe"
  type="checkbox"
  label="Subscribe to newsletter"
  label-position="inline"
  size="s"
  v-model="subscribe"
/>
```

### Full Width with Size Variant

```vue
<ccmFormField
  name="search"
  type="search"
  label="Search"
  label-position="hidden"
  placeholder="Search..."
  size="l"
  full-width
  v-model="searchQuery"
/>
```

---

## Implementation Roadmap

### Phase 1: Core Component ✅
- [ ] Create `ccmFormField.vue` file
- [ ] Implement basic template structure
- [ ] Define all props with categories
- [ ] Implement `cssVars` computed property
- [ ] Add `defineOptions({ inheritAttrs })`

### Phase 2: Styling 🎨
- [ ] Add scoped styles
- [ ] Define all CSS custom properties
- [ ] Implement size variants (`s`, `m`, `l`, `xl`)
- [ ] Implement visual variants (`default`, `minimal`, `outlined`, `filled`)
- [ ] Add validation state styling

### Phase 3: Accessibility ♿
- [ ] Implement all computed ARIA attributes
- [ ] Add `role="alert"` and `role="status"` to messages
- [ ] Test keyboard navigation
- [ ] Test with screen readers (VoiceOver/NVDA)
- [ ] Run axe DevTools audit

### Phase 4: Label Positions 🏷️
- [ ] Implement `top` position (default)
- [ ] Implement `inline` position
- [ ] Implement `floating` position
- [ ] Implement `hidden` position (with aria-label)

### Phase 5: Validation States ✓✕
- [ ] Implement `default` state
- [ ] Implement `success` state with icon
- [ ] Implement `error` state with icon
- [ ] Implement `warning` state with icon
- [ ] Add icon slot for customization

### Phase 6: Testing & Documentation 📝
- [ ] Create unit tests (Vitest)
- [ ] Create visual regression tests
- [ ] Write component documentation in `src/content/docs/components/ccm-form-field.md`
- [ ] Add usage examples
- [ ] Create Storybook/demo page

### Phase 7: Review & Validation ✔️
- [ ] Verify all 8 component standards are met
- [ ] Cross-browser testing
- [ ] Mobile/responsive testing
- [ ] Performance audit
- [ ] Code review

---

## Standards Compliance Checklist

Before marking this component as complete, verify ALL 8 standards:

### ✅ Standard 1: CSS Variable Naming
- [ ] All CSS variables use `--_ccm-form-field-*` pattern

### ✅ Standard 2: Style Binding Strategy
- [ ] `cssVars` computed maps props to CSS variables
- [ ] Template uses `:style="cssVars"`
- [ ] Variants/states use attribute selectors

### ✅ Standard 3: Props as Attributes
- [ ] `defineOptions({ inheritAttrs: ... })` present
- [ ] Works in dev (attributes visible) and prod (attributes hidden)

### ✅ Standard 4: Scoped Styles
- [ ] `<style scoped>` present
- [ ] Root class is `.ccm-form-field`

### ✅ Standard 5: Accessibility
- [ ] All required ARIA attributes implemented
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Screen reader testing complete
- [ ] axe DevTools reports zero violations

### ✅ Standard 6: Prop Organization
- [ ] Props organized with category comments
- [ ] Order: Structural, Content, Visual, Accessibility, Behavior

### ✅ Standard 7: Prop Validation
- [ ] All props are used
- [ ] No unused/dead props

### ✅ Standard 8: Default Values
- [ ] No placeholder text
- [ ] Production-ready defaults
- [ ] Empty strings for optional content

---

## Open Questions

1. **Multi-line support**: Should we support `<textarea>` or create separate `ccmTextarea` component?
   - **Recommendation**: Separate component for better encapsulation

2. **Select/dropdown**: Include in this component or separate `ccmSelect`?
   - **Recommendation**: Separate component due to different markup structure

3. **Icon customization**: Should we provide a dedicated icon slot?
   - **Recommendation**: Yes, include `#icon` slot for validation icon override

4. **Floating label animation**: Should we include CSS animations for floating labels?
   - **Recommendation**: Yes, add subtle transition for better UX

5. **Input groups**: Should we support prefix/suffix content (icons, buttons)?
   - **Recommendation**: Phase 2 enhancement, add `#prefix` and `#suffix` slots

---

## Related Components

These components should be created after `ccmFormField`:

1. **`ccmTextarea`**: Multi-line text input
2. **`ccmSelect`**: Dropdown select
3. **`ccmCheckbox`**: Checkbox input (may extend ccmFormField)
4. **`ccmRadio`**: Radio button input (may extend ccmFormField)
5. **`ccmFormGroup`**: Fieldset wrapper for related inputs
6. **`ccmForm`**: Form wrapper with submission handling

---

## References

- [Component Standards](../../src/content/docs/components/component-standards.md)
- [Component Migration Checklist](./component-migration-checklist.md)
- [W3C ARIA: Input Fields](https://www.w3.org/WAI/ARIA/apg/patterns/input/)
- [MDN: Input Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)
- [Inclusive Components: Text Input](https://inclusive-components.design/)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status:** Draft Specification
**Next Steps:** Review & approval, then begin Phase 1 implementation
