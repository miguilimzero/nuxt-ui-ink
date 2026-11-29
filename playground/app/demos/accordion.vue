<script setup lang="ts">
const items = [
  { label: 'How often are prices read?', content: 'Every three hours, from each store.' },
  { label: 'Which stores are followed?', content: 'The brands\' own shops.' },
  { label: 'Can I get alerts?', content: 'Not yet.' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-96">
        <UAccordion :items="items" default-value="0" />
      </UCard>
    </Row>
  </div>
</template>
