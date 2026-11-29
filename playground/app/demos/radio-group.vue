<script setup lang="ts">
const plan = ref('monthly')
const plans = [
  { label: 'Monthly', value: 'monthly', description: 'Billed every month' },
  { label: 'Yearly', value: 'yearly', description: 'Two months free' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <URadioGroup v-model="plan" :items="plans" />
      <URadioGroup v-model="plan" :items="plans" variant="card" class="w-56" />
      <URadioGroup v-model="plan" :items="plans" variant="table" class="w-56" />
      <URadioGroup v-model="plan" :items="plans" variant="card" orientation="horizontal" indicator="hidden" />
    </Row>
  </div>
</template>
