<script setup lang="ts">
const links = [
  { label: 'Edit this page', icon: 'i-solar-pen-new-square-bold', to: '/components/page-links' },
  { label: 'Star on GitHub', icon: 'i-solar-star-bold', to: 'https://github.com', target: '_blank' },
  { label: 'Read the docs', icon: 'i-solar-book-bold', to: '/docs' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-64">
        <UPageLinks title="Community" :links="links" />
      </UCard>
      <UCard class="w-64">
        <UPageAnchors :links="links" />
      </UCard>
    </Row>
  </div>
</template>
