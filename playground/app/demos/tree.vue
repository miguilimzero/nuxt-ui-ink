<script setup lang="ts">
const items = [
  { label: 'app', defaultExpanded: true, children: [{ label: 'app.config.ts', icon: 'i-solar-file-bold' }, { label: 'pages', children: [{ label: 'index.vue', icon: 'i-solar-file-bold' }] }] },
  { label: 'theme.css', icon: 'i-solar-file-bold' },
  { label: 'nuxt.config.ts', icon: 'i-solar-file-bold' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-64">
        <UTree :items="items" />
      </UCard>
    </Row>
  </div>
</template>
