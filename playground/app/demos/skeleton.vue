<template>
  <div class="space-y-6">
    <Row>
      <div class="flex items-center gap-3">
        <USkeleton class="size-10 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-3 w-48" />
          <USkeleton class="h-3 w-32" />
        </div>
      </div>
      <div class="grid w-64 gap-2">
        <USkeleton class="h-28 w-full rounded-card" />
        <USkeleton class="h-3 w-3/4" />
        <USkeleton class="h-3 w-1/2" />
      </div>
    </Row>
  </div>
</template>
