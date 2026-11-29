<script setup lang="ts">
const users = [
  { name: 'Ana Lima', role: 'Designer' },
  { name: 'Bo Chen', role: 'Engineer' },
  { name: 'Cy Diaz', role: 'Support' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-full max-w-md">
        <UPageList divide>
          <UPageCard v-for="user in users" :key="user.name" variant="ghost" to="/components/page-list">
            <template #body>
              <UUser :name="user.name" :description="user.role" :avatar="{ alt: user.name }" />
            </template>
          </UPageCard>
        </UPageList>
      </UCard>
      <UPageColumns class="w-full">
        <UPageCard v-for="user in users" :key="user.name" :title="user.name" :description="user.role" />
      </UPageColumns>
    </Row>
  </div>
</template>
