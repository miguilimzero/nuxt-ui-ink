<script setup lang="ts">
useSeoMeta({ title: 'Install' })

const install = 'npm install nuxt-ui-ink'
const config = `export default defineNuxtConfig({
  extends: ['nuxt-ui-ink'],
  css: ['~/assets/css/main.css']
})`
const styles = `@import "tailwindcss";
@import "@nuxt/ui";
@import "nuxt-ui-ink/theme.css";`
const variables = `:root {
  --ui-radius: 0.375rem;
  --ink-page: #fafafa;
}

.dark {
  --ink-page: #000;
}`
const overrides = `export default defineAppConfig({
  ui: {
    colors: { secondary: 'violet', info: 'violet' },
    card: { slots: { body: 'p-6' } }
  }
})`

const sections = [
  { id: 'install', label: 'Install' },
  { id: 'what-changes', label: 'What changes' },
  { id: 'customizing', label: 'Customizing' },
  { id: 'good-to-know', label: 'Good to know' }
]
</script>

<template>
  <div class="xl:grid xl:grid-cols-[minmax(0,1fr)_11rem] xl:gap-10">
    <div class="max-w-2xl">
      <h1 class="text-3xl font-semibold text-highlighted">
        Install
      </h1>
      <p class="mt-2 text-muted">
        For Nuxt 4. The layer brings Nuxt UI, Inter and the Solar icons with it.
      </p>

      <section
        id="install"
        class="mt-8 scroll-mt-24"
      >
        <div class="mt-4 space-y-4">
          <CodeBlock
            label="Terminal"
            :code="install"
          />
          <CodeBlock
            label="nuxt.config.ts"
            :code="config"
          />
          <CodeBlock
            label="app/assets/css/main.css"
            :code="styles"
          />
        </div>
        <p class="mt-4 text-sm text-muted">
          Import the stylesheet from yours, after Tailwind and Nuxt UI, so Tailwind compiles them together.
        </p>
      </section>

      <section
        id="what-changes"
        class="mt-12 scroll-mt-24"
      >
        <h2 class="text-xl font-semibold text-highlighted">
          What changes
        </h2>
        <ul class="mt-4 space-y-3 text-sm text-default">
          <li><span class="font-medium text-highlighted">Surfaces have no border.</span> A card, a field or a menu is drawn by a half-pixel line and a small shadow.</li>
          <li><span class="font-medium text-highlighted">The primary color is ink.</span> The primary button has a soft gradient and a beveled edge. One blue accent is Nuxt UI's <code class="font-mono">secondary</code> and <code class="font-mono">info</code>.</li>
          <li><span class="font-medium text-highlighted">Controls are smaller.</span> Buttons are 20, 24, 28, 32 and 36px high from <code class="font-mono">xs</code> to <code class="font-mono">xl</code>, four less than Nuxt UI's, with 13px text at <code class="font-mono">md</code>.</li>
          <li><span class="font-medium text-highlighted">Corners are 6 to 14px.</span> Buttons 6, fields 7, menu rows 8, cards 10, menus 12, dialogs 14.</li>
          <li><span class="font-medium text-highlighted">A focused field darkens its edge.</span> Keyboard focus on buttons and toggles is a blue ring.</li>
          <li><span class="font-medium text-highlighted">Icons are Solar.</span> See <ULink
            to="/icons"
            class="underline underline-offset-4"
          >Icons</ULink>.</li>
        </ul>
      </section>

      <section
        id="customizing"
        class="mt-12 scroll-mt-24"
      >
        <h2 class="text-xl font-semibold text-highlighted">
          Customizing
        </h2>
        <p class="mt-2 text-sm text-muted">
          Colors, shadows and the corner size are CSS variables. Set them after the import. <ULink
            to="/tokens"
            class="text-highlighted underline underline-offset-4"
          >Tokens</ULink> lists them.
        </p>
        <CodeBlock
          label="app/assets/css/main.css"
          :code="variables"
          class="mt-4"
        />
        <p class="mt-4 text-sm text-muted">
          Component overrides are in the layer's app.config. Yours is merged over it.
        </p>
        <CodeBlock
          label="app/app.config.ts"
          :code="overrides"
          class="mt-4"
        />
      </section>

      <section
        id="good-to-know"
        class="mt-12 scroll-mt-24"
      >
        <h2 class="text-xl font-semibold text-highlighted">
          Good to know
        </h2>
        <ul class="mt-4 list-disc space-y-3 ps-5 text-sm text-default">
          <li><code class="font-mono">bg-elevated</code> and <code class="font-mono">bg-accented</code> are translucent (black at 4% and 7% in light mode), so they show on the gray page and on white cards alike. Two stacked get darker, and they do not hide what is behind them. Use <code class="font-mono">bg-(--ink-solid)</code> where that matters.</li>
          <li>The half-pixel lines are sharp on high-density screens and can look softer on a 1x display.</li>
          <li>Fields keep their height (32px at <code class="font-mono">md</code>) and use 13px text on desktop. On phones they stay at 16px, so the browser does not zoom into them.</li>
          <li>A button joined to a field in a <code class="font-mono">UFieldGroup</code> takes the field's height.</li>
          <li>Pagination keeps Nuxt UI's default look. For the quieter one, pass <code class="font-mono">variant="ghost"</code>, <code class="font-mono">active-color="neutral"</code> and <code class="font-mono">active-variant="soft"</code>.</li>
        </ul>
      </section>

    </div>

    <aside class="hidden xl:block">
      <div class="sticky top-24">
        <p class="text-xs font-medium text-muted uppercase tracking-wide">
          On this page
        </p>
        <ul class="mt-3 space-y-2 border-s border-stroke">
          <li
            v-for="section in sections"
            :key="section.id"
          >
            <a
              :href="`#${section.id}`"
              class="-ms-px block border-s border-transparent ps-3 text-sm text-muted hover:border-edge hover:text-highlighted"
            >{{ section.label }}</a>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
