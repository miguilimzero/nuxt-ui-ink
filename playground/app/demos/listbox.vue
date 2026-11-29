<script setup lang="ts">
const items = ['Apple', 'Banana', 'Cherry', 'Grape'].map(label => ({ label, icon: 'i-solar-leaf-bold' }))
const value = ref(items[1])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UListbox v-model="value" :items="items" class="w-56" />
      <UListbox v-model="value" :items="items" filter class="w-56" />
    </Row>
  </div>
</template>
