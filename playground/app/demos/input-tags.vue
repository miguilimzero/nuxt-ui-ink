<script setup lang="ts">
const tags = ref(['design', 'billing'])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UInputTags v-model="tags" placeholder="Add a tag" class="w-72" />
      <UInputTags v-model="tags" variant="soft" class="w-72" />
    </Row>
  </div>
</template>
