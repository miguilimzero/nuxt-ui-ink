<script setup lang="ts">
const names = ['Minisforum', 'Beelink', 'GEEKOM', 'GMKtec', 'ACEMAGIC', 'UGREEN']
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UMarquee class="w-full max-w-xl">
        <UBadge v-for="name in names" :key="name" color="neutral" variant="outline" size="lg" :label="name" />
      </UMarquee>
      <UMarquee reverse pause-on-hover class="w-full max-w-xl">
        <UBadge v-for="name in names" :key="name" color="neutral" variant="soft" size="lg" :label="name" />
      </UMarquee>
    </Row>
  </div>
</template>
