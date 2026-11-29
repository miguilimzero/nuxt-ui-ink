<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

const date = shallowRef(new CalendarDate(2026, 11, 28))
const range = shallowRef({ start: new CalendarDate(2026, 11, 10), end: new CalendarDate(2026, 11, 16) })
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard>
        <UCalendar v-model="date" />
      </UCard>
      <UCard>
        <UCalendar v-model="range" range color="secondary" />
      </UCard>
    </Row>
  </div>
</template>
