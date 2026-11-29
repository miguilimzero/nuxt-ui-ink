<script setup lang="ts">
const links = [
  [{ label: 'Home', icon: 'i-solar-home-2-bold', active: true }, { label: 'Inbox', icon: 'i-solar-inbox-bold', badge: '4' }, { label: 'Customers', icon: 'i-solar-users-group-rounded-bold' }, { label: 'Settings', icon: 'i-solar-settings-bold', children: [{ label: 'General' }, { label: 'Members' }] }],
  [{ label: 'Help', icon: 'i-solar-question-circle-bold' }]
]
const stats = [{ label: 'Revenue', value: '$12,480' }, { label: 'Orders', value: '318' }, { label: 'Customers', value: '1,204' }]
const rows = [
  { customer: 'Ana Lima', status: 'Paid', amount: '$529' },
  { customer: 'Bo Chen', status: 'Refunded', amount: '$639' },
  { customer: 'Cy Diaz', status: 'Paid', amount: '$469' }
]
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar
      collapsible
      resizable
    >
      <template #header>
        <p class="font-semibold text-highlighted">
          Acme
        </p>
      </template>
      <UDashboardSearchButton />
      <UNavigationMenu
        :items="links[0]"
        orientation="vertical"
      />
      <UNavigationMenu
        :items="links[1]"
        orientation="vertical"
        class="mt-auto"
      />
      <template #footer>
        <UUser
          name="Ana Lima"
          description="ana@example.com"
          :avatar="{ alt: 'Ana Lima' }"
        />
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar title="Home">
          <template #right>
            <UButton
              icon="i-solar-add-bold"
              label="New"
            />
          </template>
        </UDashboardNavbar>
        <UDashboardToolbar>
          <template #left>
            <UTabs
              :items="[{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }]"
              :content="false"
              size="xs"
            />
          </template>
          <template #right>
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              icon="i-solar-filter-bold"
              label="Filter"
            />
          </template>
        </UDashboardToolbar>
      </template>
      <template #body>
        <div class="grid gap-4 sm:grid-cols-3">
          <UCard
            v-for="stat in stats"
            :key="stat.label"
          >
            <p class="text-sm text-muted">
              {{ stat.label }}
            </p>
            <p class="mt-1 text-2xl font-semibold text-highlighted">
              {{ stat.value }}
            </p>
          </UCard>
        </div>
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <UTable :data="rows" />
        </UCard>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
