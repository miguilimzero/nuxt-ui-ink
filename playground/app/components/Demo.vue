<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section>
    <h2 class="mb-3 text-xs font-medium uppercase tracking-wide text-muted">
      {{ title }}
    </h2>
    <div class="flex flex-wrap items-start gap-3">
      <slot />
    </div>
  </section>
</template>
