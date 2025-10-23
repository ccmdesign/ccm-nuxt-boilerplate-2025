# Form Field Component Specification (Revised)

**Component Name**: `ccmFormField.vue`
**Target Directory**: `src/components/ds/`
**Status**: Revised Draft - Composition Pattern
**Created**: 2025-10-22
**Revised**: 2025-10-22

---

## Overview

A **composition-based** form field wrapper that enhances native input elements with labels, validation states, error messaging, and accessibility features. This component takes a **slot-first approach**, allowing maximum flexibility and progressive enhancement.

### Philosophy

- ✅ **Leverage native HTML**: Use browser validation, native attributes
- ✅ **Composition over configuration**: Slot-based, minimal props
- ✅ **Progressive enhancement**: Works without JavaScript
- ✅ **Zero duplication**: No reimplementation of native features
- ✅ **Maximum flexibility**: Support any input type via slots

---

## Key Design Decisions

### 1. **Scoped Slot Pattern**

The component provides computed bindings via scoped slot:

```vue
<ccmFormField
  label="Email Address"
  help-text="We'll never share your email"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="email"
    name="email"
    required
    v-model="email"
  />
</ccmFormField>
```

**What `inputProps` provides:**
- `id`: Auto-generated from `name` attribute or custom `id` prop
- `aria-describedby`: Links to help text and/or error message
- `aria-invalid`: Set to `true` when `validationState="error"`

### 2. **Native HTML Validation**

No JavaScript validation props. Use native attributes:

```vue
<ccmFormField label="Password">
  <input
    type="password"
    name="password"
    minlength="8"
    maxlength="100"
    pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$"
    required
  />
</ccmFormField>
```

### 3. **No Redundant ARIA Props**

Pass ARIA attributes directly to the input:

```vue
<ccmFormField label="Search" v-slot="{ inputProps }">
  <input
    v-bind="inputProps"
    type="search"
    aria-label="Search the site"
    role="searchbox"
  />
</ccmFormField>
```

---

## Component API

### Props (Minimal Surface)

```vue
defineProps({
  // Content props
  label: { type: String, default: '' },
  helpText: { type: String, default: '' },
  errorMessage: { type: String, default: '' },
  successMessage: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  validationState: { type: String, default: 'default' },
  // Options: 'default', 'success', 'error', 'warning'

  // Behavior props
  required: { type: Boolean, default: false },
  // Used only to show asterisk in label

  // Structural props
  id: { type: String, default: null },
  // Override auto-generated ID

  labelPosition: { type: String, default: 'top' },
  // Options: 'top', 'inline', 'floating', 'hidden'

  showValidationIcon: { type: Boolean, default: true }
})
```

### Scoped Slot Bindings

The component provides these bindings via v-slot:

```typescript
{
  inputProps: {
    id: string,                    // Auto-generated or from prop
    'aria-describedby': string,    // Links to help/error text
    'aria-invalid': boolean | null // true when validationState='error'
  },
  labelProps: {
    for: string                    // Matches input id
  },
  fieldState: {
    validationState: string,
    size: string,
    hasError: boolean,
    hasSuccess: boolean
  }
}
```

---

## Template Structure

```vue
<template>
  <div
    class="ccm-form-field"
    :style="cssVars"
    :validation-state="validationState"
    :size="size"
  >
    <!-- Label -->
    <label
      v-if="label && labelPosition !== 'hidden'"
      :for="computedId"
      :data-position="labelPosition"
      class="ccm-form-field__label"
    >
      {{ label }}
      <span v-if="required" class="ccm-form-field__required" aria-label="required">*</span>
    </label>

    <!-- Input wrapper with slot -->
    <div class="ccm-form-field__input-wrapper">
      <slot v-bind="slotBindings">
        <!-- Fallback: Warn about missing input -->
        <span class="ccm-form-field__warning">
          No input provided. Use the default slot.
        </span>
      </slot>

      <!-- Validation icon -->
      <span
        v-if="showValidationIcon && validationState !== 'default'"
        class="ccm-form-field__icon"
        :data-state="validationState"
        aria-hidden="true"
      >
        <slot name="icon">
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

```vue
<script setup>
import { computed, useSlots } from 'vue'

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

const props = defineProps({
  // Content props
  label: { type: String, default: '' },
  helpText: { type: String, default: '' },
  errorMessage: { type: String, default: '' },
  successMessage: { type: String, default: '' },

  // Visual props
  size: { type: String, default: 'm' },
  validationState: { type: String, default: 'default' },

  // Behavior props
  required: { type: Boolean, default: false },

  // Structural props
  id: { type: String, default: null },
  labelPosition: { type: String, default: 'top' },
  showValidationIcon: { type: Boolean, default: true }
})

// Generate stable IDs
const computedId = computed(() => {
  if (props.id) return props.id
  // Try to extract name from slot (advanced)
  return `form-field-${Math.random().toString(36).substr(2, 9)}`
})

