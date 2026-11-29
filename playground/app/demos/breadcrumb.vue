<script setup lang="ts">
const items = [{ label: 'Home', to: '/', icon: 'i-solar-home-2-bold' }, { label: 'Components', to: '/components' }, { label: 'Breadcrumb' }]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UBreadcrumb :items="items" />
      <UBreadcrumb :items="items" separator-icon="i-solar-alt-arrow-right-linear" :ui="{ separatorIcon: 'size-3.5' }" />
    </Row>
  </div>
</template>
