<template>
  <div class="space-y-6">
    <Row>
      <ULink to="/docs" class="text-sm">
        A link
      </ULink>
      <ULink to="/components/link" class="text-sm">
        The page you are on
      </ULink>
      <ULink to="https://ui.nuxt.com" target="_blank" class="text-sm underline underline-offset-4">
        An outside link
      </ULink>
      <ULink disabled class="text-sm">
        Disabled
      </ULink>
    </Row>
  </div>
</template>
