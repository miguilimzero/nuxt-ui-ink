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
const links = computed(() => [
  { label: 'Components', to: '/components', active: route.path.startsWith('/components') },
  { label: 'Tokens', to: '/tokens' },
  { label: 'Customize', to: '/#customize', active: false },
  { label: 'GitHub', to: repo, target: '_blank' }
])

// The dashboard, the opened overlays and the comparison's canvas fill the window themselves
const bare = computed(() => route.path.startsWith('/open/') || route.path.startsWith('/frame/') || route.path === '/components/dashboard')
const gallery = computed(() => route.path.startsWith('/components'))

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

// The demos of the page being read, for the sidebar
const sections = ref<{ id: string, title: string }[]>([])
function readSections() {
  sections.value = [...document.querySelectorAll<HTMLElement>('[data-demo]')].map(element => ({ id: element.id, title: element.dataset.title ?? '' }))
}
onMounted(readSections)
watch(() => route.path, () => nextTick(readSections), { flush: 'post' })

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
          class="py-8 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10"
        >
          <aside class="hidden lg:block">
            <div class="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto scrollbar-none">
              <p class="mb-2 px-2.5 text-xs font-medium text-muted uppercase tracking-wide">
                Components
              </p>
              <UNavigationMenu
                :items="groups"
                orientation="vertical"
              />
              <template v-if="sections.length">
                <p class="mt-6 mb-2 px-2.5 text-xs font-medium text-muted uppercase tracking-wide">
                  On this page
                </p>
                <ul class="space-y-0.5">
                  <li
                    v-for="section in sections"
                    :key="section.id"
                  >
                    <a
                      :href="`#${section.id}`"
                      class="block truncate rounded-md px-2.5 py-1 text-sm text-muted hover:text-highlighted"
                    >{{ section.title }}</a>
                  </li>
                </ul>
              </template>
            </div>
          </aside>
          <div>
            <UNavigationMenu
              :items="groups"
              class="-mx-2 mb-6 overflow-x-auto scrollbar-none lg:hidden"
            />
            <div class="space-y-10">
              <NuxtPage />
            </div>
          </div>
        </UContainer>
        <NuxtPage v-else />
      </UMain>

      <UFooter>
        <template #left>
          <p class="text-sm text-muted">
            MIT licensed. Icons: Solar by 480 Design, CC BY 4.0.
          </p>
        </template>
        <template #right>
          <UButton
            to="https://www.npmjs.com/package/nuxt-ui-ink"
            target="_blank"
            color="neutral"
            variant="link"
            label="npm"
          />
          <UButton
            :to="repo"
            target="_blank"
            color="neutral"
            variant="link"
            label="GitHub"
          />
        </template>
      </UFooter>
    </template>
  </UApp>
</template>
