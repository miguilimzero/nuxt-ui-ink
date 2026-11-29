<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'] as const
const badgeVariants = ['solid', 'outline', 'soft', 'subtle'] as const
const progress = ref(62)
const carousel = ['One', 'Two', 'Three', 'Four']
</script>

<template>
  <Demo title="Button · primary and neutral">
    <UButton
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      :label="variant"
    />
    <UButton
      v-for="variant in variants"
      :key="variant"
      color="neutral"
      :variant="variant"
      :label="variant"
    />
  </Demo>
  <Demo title="Button · colors, sizes, states">
    <UButton
      v-for="color in colors"
      :key="color"
      :color="color"
      :label="color"
    />
    <UButton
      v-for="color in colors"
      :key="color"
      :color="color"
      variant="subtle"
      :label="color"
    />
    <UButton
      v-for="size in (['xs', 'sm', 'md', 'lg', 'xl'] as const)"
      :key="size"
      :size="size"
      icon="i-solar-add-bold"
      :label="size"
    />
    <UButton
      loading
      label="Loading"
    />
    <UButton
      disabled
      label="Disabled"
    />
    <UButton
      color="neutral"
      variant="outline"
      icon="i-solar-settings-bold"
      square
    />
    <UFieldGroup>
      <UButton
        color="neutral"
        variant="outline"
        label="Left"
      />
      <UButton
        color="neutral"
        variant="outline"
        label="Middle"
      />
      <UButton
        color="neutral"
        variant="outline"
        label="Right"
      />
    </UFieldGroup>
  </Demo>

  <Demo title="Badge · Chip · Kbd · Avatar">
    <UBadge
      v-for="variant in badgeVariants"
      :key="variant"
      :variant="variant"
      :label="variant"
    />
    <UBadge
      v-for="variant in badgeVariants"
      :key="variant"
      color="neutral"
      :variant="variant"
      :label="variant"
    />
    <UBadge
      v-for="color in colors"
      :key="color"
      :color="color"
      variant="subtle"
      :label="color"
    />
    <UChip
      text="3"
      size="3xl"
    >
      <UButton
        color="neutral"
        variant="outline"
        icon="i-solar-bell-bold"
      />
    </UChip>
    <div class="flex items-center gap-1">
      <UKbd value="meta" />
      <UKbd value="K" />
      <UKbd
        value="esc"
        variant="subtle"
      />
      <UKbd
        value="enter"
        variant="soft"
      />
      <UKbd
        value="tab"
        variant="solid"
      />
    </div>
    <UAvatar
      alt="Ana Lima"
      size="lg"
    />
    <UAvatar icon="i-solar-user-bold" />
    <UAvatarGroup>
      <UAvatar alt="Ana Lima" />
      <UAvatar alt="Bo Chen" />
      <UAvatar alt="Cy Diaz" />
    </UAvatarGroup>
    <UUser
      name="Ana Lima"
      description="Designer"
      :avatar="{ alt: 'Ana Lima' }"
    />
  </Demo>

  <Demo title="Card">
    <UCard
      v-for="variant in (['outline', 'soft', 'subtle', 'solid'] as const)"
      :key="variant"
      :variant="variant"
      class="w-64"
    >
      <template #header>
        <p class="font-medium">
          {{ variant }}
        </p>
      </template>
      <p class="text-sm text-muted">
        A card holds one subject: a heading, a few lines and an action.
      </p>
      <template #footer>
        <UButton
          size="sm"
          label="Open"
        />
      </template>
    </UCard>
  </Demo>

  <Demo title="Alert">
    <UAlert
      v-for="variant in (['outline', 'soft', 'subtle', 'solid'] as const)"
      :key="variant"
      :variant="variant"
      color="neutral"
      icon="i-solar-info-circle-bold"
      :title="`Neutral ${variant}`"
      description="Prices are read every three hours."
      class="w-72"
    />
    <UAlert
      v-for="color in (['success', 'warning', 'error', 'info'] as const)"
      :key="color"
      :color="color"
      variant="subtle"
      icon="i-solar-danger-triangle-bold"
      :title="color"
      description="Something the reader should know."
      class="w-72"
    />
  </Demo>

  <Demo title="Progress · Skeleton · Separator · Empty">
    <div class="w-64 space-y-4">
      <UProgress v-model="progress" />
      <UProgress
        v-model="progress"
        color="secondary"
        size="sm"
      />
      <UProgress animation="carousel" />
      <USeparator label="or" />
      <div class="flex items-center gap-3">
        <USkeleton class="size-10 rounded-full" />
        <div class="grid gap-2">
          <USkeleton class="h-3 w-40" />
          <USkeleton class="h-3 w-28" />
        </div>
      </div>
    </div>
    <UEmpty
      v-for="variant in (['outline', 'soft', 'subtle', 'naked'] as const)"
      :key="variant"
      :variant="variant"
      icon="i-solar-inbox-bold"
      :title="`Nothing here (${variant})`"
      description="New messages show up in this list."
      :actions="[{ label: 'Refresh', color: 'neutral', variant: 'outline' }]"
      class="w-64"
    />
  </Demo>

  <Demo title="Carousel · Collapsible · Marquee">
    <UCarousel
      v-slot="{ item }"
      :items="carousel"
      arrows
      dots
      class="w-72 mb-8"
    >
      <div class="grid h-28 place-items-center rounded-lg bg-stage text-muted">
        {{ item }}
      </div>
    </UCarousel>
    <UCollapsible
      default-open
      class="w-64"
    >
      <UButton
        color="neutral"
        variant="outline"
        label="Details"
        trailing-icon="i-solar-alt-arrow-down-linear"
        block
      />
      <template #content>
        <p class="p-3 text-sm text-muted">
          Collapsed content appears under its trigger.
        </p>
      </template>
    </UCollapsible>
    <UMarquee class="w-72">
      <UBadge
        v-for="name in carousel"
        :key="name"
        color="neutral"
        variant="outline"
        :label="name"
      />
    </UMarquee>
  </Demo>
</template>
