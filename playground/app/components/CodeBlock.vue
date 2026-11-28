<script setup lang="ts">
const props = defineProps<{ code: string, label?: string }>()

const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <div class="overflow-hidden rounded-card bg-default shadow-card">
    <div class="flex items-center justify-between border-b border-stroke py-1.5 ps-4 pe-1.5">
      <span class="font-mono text-xs text-muted">{{ label }}</span>
      <UButton
        color="neutral"
        variant="ghost"
        size="xs"
        :icon="copied ? 'i-hugeicons-tick-02' : 'i-hugeicons-copy-01'"
        :label="copied ? 'Copied' : 'Copy'"
        @click="copy"
      />
    </div>
    <pre class="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-default"><code>{{ code }}</code></pre>
  </div>
</template>
