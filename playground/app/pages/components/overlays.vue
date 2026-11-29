<script setup lang="ts">
const toast = useToast()
const items = [
  [{ label: 'Profile', icon: 'i-solar-user-bold', kbds: ['meta', 'P'] }, { label: 'Settings', icon: 'i-solar-settings-bold' }],
  [{ label: 'Team', icon: 'i-solar-users-group-rounded-bold', children: [{ label: 'Invite' }, { label: 'Members' }] }],
  [{ label: 'Sign out', icon: 'i-solar-logout-2-bold', color: 'error' as const }]
]
const opened = ['modal', 'slideover', 'drawer', 'dropdown', 'popover', 'select', 'toast', 'command', 'tooltip', 'context', 'navigation']
function notify() {
  toast.add({ title: 'Saved', description: 'Your changes are stored.', icon: 'i-solar-check-circle-bold', color: 'success' })
}
</script>

<template>
  <Demo title="Triggers (each also has an opened page, below)">
    <UModal
      title="Delete the list?"
      description="This cannot be undone."
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Modal"
      />
      <template #footer>
        <UButton
          color="neutral"
          variant="outline"
          label="Cancel"
        />
        <UButton
          color="error"
          label="Delete"
        />
      </template>
    </UModal>
    <USlideover
      title="Filters"
      description="Narrow the list."
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Slideover"
      />
    </USlideover>
    <UDrawer
      title="Share"
      description="Send this page to someone."
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Drawer"
      />
    </UDrawer>
    <UDropdownMenu :items="items">
      <UButton
        color="neutral"
        variant="outline"
        label="Dropdown"
        trailing-icon="i-solar-alt-arrow-down-linear"
      />
    </UDropdownMenu>
    <UPopover>
      <UButton
        color="neutral"
        variant="outline"
        label="Popover"
      />
      <template #content>
        <p class="p-4 text-sm">
          A popover holds a little content.
        </p>
      </template>
    </UPopover>
    <UTooltip
      text="Copy the link"
      :kbds="['meta', 'C']"
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Tooltip"
      />
    </UTooltip>
    <UContextMenu :items="items">
      <div class="grid h-9 place-items-center rounded-md border border-dashed border-accented px-4 text-sm text-muted">
        Right-click here
      </div>
    </UContextMenu>
    <UButton
      label="Toast"
      @click="notify"
    />
  </Demo>

  <Demo title="Opened">
    <UButton
      v-for="name in opened"
      :key="name"
      :to="`/open/${name}`"
      color="neutral"
      variant="soft"
      :label="name"
    />
  </Demo>
</template>
