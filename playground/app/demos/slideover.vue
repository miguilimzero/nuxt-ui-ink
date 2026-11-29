<template>
  <div class="space-y-6">
    <Row>
      <USlideover title="Filters" description="Narrow the list.">
        <UButton color="neutral" variant="outline" label="From the right" />
        <template #body>
          <div class="space-y-4">
            <UFormField label="Brand">
              <UInput placeholder="Any" class="w-full" />
            </UFormField>
            <USwitch label="In stock only" />
          </div>
        </template>
        <template #footer>
          <UButton label="Apply" />
        </template>
      </USlideover>
      <USlideover title="Navigation" side="left">
        <UButton color="neutral" variant="outline" label="From the left" />
      </USlideover>
    </Row>
  </div>
</template>
