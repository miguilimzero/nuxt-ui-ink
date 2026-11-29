<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UAvatar v-for="size in sizes" :key="size" :size="size" alt="Ana Lima" />
      <UAvatar icon="i-solar-user-bold" />
      <UAvatar src="https://i.pravatar.cc/80?img=12" alt="Bo Chen" />
      <UAvatarGroup>
        <UAvatar alt="Ana Lima" />
        <UAvatar alt="Bo Chen" />
        <UAvatar alt="Cy Diaz" />
      </UAvatarGroup>
      <UAvatarGroup :max="2" size="sm">
        <UAvatar alt="Ana Lima" />
        <UAvatar alt="Bo Chen" />
        <UAvatar alt="Cy Diaz" />
        <UAvatar alt="Dee Park" />
      </UAvatarGroup>
    </Row>
  </div>
</template>
