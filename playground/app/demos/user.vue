<template>
  <div class="space-y-6">
    <Row>
      <UUser name="Ana Lima" description="Designer" :avatar="{ alt: 'Ana Lima' }" />
      <UUser name="Bo Chen" description="bo@acme.com" :avatar="{ alt: 'Bo Chen' }" size="lg" />
      <UUser name="Cy Diaz" description="Engineer" :avatar="{ alt: 'Cy Diaz' }" orientation="vertical" />
    </Row>
  </div>
</template>
