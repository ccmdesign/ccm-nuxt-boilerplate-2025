<template>
  <div class="ccm-article-controls | stack">
    <span class="icon"
      :active="activeIcons.check || null"
      @click.prevent="toggleIcon('check')"
    >check</span>
    <span class="icon"
      :active="activeIcons.download || null"
      @click.prevent="toggleIcon('download')"
    >download</span>
  </div>
</template>

<script setup lang="ts">
/**
 * Article control icons for card actions.
 *
 * Displays a row of icon controls for article interactions like
 * calendar, check, download, and publish.
 * Each icon can be toggled active/inactive on click.
 *
 * @component ccmArticleControls
 * @category molecule
 */

const activeIcons = reactive({
  calendar_month: false,
  check: false,
  download: false,
  publish: false
})

const toggleIcon = (icon: keyof typeof activeIcons) => {
  activeIcons[icon] = !activeIcons[icon]
}
</script>

<style scoped>
.ccm-article-controls {
  /* Inherits cluster layout from parent */

}

.icon {
  color: var(--color-neutral-tint-30);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.icon:hover {
  color: var(--color-neutral-tint-40);
  transition: all 0.2s ease-in-out;
}

.icon[active='true'] {
  color: var(--color-neutral-tint-80);
  transition: all 0.2s ease-in-out;
}

.icon[active='true']:hover {
  color: var(--color-neutral-tint-90);
  transition: all 0.2s ease-in-out;
}
</style>
