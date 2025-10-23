---
title: ccmFormField.vue
description: Composition-based form field wrapper with labels, validation, and accessibility features.
published: true
order: 30
hero:
  brow: Components
  title: ccmFormField
  tagline: Slot-based form field wrapper for any input type
---

## ccmFormField.vue

**File**: [components/ds/ccmFormField.vue](../../../components/ds/ccmFormField.vue)

**Purpose**: A composition-based wrapper component that enhances native form inputs with labels, validation states, error messaging, and comprehensive accessibility features.

---

## Philosophy

ccmFormField follows a **slot-first, composition-based** design:

- ✅ **Native HTML validation**: Leverage browser features instead of JavaScript
- ✅ **Flexible composition**: Works with any input type via slots
- ✅ **Progressive enhancement**: Functions without JavaScript
- ✅ **Minimal API**: 10 focused props instead of 25+
- ✅ **ARIA-compliant**: Automatic accessibility relationships

---

## Quick Start Guide for LLMs

When implementing forms with ccmFormField, follow these patterns:

### Pattern 1: Text-Based Inputs (Text, Email, Password, etc.)

**When to use**: For inputs where users type text
**Label position**: `top` (default) — automatically aligns label text with input text
**Always use scoped slot**: Yes, for proper ARIA binding

```vue
<ccmFormField
  label="Email Address"
  help-text="We'll never share your email"
  required
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="email"
    name="email"
    required
    v-model="form.email"
  />
</ccmFormField>
```

### Pattern 2: Checkboxes and Radio Buttons

**When to use**: For boolean choices or single selection from options
**Label position**: `inline` — label appears next to the input
**Group multiple radios**: Wrap in a semantic container

```vue
<!-- Single checkbox -->
<ccmFormField
  label="Accept Terms & Conditions"
  label-position="inline"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="checkbox"
    name="terms"
    v-model="form.terms"
  />
</ccmFormField>

<!-- Radio group -->
<fieldset>
  <legend>Preferred Contact Method</legend>
  <ccmFormField
    label="Email"
    label-position="inline"
    v-slot="{ inputProps }"
  >
    <input
      v-bind="inputProps"
      type="radio"
      name="contact"
      value="email"
      v-model="form.contact"
    />
  </ccmFormField>
  <ccmFormField
    label="Phone"
    label-position="inline"
    v-slot="{ inputProps }"
  >
    <input
      v-bind="inputProps"
      type="radio"
      name="contact"
      value="phone"
      v-model="form.contact"
    />
  </ccmFormField>
</fieldset>
```

### Pattern 3: Select Dropdowns

**When to use**: For choosing from a predefined list
**Label position**: `top` (default)
**Always include a default option**: For better UX

```vue
<ccmFormField
  label="Country"
  required
  v-slot="{ inputProps }"
>
  <select
    v-bind="inputProps"
    name="country"
    required
    v-model="form.country"
  >
    <option value="">Choose a country...</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
  </select>
</ccmFormField>
```

### Pattern 4: Textareas

**When to use**: For multi-line text input
**Label position**: `top` (default)
**Consider size prop**: Use `size="l"` or `size="xl"` for larger textareas

```vue
<ccmFormField
  label="Message"
  help-text="Maximum 500 characters"
  size="l"
  v-slot="{ inputProps }"
>
  <textarea
    v-bind="inputProps"
    name="message"
    maxlength="500"
    rows="5"
    v-model="form.message"
  ></textarea>
</ccmFormField>
```

### Pattern 5: Range Inputs

**When to use**: For numeric sliders
**Label position**: `top` (default)
**Best practice**: Include an output element to show current value

```vue
<ccmFormField
  label="Volume"
  help-text="Adjust audio level"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="range"
    name="volume"
    min="0"
    max="100"
    v-model="form.volume"
  />
  <output>{{ form.volume }}%</output>
</ccmFormField>
```

### Pattern 6: File Inputs

**When to use**: For file uploads
**Label position**: `top` (default)
**Best practice**: Specify accepted file types and include help text about file restrictions

