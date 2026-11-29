<script setup lang="ts">
const groups = [
  { id: 'go', label: 'Go to', items: [{ label: 'Dashboard', icon: 'i-solar-home-2-bold', kbds: ['G', 'D'] }, { label: 'Orders', icon: 'i-solar-bill-list-bold', kbds: ['G', 'O'] }, { label: 'Settings', icon: 'i-solar-settings-bold', description: 'Account and billing' }] },
  { id: 'do', label: 'Actions', items: [{ label: 'New order', icon: 'i-solar-add-bold' }, { label: 'Invite a member', icon: 'i-solar-user-plus-bold' }] }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard :ui="{ body: 'p-0 sm:p-0' }" class="w-full max-w-xl">
        <UCommandPalette :groups="groups" placeholder="Type a command…" :autofocus="false" class="h-80" />
      </UCard>
    </Row>
  </div>
</template>
