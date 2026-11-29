<script setup lang="ts">
// The same screen twice, as pictures: without the theme underneath, with it on top, cut at the handle
const split = ref(50)
</script>

<template>
  <figure>
    <div class="relative aspect-[1200/640] overflow-hidden rounded-card bg-default shadow-card select-none">
      <img
        v-for="mode in (['light', 'dark'] as const)"
        :key="`stock-${mode}`"
        :src="`/compare/stock-${mode}.webp`"
        alt="A screen of forms, lists and a calendar in Nuxt UI's default look"
        width="1200"
        height="640"
        class="absolute inset-0 size-full"
        :class="mode === 'light' ? 'dark:hidden' : 'hidden dark:block'"
      >
      <img
        v-for="mode in (['light', 'dark'] as const)"
        :key="`ink-${mode}`"
        :src="`/compare/ink-${mode}.webp`"
        alt="The same screen with the theme"
        width="1200"
        height="640"
        class="absolute inset-0 size-full"
        :class="mode === 'light' ? 'dark:hidden' : 'hidden dark:block'"
        :style="{ clipPath: `inset(0 0 0 ${split}%)` }"
      >
      <div
        class="pointer-events-none absolute inset-y-0 w-px bg-inverted/40"
        :style="{ left: `${split}%` }"
      >
        <span class="absolute top-1/2 left-1/2 grid size-8 -translate-1/2 place-items-center rounded-full bg-default text-toned shadow-pop">
          <UIcon
            name="i-solar-sort-horizontal-linear"
            class="size-4"
          />
        </span>
      </div>
      <span class="pointer-events-none absolute top-3 left-3 rounded-sm bg-inverted/80 px-1.5 py-0.5 text-xs font-medium text-inverted">Nuxt UI</span>
      <span class="pointer-events-none absolute top-3 right-3 rounded-sm bg-inverted/80 px-1.5 py-0.5 text-xs font-medium text-inverted">Ink</span>
      <input
        v-model.number="split"
        type="range"
        min="0"
        max="100"
        aria-label="How much of the picture shows the theme"
        class="absolute inset-0 size-full cursor-ew-resize opacity-0"
      >
    </div>
    <figcaption class="mt-3 text-center text-sm text-muted">
      The same components and markup. Drag to compare.
    </figcaption>
  </figure>
</template>
