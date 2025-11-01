<script setup lang="ts">
/**
 * Accessible navigation menu with optional single-level dropdowns.
 *
 * Renders semantic nav/ul/li/a markup and reveals submenus using :hover and :focus-within,
 * following Inclusive Components guidance for navigation (no ARIA menu roles).
 * Supports a data-driven API and slot overrides for full customization.
 *
 * @component ccmMenu
 * @category navigation
 * @standards all-10
 *
 * @example Basic Menu
 * <ccmMenu
 *   :items="[
 *     { label: 'Home', href: '/' },
 *     { label: 'Docs', href: '/docs' },
 *     { label: 'Blog', href: '/blog' }
 *   ]"
 * />
 *
 * @example With Dropdowns
 * <ccmMenu
 *   :items="[
 *     { label: 'Home', href: '/' },
 *     {
 *       label: 'Products',
 *       href: '/products',
 *       children: [
 *         { label: 'Item A', href: '/products/a' },
 *         { label: 'Item B', href: '/products/b' }
 *       ]
 *     }
 *   ]"
 *   activePath="/products/a"
 * />
 */
type MenuItem = {
  id?: string
  label: string
  href?: string
  target?: string
  rel?: string
  ariaLabel?: string
  children?: MenuItem[]
}

defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})

type Props = {
  // Data
  /** Menu items to render. Each item may include an optional single-level `children` array. */
  items?: MenuItem[]

  // Visual
  /** Background color. Applied to `--_ccm-menu-bg`. */
  bgColor?: string
  /** Text color. Applied to `--_ccm-menu-color`. */
  color?: string
  /** Padding for the nav container. Applied to `--_ccm-menu-padding`. */
  padding?: string

  // Behavior
  /** Current path used to mark the active item or its child as active. */
  activePath?: string
  /** Accessible label for the nav region. */
  ariaLabel?: string

  // Application menu interop (for ccmMenuButton backward-compat)
  /** Close callback provided by ccmMenuButton. Presence enables application-menu mode. */
  onClose?: ((...args: any[]) => void) | null
  /** Select callback provided by ccmMenuButton. Presence enables application-menu mode. */
  onSelect?: ((value: any) => void) | null
  /** Reference to trigger button provided by ccmMenuButton (optional). */
  buttonRef?: any
  /** Placement hint for positioning; forwarded as data attribute in app mode. */
  placement?: string
  /** Size hint (s|m|l) used for spacing in app mode. */
  size?: string
}

const props = withDefaults(defineProps<Props>(), {
  ariaLabel: 'Main',
  placement: 'bottom-start',
  size: 'm'
})

const slots = useSlots()

const hasDefaultSlot = computed(() => !!slots.default)
const hasItemSlot = computed(() => !!slots.item)

const normalizedItems = computed<MenuItem[]>(() => props.items ?? [])

function isActive (item: MenuItem): boolean {
  const matchSelf = !!props.activePath && !!item.href && item.href === props.activePath
  if (matchSelf) return true
  const matchChild = !!props.activePath && Array.isArray(item.children)
    ? item.children!.some(c => !!c.href && c.href === props.activePath)
    : false
  return matchChild
}

const cssVars = computed<Record<string, string>>(() => ({
  '--_ccm-menu-bg': props.bgColor ?? 'transparent',
  '--_ccm-menu-color': props.color ?? 'inherit',
  '--_ccm-menu-padding': props.padding ?? '0'
}))

// Detect application-menu mode via injection from ccmMenuButton
const injectedOnSelect = inject('menuOnSelect', null)
const isApplicationMenu = computed(() => hasDefaultSlot.value && !!injectedOnSelect)

// Application menu keyboard support (when used inside ccmMenuButton)
const menuRef = ref<HTMLElement | null>(null)
const currentFocusIndex = ref(0)

function getMenuItems (): HTMLElement[] {
  return Array.from(menuRef.value?.querySelectorAll('[role^="menuitem"]') || [])
    .filter((el: any) => !el.hasAttribute('disabled')) as HTMLElement[]
}

function focusItem (index: number) {
  const items = getMenuItems()
  if (items[index]) {
    ;(items[index] as HTMLElement).focus()
    currentFocusIndex.value = index
  }
}

