<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'solid'] as const
const colors = ['success', 'warning', 'error', 'info'] as const
</script>

<template>
  <div class="space-y-6">
    <Row label="Neutral">
      <UAlert v-for="variant in variants" :key="variant" :variant="variant" color="neutral" icon="i-solar-info-circle-bold" :title="variant" description="Prices are read every three hours." class="w-72" />
    </Row>
    <Row label="Colors">
      <UAlert v-for="color in colors" :key="color" :color="color" variant="subtle" icon="i-solar-danger-triangle-bold" :title="color" description="Something the reader should know." class="w-72" />
    </Row>
    <Row label="With actions">
      <UAlert color="neutral" variant="outline" title="Two seats left" description="Add seats before inviting more people." close :actions="[{ label: 'Add seats', size: 'xs' }, { label: 'Later', size: 'xs', color: 'neutral', variant: 'outline' }]" class="w-96" />
    </Row>
  </div>
</template>
