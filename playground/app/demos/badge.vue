<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle'] as const
const colors = ['secondary', 'success', 'warning', 'error'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="space-y-6">
    <Row label="Primary">
      <UBadge v-for="variant in variants" :key="variant" :variant="variant" :label="variant" />
    </Row>
    <Row label="Neutral">
      <UBadge v-for="variant in variants" :key="variant" color="neutral" :variant="variant" :label="variant" />
    </Row>
    <Row label="Colors">
      <UBadge v-for="color in colors" :key="color" :color="color" variant="subtle" :label="color" />
      <UBadge v-for="color in colors" :key="color" :color="color" variant="soft" :label="color" />
    </Row>
    <Row label="Sizes and icons">
      <UBadge v-for="size in sizes" :key="size" :size="size" color="neutral" variant="outline" :label="size" />
      <UBadge color="success" variant="subtle" icon="i-solar-check-circle-bold" label="Paid" />
      <UBadge color="neutral" variant="soft" icon="i-solar-clock-circle-bold" label="Scheduled" />
    </Row>
  </div>
</template>
