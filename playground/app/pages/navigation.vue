<script setup lang="ts">
const tabs = [
  { label: 'Overview', icon: 'i-hugeicons-home-01', content: 'Overview content.' },
  { label: 'Prices', icon: 'i-hugeicons-chart-line-data-01', content: 'Prices content.' },
  { label: 'Specs', icon: 'i-hugeicons-cpu', content: 'Specs content.' }
]
const crumbs = [{ label: 'Home', to: '/' }, { label: 'Mini PCs', to: '/' }, { label: 'SER8' }]
const menu = [
  { label: 'Mini PCs', icon: 'i-hugeicons-computer', active: true, children: [{ label: 'By price', description: 'Cheapest first', icon: 'i-hugeicons-dollar-01' }, { label: 'By processor', description: 'Fastest first', icon: 'i-hugeicons-cpu' }] },
  { label: 'NAS', icon: 'i-hugeicons-hard-drive', badge: '12' },
  { label: 'Guides', icon: 'i-hugeicons-book-open-01' },
  { label: 'Disabled', disabled: true }
]
const page = ref(3)
const tab = ref('0')
</script>

<template>
  <Demo title="Tabs">
    <UTabs
      v-for="variant in (['pill', 'link'] as const)"
      :key="variant"
      v-model="tab"
      :items="tabs"
      :variant="variant"
      class="w-96"
    />
    <UTabs
      v-model="tab"
      :items="tabs"
      color="neutral"
      class="w-96"
    />
    <UTabs
      v-model="tab"
      :items="tabs"
      orientation="vertical"
      size="sm"
      :content="false"
      class="w-40"
    />
  </Demo>

  <Demo title="Breadcrumb · Pagination · Link">
    <UBreadcrumb :items="crumbs" />
    <UPagination
      v-model:page="page"
      :total="120"
    />
    <UPagination
      v-model:page="page"
      :total="120"
      variant="ghost"
      active-variant="soft"
    />
    <ULink
      to="/"
      class="text-sm"
    >
      A link
    </ULink>
  </Demo>

  <Demo title="NavigationMenu">
    <UNavigationMenu
      :items="menu"
      class="w-full"
    />
    <UCard class="w-64">
      <UNavigationMenu
        :items="menu"
        orientation="vertical"
      />
    </UCard>
    <UNavigationMenu
      :items="menu"
      variant="link"
      highlight
      class="w-full"
    />
  </Demo>

  <Demo title="Footer · Banner">
    <UBanner
      title="Black Friday prices are being tracked."
      icon="i-hugeicons-discount-tag-02"
      class="w-full rounded-lg"
    />
    <UBanner
      color="neutral"
      title="A neutral banner."
      class="w-full rounded-lg"
    />
    <UFooter class="w-full">
      <template #left>
        <p class="text-sm text-muted">
          © 2026
        </p>
      </template>
      <UNavigationMenu
        :items="[{ label: 'About' }, { label: 'Contact' }]"
        variant="link"
      />
      <template #right>
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-simple-icons-github"
        />
      </template>
    </UFooter>
  </Demo>
</template>
