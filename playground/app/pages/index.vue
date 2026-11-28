<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

useSeoMeta({ title: '' })

const install = 'npm install nuxt-ui-ink'
const config = `export default defineNuxtConfig({
  extends: ['nuxt-ui-ink'],
  css: ['~/assets/css/main.css']
})`
const styles = `@import "tailwindcss";
@import "@nuxt/ui";
@import "nuxt-ui-ink/theme.css";`

const copied = ref(false)
async function copyInstall() {
  await navigator.clipboard.writeText(install)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

// What the demo cards hold
const notify = reactive({ digest: true, weekly: false, night: true })
const members = [
  { name: 'Mara Lindqvist', description: 'mara@acme.com', role: 'Owner' },
  { name: 'Jonas Weber', description: 'jonas@acme.com', role: 'Editor' },
  { name: 'Priya Raman', description: 'priya@acme.com', role: 'Viewer' }
]
const roles = ['Owner', 'Editor', 'Viewer']
const memberRoles = ref(members.map(member => member.role))
const orders = [
  { order: '#4821', customer: 'Ana Lima', status: 'Paid', amount: '$529.00' },
  { order: '#4820', customer: 'Bo Chen', status: 'Pending', amount: '$639.00' },
  { order: '#4819', customer: 'Cy Diaz', status: 'Refunded', amount: '$469.00' },
  { order: '#4818', customer: 'Dee Park', status: 'Paid', amount: '$799.00' }
]
const statusColor = { Paid: 'success', Pending: 'warning', Refunded: 'neutral' } as const
const keep = ref(true)
const page = ref(1)
const plan = ref('team')
const plans = [
  { label: 'Starter', value: 'starter', description: 'One project, community support' },
  { label: 'Team', value: 'team', description: 'Ten projects, shared billing' },
  { label: 'Business', value: 'business', description: 'Unlimited projects, SSO' }
]
const date = shallowRef(new CalendarDate(2026, 11, 28))
const period = ref('week')
const usage = [
  { label: 'Requests', value: 62, detail: '31,000 of 50,000' },
  { label: 'Storage', value: 38, detail: '3.8 of 10 GB' },
  { label: 'Seats', value: 80, detail: '8 of 10' }
]
const commands = [
  { id: 'go', label: 'Go to', items: [{ label: 'Dashboard', icon: 'i-hugeicons-home-01', kbds: ['G', 'D'] }, { label: 'Orders', icon: 'i-hugeicons-invoice-01', kbds: ['G', 'O'] }, { label: 'Settings', icon: 'i-hugeicons-settings-01', kbds: ['G', 'S'] }] },
  { id: 'do', label: 'Actions', items: [{ label: 'New order', icon: 'i-hugeicons-add-01' }, { label: 'Invite a member', icon: 'i-hugeicons-user-add-01' }] }
]
const activity = [
  { date: '10:42', title: 'Order #4821 paid', description: 'Ana Lima, $529.00', icon: 'i-hugeicons-tick-02' },
  { date: '10:15', title: 'Refund issued', description: 'Order #4819, $469.00', icon: 'i-hugeicons-arrow-turn-backward' },
  { date: '09:30', title: 'Jonas joined the team', description: 'Invited by Mara', icon: 'i-hugeicons-user-add-01' }
]
const tags = ref(['design', 'billing'])
const message = ref('')
const menu = [
  [{ label: 'Rename', icon: 'i-hugeicons-pencil-edit-01' }, { label: 'Duplicate', icon: 'i-hugeicons-copy-01', kbds: ['meta', 'D'] }],
  [{ label: 'Delete', icon: 'i-hugeicons-delete-02', color: 'error' as const }]
]
const points = [
  { title: 'Drawn by shadow', description: 'Cards, fields and menus have no border. A half-pixel line and a small shadow give them their edge.', icon: 'i-hugeicons-layers-01' },
  { title: 'Monochrome', description: 'The primary color is ink. One blue accent is kept for the few places that need it.', icon: 'i-hugeicons-paint-board' },
  { title: 'Light and dark', description: 'Both modes are set by hand, value by value.', icon: 'i-hugeicons-moon-02' },
  { title: 'Still Nuxt UI', description: 'No new components. Sizes keep their names and get a little smaller. Your own app.config still overrides anything.', icon: 'i-hugeicons-package' }
]
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b border-stroke">
      <div class="hero-glow pointer-events-none absolute inset-0" />
      <div class="dot-grid pointer-events-none absolute inset-0" />
      <UContainer class="relative py-16 text-center sm:py-24">
        <UBadge
          color="neutral"
          variant="outline"
          label="For Nuxt UI 4"
          class="mb-5"
        />
        <h1 class="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance text-highlighted sm:text-6xl">
          A monochrome theme for Nuxt UI
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-lg text-pretty text-muted">
          Ink restyles every Nuxt UI component, in light and dark. It is a Nuxt layer: one line in your config and one in your stylesheet.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex h-10 items-center gap-3 rounded-lg bg-default ps-4 pe-3 font-mono text-sm text-highlighted shadow-card transition-shadow hover:shadow-card-hover"
            :aria-label="`Copy: ${install}`"
            @click="copyInstall"
          >
            <span><span class="text-dimmed select-none">$ </span>{{ install }}</span>
            <UIcon
              :name="copied ? 'i-hugeicons-tick-02' : 'i-hugeicons-copy-01'"
              class="size-4 text-muted"
            />
          </button>
          <UButton
            to="/components"
            size="xl"
            label="See the components"
            trailing-icon="i-hugeicons-arrow-right-02"
          />
        </div>
      </UContainer>
    </section>

    <UContainer class="pt-10 sm:pt-14">
      <CompareSlider class="mx-auto max-w-5xl" />
    </UContainer>

    <UContainer class="py-10 sm:py-14">
      <div class="mb-6">
        <h2 class="text-2xl font-semibold text-highlighted">
          Built from ordinary components
        </h2>
        <p class="mt-2 text-muted">
          Each card below is plain Nuxt UI markup. Everything works: type, toggle, open the menus.
        </p>
      </div>
      <div class="gap-4 space-y-4 md:columns-2 xl:columns-3 [&>*]:break-inside-avoid">
        <!-- Sign in -->
        <UCard>
          <p class="font-medium text-highlighted">
            Sign in
          </p>
          <p class="mt-1 text-sm text-muted">
            Use your work email.
          </p>
          <div class="mt-4 space-y-3">
            <UFormField label="Email">
              <UInput
                placeholder="you@acme.com"
                icon="i-hugeicons-mail-01"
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

        <!-- Notifications -->
        <UCard :ui="{ body: 'p-0 sm:p-0 divide-y divide-stroke' }">
          <div
            v-for="row in ([
              { key: 'digest', label: 'Daily digest', description: 'What needs you, every morning' },
              { key: 'weekly', label: 'Weekly report', description: 'Usage and spend, every Monday' },
              { key: 'night', label: 'Hold at night', description: 'Pushes wait until morning' }
            ] as const)"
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

        <!-- Orders -->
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
                  icon="i-hugeicons-more-horizontal"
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

        <!-- Team -->
        <UCard>
          <div class="flex items-center justify-between">
            <p class="font-medium text-highlighted">
              Team
            </p>
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              icon="i-hugeicons-user-add-01"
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
                v-model="memberRoles[index]"
                :items="roles"
                size="sm"
                class="w-24"
              />
            </div>
          </div>
        </UCard>

        <!-- Command palette -->
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <UCommandPalette
            :groups="commands"
            placeholder="Type a command…"
            :autofocus="false"
          />
        </UCard>

        <!-- Plan -->
        <UCard>
          <div class="flex items-center justify-between">
            <p class="font-medium text-highlighted">
              Plan
            </p>
            <UTabs
              v-model="period"
              :items="[{ label: 'Monthly', value: 'week' }, { label: 'Yearly', value: 'year' }]"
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

        <!-- Usage -->
        <UCard>
          <p class="font-medium text-highlighted">
            Usage this month
          </p>
          <div class="mt-4 space-y-4">
            <div
              v-for="item in usage"
              :key="item.label"
            >
              <div class="mb-1.5 flex justify-between text-sm">
                <span class="text-highlighted">{{ item.label }}</span>
                <span class="text-muted tabular-nums">{{ item.detail }}</span>
              </div>
              <UProgress
                :model-value="item.value"
                size="sm"
                :color="item.value >= 80 ? 'warning' : 'primary'"
              />
            </div>
          </div>
          <UAlert
            color="warning"
            variant="subtle"
            icon="i-hugeicons-alert-02"
            title="Two seats left"
            description="Add seats before inviting more people."
            class="mt-4"
          />
        </UCard>

        <!-- Calendar -->
        <UCard>
          <UCalendar
            v-model="date"
            class="mx-auto"
          />
        </UCard>

        <!-- Activity -->
        <UCard>
          <p class="mb-4 font-medium text-highlighted">
            Activity
          </p>
          <UTimeline
            :items="activity"
            :default-value="0"
            size="xs"
          />
        </UCard>

        <!-- Compose -->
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
            <div class="flex items-center justify-between">
              <div class="flex gap-1">
                <UTooltip text="Attach a file">
                  <UButton
                    color="neutral"
                    variant="ghost"
                    icon="i-hugeicons-attachment-01"
                    aria-label="Attach a file"
                  />
                </UTooltip>
                <UTooltip text="Add an image">
                  <UButton
                    color="neutral"
                    variant="ghost"
                    icon="i-hugeicons-image-01"
                    aria-label="Add an image"
                  />
                </UTooltip>
              </div>
              <div class="flex gap-2">
                <UButton
                  color="neutral"
                  variant="outline"
                  label="Save draft"
                />
                <UButton label="Publish" />
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </UContainer>

    <section class="border-y border-stroke bg-default">
      <UContainer class="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="point in points"
          :key="point.title"
        >
          <UIcon
            :name="point.icon"
            class="size-5 text-highlighted"
          />
          <p class="mt-3 font-medium text-highlighted">
            {{ point.title }}
          </p>
          <p class="mt-1 text-sm text-pretty text-muted">
            {{ point.description }}
          </p>
        </div>
      </UContainer>
    </section>

    <UContainer
      id="customize"
      class="scroll-mt-20 py-12 sm:py-16"
    >
      <h2 class="text-2xl font-semibold text-highlighted">
        Customize
      </h2>
      <p class="mt-2 mb-8 max-w-xl text-muted">
        The accent, the radius and the page color are variables. Try them here, then copy the lines into your project.
      </p>
      <ThemeLab />
    </UContainer>

    <UContainer class="border-t border-stroke py-12 sm:py-16">
      <div class="mx-auto max-w-2xl">
        <h2 class="text-2xl font-semibold text-highlighted">
          Install
        </h2>
        <p class="mt-2 text-muted">
          You need a Nuxt 4 project. The layer brings Nuxt UI with it.
        </p>
        <div class="mt-6 space-y-4">
          <CodeBlock
            label="Terminal"
            :code="install"
          />
          <CodeBlock
            label="nuxt.config.ts"
            :code="config"
          />
          <CodeBlock
            label="app/assets/css/main.css"
            :code="styles"
          />
        </div>
        <div class="mt-6 flex gap-3">
          <UButton
            to="/components"
            label="See the components"
          />
          <UButton
            to="/tokens"
            color="neutral"
            variant="outline"
            label="Tokens"
          />
          <UButton
            to="https://github.com/miguilimzero/nuxt-ui-ink#readme"
            target="_blank"
            color="neutral"
            variant="outline"
            label="Read the README"
          />
        </div>
      </div>
    </UContainer>
  </div>
</template>
