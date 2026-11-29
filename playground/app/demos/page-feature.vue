<script setup lang="ts">
const features = [
  { title: 'Read every three hours', description: 'Prices come from each store, on a schedule.', icon: 'i-solar-clock-circle-bold' },
  { title: 'Price history', description: 'See what a model cost last month.', icon: 'i-solar-chart-2-bold' },
  { title: 'No accounts', description: 'Open the page and look.', icon: 'i-solar-user-bold' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPageGrid class="w-full">
        <UPageFeature v-for="feature in features" :key="feature.title" v-bind="feature" />
      </UPageGrid>
    </Row>
  </div>
</template>
