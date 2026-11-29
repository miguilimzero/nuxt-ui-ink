<script setup lang="ts">
const toast = useToast()
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UButton label="Saved" @click="toast.add({ title: 'Saved', description: 'Your changes are stored.', icon: 'i-solar-check-circle-bold', color: 'success' })" />
      <UButton color="neutral" variant="outline" label="With an action" @click="toast.add({ title: 'Price alert', description: 'SER8 dropped to $529.', actions: [{ label: 'View', color: 'neutral', variant: 'outline' }] })" />
      <UButton color="neutral" variant="outline" label="An error" @click="toast.add({ title: 'Could not save', description: 'The server did not answer.', icon: 'i-solar-close-circle-bold', color: 'error' })" />
    </Row>
  </div>
</template>
