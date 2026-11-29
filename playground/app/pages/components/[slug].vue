<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const index = computed(() => COMPONENTS.findIndex(item => item.slug === slug.value))
const item = computed(() => COMPONENTS[index.value])
if (!item.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
const previous = computed(() => COMPONENTS[index.value - 1])
const next = computed(() => COMPONENTS[index.value + 1])

// Each demo is a file in app/demos, loaded when its page is opened
const demos = import.meta.glob('~/demos/*.vue')
const Demo = computed(() => defineAsyncComponent(demos[`/demos/${slug.value}.vue`] as () => Promise<Component>))

const docs = computed(() => `https://ui.nuxt.com/docs/components/${slug.value}`)

useSeoMeta({ title: () => item.value?.name })
</script>

<template>
  <article v-if="item">
    <UBreadcrumb :items="[{ label: 'Components', to: '/components' }, { label: item.group }, { label: item.name }]" />
    <div class="mt-4 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 class="text-3xl font-semibold text-highlighted">
          {{ item.name }}
        </h1>
        <p
          v-if="item.note"
          class="mt-2 max-w-2xl text-muted"
        >
          {{ item.note }}
        </p>
      </div>
      <UButton
        :to="docs"
        target="_blank"
        color="neutral"
        variant="outline"
        label="Nuxt UI docs"
        trailing-icon="i-solar-arrow-right-up-linear"
      />
    </div>

    <div class="mt-8 rounded-card bg-stage p-5 shadow-card sm:p-8">
      <component
        :is="Demo"
        :key="slug"
      />
    </div>

    <nav class="mt-10 grid gap-3 sm:grid-cols-2">
      <NuxtLink
        v-if="previous"
        :to="`/components/${previous.slug}`"
        class="rounded-card bg-default px-4 py-3 shadow-card transition-shadow hover:shadow-lift"
      >
        <span class="text-xs text-muted">Previous</span>
        <span class="block text-sm font-medium text-highlighted">{{ previous.name }}</span>
      </NuxtLink>
      <span v-else />
      <NuxtLink
        v-if="next"
        :to="`/components/${next.slug}`"
        class="rounded-card bg-default px-4 py-3 text-end shadow-card transition-shadow hover:shadow-lift"
      >
        <span class="text-xs text-muted">Next</span>
        <span class="block text-sm font-medium text-highlighted">{{ next.name }}</span>
      </NuxtLink>
    </nav>
  </article>
</template>
