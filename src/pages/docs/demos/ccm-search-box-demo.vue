<script setup lang="ts">
definePageMeta({
  layout: 'default',
  hero: {
    brow: 'Component demos',
    title: 'Search Box demos',
    tagline: 'Interactive coverage of the component API',
    size: 'l'
  }
})
</script>

<template>
  <ccmSection>
    <div class="stack">
      <h2>Default</h2>
      <ccmSearchBox v-model="search" />
    </div>
  </ccmSection>
  
</template>

<style lang="css" scoped>

</style>