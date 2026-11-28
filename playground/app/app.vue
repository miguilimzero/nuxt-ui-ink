<script setup lang="ts">
const route = useRoute()

const pages = [
  { label: 'Elements', to: '/' },
  { label: 'Forms', to: '/forms' },
  { label: 'Data', to: '/data' },
  { label: 'Navigation', to: '/navigation' },
  { label: 'Overlays', to: '/overlays' },
  { label: 'Page', to: '/page' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Chat', to: '/chat' }
]
const bare = computed(() => route.path.startsWith('/open/') || route.path === '/dashboard')
</script>

<template>
  <UApp>
    <NuxtPage v-if="bare" />
    <template v-else>
      <UHeader title="nuxt-ui-ink">
        <UNavigationMenu :items="pages" />
        <template #right>
          <UColorModeButton />
        </template>
      </UHeader>
      <UMain>
        <UContainer class="py-8 space-y-10">
          <NuxtPage />
        </UContainer>
      </UMain>
    </template>
  </UApp>
</template>
