---
title: ccmToggleButton.vue
description: Accessible toggle button with pressed and switch modes for state toggling.
published: true
order: 30
hero:
  brow: Components
  title: ccmToggleButton
  tagline: Accessible toggle button with ARIA support
---

### ccmToggleButton.vue

**File**: `components/ds/ccmToggleButton.vue`

**Purpose**: Accessible toggle button component supporting both `aria-pressed` (pressed mode) and `role="switch"` (switch mode) patterns for state toggling. Integrates with Material Symbols for visual indicators.

#### Props

##### Structural Props
- **mode**: String | default `'pressed'` — Toggle pattern: `'pressed'` or `'switch'`
  - `'pressed'`: Single toggle button with `aria-pressed`
  - `'switch'`: Switch-style toggle with `role="switch"` and `aria-checked`

##### Content Props
- **label**: String | default `''` — Text label for the toggle
- **onLabel**: String | default `'on'` — Text shown in "on" state (switch mode)
- **offLabel**: String | default `'off'` — Text shown in "off" state (switch mode)
- **onIcon**: String | default `'check_circle'` — Material Symbol icon name for "on" state
- **offIcon**: String | default `'cancel'` — Material Symbol icon name for "off" state

##### State Props
- **pressed**: Boolean | default `false` — State for pressed mode
- **checked**: Boolean | default `false` — State for switch mode
- **modelValue**: Boolean | default `null` — v-model binding (overrides pressed/checked)

##### Visual Props
- **size**: String | default `'m'` — Size variant: `'s'`, `'m'`, `'l'`, `'xl'`
- **variant**: String | default `'default'` — Visual variant: `'default'`, `'minimal'`, `'outline'`
- **showStateLabels**: Boolean | default `false` — Show "on"/"off" text in switch mode
- **showIcon**: Boolean | default `true` — Show Material Symbol icons
- **iconPosition**: String | default `'before'` — Icon position in pressed mode: `'before'`, `'after'`, `'none'`

##### Accessibility Props
- **ariaLabel**: String | default `null` — Custom ARIA label (fallback: label prop)
- **ariaDescribedBy**: String | default `null` — ID of descriptive text

##### Behavior Props
- **disabled**: Boolean | default `false` — Disable toggle interaction

#### Events

- **toggle**: `(newState: boolean)` — Emitted when toggle state changes
- **update:modelValue**: `(newState: boolean)` — Emitted for v-model support

#### Internal Variables (CSS Custom Properties)

Set at root `.ccm-toggle-button` and overridden via inline style bindings:

##### Spacing
- `--_ccm-toggle-button-padding-block` — default `var(--space-xs)`
- `--_ccm-toggle-button-padding-inline` — default `var(--space-xs)`
- `--_ccm-toggle-button-gap` — default `var(--space-2xs)`

##### Typography
- `--_ccm-toggle-button-font-size` — default `var(--size-0)`
- `--_ccm-toggle-button-font-weight` — default `var(--font-weight-medium)`

##### Colors - Default State
- `--_ccm-toggle-button-background-color` — default `var(--color-surface)`
- `--_ccm-toggle-button-text-color` — default `var(--color-text)`
- `--_ccm-toggle-button-border-color` — default `var(--color-border)`
- `--_ccm-toggle-button-icon-color` — default `var(--color-text-secondary)`

##### Colors - Active State
- `--_ccm-toggle-button-active-background-color` — default `var(--color-primary)`
- `--_ccm-toggle-button-active-text-color` — default `var(--color-on-primary)`
- `--_ccm-toggle-button-active-border-color` — default `var(--color-primary)`
- `--_ccm-toggle-button-active-icon-color` — default `var(--color-on-primary)`

##### Indicator (Switch Mode)
- `--_ccm-toggle-button-indicator-size` — default `var(--space-xs)`
- `--_ccm-toggle-button-indicator-color` — default `var(--color-on-primary)`
- `--_ccm-toggle-button-track-width` — default `calc(var(--_ccm-toggle-button-indicator-size) * 3)`

##### Transitions
- `--_ccm-toggle-button-transition-duration` — default `200ms`
- `--_ccm-toggle-button-transition-easing` — default `ease-out`

#### Slots

- **default**: Label text content (fallback: `label` prop)

#### Modes

##### Pressed Mode (default)

Single toggle button using `aria-pressed` for binary state:

```vue
<ccmToggleButton
  label="Notify by email"
  v-model="emailNotifications"
/>
```

