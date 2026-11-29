<template>
  <div class="space-y-6">
    <Row>
      <UModal title="Delete the list?" description="This cannot be undone.">
        <UButton color="neutral" variant="outline" label="Open a modal" />
        <template #body>
          <p class="text-sm text-muted">
            The 12 products saved in it will be removed from your account.
          </p>
        </template>
        <template #footer>
          <UButton color="neutral" variant="outline" label="Cancel" />
          <UButton color="error" label="Delete" />
        </template>
      </UModal>
      <UModal title="Fullscreen" fullscreen>
        <UButton color="neutral" variant="outline" label="Fullscreen" />
        <template #body>
          <p class="text-sm text-muted">
            A modal that takes the whole window.
          </p>
        </template>
      </UModal>
    </Row>
  </div>
</template>
