<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'naked'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UEmpty v-for="variant in variants" :key="variant" :variant="variant" icon="i-solar-inbox-bold" :title="`Nothing here (${variant})`" description="New messages show up in this list." :actions="[{ label: 'Refresh', color: 'neutral', variant: 'outline' }]" class="w-64" />
    </Row>
  </div>
</template>
