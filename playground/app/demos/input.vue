<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const text = ref('Mini PC')
</script>

<template>
  <div class="space-y-6">
    <Row label="Variants">
      <UInput v-for="variant in variants" :key="variant" v-model="text" :variant="variant" class="w-44" />
    </Row>
    <Row label="States">
      <UInput placeholder="Search…" icon="i-solar-magnifier-linear" class="w-44" />
      <UInput placeholder="With a trailing icon" trailing-icon="i-solar-letter-bold" class="w-52" />
      <UInput placeholder="Loading" loading class="w-44" />
      <UInput placeholder="Disabled" disabled class="w-44" />
      <UInput model-value="Wrong value" color="error" highlight class="w-44" />
    </Row>
    <Row label="Sizes">
      <UInput v-for="size in sizes" :key="size" :size="size" :placeholder="size" class="w-32" />
    </Row>
  </div>
</template>