```vue
<ccmFormField
  label="Profile Picture"
  help-text="Max 2MB, JPG or PNG only"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="file"
    name="avatar"
    accept="image/jpeg,image/png"
    @change="handleFileUpload"
  />
</ccmFormField>
```

### Pattern 7: Validation States

**When to use**: Show real-time validation feedback
**Update validation state reactively**: Based on user input or server responses

```vue
<script setup>
const emailValidation = reactive({
  state: 'default',
  message: '',
  success: ''
})

function validateEmail(value) {
  if (!value) {
    emailValidation.state = 'default'
    return
  }

  if (!value.includes('@')) {
    emailValidation.state = 'error'
    emailValidation.message = 'Please enter a valid email address'
  } else {
    emailValidation.state = 'success'
    emailValidation.success = 'Email format is valid'
  }
}
</script>

<template>
  <ccmFormField
    label="Email"
    :validation-state="emailValidation.state"
    :error-message="emailValidation.message"
    :success-message="emailValidation.success"
    v-slot="{ inputProps }"
  >
    <input
      v-bind="inputProps"
      type="email"
      @input="validateEmail($event.target.value)"
      v-model="form.email"
    />
  </ccmFormField>
</template>
```

### Common Mistakes to Avoid

❌ **Don't forget scoped slot bindings**: Always use `v-slot="{ inputProps }"` and `v-bind="inputProps"` for proper accessibility

❌ **Don't use inline labels for text inputs**: Use `inline` for checkboxes/radios only

❌ **Don't mix validation props**: Only one of `errorMessage`, `successMessage`, or `warningMessage` should be shown at a time based on `validationState`

❌ **Don't skip the name attribute**: Always include `name` on inputs for form submission

❌ **Don't use placeholder as label**: Always provide a proper label; placeholders are supplementary

✅ **Do use native HTML validation**: Leverage `required`, `minlength`, `maxlength`, `pattern`, `min`, `max`, etc.

✅ **Do provide helpful error messages**: Be specific about what's wrong and how to fix it

✅ **Do use appropriate input types**: Use `email`, `tel`, `url`, `number`, `date`, etc. for better mobile UX

### Quick Reference: Label Position by Input Type

| Input Type | Recommended `labelPosition` | Notes |
|------------|----------------------------|-------|
| `text`, `email`, `password`, `search`, `tel`, `url` | `top` (default) | Label aligns with input text |
| `number`, `date`, `time`, `datetime-local`, `month`, `week` | `top` (default) | Label aligns with input text |
| `textarea` | `top` (default) | Label aligns with textarea text |
| `select` | `top` (default) | Label aligns with selected text |
| `checkbox` | `inline` | Label appears next to checkbox |
| `radio` | `inline` | Label appears next to radio button |
| `range` | `top` (default) | Include `<output>` to show value |
| `color` | `top` (default) | Color picker below label |
| `file` | `top` (default) | File input below label |

---

## Props

### Structural Props

- **`id`**: String | optional — Custom ID for the input field (auto-generated if omitted)
- **`labelPosition`**: String | default `'top'` — Label placement: `'top'`, `'inline'`, `'hidden'`

### Content Props

- **`label`**: String | optional — Field label text
- **`helpText`**: String | optional — Helper text shown below input (only in default state)
- **`errorMessage`**: String | optional — Error message (shown when validationState='error')
- **`successMessage`**: String | optional — Success message (shown when validationState='success')
- **`warningMessage`**: String | optional — Warning message (shown when validationState='warning')

### Visual Props

- **`size`**: String | default `'m'` — Controls spacing and font size: `'s'`, `'m'`, `'l'`, `'xl'`
- **`validationState`**: String | default `'default'` — Validation state: `'default'`, `'success'`, `'error'`, `'warning'`

### Behavior Props

- **`required`**: Boolean | default `false` — Shows asterisk in label (use native `required` on input for validation)
- **`showValidationIcon`**: Boolean | default `true` — Display checkmark/error icon based on validation state

