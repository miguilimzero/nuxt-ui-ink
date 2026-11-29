<script setup lang="ts">
const items = ['Apple', 'Banana', 'Cherry', 'Grape']
const value = ref('Banana')
const many = ref(['Apple', 'Cherry'])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <USelect v-model="value" :items="items" class="w-44" />
      <USelect v-model="value" :items="items" variant="soft" class="w-44" />
      <USelect v-model="value" :items="items" variant="subtle" class="w-44" />
      <USelect :items="items" placeholder="Pick one" icon="i-solar-leaf-bold" class="w-44" />
      <USelect v-model="many" :items="items" multiple class="w-52" />
    </Row>
  </div>
</template>
