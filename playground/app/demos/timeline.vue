<script setup lang="ts">
const items = [
  { date: 'Nov 12', title: 'Listed', description: 'First seen at $599.', icon: 'i-solar-add-bold' },
  { date: 'Nov 20', title: 'Price drop', description: 'Down to $549.', icon: 'i-solar-arrow-down-linear' },
  { date: 'Nov 27', title: 'Lowest price', description: '$529, the lowest so far.', icon: 'i-solar-check-bold' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UTimeline :items="items" :default-value="1" class="w-72" />
      <UTimeline :items="items" :default-value="1" color="secondary" size="xs" class="w-72" />
    </Row>
  </div>
</template>
