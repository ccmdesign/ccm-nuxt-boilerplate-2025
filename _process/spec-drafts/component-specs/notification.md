# ccmNotification Component Specification

**Component Name:** `ccmNotification`
**Created:** 2025-10-23
**Reference:** [Inclusive Components: Notifications](https://inclusive-components.design/notifications/)
**Status:** Draft

---

## Purpose

A system notification component that provides accessible, auto-dismissing messages to inform users about application state changes, errors, success confirmations, and informational updates. Designed to be unobtrusive while ensuring all users (including screen reader users) receive timely feedback.

---

## Use Cases

1. **Success Confirmations**: "Your changes have been saved"
2. **Error Alerts**: "Failed to submit form. Please check required fields."
3. **Warning Messages**: "Your session will expire in 5 minutes"
4. **Informational Updates**: "New version available. Refresh to update."
5. **Progress Indicators**: "Processing your request..."

---

## Core Principles (from Inclusive Components)

1. **No Focus Movement**: Notifications should not steal keyboard focus from the user's current context
2. **Auto-Dismissal**: Messages disappear automatically after appropriate duration (5-10 seconds)
3. **Semantic Accessibility**: Use `role="status"` with `aria-live="polite"` for screen reader announcements
4. **Content-Based Differentiation**: Prefix messages with descriptive terms ("Error:", "Success:") rather than relying solely on visual styling
5. **Respect Page Visibility**: Silence live region announcements in inactive tabs
6. **Discoverable**: Important notifications should reference content accessible elsewhere in the interface

---

## Component API

### Props

```typescript
// Structural props
is: { type: String, default: 'div' }

// Content props
message: { type: String, default: '' }
title: { type: String, default: '' }
prefix: { type: String, default: null } // Auto-generated from variant if not provided

// Visual props
variant: { type: String, default: 'info' } // 'info', 'success', 'warning', 'error'
size: { type: String, default: 'm' }
position: { type: String, default: 'top-right' } // 'top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'

// Accessibility props
ariaLabel: { type: String, default: null }

// Behavior props
duration: { type: Number, default: 5000 } // milliseconds, 0 = no auto-dismiss
dismissible: { type: Boolean, default: true }
showIcon: { type: Boolean, default: true }
respectPageVisibility: { type: Boolean, default: true }
```

### Events

```typescript
// Emitted when notification is dismissed (auto or manual)
@dismiss: () => void

// Emitted when notification first appears
@show: () => void

// Emitted when notification is about to auto-dismiss
@before-dismiss: () => void
```

### Slots

```vue
<!-- Default slot: message content -->
<slot>
  {{ message }}
</slot>

<!-- Icon slot: custom icon (overrides showIcon behavior) -->
<slot name="icon">
  <!-- Auto-generated icon based on variant -->
</slot>

<!-- Action slot: optional action button/link -->
<slot name="action">
  <!-- Empty by default -->
</slot>
```

---

## Variants

| Variant | Prefix | Default Icon | Semantic Use |
|---------|--------|--------------|--------------|
| `info` | "Info:" | ℹ️ (info circle) | General informational messages |
| `success` | "Success:" | ✓ (checkmark) | Successful operations |
| `warning` | "Warning:" | ⚠️ (alert triangle) | Caution/warning messages |
| `error` | "Error:" | ✕ (x circle) | Error/failure messages |

---

## States

- **Default**: Visible, animating in
- **Visible**: Fully displayed, timer running
- **Dismissing**: Animating out
- **Dismissed**: Removed from DOM

---

## CSS Variable Naming

Following Standard 1: `--_ccm-notification-{property}`

```css
/* Spacing */
--_ccm-notification-padding-block: var(--space-m);
--_ccm-notification-padding-inline: var(--space-m);
--_ccm-notification-gap: var(--space-xs);

/* Typography */
--_ccm-notification-font-size: var(--font-size-m);
--_ccm-notification-line-height: var(--line-height-m);

/* Colors (variant-specific) */
--_ccm-notification-background-color: var(--color-surface-info);
--_ccm-notification-border-color: var(--color-border-info);
--_ccm-notification-text-color: var(--color-text-info);
--_ccm-notification-icon-color: var(--color-icon-info);

/* Visual */
--_ccm-notification-border-radius: var(--border-radius-m);
--_ccm-notification-border-width: var(--border-width-thin);
--_ccm-notification-shadow: var(--shadow-m);

/* Animation */
--_ccm-notification-transition-duration: var(--duration-normal);
--_ccm-notification-transition-timing: var(--easing-standard);

/* Layout */
--_ccm-notification-max-width: 400px;
--_ccm-notification-min-width: 300px;
```

---

## Design Token References

### Semantic Tokens Required

```css
/* Background colors per variant */
--color-surface-info: hsl(var(--hue-info) var(--saturation-low) var(--lightness-high));
--color-surface-success: hsl(var(--hue-success) var(--saturation-low) var(--lightness-high));
--color-surface-warning: hsl(var(--hue-warning) var(--saturation-low) var(--lightness-high));
--color-surface-error: hsl(var(--hue-error) var(--saturation-low) var(--lightness-high));

/* Border colors per variant */
--color-border-info: hsl(var(--hue-info) var(--saturation-medium) var(--lightness-medium));
--color-border-success: hsl(var(--hue-success) var(--saturation-medium) var(--lightness-medium));
--color-border-warning: hsl(var(--hue-warning) var(--saturation-medium) var(--lightness-medium));
--color-border-error: hsl(var(--hue-error) var(--saturation-medium) var(--lightness-medium));

/* Text colors per variant */
--color-text-info: hsl(var(--hue-info) var(--saturation-high) var(--lightness-dark));
--color-text-success: hsl(var(--hue-success) var(--saturation-high) var(--lightness-dark));
--color-text-warning: hsl(var(--hue-warning) var(--saturation-high) var(--lightness-dark));
--color-text-error: hsl(var(--hue-error) var(--saturation-high) var(--lightness-dark));

/* Icon colors per variant */
--color-icon-info: hsl(var(--hue-info) var(--saturation-high) var(--lightness-medium));
--color-icon-success: hsl(var(--hue-success) var(--saturation-high) var(--lightness-medium));
--color-icon-warning: hsl(var(--hue-warning) var(--saturation-high) var(--lightness-medium));
--color-icon-error: hsl(var(--hue-error) var(--saturation-high) var(--lightness-medium));
```

---

## Accessibility Requirements

### ARIA Attributes

```vue
<div
  role="status"
  aria-live="polite"
  :aria-label="computedAriaLabel"
  :aria-hidden="isHidden"
>
```

**Rationale:**
- `role="status"` - Identifies content as status message
- `aria-live="polite"` - Screen readers announce when idle (doesn't interrupt)
- Both are used together for maximum compatibility across assistive technologies
- `aria-hidden="true"` when notification is dismissed (prevents announcement of exit animations)

### Content Accessibility

1. **Prefixed Messages**: All notifications must include text prefix ("Error:", "Success:") not just visual indicators
2. **Icon Alternative Text**: Use visually hidden text rather than `aria-label` for translation service compatibility
3. **Keyboard Navigation**: Dismissible notifications must be keyboard accessible (Tab + Enter/Space)

### Page Visibility API Integration

```javascript
// When respectPageVisibility is true
if (document.hidden) {
  // Suppress aria-live announcements
  // Queue notification for announcement when page becomes visible
}
```

---

## Animation Strategy

### Enter Animation
```css
@keyframes notification-enter {
  from {
    opacity: 0;
    transform: translateY(-100%) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

### Exit Animation
```css
@keyframes notification-exit {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}
```

**Respect User Preferences:**
```css
@media (prefers-reduced-motion: reduce) {
  .ccm-notification {
    animation: none;
    transition: opacity var(--duration-fast);
  }
}
```

---

## Component Structure

```vue
<template>
  <div
    class="ccm-notification"
    :variant="variant"
    :position="position"
    :style="cssVars"
    role="status"
    aria-live="polite"
    :aria-label="computedAriaLabel"
    :aria-hidden="isHidden"
  >
    <!-- Icon (if showIcon or custom icon provided) -->
    <div v-if="showIcon || $slots.icon" class="ccm-notification__icon">
      <slot name="icon">
        <!-- Auto-generated icon based on variant -->
        <component :is="iconComponent" aria-hidden="true" />
        <span class="visually-hidden">{{ iconAltText }}</span>
      </slot>
    </div>

    <!-- Content -->
    <div class="ccm-notification__content">
      <!-- Title (optional) -->
      <div v-if="title || prefix" class="ccm-notification__title">
        <strong>{{ computedPrefix }}</strong>
        <span v-if="title">{{ title }}</span>
      </div>

      <!-- Message -->
      <div class="ccm-notification__message">
        <slot>{{ message }}</slot>
      </div>

      <!-- Action slot (optional) -->
      <div v-if="$slots.action" class="ccm-notification__action">
        <slot name="action" />
      </div>
    </div>

    <!-- Dismiss button (if dismissible) -->
    <button
      v-if="dismissible"
      class="ccm-notification__dismiss"
      type="button"
      aria-label="Dismiss notification"
      @click="handleDismiss"
    >
      <span aria-hidden="true">×</span>
    </button>
  </div>
</template>
```

---

## Implementation Checklist

### Phase 1: Component File
- [ ] Create `src/components/ds/ccmNotification.vue`
- [ ] Implement all 10 Component Standards
- [ ] Set up CSS variables following naming pattern
- [ ] Create computed `cssVars` for style binding
- [ ] Configure `inheritAttrs: import.meta.env.PROD ? false : true`

### Phase 2: Behavior
- [ ] Auto-dismiss timer logic
- [ ] Manual dismissal via button
- [ ] Page Visibility API integration
- [ ] Enter/exit animations
- [ ] Event emissions (@show, @dismiss, @before-dismiss)

### Phase 3: Accessibility
- [ ] `role="status"` and `aria-live="polite"`
- [ ] Visually hidden icon alternative text
- [ ] Keyboard-accessible dismiss button
- [ ] Computed aria-label with intelligent fallback
- [ ] Respect `prefers-reduced-motion`

### Phase 4: Visual Design
- [ ] Variant-specific colors (info/success/warning/error)
- [ ] Size variants (s/m/l)
- [ ] Position variants (6 positions)
- [ ] Icons for each variant
- [ ] Responsive behavior

### Phase 5: TypeScript
- [ ] Type all props
- [ ] Type all emits
- [ ] Type component refs if needed

---

## Testing Scenarios

1. **Auto-Dismissal**: Notification disappears after `duration` milliseconds
2. **Manual Dismissal**: Clicking dismiss button removes notification
3. **Keyboard Navigation**: Tab to dismiss button, Enter/Space to dismiss
4. **Screen Reader**: Announcement when notification appears (polite)
5. **Page Visibility**: No announcements when tab is inactive
6. **Reduced Motion**: Animations disabled when user prefers reduced motion
7. **All Variants**: Each variant displays correct colors, icons, and prefix
8. **Slot Overrides**: Custom icon and action slots work correctly
9. **No Duration**: `duration: 0` prevents auto-dismissal
10. **Stacking**: Multiple notifications stack correctly (handled by container)

---

## Open Questions

1. **Notification Container**: Should we create a separate `ccmNotificationContainer` component to manage multiple notifications?
2. **Global Service**: Should we provide a composable (`useNotification()`) for programmatic notification creation?
3. **Theming**: Should notifications respect light/dark mode automatically?
4. **Sound**: Should we support audio notifications for accessibility?
5. **Priority Queuing**: How should we handle multiple simultaneous notifications?

---

## Standards Compliance Checklist

- [ ] **Standard 1**: CSS variables use `--_ccm-notification-{property}`
- [ ] **Standard 2**: Style binding via computed `cssVars`
- [ ] **Standard 3**: `inheritAttrs` configured per environment
- [ ] **Standard 4**: `<style scoped>` with `.ccm-notification` class
- [ ] **Standard 5**: ARIA attributes (`role`, `aria-live`, `aria-label`)
- [ ] **Standard 6**: Props organized by category with comments
- [ ] **Standard 7**: All props used (no dead code)
- [ ] **Standard 8**: Production-ready defaults (no placeholders)
- [ ] **Standard 9**: Functional slot fallbacks (auto-generated icons)
- [ ] **Standard 10**: Positional slot naming (icon, action)

---

## References

- [Inclusive Components: Notifications](https://inclusive-components.design/notifications/)
- [Component Standards](../../../src/content/docs/guidelines/component-standards.md)
- [Component Design Decisions](../../../src/content/docs/guidelines/component-design-decisions.md)
- [ARIA: status role (MDN)](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role)
- [Page Visibility API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

---

**Next Steps:**
1. Review this spec for completeness
2. Decide on notification container/service approach
3. Implement component following all standards
4. Create comprehensive documentation
5. Build demo page with all variants