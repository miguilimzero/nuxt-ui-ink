<script setup lang="ts">
const route = useRoute()

const docs = ['/docs', '/customize', '/tokens', '/icons']
const links = computed(() => [
  { label: 'Docs', to: '/docs', active: docs.includes(route.path) },
  { label: 'Components', to: '/components', active: route.path.startsWith('/components') }
])
const sidebar = useSiteNav()
const searching = ref(false)

// The opened overlays and the comparison's canvas fill the window themselves
const bare = computed(() => route.path.startsWith('/open/') || route.path.startsWith('/frame/'))
// The landing page is the only one without the sidebar
const landing = computed(() => route.path === '/')

// What the visitor picked in the customizer applies to the whole site
const lab = useThemeLab()
const appConfig = useAppConfig()
watch(lab.accent, (accent) => {
  appConfig.ui.colors.secondary = accent
  appConfig.ui.colors.info = accent
}, { immediate: true })
useHead({
  style: [{
    key: 'theme-lab',
    innerHTML: () => [
      lab.radius.value !== 0.25 ? `:root{--ui-radius:${lab.radius.value}rem}` : '',
      PAGES[lab.page.value] ? `:root:not(.dark){--ink-page:${PAGES[lab.page.value]}}` : ''
    ].join('')
  }]
})

// Every page is "<its name> · Ink"; the home page is "Ink · <the headline>"
useSeoMeta({
  titleTemplate: title => title ? `${title} · Ink` : `Ink · ${TAGLINE}`,
  description: DESCRIPTION,
  ogTitle: `Ink · ${TAGLINE}`,
  ogDescription: DESCRIPTION,
  ogSiteName: 'Ink'
})
</script>

<template>
  <UApp>
    <NuxtPage v-if="bare" />
    <template v-else>
      <UHeader
        to="/"
        :ui="{ left: 'lg:flex-none', center: 'lg:flex-1 lg:justify-start lg:ps-6' }"
      >
        <template #title>
          <InkLogo />
          <UBadge
            color="neutral"
            variant="soft"
            size="sm"
            :label="`v${VERSION}`"
            class="ms-1"
          />
        </template>

        <UNavigationMenu :items="links" />

        <template #right>
          <UButton
            color="neutral"
            variant="outline"
            icon="i-solar-magnifier-linear"
            aria-label="Search"
            class="text-muted lg:w-56 lg:justify-start"
            @click="searching = true"
          >
            <span class="hidden lg:inline">Search…</span>
            <span class="ms-auto hidden gap-0.5 lg:flex">
              <UKbd value="meta" />
              <UKbd value="K" />
            </span>
          </UButton>
          <UColorModeButton />
          <UButton
            :to="REPO"
            target="_blank"
            color="neutral"
            variant="ghost"
            icon="i-simple-icons-github"
            aria-label="GitHub"
          />
        </template>

        <template #body>
          <UNavigationMenu
            :items="sidebar"
            orientation="vertical"
          />
        </template>
      </UHeader>

      <UMain>
        <NuxtPage v-if="landing" />
        <UContainer
          v-else
          class="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10"
        >
          <aside class="hidden lg:block">
            <div class="sticky top-(--ui-header-height) -ms-2.5 max-h-[calc(100vh-var(--ui-header-height))] overflow-y-auto py-8 pe-2 scrollbar-thin">
              <UNavigationMenu
                :items="sidebar"
                orientation="vertical"
              />
            </div>
          </aside>
          <div class="min-w-0 py-8">
            <NuxtPage />
          </div>
        </UContainer>
      </UMain>

      <SiteFooter />
    </template>
    <SiteSearch v-model:open="searching" />
  </UApp>
</template>
