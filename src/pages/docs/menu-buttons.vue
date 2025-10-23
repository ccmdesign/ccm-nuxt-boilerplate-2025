<template>
  <div style="padding: 2rem; max-width: 60rem; margin-inline: auto;">
    <h1>Menu Button & Menu Components Test</h1>
    <p>Test keyboard navigation and accessibility features.</p>

    <div style="display: flex; flex-direction: column; gap: 2rem; margin-block-start: 2rem;">
      <!-- Example 1: Radio Menu (Difficulty Selector) -->
      <section>
        <h2>Example 1: Radio Menu (Difficulty)</h2>
        <p>Current selection: <strong>{{ difficulty }}</strong></p>

        <ccmMenuButton>
          <template #trigger>
            Difficulty: {{ difficulty }}
          </template>

          <template #menu="{ onClose, onSelect }">
            <ccmMenu :onClose="onClose" :onSelect="onSelect">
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
          </template>
        </ccmMenuButton>
      </section>

      <!-- Example 2: Action Menu -->
      <section>
        <h2>Example 2: Action Menu</h2>
        <p>Last action: <strong>{{ lastAction || 'none' }}</strong></p>

        <ccmMenuButton label="Actions" variant="primary">
          <template #menu="{ onClose, onSelect }">
            <ccmMenu :onClose="onClose" :onSelect="onSelect">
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
          </template>
        </ccmMenuButton>
      </section>

      <!-- Example 3: Checkbox Menu (View Options) -->
      <section>
        <h2>Example 3: Checkbox Menu (View Options)</h2>
        <p>
          Grid: {{ showGrid ? '✓' : '✗' }} |
          Rulers: {{ showRulers ? '✓' : '✗' }} |
          Guides: {{ showGuides ? '✓' : '✗' }}
        </p>

        <ccmMenuButton label="View Options" size="l">
          <template #menu="{ onClose, onSelect }">
            <ccmMenu :onClose="onClose" :onSelect="onSelect" size="l">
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
          </template>
        </ccmMenuButton>
      </section>

      <!-- Example 4: Small Size Menu -->
      <section>
        <h2>Example 4: Small Size Menu</h2>

        <ccmMenuButton label="Small Menu" size="s">
          <template #menu="{ onClose, onSelect }">
            <ccmMenu :onClose="onClose" :onSelect="onSelect" size="s">
              <ccmMenuItem @select="handleAction('option1')">
                Option 1
              </ccmMenuItem>
              <ccmMenuItem @select="handleAction('option2')">
                Option 2
              </ccmMenuItem>
              <ccmMenuItem @select="handleAction('option3')">
                Option 3
              </ccmMenuItem>
            </ccmMenu>
          </template>
        </ccmMenuButton>
      </section>

      <!-- Example 5: Different Placement -->
      <section>
        <h2>Example 5: Top Placement</h2>

        <ccmMenuButton label="Top Menu" placement="top-start">
          <template #menu="{ onClose, onSelect }">
            <ccmMenu :onClose="onClose" :onSelect="onSelect">
              <ccmMenuItem @select="handleAction('top1')">
                Top Option 1
              </ccmMenuItem>
              <ccmMenuItem @select="handleAction('top2')">
                Top Option 2
              </ccmMenuItem>
            </ccmMenu>
          </template>
        </ccmMenuButton>
      </section>

      <!-- Keyboard Instructions -->
      <section style="margin-block-start: 3rem; padding: 1rem; background: var(--color-surface); border-radius: var(--radius-s);">
        <h2>Keyboard Navigation Instructions</h2>
        <ul>
          <li><kbd>Enter</kbd> or <kbd>Space</kbd> or <kbd>↓</kbd> - Open menu from button</li>
          <li><kbd>↓</kbd> - Focus next item (wraps to first)</li>
          <li><kbd>↑</kbd> - Focus previous item (wraps to last)</li>
          <li><kbd>Home</kbd> - Focus first item</li>
          <li><kbd>End</kbd> - Focus last item</li>
          <li><kbd>Esc</kbd> - Close menu, return focus to button</li>
          <li><kbd>Tab</kbd> - Exit menu entirely</li>
          <li><kbd>Enter</kbd> or <kbd>Space</kbd> on item - Select item, close menu</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// State for examples
const difficulty = ref('medium')
const lastAction = ref(null)
const showGrid = ref(true)
const showRulers = ref(false)
const showGuides = ref(true)

const handleAction = (action) => {
  lastAction.value = action
  console.log('Action:', action)
}
</script>

<style scoped>
kbd {
  display: inline-block;
  padding: 0.2em 0.4em;
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xs);
  font-family: monospace;
  font-size: 0.9em;
}

section {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-s);
}

h1 {
  margin-block-end: 0.5rem;
}

h2 {
  margin-block-end: 1rem;
  font-size: var(--size-1);
}

p {
  margin-block-end: 1rem;
}

ul {
  margin: 0;
  padding-inline-start: 1.5rem;
}

li {
  margin-block-end: 0.5rem;
}
</style>