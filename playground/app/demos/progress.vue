<script setup lang="ts">
const value = ref(62)
const split = [
  { label: 'Stores', value: 62, color: 'primary' as const },
  { label: 'Marketplace', value: 28, color: 'secondary' as const },
  { label: 'Other', value: 10, color: 'neutral' as const }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="w-72 space-y-4">
        <UProgress v-model="value" />
        <UProgress v-model="value" color="secondary" size="sm" />
        <UProgress v-model="value" color="success" status />
        <UProgress animation="carousel" />
        <UProgress :model-value="2" :max="['Waiting', 'Reading', 'Saving', 'Done']" />
      </div>
      <UProgressGroup :items="split" class="w-72" />
    </Row>
  </div>
</template>
