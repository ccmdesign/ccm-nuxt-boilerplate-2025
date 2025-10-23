<template>
    <div class="by-line | cluster">
      <span>© {{ new Date().getFullYear() }} CCM Design</span>
      <a href="#" class="margin-left:auto">by ccm.design</a>
    </div>
</template>

<script setup>
defineOptions({
  inheritAttrs: import.meta.env.PROD ? false : true
})
</script>

<style scoped>
a {
  color: var(--link-color);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

a:visited {
  color: var(--link-color-visited);
}
</style>
