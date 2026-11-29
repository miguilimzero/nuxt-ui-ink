<script setup lang="ts">
const bold = ref(true)
const align = ref('left')
const views = ref(['list'])
const aligns = [
  { value: 'left', icon: 'i-solar-align-left-linear' },
  { value: 'center', icon: 'i-solar-align-horizontal-center-linear' },
  { value: 'right', icon: 'i-solar-align-right-linear' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UToggle v-model="bold" icon="i-solar-text-bold-bold" aria-label="Bold" />
      <UToggle v-model="bold" label="Bold" />
      <UToggleGroup v-model="align" :items="aligns" />
      <UToggleGroup v-model="views" multiple :items="[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }, { value: 'calendar', label: 'Calendar' }]" />
    </Row>
  </div>
</template>
