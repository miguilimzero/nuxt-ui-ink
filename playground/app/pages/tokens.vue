<script setup lang="ts">
useSeoMeta({ title: 'Tokens' })

const surfaces = [
  { name: 'bg-page', note: 'The page', class: 'bg-page' },
  { name: 'bg-default', note: 'Cards and fields', class: 'bg-default' },
  { name: 'bg-stage', note: 'A well inside a card', class: 'bg-stage' },
  { name: 'bg-muted', note: 'A chosen option', class: 'bg-muted' },
  { name: 'bg-elevated', note: 'A tint, 4% ink', class: 'bg-elevated' },
  { name: 'bg-accented', note: 'A stronger tint, 7% ink', class: 'bg-accented' },
  { name: 'bg-raised', note: 'A knob on a tinted track', class: 'bg-raised' },
  { name: 'bg-inverted', note: 'Tooltips', class: 'bg-inverted' }
]
const text = [
  { name: 'text-highlighted', class: 'text-highlighted' },
  { name: 'text-default', class: 'text-default' },
  { name: 'text-toned', class: 'text-toned' },
  { name: 'text-muted', class: 'text-muted' },
  { name: 'text-dimmed', class: 'text-dimmed' }
]
const colors = ['primary', 'secondary', 'success', 'warning', 'error'] as const
const shadows = [
  { name: 'shadow-card', note: 'A surface at rest', class: 'shadow-card' },
  { name: 'shadow-card-hover', note: 'Hovered', class: 'shadow-card-hover' },
  { name: 'shadow-focus', note: 'A focused field', class: 'shadow-focus' },
  { name: 'shadow-lift', note: 'A hovered card that links', class: 'shadow-lift' },
  { name: 'shadow-pop', note: 'Menus and popovers', class: 'shadow-pop' },
  { name: 'shadow-dialog', note: 'Dialogs', class: 'shadow-dialog' }
]
const radii = [
  { name: 'rounded-sm', note: 'Badges, tags', class: 'rounded-sm' },
  { name: 'rounded-md', note: 'Buttons, fields', class: 'rounded-md' },
  { name: 'rounded-lg', note: 'Menu rows', class: 'rounded-lg' },
  { name: 'rounded-card', note: 'Cards', class: 'rounded-card' },
  { name: 'rounded-xl', note: 'Menus', class: 'rounded-xl' },
  { name: 'rounded-dialog', note: 'Dialogs', class: 'rounded-dialog' }
]
const lines = [
  { name: 'border-stroke', note: 'Between things', class: 'border-stroke' },
  { name: 'border-default', note: 'Nuxt UI\'s own', class: 'border-default' },
  { name: 'border-edge', note: 'A checkbox, a chosen card', class: 'border-edge' },
  { name: 'border-accented', note: 'A dashed drop area', class: 'border-accented' }
]
</script>

<template>
  <UContainer class="py-10">
    <h1 class="text-3xl font-semibold text-highlighted">
      Tokens
    </h1>
    <p class="mt-2 max-w-xl text-muted">
      The classes the theme adds or changes. Each is a CSS variable in <code class="font-mono text-sm text-default">theme.css</code>, so you can set it after the import.
    </p>

    <div class="mt-10 space-y-12">
      <section>
        <h2 class="font-medium text-highlighted">
          Surfaces
        </h2>
        <div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div
            v-for="item in surfaces"
            :key="item.name"
          >
            <div
              class="h-16 rounded-card shadow-card"
              :class="item.class"
            />
            <p class="mt-2 font-mono text-xs text-highlighted">
              {{ item.name }}
            </p>
            <p class="text-xs text-muted">
              {{ item.note }}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 class="font-medium text-highlighted">
          Text
        </h2>
        <UCard class="mt-4">
          <div class="grid gap-3 sm:grid-cols-5">
            <div
              v-for="item in text"
              :key="item.name"
            >
              <p
                class="text-lg font-medium"
                :class="item.class"
              >
                Ag
              </p>
              <p class="font-mono text-xs text-muted">
                {{ item.name }}
              </p>
            </div>
          </div>
        </UCard>
      </section>

      <section>
        <h2 class="font-medium text-highlighted">
          Colors
        </h2>
        <UCard class="mt-4">
          <div class="grid gap-4 sm:grid-cols-5">
            <div
              v-for="color in colors"
              :key="color"
              class="space-y-2"
            >
              <p class="font-mono text-xs text-muted">
                {{ color }}
              </p>
              <UButton
                :color="color"
                :label="color"
                size="sm"
                block
              />
              <UButton
                :color="color"
                variant="subtle"
                :label="color"
                size="sm"
                block
              />
              <UBadge
                :color="color"
                variant="soft"
                :label="color"
              />
            </div>
          </div>
        </UCard>
      </section>

      <section>
        <h2 class="font-medium text-highlighted">
          Shadows
        </h2>
        <div class="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-3">
          <div
            v-for="item in shadows"
            :key="item.name"
          >
            <div
              class="h-20 rounded-card bg-default"
              :class="item.class"
            />
            <p class="mt-3 font-mono text-xs text-highlighted">
              {{ item.name }}
            </p>
            <p class="text-xs text-muted">
              {{ item.note }}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 class="font-medium text-highlighted">
          Corners
        </h2>
        <div class="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-6">
          <div
            v-for="item in radii"
            :key="item.name"
          >
            <div
              class="h-16 bg-default shadow-card"
              :class="item.class"
            />
            <p class="mt-2 font-mono text-xs text-highlighted">
              {{ item.name }}
            </p>
            <p class="text-xs text-muted">
              {{ item.note }}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 class="font-medium text-highlighted">
          Lines
        </h2>
        <div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div
            v-for="item in lines"
            :key="item.name"
          >
            <div
              class="h-16 rounded-card border bg-default"
              :class="item.class"
            />
            <p class="mt-2 font-mono text-xs text-highlighted">
              {{ item.name }}
            </p>
            <p class="text-xs text-muted">
              {{ item.note }}
            </p>
          </div>
        </div>
      </section>
    </div>
  </UContainer>
</template>
