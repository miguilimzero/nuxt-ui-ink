<script setup lang="ts">
useSeoMeta({ title: '' })

const install = 'npm install nuxt-ui-ink'
const copied = ref(false)
async function copyInstall() {
  await navigator.clipboard.writeText(install)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

const keep = ref(true)
const notify = reactive({ digest: true, weekly: false, night: true })
const rows = [
  { key: 'digest', label: 'Daily digest', description: 'Every morning' },
  { key: 'weekly', label: 'Weekly report', description: 'Every Monday' },
  { key: 'night', label: 'Hold at night', description: 'Pushes wait until morning' }
] as const
const orders = [
  { order: '#4821', customer: 'Ana Lima', status: 'Paid', amount: '$529.00' },
  { order: '#4820', customer: 'Bo Chen', status: 'Pending', amount: '$639.00' },
  { order: '#4819', customer: 'Cy Diaz', status: 'Refunded', amount: '$469.00' },
  { order: '#4818', customer: 'Dee Park', status: 'Paid', amount: '$799.00' }
]
const statusColor = { Paid: 'success', Pending: 'warning', Refunded: 'neutral' } as const
const page = ref(1)
const menu = [
  [{ label: 'Rename', icon: 'i-solar-pen-new-square-bold' }, { label: 'Duplicate', icon: 'i-solar-copy-bold', kbds: ['meta', 'D'] }],
  [{ label: 'Delete', icon: 'i-solar-trash-bin-trash-bold', color: 'error' as const }]
]
const plan = ref('team')
const plans = [
  { label: 'Starter', value: 'starter', description: 'One project' },
  { label: 'Team', value: 'team', description: 'Ten projects, shared billing' },
  { label: 'Business', value: 'business', description: 'Unlimited projects, SSO' }
]
const period = ref('month')
const members = [
  { name: 'Mara Lindqvist', description: 'mara@acme.com', role: 'Owner' },
  { name: 'Jonas Weber', description: 'jonas@acme.com', role: 'Editor' },
  { name: 'Priya Raman', description: 'priya@acme.com', role: 'Viewer' }
]
const roles = ref(members.map(member => member.role))
const tags = ref(['design', 'billing'])
const message = ref('')
</script>

<template>
  <div>
    <UContainer class="pt-14 pb-10 text-center sm:pt-20">
      <h1 class="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance text-highlighted sm:text-5xl">
        {{ TAGLINE }}
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-lg text-pretty text-muted">
        {{ DESCRIPTION }}
      </p>
      <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
        <UButton
          to="/docs"
          size="xl"
          label="Install"
        />
        <UButton
          to="/components"
          size="xl"
          color="neutral"
          variant="outline"
          label="Components"
        />
        <button
          type="button"
          class="inline-flex h-9 items-center gap-3 rounded-md ps-3 pe-2.5 font-mono text-[13px] text-toned transition-colors hover:bg-elevated hover:text-highlighted"
          :aria-label="`Copy: ${install}`"
          @click="copyInstall"
        >
          {{ install }}
          <UIcon
            :name="copied ? 'i-solar-check-bold' : 'i-solar-copy-bold'"
            class="size-4"
          />
        </button>
      </div>
    </UContainer>

    <UContainer>
      <CompareSlider class="mx-auto max-w-5xl" />
    </UContainer>

    <UContainer class="py-12 sm:py-16">
      <div class="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        <UCard>
          <p class="font-medium text-highlighted">
            Sign in
          </p>
          <div class="mt-4 space-y-3">
            <UFormField label="Email">
              <UInput
                placeholder="you@acme.com"
                icon="i-solar-letter-bold"
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Password"
              hint="Forgot?"
            >
              <UInput
                type="password"
                model-value="correct horse"
                class="w-full"
              />
            </UFormField>
            <UCheckbox
              v-model="keep"
              label="Keep me signed in"
            />
            <UButton
              label="Continue"
              block
            />
            <USeparator label="or" />
            <UButton
              color="neutral"
              variant="outline"
              icon="i-simple-icons-github"
              label="Continue with GitHub"
              block
            />
          </div>
        </UCard>

        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <template #header>
            <div class="flex items-center justify-between">
              <p class="font-medium text-highlighted">
                Orders
              </p>
              <UDropdownMenu :items="menu">
                <UButton
                  color="neutral"
                  variant="ghost"
                  size="sm"
                  icon="i-solar-menu-dots-bold"
                  aria-label="More"
                />
              </UDropdownMenu>
            </div>
          </template>
          <div class="divide-y divide-stroke">
            <div
              v-for="row in orders"
              :key="row.order"
              class="flex items-center gap-3 px-4 py-2.5 text-sm sm:px-5"
            >
              <span class="font-mono text-xs text-dimmed">{{ row.order }}</span>
              <span class="flex-1 truncate text-highlighted">{{ row.customer }}</span>
              <UBadge
                :color="statusColor[row.status as keyof typeof statusColor]"
                variant="subtle"
                size="sm"
                :label="row.status"
              />
              <span class="w-16 text-end text-muted tabular-nums">{{ row.amount }}</span>
            </div>
          </div>
          <template #footer>
            <div class="flex items-center justify-between">
              <p class="text-sm text-muted">
                1–4 of 128
              </p>
              <UPagination
                v-model:page="page"
                :total="128"
                :items-per-page="4"
                :sibling-count="0"
                size="xs"
                variant="ghost"
                active-color="neutral"
                active-variant="soft"
              />
            </div>
          </template>
        </UCard>

        <UCard>
          <div class="flex items-center justify-between">
            <p class="font-medium text-highlighted">
              Plan
            </p>
            <UTabs
              v-model="period"
              :items="[{ label: 'Monthly', value: 'month' }, { label: 'Yearly', value: 'year' }]"
              :content="false"
              size="xs"
            />
          </div>
          <URadioGroup
            v-model="plan"
            :items="plans"
            variant="card"
            class="mt-4"
          />
          <UButton
            label="Change plan"
            class="mt-4"
            block
          />
        </UCard>

        <UCard :ui="{ body: 'p-0 sm:p-0 divide-y divide-stroke' }">
          <div
            v-for="row in rows"
            :key="row.key"
            class="flex items-center justify-between gap-4 px-4 py-3 sm:px-5"
          >
            <div>
              <p class="text-sm font-medium text-highlighted">
                {{ row.label }}
              </p>
              <p class="text-sm text-muted">
                {{ row.description }}
              </p>
            </div>
            <USwitch
              v-model="notify[row.key]"
              :aria-label="row.label"
            />
          </div>
        </UCard>

        <UCard>
          <div class="flex items-center justify-between">
            <p class="font-medium text-highlighted">
              Team
            </p>
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              icon="i-solar-user-plus-bold"
              label="Invite"
            />
          </div>
          <div class="mt-4 space-y-3">
            <div
              v-for="(member, index) in members"
              :key="member.name"
              class="flex items-center justify-between gap-3"
            >
              <UUser
                :name="member.name"
                :description="member.description"
                :avatar="{ alt: member.name }"
              />
              <USelect
                v-model="roles[index]"
                :items="['Owner', 'Editor', 'Viewer']"
                size="sm"
                class="w-24"
              />
            </div>
          </div>
        </UCard>

        <UCard>
          <p class="font-medium text-highlighted">
            New post
          </p>
          <div class="mt-4 space-y-3">
            <UTextarea
              v-model="message"
              placeholder="What changed?"
              :rows="3"
              class="w-full"
            />
            <UInputTags
              v-model="tags"
              placeholder="Add a tag"
              class="w-full"
            />
            <div class="flex justify-end gap-2">
              <UButton
                color="neutral"
                variant="outline"
                label="Save draft"
              />
              <UButton label="Publish" />
            </div>
          </div>
        </UCard>
      </div>
    </UContainer>
  </div>
</template>
