<template>
  <div>
    <!-- Basic Examples -->
    <section class="demo-section">
          <h2>Basic Usage</h2>
          <p class="demo-section__description">
            The default variant groups buttons with configurable spacing, ideal for form actions and related controls.
          </p>

          <div class="demo-group">
            <ccmButtonGroup gap="s" aria-label="Form actions">
              <ccmButton variant="primary">Save</ccmButton>
              <ccmButton variant="secondary">Cancel</ccmButton>
              <ccmButton variant="ghost">Reset</ccmButton>
            </ccmButtonGroup>
          </div>
        </section>

        <!-- Variants -->
        <section class="demo-section">
          <h2>Variants</h2>
          <p class="demo-section__description">
            Four distinct variants for different use cases: default grouping, attached segmented controls, split buttons, and toolbars.
          </p>

          <h3>Default Variant</h3>
          <p class="demo-section__description">
            Buttons grouped with visible spacing, maintaining visual distinction.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="default" gap="m">
              <ccmButton variant="primary">Primary</ccmButton>
              <ccmButton variant="secondary">Secondary</ccmButton>
              <ccmButton variant="ghost">Ghost</ccmButton>
            </ccmButtonGroup>
          </div>

          <h3>Attached Variant</h3>
          <p class="demo-section__description">
            Segmented control with shared borders, perfect for mutually exclusive options.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="attached" role="group" aria-label="View mode">
              <ccmButton variant="ghost" :aria-pressed="viewMode === 'list'" @click="viewMode = 'list'">
                List
              </ccmButton>
              <ccmButton variant="ghost" :aria-pressed="viewMode === 'grid'" @click="viewMode = 'grid'">
                Grid
              </ccmButton>
              <ccmButton variant="ghost" :aria-pressed="viewMode === 'compact'" @click="viewMode = 'compact'">
                Compact
              </ccmButton>
            </ccmButtonGroup>
            <p class="demo-state">Current view mode: <strong>{{ viewMode }}</strong></p>
          </div>

          <h3>Split Variant</h3>
          <p class="demo-section__description">
            Primary action with dropdown menu of related secondary options.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="split" size="m" backgroundColor="color-primary" aria-label="Email actions">
              <ccmButton variant="primary" @click="handlePrimaryAction('send')">Send Email</ccmButton>

              <template #popup>
                <li><button role="menuitem" @click="handleMenuAction('schedule')">Schedule Send</button></li>
                <li><button role="menuitem" @click="handleMenuAction('draft')">Save Draft</button></li>
                <li><button role="menuitem" @click="handleMenuAction('delete')">Delete</button></li>
              </template>
            </ccmButtonGroup>
            <p v-if="lastAction" class="demo-state">Last action: <strong>{{ lastAction }}</strong></p>
          </div>

          <h3>Toolbar Variant</h3>
          <p class="demo-section__description">
            Subtle background container for icon button toolbars and command palettes.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="toolbar" gap="3xs" role="toolbar" aria-label="Text formatting">
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="isFormatActive('bold')"
                @click="toggleFormat('bold')"
                aria-label="Bold"
              >
                <strong>B</strong>
              </ccmButton>
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="isFormatActive('italic')"
                @click="toggleFormat('italic')"
                aria-label="Italic"
              >
                <em>I</em>
              </ccmButton>
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="isFormatActive('underline')"
                @click="toggleFormat('underline')"
                aria-label="Underline"
              >
                <u>U</u>
              </ccmButton>
            </ccmButtonGroup>
            <p class="demo-state">Active formats: <strong>{{ Array.from(activeFormats).join(', ') || 'none' }}</strong></p>
          </div>
        </section>

        <!-- Sizes -->
        <section class="demo-section">
          <h2>Sizes</h2>
          <p class="demo-section__description">
            The size prop controls padding and spacing. Works across all variants.
          </p>

          <div class="demo-group">
            <h3>Extra Small (xs)</h3>
            <ccmButtonGroup size="xs" gap="xs">
              <ccmButton size="xs">Action 1</ccmButton>
              <ccmButton size="xs">Action 2</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>Small (s)</h3>
            <ccmButtonGroup size="s" gap="xs">
              <ccmButton size="s">Action 1</ccmButton>
              <ccmButton size="s">Action 2</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>Medium (m) - Default</h3>
            <ccmButtonGroup size="m" gap="xs">
              <ccmButton size="m">Action 1</ccmButton>
              <ccmButton size="m">Action 2</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>Large (l)</h3>
            <ccmButtonGroup size="l" gap="s">
              <ccmButton size="l">Action 1</ccmButton>
              <ccmButton size="l">Action 2</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>Extra Large (xl)</h3>
            <ccmButtonGroup size="xl" gap="s">
              <ccmButton size="xl">Action 1</ccmButton>
              <ccmButton size="xl">Action 2</ccmButton>
            </ccmButtonGroup>
          </div>
        </section>

        <!-- Orientation -->
        <section class="demo-section">
          <h2>Orientation</h2>
          <p class="demo-section__description">
            Button groups can be oriented horizontally or vertically.
          </p>

          <div class="demo-group">
            <h3>Horizontal (default)</h3>
            <ccmButtonGroup orientation="horizontal" gap="s">
              <ccmButton>Left</ccmButton>
              <ccmButton>Center</ccmButton>
              <ccmButton>Right</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>Vertical</h3>
            <ccmButtonGroup orientation="vertical" gap="s">
              <ccmButton>Top</ccmButton>
              <ccmButton>Middle</ccmButton>
              <ccmButton>Bottom</ccmButton>
            </ccmButtonGroup>
          </div>
        </section>

        <!-- Gap Variations -->
        <section class="demo-section">
          <h2>Gap Variations</h2>
          <p class="demo-section__description">
            Control spacing between buttons in default and toolbar variants.
          </p>

          <div class="demo-group">
            <h3>3xs Gap</h3>
            <ccmButtonGroup gap="3xs">
              <ccmButton size="s">A</ccmButton>
              <ccmButton size="s">B</ccmButton>
              <ccmButton size="s">C</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>xs Gap (default)</h3>
            <ccmButtonGroup gap="xs">
              <ccmButton size="s">A</ccmButton>
              <ccmButton size="s">B</ccmButton>
              <ccmButton size="s">C</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>s Gap</h3>
            <ccmButtonGroup gap="s">
              <ccmButton size="s">A</ccmButton>
              <ccmButton size="s">B</ccmButton>
              <ccmButton size="s">C</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>m Gap</h3>
            <ccmButtonGroup gap="m">
              <ccmButton size="s">A</ccmButton>
              <ccmButton size="s">B</ccmButton>
              <ccmButton size="s">C</ccmButton>
            </ccmButtonGroup>
          </div>

          <div class="demo-group">
            <h3>l Gap</h3>
            <ccmButtonGroup gap="l">
              <ccmButton size="s">A</ccmButton>
              <ccmButton size="s">B</ccmButton>
              <ccmButton size="s">C</ccmButton>
            </ccmButtonGroup>
          </div>
        </section>

        <!-- Real-World Use Cases -->
        <section class="demo-section">
          <h2>Real-World Use Cases</h2>

          <h3>1. Form Actions</h3>
          <p class="demo-section__description">
            Standard form submission controls with clear visual hierarchy.
          </p>
          <div class="demo-group">
            <form @submit.prevent="handleFormSubmit">
              <ccmFormField label="Your Name" id="demo-name">
                <input type="text" id="demo-name" placeholder="Enter your name" />
              </ccmFormField>

              <ccmButtonGroup gap="m" aria-label="Form actions">
                <ccmButton variant="primary" type="submit">Save Changes</ccmButton>
                <ccmButton variant="secondary" type="button" @click="handleCancel">Cancel</ccmButton>
              </ccmButtonGroup>
            </form>
            <p v-if="formMessage" class="demo-state">{{ formMessage }}</p>
          </div>

          <h3>2. E-commerce Cart Actions</h3>
          <p class="demo-section__description">
            Split button pattern for cart with primary action and checkout options.
          </p>
          <div class="demo-group">
            <ccmButtonGroup
              variant="split"
              size="l"
              backgroundColor="color-primary"
              aria-label="Shopping cart actions"
            >
              <ccmButton @click="handleCartAction('view')">View Cart (3 items)</ccmButton>

              <template #popup>
                <li><button role="menuitem" @click="handleCartAction('checkout')">Proceed to Checkout</button></li>
                <li><button role="menuitem" @click="handleCartAction('quickpay')">Quick Pay</button></li>
                <li><button role="menuitem" @click="handleCartAction('save')">Save for Later</button></li>
              </template>
            </ccmButtonGroup>
            <p v-if="cartAction" class="demo-state">Cart action: <strong>{{ cartAction }}</strong></p>
          </div>

          <h3>3. View Mode Switcher</h3>
          <p class="demo-section__description">
            Segmented control for mutually exclusive view options.
          </p>
          <div class="demo-group">
            <ccmButtonGroup
              variant="attached"
              role="group"
              aria-label="Content view mode"
            >
              <ccmButton
                variant="ghost"
                :aria-pressed="contentView === 'list'"
                @click="contentView = 'list'"
              >
                List View
              </ccmButton>
              <ccmButton
                variant="ghost"
                :aria-pressed="contentView === 'grid'"
                @click="contentView = 'grid'"
              >
                Grid View
              </ccmButton>
              <ccmButton
                variant="ghost"
                :aria-pressed="contentView === 'compact'"
                @click="contentView = 'compact'"
              >
                Compact
              </ccmButton>
            </ccmButtonGroup>
            <p class="demo-state">Viewing as: <strong>{{ contentView }}</strong></p>
          </div>

          <h3>4. Pagination Controls</h3>
          <p class="demo-section__description">
            Attached variant for page navigation controls.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="attached" role="group" aria-label="Pagination">
              <ccmButton
                variant="ghost"
                :disabled="currentPage === 1"
                @click="currentPage--"
              >
                Previous
              </ccmButton>
              <ccmButton variant="ghost" disabled>Page {{ currentPage }} of 10</ccmButton>
              <ccmButton
                variant="ghost"
                :disabled="currentPage === 10"
                @click="currentPage++"
              >
                Next
              </ccmButton>
            </ccmButtonGroup>
            <button class="demo-reset-button" @click="currentPage = 1">Reset to Page 1</button>
          </div>

          <h3>5. Rich Text Editor Toolbar</h3>
          <p class="demo-section__description">
            Compact toolbar with toggle buttons for text formatting.
          </p>
          <div class="demo-group">
            <ccmButtonGroup variant="toolbar" gap="3xs" role="toolbar" aria-label="Text editor">
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="editorFormats.has('bold')"
                @click="toggleEditorFormat('bold')"
                aria-label="Bold"
              >
                <strong>B</strong>
              </ccmButton>
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="editorFormats.has('italic')"
                @click="toggleEditorFormat('italic')"
                aria-label="Italic"
              >
                <em>I</em>
              </ccmButton>
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="editorFormats.has('underline')"
                @click="toggleEditorFormat('underline')"
                aria-label="Underline"
              >
                <u>U</u>
              </ccmButton>
              <ccmButton
                variant="ghost"
                size="s"
                :aria-pressed="editorFormats.has('strikethrough')"
                @click="toggleEditorFormat('strikethrough')"
                aria-label="Strikethrough"
              >
                <s>S</s>
              </ccmButton>
            </ccmButtonGroup>
            <p class="demo-state">Editor formats: <strong>{{ Array.from(editorFormats).join(', ') || 'none' }}</strong></p>
            <button class="demo-reset-button" @click="editorFormats.clear()">Clear All Formats</button>
          </div>
        </section>

        <!-- Comparison Grid -->
        <section class="demo-section">
          <h2>Variant Comparison</h2>
          <p class="demo-section__description">
            Side-by-side comparison of all variants at different sizes.
          </p>

          <div class="demo-comparison-grid">
            <div class="demo-comparison-row">
              <div class="demo-comparison-label"><strong>Default</strong></div>
              <div>
                <ccmButtonGroup variant="default" size="s" gap="xs">
                  <ccmButton size="s">A</ccmButton>
                  <ccmButton size="s">B</ccmButton>
                  <ccmButton size="s">C</ccmButton>
                </ccmButtonGroup>
              </div>
            </div>

            <div class="demo-comparison-row">
              <div class="demo-comparison-label"><strong>Attached</strong></div>
              <div>
                <ccmButtonGroup variant="attached" size="s">
                  <ccmButton size="s">A</ccmButton>
                  <ccmButton size="s">B</ccmButton>
                  <ccmButton size="s">C</ccmButton>
                </ccmButtonGroup>
              </div>
            </div>

            <div class="demo-comparison-row">
              <div class="demo-comparison-label"><strong>Split</strong></div>
              <div>
                <ccmButtonGroup variant="split" size="s" backgroundColor="color-primary">
                  <ccmButton size="s" variant="primary">Action</ccmButton>
                  <template #popup>
                    <li><button role="menuitem">Option 1</button></li>
                    <li><button role="menuitem">Option 2</button></li>
                  </template>
                </ccmButtonGroup>
              </div>
            </div>

            <div class="demo-comparison-row">
              <div class="demo-comparison-label"><strong>Toolbar</strong></div>
              <div>
                <ccmButtonGroup variant="toolbar" size="s" gap="3xs">
                  <ccmButton variant="ghost" size="s">A</ccmButton>
                  <ccmButton variant="ghost" size="s">B</ccmButton>
                  <ccmButton variant="ghost" size="s">C</ccmButton>
                </ccmButtonGroup>
              </div>
            </div>
          </div>
        </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({
  layout: 'demo'
})

