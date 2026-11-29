<script setup lang="ts">
const items = [
  [{ label: 'Signed in as', type: 'label' as const }, { label: 'Profile', icon: 'i-solar-user-bold', kbds: ['meta', 'P'] }, { label: 'Settings', icon: 'i-solar-settings-bold' }],
  [{ label: 'Team', icon: 'i-solar-users-group-rounded-bold', children: [{ label: 'Invite' }, { label: 'Members' }] }, { label: 'Show sidebar', type: 'checkbox' as const, checked: true }],
  [{ label: 'Sign out', icon: 'i-solar-logout-2-bold', color: 'error' as const }]
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UDropdownMenu :items="items">
        <UButton color="neutral" variant="outline" label="Account" trailing-icon="i-solar-alt-arrow-down-linear" />
      </UDropdownMenu>
      <UDropdownMenu :items="items" size="sm">
        <UButton color="neutral" variant="ghost" icon="i-solar-menu-dots-bold" aria-label="More" />
      </UDropdownMenu>
    </Row>
  </div>
</template>
