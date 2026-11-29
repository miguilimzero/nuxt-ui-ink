<template>
  <div class="space-y-6">
    <Row>
      <UChip text="3" size="3xl">
        <UButton color="neutral" variant="outline" icon="i-solar-bell-bold" aria-label="Notifications" />
      </UChip>
      <UChip color="success">
        <UAvatar alt="Ana Lima" />
      </UChip>
      <UChip color="error" position="bottom-right">
        <UAvatar alt="Bo Chen" />
      </UChip>
      <UChip color="neutral" inset>
        <UButton color="neutral" variant="outline" icon="i-solar-inbox-bold" aria-label="Inbox" />
      </UChip>
    </Row>
  </div>
</template>
