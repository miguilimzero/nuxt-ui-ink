<script setup lang="ts">
const tiers = [
  { id: 'free', title: 'Free', description: 'For looking around.', price: '$0', button: { label: 'Start', color: 'neutral' as const, variant: 'outline' as const } },
  { id: 'plus', title: 'Plus', description: 'For people who buy often.', price: '$4', billingCycle: '/month', badge: 'Popular', highlight: true, button: { label: 'Get Plus' } },
  { id: 'team', title: 'Team', description: 'For shops.', price: '$19', billingCycle: '/month', button: { label: 'Contact', color: 'neutral' as const, variant: 'outline' as const } }
]
const sections = [
  { title: 'Prices', features: [{ title: 'Stores', tiers: { free: 'All', plus: 'All', team: 'All' } }, { title: 'Price history', tiers: { free: '30 days', plus: '1 year', team: 'Everything' } }] },
  { title: 'Extras', features: [{ title: 'Alerts', tiers: { free: false, plus: true, team: true } }, { title: 'Exports', tiers: { free: false, plus: false, team: true } }] }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UPricingTable :tiers="tiers" :sections="sections" class="w-full" />
    </Row>
  </div>
</template>
