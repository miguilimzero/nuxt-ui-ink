<script setup lang="ts">
const plans = [
  { title: 'Free', description: 'For looking around.', price: '$0', features: ['Every store', 'Price history'], button: { label: 'Start', color: 'neutral' as const, variant: 'outline' as const } },
  { title: 'Plus', description: 'For people who buy often.', price: '$4', billingCycle: '/month', badge: 'Popular', highlight: true, features: ['Everything in Free', 'Price alerts', 'Saved lists'], button: { label: 'Get Plus' } },
  { title: 'Team', description: 'For shops.', price: '$19', billingCycle: '/month', variant: 'subtle' as const, features: ['Everything in Plus', 'Exports'], button: { label: 'Contact', color: 'neutral' as const, variant: 'subtle' as const } }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPricingPlans class="w-full">
        <UPricingPlan v-for="plan in plans" :key="plan.title" v-bind="plan" />
      </UPricingPlans>
    </Row>
  </div>
</template>
