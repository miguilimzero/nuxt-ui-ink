<script setup lang="ts">
const props = defineProps<{ title: string }>()

// The sidebar links to each demo by this
const id = computed(() => props.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
</script>

<template>
  <section
    :id="id"
    class="scroll-mt-24"
    data-demo
    :data-title="title"
  >
    <h2 class="mb-3 text-sm font-medium text-highlighted">
      <a
        :href="`#${id}`"
        class="hover:underline"
      >{{ title }}</a>
    </h2>
    <div class="flex flex-wrap items-start gap-3 rounded-card bg-stage p-5 shadow-card sm:p-6">
      <slot />
    </div>
  </section>
</template>
