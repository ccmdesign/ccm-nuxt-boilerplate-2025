<template>
  <NuxtLayout name="default">
    <ccm-section v-if="project">
      <div class="prose">
        <ContentRenderer :value="project" />
      </div>
    </ccm-section>
    <ccm-section v-else>
      <p>Project not found.</p>
    </ccm-section>
  </NuxtLayout>
</template>

<script setup>
const route = useRoute()
const { category, slug } = route.params

const { data: project } = await useAsyncData(`project-${category}-${slug}`, () => {
  return queryCollection('projects').path(`/projects/${category}/${slug}`).first()
})

// Set hero state for the layout
const heroState = useState('hero')
watchEffect(() => {
  if (project.value) {
    heroState.value = {
      brow: project.value.category || 'Project',
      title: project.value.title || 'Untitled Project',
      tagline: project.value.excerpt || '',
      size: 'm'
    }
  }
})
</script>
