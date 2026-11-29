<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <div>
    <p
      v-if="label"
      class="mb-2 text-xs font-medium text-muted"
    >
      {{ label }}
    </p>
    <div class="flex flex-wrap items-start gap-3">
      <slot />
    </div>
  </div>
</template>
