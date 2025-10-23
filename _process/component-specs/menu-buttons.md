# Menu Buttons & Menus Component Specification

**Component Names**: `ccmMenuButton.vue`, `ccmMenu.vue`
**Target Directory**: `src/components/ds/`
**Status**: Draft - Initial Specification
**Created**: 2025-10-22

---

## Overview

A **composition-based** menu button system for creating accessible application menus (not navigation dropdowns). This implements the ARIA menu pattern for actions and settings, with proper keyboard navigation and focus management.

### Critical Distinction: Navigation vs. Application Menus

**🚫 THIS IS NOT FOR NAVIGATION DROPDOWNS**

- Navigation dropdowns should use standard `<nav>`, `<ul>`, `<li>`, and `<a>` elements
- NO ARIA menu roles for navigation
- Use standard semantic HTML and CSS for hover/click patterns

**✅ THIS IS FOR APPLICATION MENUS**

- Settings panels (difficulty level, sort order, display options)
- Context menus (right-click actions)
- Toolbar dropdowns (formatting options, actions)
- Requires JavaScript for proper focus management and keyboard navigation

### Philosophy

- ✅ **ARIA menu pattern**: Proper roles, states, and keyboard navigation
- ✅ **Focus management**: Programmatic focus, no Tab navigation within menu
- ✅ **Composition-based**: Menu button + menu items work together
- ✅ **Keyboard-first**: Arrow keys, Enter/Space, Escape
- ✅ **Accessible**: Screen reader announcements, state changes
- ✅ **Flexible**: Support radio groups, checkboxes, and regular actions

---

## Reference Guidance

