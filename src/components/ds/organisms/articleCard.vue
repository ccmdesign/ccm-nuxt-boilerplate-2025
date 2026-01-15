<template>
  <nuxt-link class="article-card | stack" :to="article.path">
    <h5 v-if="article.category">{{ article.category }}</h5>
    <h3 v-if="article.title">{{ article.title }}</h3>
    <p v-if="article.excerpt" v-html="article.excerpt"></p>
  </nuxt-link>
</template>

<script setup lang="ts">
defineProps({
  article: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
a { text-decoration: none; }

.article-card {
  display: block;
  color: inherit;
  padding: var(--space-l) var(--space-m);
  border-top: 2px solid var(--color-neutral-tint-05);
  border-bottom: 2px solid var(--color-neutral-tint-05);
  margin-top: -2px;
  --_stack-space: var(--space-xs);
  color: var(--color-neutral-tint-60);
  transition: all 0.4s ease-in-out;
}

.article-card > * {
  transition: all 0.4s ease-in-out;
  transform: scale(1);
}

.article-card:hover > * {
  transition: all 0.4s ease-in-out;
  transform: scale(1.02);
}

h3 {
  font-size: var(--size-3) !important;
  margin-block: 0 !important;
}

h5 {
  font-family: var(--font-family-body) !important;
  text-transform: uppercase;
  font-size: var(--size--2) !important;

}

.article-card:hover {
  border-color: var(--color-neutral-tint-20);
  position: relative;
  z-index: 1;
  transition: all 0.4s ease-in-out;
}

</style>
