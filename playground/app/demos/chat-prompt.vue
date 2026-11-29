<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle'] as const
const input = ref('')
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UChatPrompt v-for="variant in variants" :key="variant" v-model="input" :variant="variant" :placeholder="variant" class="w-full max-w-md">
        <UChatPromptSubmit />
      </UChatPrompt>
    </Row>
  </div>
</template>
