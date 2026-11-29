<script setup lang="ts">
useSeoMeta({ title: 'Icons' })

// The icons Nuxt UI renders on its own (a select's chevron, a modal's close button…), as the theme maps them
const appConfig = useAppConfig()
const builtIn = computed(() => Object.entries(appConfig.ui.icons as Record<string, string>).sort(([a], [b]) => a.localeCompare(b)))

const examples = ['home-2', 'settings', 'user', 'letter', 'bell', 'trash-bin-trash', 'folder', 'calendar', 'lock', 'download', 'gallery', 'chart-2', 'card', 'heart', 'star', 'tag', 'cpu', 'monitor', 'book', 'palette', 'layers', 'box', 'clock-circle', 'inbox']

const copied = ref('')
async function copy(name: string) {
  await navigator.clipboard.writeText(name)
  copied.value = name
  setTimeout(() => {
    copied.value = ''
  }, 1200)
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-semibold text-highlighted">
      Icons
    </h1>
    <p class="mt-2 max-w-xl text-muted">
      Solar. Filled for things; the line style for arrows, chevrons and search. Click one to copy its name.
    </p>

    <section class="mt-10">
      <h2 class="font-medium text-highlighted">
        Built in
      </h2>
      <p class="mt-1 text-sm text-muted">
        What Nuxt UI renders itself. Remap any under <code class="font-mono text-default">ui.icons</code> in your app.config.
      </p>
      <div class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
        <button
          v-for="[key, name] in builtIn"
          :key="key"
          type="button"
          class="flex items-center gap-3 rounded-lg bg-default px-3 py-2 text-start shadow-card transition-shadow hover:shadow-card-hover"
          @click="copy(name)"
        >
          <UIcon
            :name="name"
            class="size-5 shrink-0 text-highlighted"
          />
          <span class="min-w-0">
            <span class="block truncate text-sm text-highlighted">{{ copied === name ? 'Copied' : key }}</span>
            <span class="block truncate font-mono text-[11px] text-muted">{{ name.replace('i-solar-', '') }}</span>
          </span>
        </button>
      </div>
    </section>

    <section class="mt-10">
      <h2 class="font-medium text-highlighted">
        In your own components
      </h2>
      <p class="mt-1 text-sm text-muted">
        The whole set is installed: 1,596 icons. Use <code class="font-mono text-default">i-solar-…-bold</code>, or <code class="font-mono text-default">-linear</code>.
      </p>
      <div class="mt-4 grid gap-4 lg:grid-cols-2">
        <UCard
          v-for="style in (['bold', 'linear'] as const)"
          :key="style"
        >
          <p class="mb-3 font-mono text-xs text-muted">
            i-solar-…-{{ style }}
          </p>
          <div class="flex flex-wrap gap-1">
            <UTooltip
              v-for="name in examples"
              :key="name"
              :text="`i-solar-${name}-${style}`"
            >
              <button
                type="button"
                class="grid size-9 place-items-center rounded-md text-highlighted hover:bg-elevated"
                :aria-label="`Copy i-solar-${name}-${style}`"
                @click="copy(`i-solar-${name}-${style}`)"
              >
                <UIcon
                  :name="`i-solar-${name}-${style}`"
                  class="size-5"
                />
              </button>
            </UTooltip>
          </div>
        </UCard>
      </div>
      <CodeBlock
        label="A button with an icon"
        code="<UButton icon=&quot;i-solar-download-bold&quot; label=&quot;Download&quot; />"
        class="mt-4"
      />
      <p class="mt-4 text-sm text-muted">
        Solar is by 480 Design, CC BY 4.0: credit them in a product that ships these icons.
        <ULink
          to="https://icon-sets.iconify.design/solar/"
          target="_blank"
          class="text-highlighted underline underline-offset-4"
        >Browse the whole set</ULink>.
      </p>
    </section>
  </div>
</template>
