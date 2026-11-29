<template>
  <div class="space-y-6">
    <Row>
      <UTooltip text="Copy the link" :kbds="['meta', 'C']">
        <UButton color="neutral" variant="outline" label="With keys" />
      </UTooltip>
      <UTooltip text="A plain hint" arrow>
        <UButton color="neutral" variant="outline" label="With an arrow" />
      </UTooltip>
      <UTooltip text="Attach a file">
        <UButton color="neutral" variant="ghost" icon="i-solar-paperclip-bold" aria-label="Attach a file" />
      </UTooltip>
    </Row>
  </div>
</template>
