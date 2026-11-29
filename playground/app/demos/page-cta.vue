<script setup lang="ts">
const variants = ['outline', 'subtle', 'solid'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPageCTA v-for="variant in variants" :key="variant" :variant="variant" title="Ready to look?" description="No account needed." :links="[{ label: 'Open the list' }]" :ui="{ container: 'py-10 sm:py-12 lg:py-12' }" class="w-full" />
    </Row>
  </div>
</template>
