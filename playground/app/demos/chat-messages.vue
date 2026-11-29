<script setup lang="ts">
const messages = [
  { id: '1', role: 'user' as const, parts: [{ type: 'text' as const, text: 'Which mini PC is best under $500?' }] },
  { id: '2', role: 'assistant' as const, parts: [{ type: 'text' as const, text: 'The K8 Plus at $469: a Ryzen 7 8845HS with 16 GB of memory.' }] },
  { id: '3', role: 'user' as const, parts: [{ type: 'text' as const, text: 'And with 32 GB?' }] }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-full max-w-2xl">
        <UChatMessages :messages="messages" status="ready" :should-auto-scroll="false" />
      </UCard>
    </Row>
  </div>
</template>
