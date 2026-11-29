<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'solid'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard v-for="variant in variants" :key="variant" :variant="variant" class="w-64">
        <template #header>
          <p class="font-medium">
            {{ variant }}
          </p>
        </template>
        <p class="text-sm text-muted">
          A card holds one subject: a heading, a few lines and an action.
        </p>
        <template #footer>
          <UButton size="sm" label="Open" />
        </template>
      </UCard>
    </Row>
  </div>
</template>