// View mode state
const viewMode = ref('list')
const contentView = ref('list')

// Split button action tracking
const lastAction = ref('')
const cartAction = ref('')

const handlePrimaryAction = (action) => {
  lastAction.value = action
  setTimeout(() => { lastAction.value = '' }, 3000)
}

const handleMenuAction = (action) => {
  lastAction.value = action
  setTimeout(() => { lastAction.value = '' }, 3000)
}

const handleCartAction = (action) => {
  cartAction.value = action
  setTimeout(() => { cartAction.value = '' }, 3000)
}

// Toolbar formatting state
const activeFormats = ref(new Set())
const editorFormats = ref(new Set())

const toggleFormat = (format) => {
  if (activeFormats.value.has(format)) {
    activeFormats.value.delete(format)
  } else {
    activeFormats.value.add(format)
  }
}

const isFormatActive = (format) => activeFormats.value.has(format)

const toggleEditorFormat = (format) => {
  if (editorFormats.value.has(format)) {
    editorFormats.value.delete(format)
  } else {
    editorFormats.value.add(format)
  }
}

// Form submission
const formMessage = ref('')

const handleFormSubmit = () => {
  formMessage.value = 'Form submitted!'
  setTimeout(() => { formMessage.value = '' }, 3000)
}

const handleCancel = () => {
  formMessage.value = 'Form cancelled'
  setTimeout(() => { formMessage.value = '' }, 3000)
}

