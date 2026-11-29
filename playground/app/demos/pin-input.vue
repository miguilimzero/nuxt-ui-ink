<script setup lang="ts">
const code = ref(['4', '8', '2'])
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPinInput v-model="code" :length="6" />
      <UPinInput :length="4" mask />
      <UPinInput :length="4" variant="soft" />
    </Row>
  </div>
</template>
