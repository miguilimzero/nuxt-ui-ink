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
      <UContextMenu :items="items">
        <div class="grid h-32 w-96 max-w-full place-items-center rounded-card border border-dashed border-accented text-sm text-muted">
          Right-click here
        </div>
      </UContextMenu>
    </Row>
  </div>
</template>
