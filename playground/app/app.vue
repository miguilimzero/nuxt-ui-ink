<script setup lang="ts">
const route = useRoute()

const repo = 'https://github.com/miguilimzero/nuxt-ui-ink'
const groups = [
  { label: 'Elements', to: '/components', exact: true },
  { label: 'Forms', to: '/components/forms' },
  { label: 'Data', to: '/components/data' },
  { label: 'Navigation', to: '/components/navigation' },
  { label: 'Overlays', to: '/components/overlays' },
  { label: 'Page blocks', to: '/components/blocks' },
  { label: 'Dashboard', to: '/components/dashboard' },
  { label: 'Chat', to: '/components/chat' }
]
const links = [
  { label: 'Components', to: '/components', active: route.path.startsWith('/components') },
  { label: 'GitHub', to: repo, target: '_blank' }
]

// The dashboard and the opened overlays fill the window themselves
const bare = computed(() => route.path.startsWith('/open/') || route.path === '/components/dashboard')
const gallery = computed(() => route.path.startsWith('/components'))

useSeoMeta({
  titleTemplate: title => title ? `${title} · Ink for Nuxt UI` : 'Ink, a theme for Nuxt UI',
  description: 'A monochrome theme for Nuxt UI 4, as a Nuxt layer. Light and dark.'
})
</script>

<template>
  <UApp>
    <NuxtPage v-if="bare" />
    <template v-else>
      <UHeader to="/">
        <template #title>
          <InkLogo />
        </template>
        <UNavigationMenu :items="links" />
        <template #right>
          <UColorModeButton />
          <UButton
            :to="repo"
            target="_blank"
            color="neutral"
            variant="ghost"
            icon="i-simple-icons-github"
            aria-label="GitHub"
          />
        </template>
        <template #body>
          <UNavigationMenu
            :items="[...links, ...groups]"
            orientation="vertical"
          />
        </template>
      </UHeader>

      <UMain>
        <UContainer
          v-if="gallery"
          class="py-6"
        >
          <UNavigationMenu
            :items="groups"
            class="-mx-2 mb-8 overflow-x-auto scrollbar-none"
          />
          <div class="space-y-10">
            <NuxtPage />
          </div>
        </UContainer>
        <NuxtPage v-else />
      </UMain>

      <UFooter>
        <template #left>
          <p class="text-sm text-muted">
            MIT licensed.
          </p>
        </template>
        <template #right>
          <UButton
            :to="repo"
            target="_blank"
            color="neutral"
            variant="link"
            label="Source on GitHub"
          />
        </template>
      </UFooter>
    </template>
  </UApp>
</template>
