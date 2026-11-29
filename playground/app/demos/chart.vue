<script setup lang="ts">
const rows = [
  { month: 'Jul', stores: 529, marketplace: 499 },
  { month: 'Aug', stores: 549, marketplace: 489 },
  { month: 'Sep', stores: 519, marketplace: 479 },
  { month: 'Oct', stores: 499, marketplace: 469 },
  { month: 'Nov', stores: 469, marketplace: 459 }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-full max-w-xl">
        <UChart type="line" :data="rows" index="month" :categories="['stores', 'marketplace']" :height="220" />
      </UCard>
      <UCard class="w-full max-w-xl">
        <UChart type="bar" :data="rows" index="month" :categories="['stores', 'marketplace']" :height="220" />
      </UCard>
    </Row>
  </div>
</template>
