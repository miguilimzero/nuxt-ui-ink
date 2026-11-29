<script setup lang="ts">
const page = ref(3)
</script>

<template>
  <div class="space-y-6">
    <Row label="Default">
      <UPagination v-model:page="page" :total="120" />
    </Row>
    <Row label="Quiet: ghost, with a soft active page">
      <UPagination v-model:page="page" :total="120" variant="ghost" active-color="neutral" active-variant="soft" />
    </Row>
    <Row label="Small">
      <UPagination v-model:page="page" :total="120" size="xs" :sibling-count="0" />
    </Row>
  </div>
</template>
