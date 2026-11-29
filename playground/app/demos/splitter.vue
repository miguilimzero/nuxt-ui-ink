<template>
  <div class="space-y-6">
    <Row>
      <div class="h-48 w-full max-w-2xl overflow-hidden rounded-card bg-default shadow-card">
        <USplitter :items="[{ id: 'a', defaultSize: 35, minSize: 20 }, { id: 'b' }]" class="h-full">
        <template #panel-0>
          <div class="grid flex-1 place-items-center text-sm text-muted">
            List
          </div>
        </template>
        <template #panel-1>
          <div class="grid flex-1 place-items-center text-sm text-muted">
            Detail
          </div>
        </template>
        </USplitter>
      </div>
    </Row>
  </div>
</template>
