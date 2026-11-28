<script setup lang="ts">
// One overlay per address, already open, so its look can be seen (and captured) without a click
const overlay = String(useRoute().params.name)
const is = (wanted: string) => overlay === wanted
const toast = useToast()
const items = [
  [{ label: 'Signed in as', type: 'label' as const }, { label: 'Profile', icon: 'i-hugeicons-user', kbds: ['meta', 'P'] }, { label: 'Settings', icon: 'i-hugeicons-settings-01' }],
  [{ label: 'Team', icon: 'i-hugeicons-user-group', children: [{ label: 'Invite' }, { label: 'Members' }] }, { label: 'Show sidebar', type: 'checkbox' as const, checked: true }],
  [{ label: 'Sign out', icon: 'i-hugeicons-logout-01', color: 'error' as const }]
]
const drawer = ref(false)
onMounted(() => {
  drawer.value = overlay === 'drawer'
})
const fruits = ['Apple', 'Banana', 'Cherry', 'Grape']
const groups = [
  { id: 'pages', label: 'Pages', items: [{ label: 'Mini PCs', icon: 'i-hugeicons-computer', kbds: ['G', 'M'] }, { label: 'NAS', icon: 'i-hugeicons-hard-drive' }, { label: 'Guides', icon: 'i-hugeicons-book-open-01', description: 'Buying advice' }] },
  { id: 'actions', label: 'Actions', items: [{ label: 'Toggle theme', icon: 'i-hugeicons-moon-02' }, { label: 'Contact', icon: 'i-hugeicons-mail-01' }] }
]
const menu = [
  { label: 'Mini PCs', value: 'minis', icon: 'i-hugeicons-computer', children: [{ label: 'By price', description: 'Cheapest first', icon: 'i-hugeicons-dollar-01' }, { label: 'By processor', description: 'Fastest first', icon: 'i-hugeicons-cpu' }, { label: 'By brand', description: 'Every maker we follow', icon: 'i-hugeicons-tag-01' }] },
  { label: 'NAS', icon: 'i-hugeicons-hard-drive' }
]
onMounted(() => {
  if (overlay === 'toast') {
    toast.add({ title: 'Saved', description: 'Your changes are stored.', icon: 'i-hugeicons-checkmark-circle-02', color: 'success', duration: 0 })
    toast.add({ title: 'Price alert', description: 'SER8 dropped to $529.', duration: 0, actions: [{ label: 'View', color: 'neutral', variant: 'outline' }] })
    toast.add({ title: 'Could not save', description: 'The server did not answer.', icon: 'i-hugeicons-cancel-circle', color: 'error', duration: 0 })
  }
})
</script>

<template>
  <div class="min-h-screen p-10">
    <UCard class="mb-6 max-w-xl">
      <p class="text-sm text-muted">
        The page behind the overlay: a card, some text and a <UButton
          size="xs"
          label="button"
        />.
      </p>
    </UCard>

    <UModal
      v-if="is('modal')"
      default-open
      title="Delete the list?"
      description="This cannot be undone."
    >
      <template #body>
        <p class="text-sm text-muted">
          The 12 products saved in it will be removed from your account.
        </p>
      </template>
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
      v-if="is('slideover')"
      default-open
      title="Filters"
      description="Narrow the list."
    >
      <template #body>
        <div class="space-y-4">
          <UFormField label="Brand">
            <UInput
              placeholder="Any"
              class="w-full"
            />
          </UFormField>
          <USwitch label="In stock only" />
        </div>
      </template>
      <template #footer>
        <UButton label="Apply" />
      </template>
    </USlideover>

    <UDrawer
      v-if="is('drawer')"
      v-model:open="drawer"
      title="Share"
      description="Send this page to someone."
    >
      <template #body>
        <UInput
          model-value="https://example.com/ser8"
          class="w-full"
        />
      </template>
      <template #footer>
        <UButton
          label="Copy link"
          block
        />
      </template>
    </UDrawer>

    <UDropdownMenu
      v-if="is('dropdown')"
      default-open
      :items="items"
      :content="{ align: 'start' }"
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Account"
        trailing-icon="i-hugeicons-arrow-down-01"
      />
    </UDropdownMenu>

    <UPopover
      v-if="is('popover')"
      default-open
      arrow
      :content="{ align: 'start' }"
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Popover"
      />
      <template #content>
        <div class="w-64 space-y-3 p-4">
          <p class="text-sm font-medium text-highlighted">
            Price alert
          </p>
          <UInput
            placeholder="$500"
            class="w-full"
          />
          <UButton
            size="sm"
            label="Set"
          />
        </div>
      </template>
    </UPopover>

    <div
      v-if="is('select')"
      class="flex gap-64"
    >
      <USelectMenu
        default-open
        model-value="Banana"
        :items="fruits"
        class="w-52"
      />
      <UInputMenu
        default-open
        model-value="Cherry"
        :items="fruits"
        class="w-52"
      />
    </div>

    <UCard
      v-if="is('command')"
      :ui="{ body: 'p-0 sm:p-0' }"
      class="max-w-xl"
    >
      <UCommandPalette
        :groups="groups"
        placeholder="Search…"
        class="h-80"
      />
    </UCard>

    <div
      v-if="is('tooltip')"
      class="flex gap-40 pt-10"
    >
      <UTooltip
        default-open
        text="Copy the link"
        :kbds="['meta', 'C']"
      >
        <UButton
          color="neutral"
          variant="outline"
          label="With keys"
        />
      </UTooltip>
      <UTooltip
        default-open
        arrow
        text="A plain hint"
      >
        <UButton
          color="neutral"
          variant="outline"
          label="Plain"
        />
      </UTooltip>
    </div>

    <UContextMenu
      v-if="is('context')"
      :items="items"
    >
      <div
        id="context-target"
        class="grid h-40 w-96 place-items-center rounded-lg border border-dashed border-accented text-sm text-muted"
      >
        Right-click here
      </div>
    </UContextMenu>

    <UNavigationMenu
      v-if="is('navigation')"
      :items="menu"
      model-value="minis"
      arrow
    />
  </div>
</template>
