<template>
  <div class="space-y-6">
    <Row>
      <UPopover>
        <UButton color="neutral" variant="outline" label="Open a popover" />
        <template #content>
          <div class="w-64 space-y-3 p-4">
            <p class="text-sm font-medium text-highlighted">
              Price alert
            </p>
            <UInput placeholder="$500" class="w-full" />
            <UButton size="sm" label="Set" />
          </div>
        </template>
      </UPopover>
      <UPopover mode="hover" arrow>
        <UButton color="neutral" variant="outline" label="On hover, with an arrow" />
        <template #content>
          <p class="p-3 text-sm">
            Shown while the pointer is over the button.
          </p>
        </template>
      </UPopover>
    </Row>
  </div>
</template>
