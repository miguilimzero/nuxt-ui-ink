<script setup lang="ts">
const items = [
  { title: 'Address', description: 'Where it ships', icon: 'i-solar-home-2-bold' },
  { title: 'Payment', description: 'How you pay', icon: 'i-solar-card-bold' },
  { title: 'Review', description: 'Check the order', icon: 'i-solar-check-bold' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UStepper :items="items" :default-value="1" class="w-full max-w-xl" />
      <UStepper :items="items" :default-value="1" orientation="vertical" size="sm" />
    </Row>
  </div>
</template>
