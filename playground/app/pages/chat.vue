<script setup lang="ts">
const messages = [
  { id: '1', role: 'user' as const, parts: [{ type: 'text' as const, text: 'Which mini PC is best under $500?' }] },
  { id: '2', role: 'assistant' as const, parts: [{ type: 'text' as const, text: 'The K8 Plus at $469: a Ryzen 7 8845HS with 16 GB of memory.' }] },
  { id: '3', role: 'user' as const, parts: [{ type: 'text' as const, text: 'And with 32 GB?' }] }
]
const input = ref('')
</script>

<template>
  <Demo title="ChatMessages · ChatPrompt">
    <UCard class="w-full max-w-2xl">
      <UChatMessages
        :messages="messages"
        status="ready"
        :should-auto-scroll="false"
      />
      <UChatPrompt
        v-model="input"
        placeholder="Ask about a product…"
        class="mt-4"
      >
        <UChatPromptSubmit />
      </UChatPrompt>
    </UCard>
    <UChatPrompt
      v-for="variant in (['outline', 'soft', 'subtle'] as const)"
      :key="variant"
      v-model="input"
      :variant="variant"
      :placeholder="variant"
      class="w-full max-w-sm"
    >
      <UChatPromptSubmit />
    </UChatPrompt>
  </Demo>
</template>
