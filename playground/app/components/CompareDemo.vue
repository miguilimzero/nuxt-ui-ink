<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

/*
 * One fixed canvas of ordinary Nuxt UI components, with no class of the theme's own. The landing page's comparison
 * shows it twice: rendered by a project without the theme, and by this one.
 */
const date = shallowRef(new CalendarDate(2026, 11, 18))
const plan = ref('team')
const plans = [
  { label: 'Starter', value: 'starter', description: 'One project' },
  { label: 'Team', value: 'team', description: 'Ten projects, shared billing' }
]
const role = ref('Editor')
const tags = ref(['design', 'billing'])
const on = ref(true)
const off = ref(false)
const tab = ref('0')
const keep = ref(true)
const page = ref(2)
const orders = [
  { id: '#4821', customer: 'Ana Lima', status: 'Paid', amount: '$529.00' },
  { id: '#4820', customer: 'Bo Chen', status: 'Pending', amount: '$639.00' },
  { id: '#4819', customer: 'Cy Diaz', status: 'Refunded', amount: '$469.00' }
]
const colors = { Paid: 'success', Pending: 'warning', Refunded: 'neutral' } as const
</script>

<template>
  <div class="grid h-[640px] w-[1200px] grid-cols-3 gap-5 overflow-hidden p-6">
    <div class="space-y-5">
      <UCard>
        <p class="font-medium text-highlighted">
          Sign in
        </p>
        <div class="mt-3 space-y-3">
          <UFormField label="Email">
            <UInput
              model-value="mara@acme.com"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Password"
            error="That password is too short."
          >
            <UInput
              type="password"
              model-value="12345"
              class="w-full"
            />
          </UFormField>
          <UCheckbox
            v-model="keep"
            label="Keep me signed in"
          />
          <div class="flex gap-2">
            <UButton label="Continue" />
            <UButton
              color="neutral"
              variant="outline"
              label="Cancel"
            />
            <UButton
              color="neutral"
              variant="ghost"
              label="Help"
            />
          </div>
        </div>
      </UCard>
      <UCard>
        <div class="space-y-3">
          <USwitch
            v-model="on"
            label="Daily digest"
            description="Every morning"
          />
          <USwitch
            v-model="off"
            label="Weekly report"
            description="Every Monday"
          />
        </div>
      </UCard>
    </div>

    <div class="space-y-5">
      <UCard>
        <div class="flex items-center justify-between">
          <p class="font-medium text-highlighted">
            Orders
          </p>
          <UTabs
            v-model="tab"
            :items="[{ label: 'Open' }, { label: 'Closed' }]"
            :content="false"
            size="xs"
          />
        </div>
        <div class="mt-3 divide-y divide-default">
          <div
            v-for="order in orders"
            :key="order.id"
            class="flex items-center gap-3 py-2 text-sm"
          >
            <span class="text-dimmed">{{ order.id }}</span>
            <span class="flex-1 text-highlighted">{{ order.customer }}</span>
            <UBadge
              :color="colors[order.status as keyof typeof colors]"
              variant="subtle"
              size="sm"
              :label="order.status"
            />
            <span class="text-muted">{{ order.amount }}</span>
          </div>
        </div>
        <UPagination
          v-model:page="page"
          :total="50"
          size="xs"
          class="mt-3"
        />
      </UCard>
      <UCard>
        <URadioGroup
          v-model="plan"
          :items="plans"
          variant="card"
        />
        <div class="mt-3 flex items-center gap-2">
          <USelect
            v-model="role"
            :items="['Owner', 'Editor', 'Viewer']"
            class="w-28"
          />
          <UInputTags
            v-model="tags"
            class="flex-1"
          />
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <UBadge label="New" />
          <UBadge
            color="neutral"
            variant="outline"
            label="Draft"
          />
          <UBadge
            color="neutral"
            variant="soft"
            label="Archived"
          />
          <UKbd value="meta" />
          <UKbd value="K" />
          <UAvatarGroup size="xs">
            <UAvatar alt="Ana Lima" />
            <UAvatar alt="Bo Chen" />
            <UAvatar alt="Cy Diaz" />
          </UAvatarGroup>
        </div>
      </UCard>
    </div>

    <div class="space-y-5">
      <UCard>
        <UCalendar
          v-model="date"
          size="sm"
          class="mx-auto"
        />
      </UCard>
      <UAlert
        color="neutral"
        variant="outline"
        title="Two seats left"
        description="Add seats before inviting more people."
        :actions="[{ label: 'Add seats', size: 'xs' }, { label: 'Later', size: 'xs', color: 'neutral', variant: 'outline' }]"
      />
      <UProgress :model-value="62" />
    </div>
  </div>
</template>
