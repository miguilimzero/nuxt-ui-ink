<script setup lang="ts">
const versions = [
  { title: '0.3.0', description: 'Solar icons.', date: '2026-11-28', badge: 'Latest' },
  { title: '0.2.0', description: 'Smaller controls, 13px text and a blue focus ring.', date: '2026-11-28' },
  { title: '0.1.0', description: 'The first version.', date: '2026-11-28' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UChangelogVersions :indicator="false" class="w-full">
        <UChangelogVersion v-for="version in versions" :key="version.title" v-bind="version" :indicator="false" />
      </UChangelogVersions>
    </Row>
  </div>
</template>