---

## Scoped Slot Bindings

The component provides these computed properties via v-slot:

### `inputProps`

Auto-computed properties to bind to your input:

```typescript
{
  id: string,                      // Auto-generated or from prop
  'aria-describedby': string,      // Links to help/error text
  'aria-invalid': boolean | null   // true when validationState='error'
}
```

### `labelProps`

Properties for manual label binding:

```typescript
{
  for: string  // Matches input id
}
```

### `fieldState`

Current component state:

```typescript
{
  validationState: string,
  size: string,
  hasError: boolean,
  hasSuccess: boolean,
  hasWarning: boolean
}
```

---

## CSS Custom Properties

All variables follow the `--_ccm-form-field-*` naming pattern:

### Spacing

- `--_ccm-form-field-padding-block`: Input vertical padding (computed from size prop)
- `--_ccm-form-field-padding-inline`: Input horizontal padding (computed from size prop)
- `--_ccm-form-field-gap`: Spacing between elements

### Typography

- `--_ccm-form-field-font-family`: Input font family
- `--_ccm-form-field-font-size`: Input font size (computed from size prop)
- `--_ccm-form-field-font-weight`: Input font weight
- `--_ccm-form-field-line-height`: Input line height
- `--_ccm-form-field-label-font-size`: Label font size
- `--_ccm-form-field-label-font-weight`: Label font weight
- `--_ccm-form-field-label-color`: Label text color

### Input Styling

- `--_ccm-form-field-background-color`: Input background
- `--_ccm-form-field-color`: Input text color
- `--_ccm-form-field-border-width`: Border thickness
- `--_ccm-form-field-border-style`: Border style
- `--_ccm-form-field-border-color`: Border color
- `--_ccm-form-field-border-radius`: Corner radius

### Focus State

- `--_ccm-form-field-focus-border-color`: Focus border color
- `--_ccm-form-field-focus-ring-width`: Focus ring thickness
- `--_ccm-form-field-focus-ring-offset`: Focus ring offset
- `--_ccm-form-field-focus-ring-color`: Focus ring color

### Validation States

- `--_ccm-form-field-success-color`: Success state color
- `--_ccm-form-field-error-color`: Error state color
- `--_ccm-form-field-warning-color`: Warning state color

### Helper Text

- `--_ccm-form-field-help-font-size`: Help/message text size
- `--_ccm-form-field-help-color`: Help text color

### Disabled State

- `--_ccm-form-field-disabled-opacity`: Opacity when disabled
- `--_ccm-form-field-disabled-cursor`: Cursor style when disabled

---

## Usage Examples

### Basic Text Input

```vue
<ccmFormField
  label="Email Address"
  help-text="We'll never share your email"
  required
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="email"
    name="email"
    required
    v-model="form.email"
  />
</ccmFormField>
```

### With Validation Error

```vue
<ccmFormField
  label="Password"
  validation-state="error"
  error-message="Password must be at least 8 characters"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="password"
    name="password"
    minlength="8"
    required
    v-model="form.password"
  />
</ccmFormField>
```

### With Success State

```vue
<ccmFormField
  label="Username"
  validation-state="success"
  success-message="Username is available!"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="text"
    name="username"
    v-model="form.username"
  />
</ccmFormField>
```

### Textarea Support

```vue
<ccmFormField
  label="Message"
  help-text="Maximum 500 characters"
  size="l"
  v-slot="{ inputProps }"
>
  <textarea
    v-bind="inputProps"
    name="message"
    maxlength="500"
    rows="5"
    v-model="form.message"
  ></textarea>
</ccmFormField>
```

### Select Dropdown

```vue
<ccmFormField
  label="Country"
  required
  v-slot="{ inputProps }"
>
  <select
    v-bind="inputProps"
    name="country"
    required
    v-model="form.country"
  >
    <option value="">Choose...</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
    <option value="ca">Canada</option>
  </select>
</ccmFormField>
```

### Inline Label

