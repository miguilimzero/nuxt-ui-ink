// The playground, which is also the showcase site. `pnpm deploy` builds it for Cloudflare Workers.
export default defineNuxtConfig({
  extends: ['..'],
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-01-01',
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
      wrangler: {
        name: 'nuxt-ui-ink',
        observability: { enabled: true }
      }
    }
  },
  icon: {
    // Every icon the pages name, so none is fetched while browsing
    clientBundle: { scan: true }
  }
})
