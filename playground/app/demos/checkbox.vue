<script setup lang="ts">
const checked = ref(true)
const picked = ref(['wifi'])
const options = [
  { label: 'Wi-Fi 6E', value: 'wifi', description: 'Tri-band wireless' },
  { label: '2.5G Ethernet', value: 'lan', description: 'Two ports' },
  { label: 'OCuLink', value: 'oculink', description: 'For an external graphics card' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="space-y-2">
        <UCheckbox v-model="checked" label="Checked" />
        <UCheckbox label="Unchecked" />
        <UCheckbox model-value="indeterminate" label="Indeterminate" />
        <UCheckbox disabled label="Disabled" />
        <UCheckbox v-model="checked" color="secondary" label="Accent" description="With a line under it" />
      </div>
      <UCheckboxGroup v-model="picked" :items="options" />
      <UCheckboxGroup v-model="picked" :items="options" variant="card" class="w-64" />
      <UCheckboxGroup v-model="picked" :items="options" variant="table" class="w-64" />
    </Row>
  </div>
</template>