**Renders:**
```html
<button type="button" aria-pressed="false" class="ccm-toggle-button">
  <span class="icon" data-icon="cancel">cancel</span>
  Notify by email
</button>
```

**Screen reader announces:** "Notify by email, toggle button, not pressed"

##### Switch Mode

Toggle switch using `role="switch"` and `aria-checked` for explicit on/off controls:

```vue
<ccmToggleButton
  mode="switch"
  label="Dark mode"
  v-model="darkMode"
/>
```

**Renders:**
```html
<div class="ccm-toggle-button-wrapper">
  <span id="toggle-abc123" class="ccm-toggle-button__label">Dark mode</span>
  <button
    type="button"
    role="switch"
    aria-checked="true"
    aria-labelledby="toggle-abc123"
    class="ccm-toggle-button"
  >
    <span class="ccm-toggle-button__state--on">
      <span class="icon" data-icon="check_circle">check_circle</span>
    </span>
    <span class="ccm-toggle-button__state--off">
      <span class="icon" data-icon="cancel">cancel</span>
    </span>
    <span class="ccm-toggle-button__indicator"></span>
  </button>
</div>
```

**Screen reader announces:** "Dark mode, switch, on"

#### Accessibility

- ✅ Uses semantic `<button>` element
- ✅ Implements `aria-pressed` for pressed mode
- ✅ Implements `role="switch"` and `aria-checked` for switch mode
- ✅ Provides proper `aria-label` or `aria-labelledby` association
- ✅ Supports `aria-describedby` for additional context
- ✅ Responds to keyboard (Space, Enter)
- ✅ Provides visible focus indicator (`:focus-visible`)
- ✅ Never relies on color alone for state (uses icons + position)
- ✅ Icons are `aria-hidden="true"` (decorative only)
- ✅ Disabled state prevents interaction and announces correctly

##### Screen Reader Announcements

| Mode | State | Announcement |
|------|-------|--------------|
| pressed | false | "{label}, toggle button, not pressed" |
| pressed | true | "{label}, toggle button, pressed" |
| switch | false | "{label}, switch, off" |
| switch | true | "{label}, switch, on" |

#### Material Symbols Integration

The component uses the `.icon` utility class with Material Symbols Outlined. Icons are decorative only and provide visual redundancy to state changes.

##### Recommended Icon Pairs

| Use Case | On Icon | Off Icon |
|----------|---------|----------|
| Generic | `check_circle` | `cancel` |
| Favorite | `favorite` | `favorite_border` |
| Visibility | `visibility` | `visibility_off` |
| Sound | `volume_up` | `volume_off` |
| Notifications | `notifications_active` | `notifications_off` |
| Dark Mode | `dark_mode` | `light_mode` |
| Lock | `lock` | `lock_open` |
| Bookmark | `bookmark` | `bookmark_border` |
| WiFi | `wifi` | `wifi_off` |
| Bluetooth | `bluetooth` | `bluetooth_disabled` |

