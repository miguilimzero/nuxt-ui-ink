<template>
  <div class="space-y-6">
    <Row>
      <div class="w-full overflow-hidden rounded-card shadow-card">
        <UHeader title="Acme" :toggle="false" class="static">
          <UNavigationMenu :items="[{ label: 'Docs', active: true }, { label: 'Pricing' }, { label: 'Blog' }]" />
          <template #right>
            <UButton color="neutral" variant="ghost" label="Sign in" />
            <UButton label="Sign up" />
          </template>
        </UHeader>
        <div class="h-24 bg-default" />
      </div>
    </Row>
  </div>
</template>
