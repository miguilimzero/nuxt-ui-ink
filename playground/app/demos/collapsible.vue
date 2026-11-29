<template>
  <div class="space-y-6">
    <Row>
      <UCollapsible default-open class="w-72">
        <UButton color="neutral" variant="outline" label="Details" trailing-icon="i-solar-alt-arrow-down-linear" block />
        <template #content>
          <p class="p-3 text-sm text-muted">
            Collapsed content appears under its trigger.
          </p>
        </template>
      </UCollapsible>
    </Row>
  </div>
</template>