Based on [Inclusive Components: Menus & Menu Buttons](https://inclusive-components.design/menus-menu-buttons/)

### Key Accessibility Requirements

1. **Menu button** uses `role="button"` (or `<button>` element)
2. **Menu container** uses `role="menu"`
3. **Menu items** use `role="menuitem"`, `role="menuitemradio"`, or `role="menuitemcheckbox"`
4. **Focus management** via `tabindex="-1"` on items (arrow keys only, not Tab)
5. **State management** via `aria-expanded` on button, `aria-checked` on radio/checkbox items
6. **Keyboard navigation**: Enter/Space/↓ to open, ↑↓ to navigate, Esc to close, Tab to exit

### Screen Reader Behavior

- **Menu button**: "Settings, menu button, collapsed/expanded"
- **Menu items**: "Easy, menu item radio, not checked"
- **Checked items**: "Checkmark, Medium, menu item radio, checked"
- **After selection**: Focus returns to button, live region announces choice

---

## Component Architecture

Two complementary components:

### 1. `ccmMenuButton` - The trigger

Manages the button that opens/closes the menu.

### 2. `ccmMenu` - The menu container

Wraps menu items and handles focus/keyboard behavior.

### How They Work Together

```vue
<ccmMenuButton v-slot="{ buttonProps, menuProps, isOpen }">
  <!-- The trigger button -->
  <button v-bind="buttonProps">
    Difficulty <span aria-hidden="true">▾</span>
  </button>

  <!-- The menu -->
  <ccmMenu v-if="isOpen" v-bind="menuProps">
    <ccmMenuItem
      type="radio"
      name="difficulty"
      value="easy"
      :checked="difficulty === 'easy'"
      @select="difficulty = 'easy'"
    >
      Easy
    </ccmMenuItem>

    <ccmMenuItem
      type="radio"
      name="difficulty"
      value="medium"
      :checked="difficulty === 'medium'"
      @select="difficulty = 'medium'"
    >
      Medium
    </ccmMenuItem>

    <ccmMenuItem
      type="radio"
      name="difficulty"
      value="hard"
      :checked="difficulty === 'hard'"
      @select="difficulty = 'hard'"
    >
      Hard
    </ccmMenuItem>
  </ccmMenu>
</ccmMenuButton>
```

---

## Component 1: `ccmMenuButton`

### Props

```typescript
defineProps({
  // Visual props
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' },
  customColor: { type: String, default: null },

  // Behavior props
  closeOnSelect: { type: Boolean, default: true },
  openOn: { type: String, default: 'click' },
  // Options: 'click', 'hover', 'focus'

  // Initial state
  defaultOpen: { type: Boolean, default: false },

  // Positioning
  placement: { type: String, default: 'bottom-start' },
  // Options: 'bottom-start', 'bottom-end', 'top-start', 'top-end', etc.

  // Accessibility
  label: { type: String, default: null }
  // For aria-label override
})
```

### Scoped Slot Bindings

```typescript
{
  buttonProps: {
    'aria-haspopup': 'true',
    'aria-expanded': boolean,
    'aria-label': string | null,
    onClick: Function,
    onKeydown: Function
  },
  menuProps: {
    onClose: Function,
    onSelect: Function,
    placement: string,
    buttonRef: Ref
  },
  isOpen: boolean,
  open: Function,
  close: Function,
  toggle: Function
}
```

### Template Structure

```vue
<template>
  <div
    class="ccm-menu-button"
    :style="cssVars"
    ref="containerRef"
  >
    <!-- Scoped slot for full control -->
    <slot
      :buttonProps="buttonProps"
      :menuProps="menuProps"
      :isOpen="isOpen"
      :open="open"
      :close="close"
      :toggle="toggle"
    >
      <!-- Default slot: button + menu wrapper -->
      <button
        v-bind="buttonProps"
        class="ccm-menu-button__trigger"
      >
        <slot name="trigger">
          Menu
        </slot>
        <span class="ccm-menu-button__icon" aria-hidden="true">
          <slot name="icon">▾</slot>
        </span>
      </button>

      <div
        v-if="isOpen"
        class="ccm-menu-button__menu-wrapper"
        :data-placement="placement"
      >
        <slot name="menu" v-bind="menuProps" />
      </div>
    </slot>
  </div>
</template>
```

### Script Logic

```vue
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({ /* ... */ })
const emit = defineEmits(['open', 'close', 'select'])

const isOpen = ref(props.defaultOpen)
const buttonRef = ref(null)
const containerRef = ref(null)

// Methods
const open = () => {
  isOpen.value = true
  emit('open')
}

const close = () => {
  isOpen.value = false
  emit('close')
  // Return focus to button
  buttonRef.value?.focus()
}

const toggle = () => {
  isOpen.value ? close() : open()
}

const handleButtonClick = () => {
  toggle()
}

const handleButtonKeydown = (event) => {
  // Enter or Space opens menu
  if (['Enter', ' '].includes(event.key)) {
    event.preventDefault()
    open()
  }
  // Down arrow opens menu and focuses first item
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    open()
    // Next tick: focus first menu item
  }
  // Up arrow opens menu and focuses last item
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    open()
    // Next tick: focus last menu item
  }
}

// Click outside to close
const handleClickOutside = (event) => {
  if (!containerRef.value?.contains(event.target)) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Bindings
const buttonProps = computed(() => ({
  ref: buttonRef,
  'aria-haspopup': 'true',
  'aria-expanded': isOpen.value,
  'aria-label': props.label || null,
  onClick: handleButtonClick,
  onKeydown: handleButtonKeydown
}))

const menuProps = computed(() => ({
  onClose: close,
  onSelect: (value) => {
    emit('select', value)
    if (props.closeOnSelect) {
      close()
    }
  },
  placement: props.placement,
  buttonRef
}))

const cssVars = computed(() => ({
  '--_ccm-menu-button-size': props.size,
  // ... other CSS variables
}))
</script>
```

---

## Component 2: `ccmMenu`

### Props

```typescript
defineProps({
  // Behavior
  onClose: { type: Function, required: true },
  onSelect: { type: Function, required: true },

  // Reference to button
  buttonRef: { type: Object, default: null },

  // Positioning
  placement: { type: String, default: 'bottom-start' },

  // Visual
  size: { type: String, default: 'm' },
  variant: { type: String, default: 'default' }
})
```

### Template Structure

```vue
<template>
  <div
    role="menu"
    ref="menuRef"
    class="ccm-menu"
    :style="cssVars"
    :data-placement="placement"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
</template>
```

### Script Logic

```vue
<script setup>
import { ref, onMounted, nextTick, computed } from 'vue'

const props = defineProps({ /* ... */ })

const menuRef = ref(null)
const currentFocusIndex = ref(0)

// Get all menu items
const getMenuItems = () => {
  return Array.from(
    menuRef.value?.querySelectorAll('[role^="menuitem"]') || []
  )
}

// Focus management
const focusItem = (index) => {
  const items = getMenuItems()
  if (items[index]) {
    items[index].focus()
    currentFocusIndex.value = index
  }
}

const focusFirstItem = () => focusItem(0)

const focusLastItem = () => {
  const items = getMenuItems()
  focusItem(items.length - 1)
}

const focusNextItem = () => {
  const items = getMenuItems()
  const nextIndex = (currentFocusIndex.value + 1) % items.length
  focusItem(nextIndex)
}

const focusPreviousItem = () => {
  const items = getMenuItems()
  const prevIndex =
    currentFocusIndex.value === 0
      ? items.length - 1
      : currentFocusIndex.value - 1
  focusItem(prevIndex)
}

// Keyboard navigation
const handleKeydown = (event) => {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      focusNextItem()
      break
    case 'ArrowUp':
      event.preventDefault()
      focusPreviousItem()
      break
    case 'Home':
      event.preventDefault()
      focusFirstItem()
      break
    case 'End':
      event.preventDefault()
      focusLastItem()
      break
    case 'Escape':
      event.preventDefault()
      props.onClose()
      break
    case 'Tab':
      // Tab exits menu entirely
      props.onClose()
      break
  }
}

// Focus first item when menu opens
onMounted(() => {
  nextTick(() => {
    focusFirstItem()
  })
})

const cssVars = computed(() => ({
  '--_ccm-menu-size': props.size,
  // ... other CSS variables
}))

defineExpose({
  focusFirstItem,
  focusLastItem,
  getMenuItems
})
</script>
```

---

## Component 3: `ccmMenuItem`

### Props

```typescript
defineProps({
  // Type of menu item
  type: { type: String, default: 'button' },
  // Options: 'button', 'radio', 'checkbox'

  // For radio/checkbox
  name: { type: String, default: null },
  value: { type: [String, Number, Boolean], default: null },
  checked: { type: Boolean, default: false },

  // Behavior
  disabled: { type: Boolean, default: false },

  // Visual
  icon: { type: String, default: null },
  shortcut: { type: String, default: null }
  // e.g., "⌘K"
})
```

### Template Structure

```vue
<template>
  <button
    :role="roleAttr"
    :aria-checked="type !== 'button' ? checked : null"
    :disabled="disabled"
    :tabindex="disabled ? null : -1"
    class="ccm-menu-item"
    :data-type="type"
    :data-checked="checked"
    @click="handleClick"
  >
    <!-- Checkmark icon for checked items -->
    <span
      v-if="type !== 'button'"
      class="ccm-menu-item__check"
      aria-hidden="true"
    >
      <slot name="check-icon">
        {{ checked ? '✓' : '' }}
      </slot>
    </span>

    <!-- Custom icon -->
    <span
      v-if="icon || $slots.icon"
      class="ccm-menu-item__icon"
      aria-hidden="true"
    >
      <slot name="icon">{{ icon }}</slot>
    </span>

    <!-- Label content -->
    <span class="ccm-menu-item__label">
      <slot />
    </span>

    <!-- Keyboard shortcut -->
    <span
      v-if="shortcut || $slots.shortcut"
      class="ccm-menu-item__shortcut"
      aria-hidden="true"
    >
      <slot name="shortcut">{{ shortcut }}</slot>
    </span>
  </button>
</template>
```

### Script Logic

```vue
<script setup>
import { computed, inject } from 'vue'

const props = defineProps({ /* ... */ })
const emit = defineEmits(['select'])

// Get onSelect from parent menu via provide/inject or props
const menuOnSelect = inject('menuOnSelect', null)

const roleAttr = computed(() => {
  if (props.type === 'radio') return 'menuitemradio'
  if (props.type === 'checkbox') return 'menuitemcheckbox'
  return 'menuitem'
})

const handleClick = () => {
  if (props.disabled) return

  emit('select', {
    type: props.type,
    name: props.name,
    value: props.value,
    checked: !props.checked
  })

  // Also call parent menu's onSelect
  menuOnSelect?.(props.value)
}
</script>
```

---

## Usage Examples

### Example 1: Radio Button Menu (Difficulty Selector)

```vue
<script setup>
import { ref } from 'vue'

const difficulty = ref('medium')
</script>

<template>
  <ccmMenuButton v-slot="{ buttonProps, menuProps, isOpen }">
    <button v-bind="buttonProps">
      Difficulty: {{ difficulty }}
      <span aria-hidden="true">▾</span>
    </button>

    <ccmMenu v-if="isOpen" v-bind="menuProps">
      <ccmMenuItem
        type="radio"
        name="difficulty"
        value="easy"
        :checked="difficulty === 'easy'"
        @select="difficulty = 'easy'"
      >
        Easy
      </ccmMenuItem>

      <ccmMenuItem
        type="radio"
        name="difficulty"
        value="medium"
        :checked="difficulty === 'medium'"
        @select="difficulty = 'medium'"
      >
        Medium
      </ccmMenuItem>

      <ccmMenuItem
        type="radio"
        name="difficulty"
        value="hard"
        :checked="difficulty === 'hard'"
        @select="difficulty = 'hard'"
      >
        Hard
      </ccmMenuItem>
    </ccmMenu>
  </ccmMenuButton>
</template>
```

**Screen reader announcement:**
- Button: "Difficulty: Medium, menu button, collapsed"
- When opened: "Menu, 3 items"
- On item: "Medium, menu item radio, checked, 2 of 3"

### Example 2: Action Menu (Context Menu)

```vue
<script setup>
const handleAction = (action) => {
  console.log('Action:', action)
}
</script>

<template>
  <ccmMenuButton v-slot="{ buttonProps, menuProps, isOpen }">
    <button v-bind="buttonProps" aria-label="Actions">
      ⋮
    </button>

    <ccmMenu v-if="isOpen" v-bind="menuProps">
      <ccmMenuItem
        icon="📝"
        shortcut="⌘E"
        @select="handleAction('edit')"
      >
        Edit
      </ccmMenuItem>

      <ccmMenuItem
        icon="📋"
        shortcut="⌘D"
        @select="handleAction('duplicate')"
      >
        Duplicate
      </ccmMenuItem>

      <ccmMenuItem
        icon="🗑"
        shortcut="⌘⌫"
        @select="handleAction('delete')"
      >
        Delete
      </ccmMenuItem>
    </ccmMenu>
  </ccmMenuButton>
</template>
```

### Example 3: Checkbox Menu (Display Options)

```vue
<script setup>
import { ref } from 'vue'

const showGrid = ref(true)
const showRulers = ref(false)
const showGuides = ref(true)
</script>

<template>
  <ccmMenuButton v-slot="{ buttonProps, menuProps, isOpen }">
    <button v-bind="buttonProps">
      View Options
    </button>

    <ccmMenu v-if="isOpen" v-bind="menuProps">
      <ccmMenuItem
        type="checkbox"
        :checked="showGrid"
        @select="showGrid = !showGrid"
      >
        Show Grid
      </ccmMenuItem>

      <ccmMenuItem
        type="checkbox"
        :checked="showRulers"
        @select="showRulers = !showRulers"
      >
        Show Rulers
      </ccmMenuItem>

      <ccmMenuItem
        type="checkbox"
        :checked="showGuides"
        @select="showGuides = !showGuides"
      >
        Show Guides
      </ccmMenuItem>
    </ccmMenu>
  </ccmMenuButton>
</template>
```

---

## Keyboard Interactions Reference

| Key | Action |
|-----|--------|
| **Button focused** | |
| Enter / Space | Opens menu, focuses first item |
| ↓ | Opens menu, focuses first item |
| ↑ | Opens menu, focuses last item |
| **Menu open** | |
| ↓ | Focus next item (wraps to first) |
| ↑ | Focus previous item (wraps to last) |
| Home | Focus first item |
| End | Focus last item |
| Enter / Space | Select focused item, close menu |
| Esc | Close menu, return focus to button |
| Tab | Close menu, move focus to next element |
| Any letter | _(Optional)_ Jump to item starting with that letter |

---

## ARIA Attributes Reference

### Menu Button

```html
<button
  aria-haspopup="true"
  aria-expanded="false"
  aria-label="Settings menu"
>
  Settings ▾
</button>
```

### Menu Container

```html
<div role="menu">
  <!-- items -->
</div>
```

### Menu Items

**Regular action:**
```html
<button role="menuitem" tabindex="-1">
  Edit
</button>
```

**Radio button:**
```html
<button
  role="menuitemradio"
  aria-checked="true"
  tabindex="-1"
>
  Medium
</button>
```

**Checkbox:**
```html
<button
  role="menuitemcheckbox"
  aria-checked="false"
  tabindex="-1"
>
  Show Grid
</button>
```

---

## CSS Architecture

Following CUBE CSS and ccm-component standards:

### CSS Variables

```css
.ccm-menu-button {
  /* Size variants */
  --_ccm-menu-button-padding-block: var(--space-xs);
  --_ccm-menu-button-padding-inline: var(--space-s);
  --_ccm-menu-button-font-size: var(--size-0);
  --_ccm-menu-button-gap: var(--space-2xs);

  /* Colors */
  --_ccm-menu-button-bg: var(--color-surface);
  --_ccm-menu-button-text: var(--color-text);
  --_ccm-menu-button-border: var(--color-border);

  /* States */
  --_ccm-menu-button-hover-bg: var(--color-surface-hover);
  --_ccm-menu-button-active-bg: var(--color-surface-active);
  --_ccm-menu-button-focus-outline: var(--color-focus);
}

.ccm-menu {
  /* Container */
  --_ccm-menu-bg: var(--color-surface-elevated);
  --_ccm-menu-border: var(--color-border);
  --_ccm-menu-shadow: var(--shadow-m);
  --_ccm-menu-border-radius: var(--radius-s);
  --_ccm-menu-padding: var(--space-2xs);

  /* Items */
  --_ccm-menu-item-padding-block: var(--space-2xs);
  --_ccm-menu-item-padding-inline: var(--space-xs);
  --_ccm-menu-item-gap: var(--space-2xs);
  --_ccm-menu-item-border-radius: var(--radius-2xs);
}

.ccm-menu-item {
  /* Item states */
  --_ccm-menu-item-bg: transparent;
  --_ccm-menu-item-hover-bg: var(--color-surface-hover);
  --_ccm-menu-item-focus-bg: var(--color-surface-active);
  --_ccm-menu-item-active-bg: var(--color-primary-subtle);

  /* Check indicator */
  --_ccm-menu-item-check-width: var(--space-m);
  --_ccm-menu-item-check-color: var(--color-primary);
}
```

### Size Variants (computed via props)

```javascript
const sizeMap = {
  s: {
    fontSize: 'var(--size--1)',
    paddingBlock: 'var(--space-2xs)',
    paddingInline: 'var(--space-xs)',
    gap: 'var(--space-3xs)'
  },
  m: {
    fontSize: 'var(--size-0)',
    paddingBlock: 'var(--space-xs)',
    paddingInline: 'var(--space-s)',
    gap: 'var(--space-2xs)'
  },
  l: {
    fontSize: 'var(--size-1)',
    paddingBlock: 'var(--space-s)',
    paddingInline: 'var(--space-m)',
    gap: 'var(--space-xs)'
  }
}
```

---

## Design Tokens Integration

### Required Tokens

**Spacing:**
- `--space-3xs`, `--space-2xs`, `--space-xs`, `--space-s`, `--space-m`

**Colors:**
- `--color-surface`, `--color-surface-elevated`
- `--color-surface-hover`, `--color-surface-active`
- `--color-primary`, `--color-primary-subtle`
- `--color-text`, `--color-border`, `--color-focus`

**Shadows:**
- `--shadow-s`, `--shadow-m`

**Radius:**
- `--radius-2xs`, `--radius-xs`, `--radius-s`

**Typography:**
- `--size--1`, `--size-0`, `--size-1`

---

## Implementation Roadmap

### Phase 1: Core Components ✅
- [ ] Create `ccmMenuButton` with scoped slot
- [ ] Create `ccmMenu` with keyboard navigation
- [ ] Create `ccmMenuItem` with radio/checkbox support
- [ ] Implement focus management
- [ ] Handle open/close state

### Phase 2: Keyboard & Accessibility 🎯
- [ ] Arrow key navigation (up/down with wrapping)
- [ ] Home/End key support
- [ ] Escape to close
- [ ] Tab to exit
- [ ] Enter/Space to open and select
- [ ] Return focus to button on close
- [ ] ARIA attributes (`aria-haspopup`, `aria-expanded`, `aria-checked`)

### Phase 3: Styling 🎨
- [ ] Button styles (trigger)
- [ ] Menu container styles (elevated surface, shadow)
- [ ] Menu item styles (hover, focus, active states)
- [ ] Check indicator styles
- [ ] Icon and shortcut positioning
- [ ] Size variants (s, m, l)
- [ ] Variant styles (default, primary, etc.)

### Phase 4: Advanced Features 🚀
- [ ] Positioning system (bottom-start, top-end, etc.)
- [ ] Click outside to close
- [ ] Hover open option
- [ ] Submenu support (nested menus)
- [ ] Type-ahead filtering (press letter to jump)
- [ ] Dividers between menu items
- [ ] Disabled menu items
- [ ] Menu item descriptions/help text

### Phase 5: Testing & Docs 📝
- [ ] Unit tests (Vue Test Utils)
- [ ] Keyboard navigation tests
- [ ] Screen reader testing (VoiceOver, NVDA)
- [ ] Focus management tests
- [ ] Documentation with examples
- [ ] Accessibility audit
- [ ] Visual regression tests

---

## Testing Checklist

### Keyboard Navigation
- [ ] Enter/Space opens menu from button
- [ ] ↓ on button opens menu and focuses first item
- [ ] ↑ on button opens menu and focuses last item
- [ ] ↓ in menu focuses next item with wrapping
- [ ] ↑ in menu focuses previous item with wrapping
- [ ] Home focuses first item
- [ ] End focuses last item
- [ ] Esc closes menu and returns focus to button
- [ ] Tab closes menu and moves to next focusable element
- [ ] Enter/Space on item selects and closes menu

### Screen Reader
- [ ] Button announces "menu button" with expanded state
- [ ] Menu items announce role (menuitem/menuitemradio/menuitemcheckbox)
- [ ] Checked items announce "checked" state
- [ ] Disabled items announce "disabled"
- [ ] Selection changes are announced
- [ ] Icons are hidden with `aria-hidden="true"`

### Focus Management
- [ ] Focus moves to first item when menu opens
- [ ] Focus stays within menu during arrow key navigation
- [ ] Focus returns to button when menu closes
- [ ] Focus visible indicator for keyboard users
- [ ] Menu items have `tabindex="-1"`
- [ ] No focus traps

### Mouse/Touch
- [ ] Click button opens/closes menu
- [ ] Click item selects and closes menu
- [ ] Click outside closes menu
- [ ] Hover states work correctly
- [ ] Touch interactions work on mobile

---

## Common Pitfalls to Avoid

### ❌ DON'T: Use for navigation links

```vue
<!-- WRONG: This should be a <nav> with <a> links -->
<ccmMenuButton>
  <ccmMenuItem to="/about">About</ccmMenuItem>
  <ccmMenuItem to="/contact">Contact</ccmMenuItem>
</ccmMenuButton>
```

### ✅ DO: Use standard nav elements

```vue
<!-- CORRECT: Navigation dropdown -->
<nav>
  <ul>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

### ❌ DON'T: Allow Tab to navigate between menu items

```vue
<!-- WRONG: Menu items should have tabindex="-1" -->
<button role="menuitem">Edit</button>
```

### ✅ DO: Use tabindex="-1" and arrow keys

```vue
<!-- CORRECT: Arrow keys only, Tab exits menu -->
<button role="menuitem" tabindex="-1">Edit</button>
```

### ❌ DON'T: Forget to return focus

```vue
<!-- WRONG: Focus lost after menu closes -->
const close = () => {
  isOpen.value = false
}
```

### ✅ DO: Return focus to button

```vue
<!-- CORRECT: Focus returns to trigger -->
const close = () => {
  isOpen.value = false
  buttonRef.value?.focus()
}
```

---

## Accessibility Benefits

1. **ARIA menu pattern**: Proper roles communicate purpose to screen readers
2. **Keyboard navigation**: Full keyboard control without Tab key conflicts
3. **Focus management**: Programmatic focus ensures predictable behavior
4. **State announcements**: Screen readers announce open/closed/checked states
5. **Focus restoration**: Focus returns to trigger after menu closes
6. **No focus traps**: Tab exits menu entirely, preserving normal flow

---

## Related Components (Future)

With this foundation, we can create:

1. **ccmDropdownButton**: Simpler dropdown without ARIA menu roles (for navigation)
2. **ccmContextMenu**: Right-click context menu
3. **ccmSubmenu**: Nested menus with flyout positioning
4. **ccmMenuDivider**: Visual separator between menu groups
5. **ccmMenuGroup**: Grouped menu items with headings

---

## Questions & Decisions

### Q1: Should we support nested submenus in v1?
**Decision**: No, defer to Phase 2. Focus on single-level menus first.

### Q2: How to handle positioning (dropdown placement)?
**Decision**: Start with simple CSS positioning, consider Floating UI library in future.

### Q3: Type-ahead filtering (press 'e' to jump to 'Edit')?
**Decision**: Nice-to-have for Phase 2, not critical for MVP.

### Q4: Should menu items be buttons or divs with role?
**Decision**: Use `<button>` elements with ARIA roles - better semantics and keyboard support.

### Q5: How to handle very long menus (scrolling)?
**Decision**: CSS `max-height` with overflow scroll, ensure focus stays visible.

---

## Comparison: Navigation vs. Application Menu

| Aspect | Navigation Menu | Application Menu |
|--------|----------------|------------------|
| **Purpose** | Site navigation | Actions, settings, choices |
| **Elements** | `<nav>`, `<ul>`, `<a>` | `<button>` with ARIA |
| **ARIA Roles** | None (semantic HTML) | `menu`, `menuitem`, etc. |
| **Keyboard** | Tab between links | Arrow keys, no Tab |
| **Focus** | Links are focusable | Items have `tabindex="-1"` |
| **State** | Current page indicator | Checked/unchecked options |
| **Works without JS** | Yes | No (requires focus mgmt) |
| **Example** | Header nav, footer | Difficulty selector, settings |

---

## Success Criteria

Before marking this component complete, it must:

1. ✅ Pass all 8 component standards in [Component Standards](src/content/docs/components/component-standards.md)
2. ✅ Pass all keyboard navigation tests
3. ✅ Pass screen reader testing (VoiceOver + NVDA)
4. ✅ Have documented examples for each use case
5. ✅ Use design tokens (no hardcoded values)
6. ✅ Follow CSS variable naming convention
7. ✅ Work with size and variant props
8. ✅ Have unit test coverage

---

## References

- [Inclusive Components: Menus & Menu Buttons](https://inclusive-components.design/menus-menu-buttons/)
- [ARIA Authoring Practices: Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menubutton/)
- [MDN: ARIA menu role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/menu_role)
- [Component Standards](src/content/docs/components/component-standards.md)
- [Component Design Decisions](src/content/docs/components/component-design-decisions.md)

---

**Document Version:** 1.0
**Last Updated:** 2025-10-22
**Status**: Draft - Awaiting Review
**Next Steps**: Review specification, refine API, begin implementation