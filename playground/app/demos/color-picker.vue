<script setup lang="ts">
const color = ref('#1d93d2')
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UColorPicker v-model="color" />
      <UPopover>
        <UButton color="neutral" variant="outline" :label="color">
          <template #leading>
            <span class="size-3.5 rounded-sm" :style="{ backgroundColor: color }" />
          </template>
        </UButton>
        <template #content>
          <UColorPicker v-model="color" class="p-2" />
        </template>
      </UPopover>
    </Row>
  </div>
</template>
