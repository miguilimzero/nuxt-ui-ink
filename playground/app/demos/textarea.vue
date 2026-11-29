<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UTextarea v-for="variant in variants" :key="variant" :variant="variant" :placeholder="variant" class="w-60" />
      <UTextarea placeholder="Grows as you type" autoresize class="w-60" />
    </Row>
  </div>
</template>
