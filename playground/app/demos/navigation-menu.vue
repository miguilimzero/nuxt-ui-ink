<script setup lang="ts">
const items = [
  { label: 'Mini PCs', icon: 'i-solar-monitor-bold', active: true, children: [{ label: 'By price', description: 'Cheapest first', icon: 'i-solar-dollar-bold' }, { label: 'By processor', description: 'Fastest first', icon: 'i-solar-cpu-bold' }] },
  { label: 'NAS', icon: 'i-solar-ssd-square-bold', badge: '12' },
  { label: 'Guides', icon: 'i-solar-book-bold' },
  { label: 'Disabled', disabled: true }
]
</script>

<template>
  <div class="space-y-6">
    <Row label="Horizontal">
      <UNavigationMenu :items="items" class="w-full" />
    </Row>
    <Row label="Vertical">
      <UCard class="w-64">
        <UNavigationMenu :items="items" orientation="vertical" />
      </UCard>
    </Row>
    <Row label="Link, with the active one underlined">
      <UNavigationMenu :items="items" variant="link" highlight class="w-full" />
    </Row>
  </div>
</template>
