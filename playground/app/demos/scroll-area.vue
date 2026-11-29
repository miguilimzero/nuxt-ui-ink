<template>
  <div class="space-y-6">
    <Row>
      <UScrollArea class="h-48 w-64 rounded-card bg-default shadow-card">
        <p v-for="index in 14" :key="index" class="border-b border-stroke px-3 py-2 text-sm">
          Row {{ index }}
        </p>
      </UScrollArea>
    </Row>
  </div>
</template>
