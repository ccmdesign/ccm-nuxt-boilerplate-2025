<template>
  <nuxt-link class="article-card" :to="article.path">
    <div class="article-card__content">
      <p v-if="article.category"><strong>Category:</strong> {{ article.category }}</p>
      <p v-if="article.title"><strong>Title:</strong> {{ article.title }}</p>
      <p v-if="article.excerpt"><strong>Excerpt:</strong> {{ article.excerpt }}</p>
      <p v-if="article.status"><strong>Status:</strong> {{ article.status }}</p>
      <p v-if="article.date"><strong>Date:</strong> {{ article.date }}</p>
      <p v-if="article.created_at"><strong>Created At:</strong> {{ article.created_at }}</p>
      <p v-if="article.path"><strong>Path:</strong> {{ article.path }}</p>
    </div>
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
.article-card {
  display: block;
  text-decoration: none;
  color: inherit;
  padding: var(--space-m);
  border: 1px solid var(--color-neutral-tint-50);
  border-radius: var(--border-radius-m);
}

.article-card:hover {
  background-color: var(--color-neutral-tint-90);
}

.article-card__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.article-card__content p {
  margin: 0;
}
</style>
