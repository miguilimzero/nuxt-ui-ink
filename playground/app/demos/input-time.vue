<script setup lang="ts">
import { Time } from '@internationalized/date'

const time = shallowRef(new Time(14, 30))
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UInputTime v-model="time" />
      <UInputTime v-model="time" :hour-cycle="24" />
      <UInputTime v-model="time" variant="soft" />
    </Row>
  </div>
</template>
