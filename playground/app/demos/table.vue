<script setup lang="ts">
const rows = [
  { model: 'SER8', cpu: 'Ryzen 7 8845HS', ram: '32 GB', price: '$529' },
  { model: 'UM890 Pro', cpu: 'Ryzen 9 8945HS', ram: '32 GB', price: '$639' },
  { model: 'K8 Plus', cpu: 'Ryzen 7 8845HS', ram: '16 GB', price: '$469' },
  { model: 'MS-01', cpu: 'Core i9-13900H', ram: '32 GB', price: '$799' }
]
const selection = ref({ 1: true })
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard :ui="{ body: 'p-0 sm:p-0' }" class="w-full max-w-3xl">
        <UTable v-model:row-selection="selection" :data="rows" />
      </UCard>
      <UTable :data="rows.slice(0, 2)" class="w-full max-w-md" />
    </Row>
  </div>
</template>