```vue
<ccmFormField
  label="Newsletter"
  label-position="inline"
  size="s"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="checkbox"
    name="subscribe"
    v-model="form.subscribe"
  />
</ccmFormField>
```

### Hidden Label (Accessible)

```vue
<ccmFormField
  label="Search the site"
  label-position="hidden"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="search"
    placeholder="Search..."
    aria-label="Search the site"
    v-model="searchQuery"
  />
</ccmFormField>
```

### Native HTML5 Validation

```vue
<ccmFormField
  label="Website"
  help-text="Must be a valid URL"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="url"
    name="website"
    pattern="https?://.+"
    placeholder="https://example.com"
    v-model="form.website"
  />
</ccmFormField>
```

### Without Scoped Slot (Simple Cases)

For simple use cases where automatic ARIA binding isn't critical:

```vue
<ccmFormField label="Search">
  <input
    type="search"
    placeholder="Search..."
    v-model="searchQuery"
  />
</ccmFormField>
```

⚠️ **Note**: Without `v-slot="{ inputProps }"`, the input won't receive automatic `id`, `aria-describedby`, or `aria-invalid` attributes.

---

## Slots

### Default Slot

The default slot should contain your input, textarea, or select element.

**Graceful Degradation:** If no input is provided in the slot, the component automatically renders a default `<input type="text">` with all proper bindings. This ensures the component always functions, even without explicit slot content.

**Scoped slot bindings available:**
- `inputProps` — Object with computed ARIA attributes
- `labelProps` — Object with label properties
- `fieldState` — Object with current state flags

**Example with default fallback:**
```vue
<!-- No slot content provided -->
<ccmFormField label="Name" />
<!-- Automatically renders: <input type="text" /> -->
```

### `icon` Slot

Customize the validation icon:

```vue
<ccmFormField
  label="Email"
  validation-state="success"
  v-slot="{ inputProps }"
>
  <input v-bind="inputProps" type="email" />

  <template #icon>
    <svg><!-- Custom icon --></svg>
  </template>
</ccmFormField>
```

---

## Size Variants

| Size | Font Size | Padding Block | Padding Inline |
|------|-----------|---------------|----------------|
| `s`  | `var(--size--1)` | `var(--space-2xs)` | `var(--space-xs)` |
| `m`  | `var(--size-0)` | `var(--space-xs)` | `var(--space-s)` |
| `l`  | `var(--size-1)` | `var(--space-s)` | `var(--space-m)` |
| `xl` | `var(--size-2)` | `var(--space-m)` | `var(--space-l)` |

---

## Label Positions

### `top` (default)
Label appears above the input field.

**Smart Label Padding Alignment**: When using `labelPosition="top"` with text-based inputs (text, email, password, number, date, time, datetime-local, month, week, search, url, tel, textarea, select), the label automatically receives the same horizontal padding as the input. This ensures perfect alignment between the label text and the text inside the input.

This padding is **not applied** to non-text-based inputs (checkbox, radio, range, color, file) since they don't contain text that needs to be aligned.

### `inline`
Label and input appear side-by-side (flexbox layout). Best for checkboxes, radio buttons, and compact forms.

### `hidden`
Label is visually hidden but still available to screen readers. Always provide an explicit `aria-label` on the input when using this option.

---

## Technical Implementation

### Smart Label Alignment with CSS `:has()`

The component uses the modern CSS `:has()` pseudo-class to intelligently apply padding to labels based on the input type. This ensures that label text aligns perfectly with the text inside text-based inputs.

**How it works:**

```css
.ccm-form-field:has(
  input[type="text"],
  input[type="email"],
  input[type="password"],
  /* ... other text-based types ... */
  textarea,
  select
) .ccm-form-field__label {
  padding-inline: var(--_ccm-form-field-padding-inline);
}
```

**Text-based inputs that receive label padding:**
- `type="text"`, `type="email"`, `type="password"`, `type="search"`
- `type="tel"`, `type="url"`, `type="number"`
- `type="date"`, `type="datetime-local"`, `type="month"`, `type="time"`, `type="week"`
- `input` without type attribute
- `textarea`
- `select`

