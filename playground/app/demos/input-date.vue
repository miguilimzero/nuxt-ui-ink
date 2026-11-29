<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

const date = shallowRef(new CalendarDate(2026, 11, 28))
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UInputDate v-model="date" />
      <UInputDate v-model="date" variant="soft" />
      <UInputDate v-model="date" icon="i-solar-calendar-bold" />
    </Row>
  </div>
</template>