const helpTextId = computed(() => `${computedId.value}-help`)
const messageId = computed(() => `${computedId.value}-message`)

// Scoped slot bindings
const slotBindings = computed(() => ({
  inputProps: {
    id: computedId.value,
    'aria-describedby': computedAriaDescribedBy.value,
    'aria-invalid': props.validationState === 'error' || null
  },
  labelProps: {
    for: computedId.value
  },
  fieldState: {
    validationState: props.validationState,
    size: props.size,
    hasError: props.validationState === 'error',
    hasSuccess: props.validationState === 'success'
  }
}))

const computedAriaDescribedBy = computed(() => {
  const ids = []

  if (props.helpText) {
    ids.push(helpTextId.value)
  }

  if ((props.errorMessage && props.validationState === 'error') ||
      (props.successMessage && props.validationState === 'success')) {
    ids.push(messageId.value)
  }

  return ids.length > 0 ? ids.join(' ') : null
})

// CSS variable bindings
const cssVars = computed(() => ({
  '--_ccm-form-field-padding-block': `var(--space-${props.size === 's' ? '2xs' : props.size === 'm' ? 'xs' : props.size === 'l' ? 's' : 'm'})`,
  '--_ccm-form-field-padding-inline': `var(--space-${props.size === 's' ? 'xs' : props.size === 'm' ? 's' : props.size === 'l' ? 'm' : 'l'})`,
  '--_ccm-form-field-font-size': `var(--size-${props.size === 's' ? '-1' : props.size === 'm' ? '0' : props.size === 'l' ? '1' : '2'})`
}))
</script>
```

---

## Usage Examples

### Basic Input with Scoped Slot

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

**Rendered output:**
```html
<div class="ccm-form-field" size="m" validation-state="default">
  <label for="form-field-xyz123">
    Email Address
    <span class="ccm-form-field__required">*</span>
  </label>

  <div class="ccm-form-field__input-wrapper">
    <input
      id="form-field-xyz123"
      type="email"
      name="email"
      required
      aria-describedby="form-field-xyz123-help"
    />
  </div>

  <span id="form-field-xyz123-help" class="ccm-form-field__help">
    We'll never share your email
  </span>
</div>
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

### Textarea Support (Zero Extra Work!)

```vue
<ccmFormField
  label="Message"
  help-text="Maximum 500 characters"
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

### Select Support

```vue
<ccmFormField
  label="Country"
  v-slot="{ inputProps }"
>
  <select v-bind="inputProps" name="country" v-model="form.country">
    <option value="">Choose...</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
  </select>
</ccmFormField>
```

### Custom Component Support

```vue
<ccmFormField
  label="Date"
  v-slot="{ inputProps }"
>
  <DatePicker v-bind="inputProps" v-model="form.date" />
</ccmFormField>
```

### Without Scoped Slot (Simpler, Less Connected)

For simple cases where you don't need full ARIA binding:

```vue
<ccmFormField
  label="Search"
  label-position="hidden"
>
  <input
    type="search"
    placeholder="Search..."
    aria-label="Search the site"
    v-model="searchQuery"
  />
</ccmFormField>
```

⚠️ **Note**: Without `v-slot="{ inputProps }"`, the input won't automatically receive:
- `id` (won't connect to label)
- `aria-describedby` (won't connect to help/error text)
- `aria-invalid` (won't announce errors)

---

## Comparison: Old vs New Approach

### ❌ Old Approach (Over-engineered)

```vue
<ccmFormField
  name="email"
  type="email"
  label="Email"
  placeholder="you@example.com"
  :minlength="5"
  :maxlength="100"
  :pattern="emailPattern"
  required
  :aria-label="customLabel"
  :aria-describedby="extraIds"
  v-model="email"
/>
```

**Problems:**
- 25+ props (overwhelming API)
- Duplicates native HTML attributes
- Reimplements browser validation
- Inflexible (can't use with custom inputs)
- Can't support textarea/select without major changes

### ✅ New Approach (Composition)

```vue
<ccmFormField
  label="Email"
  help-text="Enter your email"
  v-slot="{ inputProps }"
>
  <input
    v-bind="inputProps"
    type="email"
    name="email"
    minlength="5"
    maxlength="100"
    :pattern="emailPattern"
    required
    aria-label="Custom label"
    v-model="email"
  />
</ccmFormField>
```

**Benefits:**
- 8 props (focused, clear API)
- Uses native HTML attributes
- Browser handles validation
- Works with any input type
- Supports textarea, select, custom components
- Users can override any ARIA attribute

---

## Advanced: Extracting Input Name for ID

For even better DX, we can extract the `name` attribute from the slotted input:

```vue
<script setup>
import { useSlots, computed } from 'vue'

const slots = useSlots()

// Try to extract name from slot content
const extractedName = computed(() => {
  // This requires accessing VNode, which is advanced
  // For MVP, we can skip this and rely on explicit `id` prop
  return null
})