**Non-text-based inputs that don't receive label padding:**
- `type="checkbox"`, `type="radio"`, `type="range"`
- `type="color"`, `type="file"`, `type="button"`, `type="submit"`, `type="reset"`
- `type="image"`, `type="hidden"`

**Browser support:** CSS `:has()` is supported in all modern browsers (Safari 15.4+, Chrome 105+, Firefox 103+). For older browsers, labels will simply not have the extra padding, which is a graceful degradation.

---

## Validation States

### `default`
- Neutral styling
- Shows help text if provided
- No validation icon

### `success`
- Green border color
- Checkmark icon (✓)
- Success message displayed
- `role="status"` for screen readers

### `error`
- Red border color
- Error icon (✕)
- Error message displayed
- `role="alert"` for screen readers
- `aria-invalid="true"` on input

### `warning`
- Orange/yellow border color
- Warning icon (⚠)
- Warning message displayed
- `role="status"` for screen readers

---

## Accessibility

### ARIA Attributes

The component automatically provides:

1. **`id`**: Auto-generated unique ID for label-input association
2. **`aria-describedby`**: Links input to help text and error/success messages
3. **`aria-invalid`**: Set to `true` when validation state is 'error'
4. **`role="alert"`**: Applied to error messages for immediate announcements
5. **`role="status"`**: Applied to success/warning messages

### Keyboard Support

All native keyboard interactions are preserved:
- **Tab**: Focus input
- **Shift + Tab**: Move focus backwards
- **All native input behavior**: Text selection, copy/paste, etc.

### Focus Indicators

Visible focus ring with customizable color and offset via CSS variables.

### Screen Reader Support

- Labels properly associated with inputs via `for`/`id`
- Help text and error messages announced via `aria-describedby`
- Validation errors announced immediately via `role="alert"`
- Required fields indicated by asterisk with `aria-label="required"`

---

## Best Practices

### ✅ Do

- Use native HTML validation attributes (`required`, `minlength`, `pattern`, etc.)
- Pass ARIA attributes directly to the input when needed
- Use `v-slot="{ inputProps }"` and `v-bind="inputProps"` for proper accessibility
- Provide clear, actionable error messages
- Use appropriate input types (`email`, `tel`, `url`, etc.)

### ❌ Don't

- Don't reimagine validation in JavaScript—use native HTML5 validation
- Don't skip the scoped slot bindings for complex forms
- Don't use placeholder text as a replacement for labels
- Don't use generic error messages like "Invalid input"

---

## Component Standards Compliance

This component follows all 9 design system standards:

✅ **Standard 1**: CSS variables use `--_ccm-form-field-*` pattern
✅ **Standard 2**: Props map to CSS variables via `:style` binding
✅ **Standard 3**: `defineOptions({ inheritAttrs })` implemented
✅ **Standard 4**: Uses `<style scoped>` with `.ccm-form-field` class
✅ **Standard 5**: Comprehensive ARIA attributes and keyboard support
✅ **Standard 6**: Props organized by category with comments
✅ **Standard 7**: All props are used, no dead code
✅ **Standard 8**: Production-ready defaults, no placeholder text
✅ **Standard 9**: Slot fallback provides functional default (text input)

---

## Related Components

With ccmFormField as a foundation, you can create:

- **Specialized wrappers**: Pre-configured for common input types
- **ccmCheckbox**: Checkbox with custom styling
- **ccmRadioGroup**: Radio button group
- **ccmFileInput**: File upload with drag-drop

---

## Examples

See extensive usage examples at [/docs/form-field](/docs/form-field).

---

**Document Version**: 2.0
**Last Updated**: 2025-10-22
**Status**: Production Ready
**Related**: [Component Standards](./component-standards.md), [Form Field Examples](/docs/form-field)

**Changelog**:
- v2.0 (2025-10-22): Removed floating label position, added CSS `:has()` smart label alignment, comprehensive LLM guidance section
- v1.0 (2025-10-22): Initial documentation
