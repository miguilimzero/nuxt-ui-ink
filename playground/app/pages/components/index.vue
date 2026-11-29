<script setup lang="ts">
useSeoMeta({ title: 'Components' })

const query = ref('')
const groups = computed(() => {
  const wanted = query.value.trim().toLowerCase()
  return CATALOG
    .map(group => ({ ...group, items: group.items.filter(item => item.name.toLowerCase().includes(wanted)) }))
    .filter(group => group.items.length)
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-semibold text-highlighted">
      Components
    </h1>
    <UInput
      v-model="query"
      icon="i-solar-magnifier-linear"
      placeholder="Filter by name"
      size="lg"
      class="mt-5 w-full max-w-sm"
    />

    <p
      v-if="!groups.length"
      class="mt-10 text-muted"
    >
      No component is called that.
    </p>
    <section
      v-for="group in groups"
      :key="group.label"
      class="mt-10"
    >
      <h2 class="text-sm font-medium text-muted">
        {{ group.label }}
      </h2>
      <div class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        <NuxtLink
          v-for="item in group.items"
          :key="item.slug"
          :to="`/components/${item.slug}`"
          class="group flex items-center justify-between rounded-card bg-default px-4 py-3 text-sm font-medium text-highlighted shadow-card transition-shadow hover:shadow-lift"
        >
          {{ item.name }}
          <UIcon
            name="i-solar-arrow-right-linear"
            class="size-4 text-dimmed transition-transform group-hover:translate-x-0.5 group-hover:text-default"
          />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
