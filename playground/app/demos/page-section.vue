<script setup lang="ts">
const features = [
  { title: 'Read every three hours', description: 'Prices come from each store.', icon: 'i-solar-clock-circle-bold' },
  { title: 'Price history', description: 'See what a model cost last month.', icon: 'i-solar-chart-2-bold' },
  { title: 'No accounts', description: 'Open the page and look.', icon: 'i-solar-user-bold' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPageSection headline="Features" title="A section of a page" description="A headline, a title, a line under it and a grid of features." :features="features" :ui="{ container: 'py-8 sm:py-10 lg:py-10' }" class="w-full" />
    </Row>
  </div>
</template>
