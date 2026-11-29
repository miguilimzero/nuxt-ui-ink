<script setup lang="ts">
const amount = ref(5)
const price = ref(25)
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UInputNumber v-model="amount" class="w-32" />
      <UInputNumber v-model="amount" orientation="vertical" class="w-32" />
      <UInputNumber v-model="price" :format-options="{ style: 'currency', currency: 'USD' }" :step="0.5" class="w-40" />
      <UInputNumber v-model="amount" variant="soft" class="w-32" />
    </Row>
  </div>
</template>
