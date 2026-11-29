<script setup lang="ts">
const items = [
  { label: 'Overview', icon: 'i-solar-home-2-bold', content: 'Overview content.' },
  { label: 'Prices', icon: 'i-solar-chart-2-bold', content: 'Prices content.' },
  { label: 'Specs', icon: 'i-solar-cpu-bold', content: 'Specs content.' }
]
const tab = ref('0')
</script>

<template>
  <div class="space-y-6">
    <Row label="Pill">
      <UTabs v-model="tab" :items="items" class="w-96" />
      <UTabs v-model="tab" :items="items.map(({ label }) => ({ label }))" :content="false" size="xs" />
      <UTabs v-model="tab" :items="items" orientation="vertical" size="sm" :content="false" class="w-40" />
    </Row>
    <Row label="Link">
      <UTabs v-model="tab" :items="items" variant="link" class="w-96" />
    </Row>
  </div>
</template>
