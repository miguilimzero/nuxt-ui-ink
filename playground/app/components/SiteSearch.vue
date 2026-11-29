<script setup lang="ts">
const open = defineModel<boolean>('open', { default: false })

const groups = [
  { id: 'docs', label: 'Docs', items: GUIDES },
  ...CATALOG.map(group => ({
    id: group.label,
    label: group.label,
    items: group.items.map(item => ({ label: item.name, to: `/components/${item.slug}` }))
  }))
]

defineShortcuts({
  meta_k: () => {
    open.value = !open.value
  }
})

// Picking a result goes there; the palette closes behind it
const route = useRoute()
watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <UModal
    v-model:open="open"
    title="Search"
    description="Find a page or a component"
    :ui="{ content: 'sm:max-w-xl' }"
  >
    <template #content>
      <UCommandPalette
        :groups="groups"
        placeholder="Search…"
        close
        class="h-96"
        @update:open="open = $event"
      />
    </template>
  </UModal>
</template>
