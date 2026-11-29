<template>
  <div class="space-y-6">
    <Row>
      <UDrawer title="Share" description="Send this page to someone.">
        <UButton color="neutral" variant="outline" label="Open a drawer" />
        <template #body>
          <UInput model-value="https://example.com/ser8" class="w-full" />
        </template>
        <template #footer>
          <UButton label="Copy link" block />
        </template>
      </UDrawer>
    </Row>
  </div>
</template>
