<script setup lang="ts">
const items = ['One', 'Two', 'Three', 'Four']
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCarousel v-slot="{ item }" :items="items" arrows dots class="mx-10 mb-8 w-72">
        <div class="grid h-32 place-items-center rounded-card bg-default text-muted shadow-card">
          {{ item }}
        </div>
      </UCarousel>
    </Row>
  </div>
</template>
