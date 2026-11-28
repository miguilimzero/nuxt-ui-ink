<script setup lang="ts">
const rows = [
  { model: 'SER8', cpu: 'Ryzen 7 8845HS', ram: '32 GB', price: '$529' },
  { model: 'UM890 Pro', cpu: 'Ryzen 9 8945HS', ram: '32 GB', price: '$639' },
  { model: 'K8 Plus', cpu: 'Ryzen 7 8845HS', ram: '16 GB', price: '$469' },
  { model: 'MS-01', cpu: 'Core i9-13900H', ram: '32 GB', price: '$799' }
]
const selection = ref({ 1: true })
const faq = [
  { label: 'How often are prices read?', content: 'Every three hours, from each store.' },
  { label: 'Which stores are followed?', content: 'The brands\' own shops.' },
  { label: 'Can I get alerts?', content: 'Not yet.' }
]
const events = [
  { date: 'Nov 12', title: 'Listed', description: 'First seen at $599.', icon: 'i-hugeicons-add-01' },
  { date: 'Nov 20', title: 'Price drop', description: 'Down to $549.', icon: 'i-hugeicons-arrow-down-02' },
  { date: 'Nov 27', title: 'Lowest price', description: '$529, the lowest so far.', icon: 'i-hugeicons-tick-02' }
]
const tree = [
  { label: 'app', defaultExpanded: true, children: [{ label: 'app.config.ts', icon: 'i-hugeicons-file-01' }, { label: 'pages', children: [{ label: 'index.vue', icon: 'i-hugeicons-file-01' }] }] },
  { label: 'theme.css', icon: 'i-hugeicons-file-01' },
  { label: 'nuxt.config.ts', icon: 'i-hugeicons-file-01' }
]
const steps = [
  { title: 'Address', description: 'Where it ships', icon: 'i-hugeicons-home-01' },
  { title: 'Payment', description: 'How you pay', icon: 'i-hugeicons-credit-card' },
  { title: 'Review', description: 'Check the order', icon: 'i-hugeicons-tick-02' }
]
const split = [
  { label: 'Stores', value: 62, color: 'primary' as const },
  { label: 'Marketplace', value: 28, color: 'secondary' as const },
  { label: 'Other', value: 10, color: 'neutral' as const }
]
</script>

<template>
  <Demo title="Table">
    <UCard
      :ui="{ body: 'p-0 sm:p-0' }"
      class="w-full max-w-3xl"
    >
      <UTable
        v-model:row-selection="selection"
        :data="rows"
      />
    </UCard>
    <UTable
      :data="rows.slice(0, 2)"
      class="w-full max-w-md"
    />
  </Demo>

  <Demo title="Accordion · Timeline · Tree">
    <UCard class="w-80">
      <UAccordion
        :items="faq"
        default-value="0"
      />
    </UCard>
    <UTimeline
      :items="events"
      :default-value="1"
      class="w-72"
    />
    <UTree
      :items="tree"
      class="w-56"
    />
  </Demo>

  <Demo title="Stepper · ProgressGroup · ScrollArea">
    <UStepper
      :items="steps"
      :default-value="1"
      class="w-full max-w-xl"
    />
    <UProgressGroup
      :items="split"
      class="w-72"
    />
    <UScrollArea class="h-40 w-56 rounded-lg bg-default ring ring-stroke shadow-card">
      <p
        v-for="index in 14"
        :key="index"
        class="border-b border-stroke px-3 py-2 text-sm"
      >
        Row {{ index }}
      </p>
    </UScrollArea>
  </Demo>
</template>