View all icons: [Material Symbols](https://fonts.google.com/icons)

#### Examples

##### Basic Toggle (Pressed Mode)

```vue
<script setup>
import { ref } from 'vue'
const emailNotifications = ref(false)
</script>

<template>
  <ccmToggleButton
    label="Notify by email"
    v-model="emailNotifications"
  />
</template>
```

##### Toggle with Custom Icons

```vue
<ccmToggleButton
  label="Favorite"
  on-icon="favorite"
  off-icon="favorite_border"
  v-model="isFavorite"
/>
```

##### Icon Position Variants

```vue
<ccmToggleButton
  label="Icon Before"
  icon-position="before"
  v-model="toggle"
/>

<ccmToggleButton
  label="Icon After"
  icon-position="after"
  v-model="toggle"
/>

<ccmToggleButton
  label="No Icon"
  :show-icon="false"
  v-model="toggle"
/>
```

##### Size Variants

```vue
<ccmToggleButton label="Small" size="s" v-model="toggle" />
<ccmToggleButton label="Medium" size="m" v-model="toggle" />
<ccmToggleButton label="Large" size="l" v-model="toggle" />
<ccmToggleButton label="Extra Large" size="xl" v-model="toggle" />
```

##### Visual Variants

```vue
<ccmToggleButton label="Default" variant="default" v-model="toggle" />
<ccmToggleButton label="Minimal" variant="minimal" v-model="toggle" />
<ccmToggleButton label="Outline" variant="outline" v-model="toggle" />
```

##### Switch Mode Examples

```vue
<!-- Basic switch -->
<ccmToggleButton
  mode="switch"
  label="Dark mode"
  v-model="darkMode"
/>

<!-- Switch with custom icons -->
<ccmToggleButton
  mode="switch"
  label="Dark mode"
  on-icon="dark_mode"
  off-icon="light_mode"
  v-model="darkMode"
/>

<!-- Switch with text labels -->
<ccmToggleButton
  mode="switch"
  label="Notifications"
  on-icon="notifications_active"
  off-icon="notifications_off"
  :show-state-labels="true"
  v-model="notifications"
/>
```

##### Event Handling

```vue
<script setup>
const handleToggle = (newState) => {
  console.log('Toggle changed:', newState)
  // Perform side effects
  if (newState) {
    enableNotifications()
  }
}
</script>

<template>
  <ccmToggleButton
    label="Notifications"
    v-model="notificationsEnabled"
    @toggle="handleToggle"
  />
</template>
```

##### Common Use Cases

```vue
<!-- Visibility toggle -->
<ccmToggleButton
  label="Visibility"
  on-icon="visibility"
  off-icon="visibility_off"
  v-model="isVisible"
/>

<!-- Sound control -->
<ccmToggleButton
  label="Sound"
  on-icon="volume_up"
  off-icon="volume_off"
  v-model="soundEnabled"
/>

<!-- Lock status -->
<ccmToggleButton
  label="Lock"
  on-icon="lock"
  off-icon="lock_open"
  v-model="isLocked"
/>

<!-- Bookmark -->
<ccmToggleButton
  label="Bookmark"
  on-icon="bookmark"
  off-icon="bookmark_border"
  v-model="isBookmarked"
/>
```

##### Switch Mode Use Cases

```vue
<!-- WiFi toggle -->
<ccmToggleButton
  mode="switch"
  label="WiFi"
  on-icon="wifi"
  off-icon="wifi_off"
  v-model="wifiEnabled"
/>

<!-- Bluetooth toggle -->
<ccmToggleButton
  mode="switch"
  label="Bluetooth"
  on-icon="bluetooth"
  off-icon="bluetooth_disabled"
  v-model="bluetoothEnabled"
/>

<!-- Airplane mode -->
<ccmToggleButton
  mode="switch"
  label="Airplane Mode"
  on-icon="flight"
  off-icon="flight_takeoff"
  v-model="airplaneMode"
/>
```

#### Theming Patterns

##### Custom Colors

```css
.my-custom-toggle .ccm-toggle-button {
  --_ccm-toggle-button-active-background-color: var(--color-success);
  --_ccm-toggle-button-active-border-color: var(--color-success);
}
```

##### Custom Sizing

```css
.compact-toggle .ccm-toggle-button {
  --_ccm-toggle-button-padding-block: var(--space-3xs);
  --_ccm-toggle-button-padding-inline: var(--space-2xs);
  --_ccm-toggle-button-font-size: var(--size--2);
}
```

##### Custom Transitions

```css
.slow-toggle .ccm-toggle-button {
  --_ccm-toggle-button-transition-duration: 500ms;
  --_ccm-toggle-button-transition-easing: cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### When to Use

##### Use Pressed Mode When:
- Toggling application state (not form submission)
- Single binary action (favorite, bookmark, like)
- Implicit on/off state is acceptable
- Compact representation desired

##### Use Switch Mode When:
- Explicit on/off state is important
- Settings or preferences UI
- Visual clarity of state is critical
- Mimicking physical switch behavior

##### Use Native Checkbox When:
- Form submission is required
- Progressive enhancement is critical
- JavaScript-free operation needed
- Simplicity is preferred

#### Design Guidelines

1. **Label Clarity**: Labels should clearly describe what is being toggled
2. **Icon Consistency**: Use icon pairs that clearly represent on/off states
3. **State Independence**: Never change the label text based on state
4. **Visual Redundancy**: Icons provide additional state cues, not sole indicator
5. **Grouping**: Related toggles should maintain consistent styling and sizing

#### References

- [Inclusive Components: Toggle Button](https://inclusive-components.design/toggle-button/)
- [WAI-ARIA: Button Role](https://www.w3.org/TR/wai-aria-1.2/#button)
- [WAI-ARIA: Switch Role](https://www.w3.org/TR/wai-aria-1.2/#switch)
- [WCAG 2.0: Use of Color](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html)
- [Material Symbols](https://fonts.google.com/icons)