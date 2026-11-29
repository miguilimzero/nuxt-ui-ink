<script setup lang="ts">
const messages = [
  { id: '1', role: 'user' as const, parts: [{ type: 'text' as const, text: 'Which mini PC is best under $500?' }] },
  { id: '2', role: 'assistant' as const, parts: [{ type: 'text' as const, text: 'The K8 Plus at $469: a Ryzen 7 8845HS with 16 GB of memory.' }] }
]
const input = ref('')
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard :ui="{ body: 'p-0 sm:p-0' }" class="h-96 w-full max-w-xl">
        <UChatPalette>
          <UChatMessages :messages="messages" status="ready" :should-auto-scroll="false" />
          <template #prompt>
            <UChatPrompt v-model="input" placeholder="Ask about a product…" variant="naked">
              <UChatPromptSubmit />
            </UChatPrompt>
          </template>
        </UChatPalette>
      </UCard>
    </Row>
  </div>
</template>
