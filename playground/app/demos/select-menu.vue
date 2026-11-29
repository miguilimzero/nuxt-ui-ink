<script setup lang="ts">
const items = ['Apple', 'Banana', 'Cherry', 'Grape']
const value = ref('Banana')
const many = ref(['Apple', 'Cherry'])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <USelectMenu v-model="value" :items="items" class="w-52" />
      <USelectMenu v-model="many" :items="items" multiple class="w-52" />
      <USelectMenu v-model="value" :items="items" variant="soft" class="w-52" />
    </Row>
  </div>
</template>
