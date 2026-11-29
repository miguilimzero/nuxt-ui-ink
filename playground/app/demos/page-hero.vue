<template>
  <div class="space-y-6">
    <Row>
      <UPageHero title="A hero for a page" description="A headline, a title, a line under it and two links." headline="New" :links="[{ label: 'Get started' }, { label: 'Learn more', color: 'neutral', variant: 'outline' }]" :ui="{ container: 'py-10 sm:py-12 lg:py-12' }" class="w-full" />
    </Row>
  </div>
</template>