function focusFirstItem () { focusItem(0) }
function focusLastItem () { const items = getMenuItems(); focusItem(items.length - 1) }
function focusNextItem () { const items = getMenuItems(); focusItem((currentFocusIndex.value + 1) % items.length) }
function focusPreviousItem () {
  const items = getMenuItems()
  const prev = currentFocusIndex.value === 0 ? items.length - 1 : currentFocusIndex.value - 1
  focusItem(prev)
}

function handleKeydown (event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowDown': event.preventDefault(); focusNextItem(); break
    case 'ArrowUp': event.preventDefault(); focusPreviousItem(); break
    case 'Home': event.preventDefault(); focusFirstItem(); break
    case 'End': event.preventDefault(); focusLastItem(); break
    case 'Escape': event.preventDefault(); props.onClose?.(); break
    case 'Tab': event.preventDefault(); props.onClose?.(); break
  }
}

onMounted(() => {
  if (isApplicationMenu.value) {
    nextTick(() => focusFirstItem())
  }
})
</script>

<template>
  <nav
    :aria-label="props.ariaLabel"
    class="ccm-menu"
    :style="cssVars"
    :role="isApplicationMenu ? 'menu' : undefined"
    ref="menuRef"
    @keydown="handleKeydown"
  >
    <!-- Slot: default — Override the entire menu markup. When provided, `items` are ignored. -->
    <slot v-if="hasDefaultSlot" />
    <ul v-else class="menu-root">
      <li
        v-for="it in normalizedItems"
        :key="it.id || it.label"
        class="menu-item"
        :class="{ 'has-submenu': it.children && it.children.length }"
      >
        <template v-if="hasItemSlot">
          <!-- Slot: item — Customize a top-level item. Props: { item, isActive } -->
          <slot name="item" :item="it" :isActive="isActive(it)" />
        </template>
        <template v-else>
          <a
            v-if="it.href"
            class="menu-link"
            :href="it.href"
            :aria-label="it.ariaLabel"
            :target="it.target"
            :rel="it.rel"
            :class="{ active: isActive(it) }"
          >
            {{ it.label }}
          </a>
          <span v-else class="menu-label">{{ it.label }}</span>

          <!-- Slot: submenu — Customize the submenu list for an item with children. Props: { parent, items } -->
          <slot
            v-if="it.children && it.children.length"
            name="submenu"
            :parent="it"
            :items="it.children"
          >
            <ul class="submenu">
              <li v-for="child in it.children" :key="child.id || child.label" class="submenu-item">
                <a
                  class="submenu-link"
                  :href="child.href"
                  :aria-label="child.ariaLabel"
                  :target="child.target"
                  :rel="child.rel"
                >
                  {{ child.label }}
                </a>
              </li>
            </ul>
          </slot>
        </template>
      </li>
    </ul>
  </nav>
  
</template>

<style scoped>
.ccm-menu {
  background: var(--_ccm-menu-bg);
  color: var(--_ccm-menu-color);
  padding: var(--_ccm-menu-padding);
}

.menu-root {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 1rem;
}

.menu-item {
  position: relative;
}

.menu-link,
.menu-label {
  display: inline-block;
  padding: 0.5rem 0.75rem;
  text-decoration: none;
  color: inherit;
}

.menu-link.active {
  text-decoration: underline;
}

/* Submenu base */
.submenu {
  position: absolute;
  left: 0;
  top: 100%;
  min-width: 12rem;
  list-style: none;
  margin: 0;
  padding: 0.25rem 0;
  background: var(--_ccm-menu-bg, #fff);
  color: var(--_ccm-menu-color, inherit);
  border: 1px solid rgba(0, 0, 0, 0.08);
  display: none;
  z-index: 10;
}

/* Reveal on hover/focus-within (inclusive nav pattern) */
.menu-item:focus-within > .submenu,
.menu-item:hover > .submenu {
  display: block;
}

.submenu-link {
  display: block;
  padding: 0.5rem 0.75rem;
  text-decoration: none;
  color: inherit;
  white-space: nowrap;
}

.submenu-link:hover,
.submenu-link:focus {
  background: rgba(0, 0, 0, 0.05);
}
</style>