// Pagination
const currentPage = ref(1)
</script>

<style scoped>
/* Component-specific styles only */
.demo-comparison-grid {
  display: grid;
  gap: var(--space-m);
}

.demo-comparison-row {
  display: grid;
  grid-template-columns: 12rem 1fr;
  gap: var(--space-m);
  align-items: center;
  padding: var(--space-m);
  background-color: var(--surface-subtle);
  border-radius: var(--radius-m);
  border: 1px solid var(--color-base);
}

.demo-comparison-label {
  font-size: var(--font-size-1);
  color: var(--text-base);
}

/* Custom popup menu item styling for split button demos */
:deep(.ccm-button-group__popup li) {
  margin: 0;
}

:deep(.ccm-button-group__popup button) {
  width: 100%;
  padding: var(--space-s) var(--space-m);
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-s);
  transition: background-color 150ms ease;
  color: var(--text-base);
}

:deep(.ccm-button-group__popup button:hover) {
  background-color: var(--surface-subtle);
}

:deep(.ccm-button-group__popup button:focus-visible) {
  outline: var(--outline-focus);
  outline-offset: -2px;
}

/* Form styling for real-world example */
form {
  max-width: 40rem;
}

form input {
  width: 100%;
  padding: var(--space-s);
  border: 1px solid var(--color-base);
  border-radius: var(--radius-s);
  font-size: var(--font-size-1);
  margin-block-end: var(--space-m);
}

form input:focus-visible {
  outline: var(--outline-focus);
  outline-offset: 2px;
}
</style>