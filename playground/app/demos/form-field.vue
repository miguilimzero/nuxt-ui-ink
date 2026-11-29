<script setup lang="ts">
const plan = ref('Team')
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-80">
        <div class="space-y-4">
          <UFormField label="Email" description="We answer within a day." required>
            <UInput placeholder="you@example.com" class="w-full" />
          </UFormField>
          <UFormField label="Name" error="Enter your name.">
            <UInput class="w-full" />
          </UFormField>
          <UFormField label="Plan" hint="Optional" help="You can change it later.">
            <USelect v-model="plan" :items="['Starter', 'Team']" class="w-full" />
          </UFormField>
          <UButton label="Send" block />
        </div>
      </UCard>
    </Row>
  </div>
</template>
