<script setup lang="ts">
const stars = ref(3)
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UInputRating v-model="stars" />
      <UInputRating v-model="stars" color="warning" />
      <UInputRating :model-value="4" readonly size="sm" />
    </Row>
  </div>
</template>
