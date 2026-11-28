<script setup lang="ts">
const { accent, radius, page, changed, css, config, reset } = useThemeLab()

const swatch: Record<string, string> = {
  azure: 'bg-azure-500', violet: 'bg-violet-500', emerald: 'bg-emerald-500', orange: 'bg-orange-500', rose: 'bg-rose-500', teal: 'bg-teal-500'
}
const tones = [{ label: 'Gray', value: 'gray' }, { label: 'White', value: 'white' }, { label: 'Warm', value: 'warm' }]
const step = computed({
  get: () => RADII.indexOf(radius.value as typeof RADII[number]),
  set: (index: number) => {
    radius.value = RADII[index] ?? 0.25
  }
})
const progress = ref(64)
const picked = ref('b')
const on = ref(true)
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[18rem_1fr]">
    <div class="space-y-6">
      <div>
        <p class="text-sm font-medium text-highlighted">
          Accent
        </p>
        <div class="mt-2 flex gap-2">
          <button
            v-for="name in ACCENTS"
            :key="name"
            type="button"
            :aria-label="name"
            :aria-pressed="accent === name"
            class="size-7 rounded-full outline-offset-2 transition-transform hover:scale-110 aria-pressed:outline-2 aria-pressed:outline-inverted"
            :class="swatch[name]"
            @click="accent = name"
          />
        </div>
      </div>
      <div>
        <div class="flex justify-between text-sm">
          <p class="font-medium text-highlighted">
            Corners
          </p>
          <p class="text-muted tabular-nums">
            {{ radius }}rem
          </p>
        </div>
        <USlider
          v-model="step"
          :min="0"
          :max="RADII.length - 1"
          class="mt-3"
          aria-label="Corners"
        />
      </div>
      <div>
        <p class="text-sm font-medium text-highlighted">
          Page
        </p>
        <UTabs
          v-model="page"
          :items="tones"
          :content="false"
          size="sm"
          class="mt-2"
        />
        <p class="mt-2 text-xs text-muted">
          Light mode only.
        </p>
      </div>
      <UButton
        v-if="changed"
        color="neutral"
        variant="outline"
        size="sm"
        icon="i-hugeicons-refresh"
        label="Reset"
        @click="reset"
      />
    </div>

    <div class="space-y-4">
      <UCard>
        <div class="flex flex-wrap items-center gap-3">
          <UButton label="Primary" />
          <UButton
            color="secondary"
            label="Accent"
          />
          <UButton
            color="secondary"
            variant="subtle"
            label="Subtle"
          />
          <UButton
            color="neutral"
            variant="outline"
            label="Outline"
          />
          <UBadge
            color="secondary"
            variant="subtle"
            label="Badge"
          />
          <USwitch
            v-model="on"
            color="secondary"
            aria-label="Switch"
          />
          <UCheckbox
            v-model="on"
            color="secondary"
            aria-label="Checkbox"
          />
        </div>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">
          <UInput
            placeholder="A field"
            class="w-full"
          />
          <UProgress
            v-model="progress"
            color="secondary"
            class="self-center"
          />
          <URadioGroup
            v-model="picked"
            :items="[{ label: 'One', value: 'a' }, { label: 'Two', value: 'b' }]"
            variant="card"
            orientation="horizontal"
            class="sm:col-span-2"
          />
        </div>
        <UAlert
          color="info"
          variant="subtle"
          icon="i-hugeicons-information-circle"
          title="The whole site follows"
          description="What you pick here applies to every page until you reload."
          class="mt-4"
        />
      </UCard>
      <template v-if="changed">
        <CodeBlock
          v-if="css"
          label="app/assets/css/main.css, after the imports"
          :code="css"
        />
        <CodeBlock
          v-if="config"
          label="app/app.config.ts"
          :code="config"
        />
      </template>
      <p
        v-else
        class="text-sm text-muted"
      >
        Change something and the lines to copy show up here.
      </p>
    </div>
  </div>
</template>
