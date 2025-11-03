<template>
  <section class="docs-component-demo">
    <ccmFormGroup
      v-bind="demoState.variant.props"
      v-on="demoState.events"
    />
  </section>
</template>

<script setup lang="ts">
import ccmFormGroup from '~/components/ds/molecules/ccmFormGroup.vue'

const promptMetadata = {
  promptId: 'component-demo',
  promptVersion: '1.0.0',
  promptRunId: 'component-demo-1762132777584',
  lastPromptRun: '2025-11-03T01:19:37.587Z'
}

const demoState = {
  variant: {
    name: 'default',
    props: {},
    tokens: [] as string[]
  },
  events: {} as Record<string, (...args: unknown[]) => void>
}

defineExpose({ promptMetadata })
</script>

<style scoped>
.docs-component-demo {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
}
</style>
