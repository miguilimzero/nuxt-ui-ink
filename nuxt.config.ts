// The layer: `extends: ['nuxt-ui-ink']` in a project's nuxt.config, plus one line in its stylesheet
// (`@import "nuxt-ui-ink/theme.css";` after the Tailwind and Nuxt UI imports).
export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  $meta: {
    name: 'nuxt-ui-ink'
  },

  // The theme is set in Inter at medium weights; Nuxt UI's font module fetches and self-hosts it
  fonts: {
    families: [
      { name: 'Inter', weights: [400, 500, 600, 700], global: true }
    ]
  }
})
