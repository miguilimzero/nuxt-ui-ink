<script setup lang="ts">
const on = ref(true)
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="space-y-3">
        <USwitch v-model="on" label="Notifications" />
        <USwitch label="Off" />
        <USwitch v-model="on" label="With a description" description="Every morning" />
        <USwitch disabled label="Disabled" />
      </div>
      <div class="space-y-3">
        <USwitch v-for="size in sizes" :key="size" v-model="on" :size="size" :label="size" />
      </div>
      <div class="space-y-3">
        <USwitch v-model="on" color="secondary" label="Accent" />
        <USwitch v-model="on" color="success" label="Success" />
        <USwitch v-model="on" checked-icon="i-solar-check-bold" unchecked-icon="i-solar-close-bold" label="With icons" />
        <USwitch v-model="on" loading label="Loading" />
      </div>
    </Row>
  </div>
</template>
