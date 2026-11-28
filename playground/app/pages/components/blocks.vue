<script setup lang="ts">
const features = [
  { title: 'Read every three hours', description: 'Prices come from each store, on a schedule.', icon: 'i-hugeicons-clock-01' },
  { title: 'Price history', description: 'See what a model cost last month.', icon: 'i-hugeicons-chart-line-data-01' },
  { title: 'No accounts', description: 'Open the page and look.', icon: 'i-hugeicons-user' }
]
const plans = [
  { title: 'Free', description: 'For looking around.', price: '$0', features: ['Every store', 'Price history'], button: { label: 'Start', color: 'neutral' as const, variant: 'outline' as const } },
  { title: 'Plus', description: 'For people who buy often.', price: '$4', billingCycle: '/month', badge: 'Popular', highlight: true, features: ['Everything in Free', 'Price alerts', 'Saved lists'], button: { label: 'Get Plus' } },
  { title: 'Team', description: 'For shops.', price: '$19', billingCycle: '/month', variant: 'subtle' as const, features: ['Everything in Plus', 'Exports'], button: { label: 'Contact', color: 'neutral' as const, variant: 'subtle' as const } }
]
const posts = [
  { title: 'The best mini PCs under $500', description: 'Five models worth their price this month.', date: '2026-11-20', badge: { label: 'Guide' }, image: 'https://picsum.photos/seed/bui1/640/360' },
  { title: 'November price report', description: 'Where prices moved, and by how much.', date: '2026-11-27', badge: { label: 'Report' }, image: 'https://picsum.photos/seed/bui2/640/360' }
]
</script>

<template>
  <UPageHero
    title="A hero for a page"
    description="A headline, a title, a line under it and two links."
    headline="New"
    :links="[{ label: 'Get started' }, { label: 'Components', color: 'neutral', variant: 'outline' }]"
    :ui="{ container: 'py-12 sm:py-16 lg:py-16' }"
    class="relative overflow-hidden rounded-xl"
  >
    <template #top>
      <div class="hero-glow absolute inset-0" />
      <div class="dot-grid absolute inset-0" />
    </template>
  </UPageHero>

  <UPageHeader
    title="Page header"
    description="A title, a line under it and links."
    headline="Docs"
    :links="[{ label: 'Edit', color: 'neutral', variant: 'outline', icon: 'i-hugeicons-pencil-edit-01' }]"
  />

  <Demo title="PageCard">
    <UPageCard
      v-for="variant in (['outline', 'soft', 'subtle', 'ghost', 'solid'] as const)"
      :key="variant"
      :variant="variant"
      icon="i-hugeicons-cpu"
      :title="variant"
      description="A card that links somewhere."
      to="/components/blocks"
      class="w-56"
    />
  </Demo>

  <Demo title="PageFeature · PageGrid · PageList">
    <UPageGrid class="w-full">
      <UPageFeature
        v-for="feature in features"
        :key="feature.title"
        v-bind="feature"
      />
    </UPageGrid>
  </Demo>

  <Demo title="PageCTA">
    <UPageCTA
      v-for="variant in (['outline', 'subtle', 'solid'] as const)"
      :key="variant"
      :variant="variant"
      title="Ready to look?"
      description="No account needed."
      :links="[{ label: 'Open the list' }]"
      class="w-full max-w-sm"
    />
  </Demo>

  <Demo title="PricingPlans">
    <UPricingPlans class="w-full">
      <UPricingPlan
        v-for="plan in plans"
        :key="plan.title"
        v-bind="plan"
      />
    </UPricingPlans>
  </Demo>

  <Demo title="BlogPosts">
    <UBlogPosts class="w-full max-w-3xl">
      <UBlogPost
        v-for="post in posts"
        :key="post.title"
        v-bind="post"
        to="/components/blocks"
      />
    </UBlogPosts>
    <UBlogPost
      v-bind="posts[0]"
      variant="subtle"
      orientation="horizontal"
      to="/components/blocks"
      class="w-full max-w-3xl"
    />
  </Demo>

  <Demo title="Error">
    <UError
      :error="{ statusCode: 404, statusMessage: 'Page not found', message: 'The page you are looking for does not exist.' }"
      class="min-h-0 w-full py-10"
    />
  </Demo>
</template>
