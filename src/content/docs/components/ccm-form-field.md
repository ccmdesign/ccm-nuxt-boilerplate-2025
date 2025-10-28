---
title: ccmFormField.vue
description: Composition-based form field wrapper with labels, validation, and accessibility features.
published: true
priority: High
category: Forms
order: 30
hasDocs: true
hasComponent: true
component_type: molecule
hero:
  brow: Components
  title: ccmFormField
  tagline: Slot-based form field wrapper for any input type
---
**File**: [src/components/ds/ccmFormField.vue](../../../components/ds/ccmFormField.vue)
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
---

## Related Components

With ccmFormField as a foundation, you can create:

- **Specialized wrappers**: Pre-configured for common input types
- **ccmCheckbox**: Checkbox with custom styling
- **ccmRadioGroup**: Radio button group
- **ccmFileInput**: File upload with drag-drop

---
---

**Document Version**: 2.0
**Last Updated**: 2025-10-22
**Status**: Production Ready
**Related**: [Component Standards](./component-standards.md), [Form Field Examples](/docs/form-field)

**Changelog**:
- v2.0 (2025-10-22): Removed floating label position, added CSS `:has()` smart label alignment, comprehensive LLM guidance section
- v1.0 (2025-10-22): Initial documentation