const computedId = computed(() => {
  if (props.id) return props.id
  if (extractedName.value) return `form-field-${extractedName.value}`
  return `form-field-${Math.random().toString(36).substr(2, 9)}`
})
</script>
```

**Usage:**
```vue
<ccmFormField label="Email" v-slot="{ inputProps }">
  <input v-bind="inputProps" name="email" type="email" />
  <!-- ID auto-generated as "form-field-email" from name -->
</ccmFormField>
```

---

## CSS Architecture

No changes needed from original spec - same CSS variable naming and structure.

```css
.ccm-form-field {
  --_ccm-form-field-padding-block: var(--space-xs);
  --_ccm-form-field-padding-inline: var(--space-s);
  --_ccm-form-field-font-size: var(--size-0);
  /* ... rest of variables */
}

/* Input wrapper targets any input inside */
.ccm-form-field__input-wrapper > input,
.ccm-form-field__input-wrapper > textarea,
.ccm-form-field__input-wrapper > select {
  width: 100%;
  padding-block: var(--_ccm-form-field-padding-block);
  padding-inline: var(--_ccm-form-field-padding-inline);
  font-size: var(--_ccm-form-field-font-size);
  /* ... rest of styles */
}
```

---

## Accessibility Benefits

This approach **improves** accessibility:

1. **Native HTML5 validation**: Browser announces errors automatically
2. **Progressive enhancement**: Form works without JavaScript
3. **Flexible ARIA**: Users can add/override any ARIA attribute
4. **Proper relationships**: `aria-describedby` connects help text and errors
5. **Screen reader friendly**: `role="alert"` for errors, `role="status"` for success

---

## Answers to Your Questions

### Q1: Why ARIA props if native attrs work?
**A: They don't! Removed them.** Users pass ARIA attrs directly to the input.

### Q2: Native validation instead of JS props?
**A: Absolutely!** Removed all validation props (`minlength`, `pattern`, etc.). Use native HTML attributes.

### Q3: Slot for input element?
**A: Yes! Scoped slot pattern.** The component wraps any input you provide and enhances it with proper IDs and ARIA bindings.

---

## Implementation Roadmap

### Phase 1: Core Slot-Based Component ✅
- [ ] Create template with slot
- [ ] Implement scoped slot bindings (`inputProps`, `labelProps`, `fieldState`)
- [ ] Generate stable IDs
- [ ] Compute `aria-describedby`

### Phase 2: Styling 🎨
- [ ] Style label, input wrapper, help text, messages
- [ ] Support any input/textarea/select via child selectors
- [ ] Size variants
- [ ] Validation states

### Phase 3: Advanced Features 🚀
- [ ] Extract `name` from slotted input for auto-ID
- [ ] Label positions (top, inline, floating, hidden)
- [ ] Icon slots
- [ ] Prefix/suffix slots (future)

### Phase 4: Testing & Docs 📝
- [ ] Unit tests
- [ ] Accessibility testing
- [ ] Documentation with examples
- [ ] Visual regression tests

---

## Tradeoffs

### Pros ✅
- Flexible: Works with any input type
- Native: Leverages HTML5 validation
- Composable: Plays well with custom components
- Accessible: Proper ARIA relationships
- Minimal API: 8 props vs 25+
- Progressive: Works without JS

### Cons ❌
- Requires `v-slot="{ inputProps }"` syntax (slightly verbose)
- Advanced: Scoped slots less familiar than props
- Docs needed: Must teach the pattern

### Mitigation
- Provide clear examples
- Document both patterns (with/without scoped slot)
- Create reusable wrapper components for common cases:

```vue
<!-- ccmEmailField.vue - Convenience wrapper -->
<template>
  <ccmFormField v-bind="$attrs" v-slot="{ inputProps }">
    <input v-bind="inputProps" type="email" />
  </ccmFormField>
</template>
```

---

## Related Components

With this pattern, we can easily create:

1. **ccmTextarea**: Wrapper with textarea in slot
2. **ccmSelect**: Wrapper with select in slot
3. **ccmCheckbox**: Wrapper with checkbox (different layout)
4. **ccmRadioGroup**: Multiple radios with fieldset
5. **ccmFileInput**: File input with drag-drop enhancement

Each builds on `ccmFormField` with specialized markup.

---

## Recommendation

✅ **Adopt the scoped slot pattern** for these reasons:

1. **Future-proof**: Supports any input type
2. **Standards-aligned**: Uses native HTML/ARIA
3. **Vue-idiomatic**: Scoped slots are Vue's composition primitive
4. **Minimal**: 8 props vs 25+
5. **Flexible**: Users retain full control

The slight learning curve is worth the long-term benefits.

---

**Document Version:** 2.0 (Revised)
**Last Updated:** 2025-10-22
**Status**: Revised Draft - Awaiting Approval
**Next Steps**: Review revised approach, begin implementation if approved
