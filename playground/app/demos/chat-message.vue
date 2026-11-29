<script setup lang="ts">
const messages = [
  { id: '1', role: 'user' as const, parts: [{ type: 'text' as const, text: 'Which mini PC is best under $500?' }] },
  { id: '2', role: 'assistant' as const, parts: [{ type: 'text' as const, text: 'The K8 Plus at $469: a Ryzen 7 8845HS with 16 GB of memory.' }] }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="w-full max-w-xl space-y-4">
        <UChatMessage v-bind="messages[0]!" side="right" variant="soft" />
        <UChatMessage v-bind="messages[1]!" :avatar="{ icon: 'i-solar-cpu-bold' }" :actions="[{ label: 'Copy', icon: 'i-solar-copy-bold' }]" />
        <UChatMessage v-bind="messages[0]!" side="right" variant="outline" />
        <UChatMessage v-bind="messages[1]!" variant="subtle" />
      </div>
    </Row>
  </div>
</template>
