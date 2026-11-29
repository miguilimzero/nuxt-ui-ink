<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'ghost', 'solid'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPageCard v-for="variant in variants" :key="variant" :variant="variant" icon="i-solar-cpu-bold" :title="variant" description="A card that links somewhere." to="/components" class="w-56" />
    </Row>
  </div>
</template>
