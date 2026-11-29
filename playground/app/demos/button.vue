<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'] as const
const colors = ['secondary', 'success', 'warning', 'error'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="space-y-6">
    <Row label="Primary">
      <UButton v-for="variant in variants" :key="variant" :variant="variant" :label="variant" />
    </Row>
    <Row label="Neutral">
      <UButton v-for="variant in variants" :key="variant" color="neutral" :variant="variant" :label="variant" />
    </Row>
    <Row label="Colors">
      <UButton v-for="color in colors" :key="color" :color="color" :label="color" />
      <UButton v-for="color in colors" :key="color" :color="color" variant="subtle" :label="color" />
    </Row>
    <Row label="Sizes">
      <UButton v-for="size in sizes" :key="size" :size="size" icon="i-solar-add-bold" :label="size" />
      <UButton v-for="size in sizes" :key="size" :size="size" color="neutral" variant="outline" icon="i-solar-settings-bold" :aria-label="size" />
    </Row>
    <Row label="States and groups">
      <UButton loading label="Loading" />
      <UButton disabled label="Disabled" />
      <UButton label="Next" trailing-icon="i-solar-arrow-right-linear" />
      <UButton class="btn-ink" label="btn-ink" />
      <UFieldGroup>
        <UButton color="neutral" variant="outline" label="Left" />
        <UButton color="neutral" variant="outline" label="Middle" />
        <UButton color="neutral" variant="outline" label="Right" />
      </UFieldGroup>
      <UFieldGroup>
        <UInput placeholder="Email" />
        <UButton label="Subscribe" />
      </UFieldGroup>
    </Row>
  </div>
</template>
