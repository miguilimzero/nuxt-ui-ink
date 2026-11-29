<script setup lang="ts">
const value = ref(40)
const range = ref([20, 70])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="w-64 space-y-6">
        <USlider v-model="value" />
        <USlider v-model="range" color="secondary" />
        <USlider v-model="value" size="xs" />
        <USlider :model-value="30" disabled />
      </div>
      <USlider v-model="value" orientation="vertical" class="h-32" />
    </Row>
  </div>
</template>
