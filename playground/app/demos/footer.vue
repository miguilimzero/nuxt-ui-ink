<script setup lang="ts">
const columns = [
  { label: 'Product', children: [{ label: 'Features' }, { label: 'Pricing' }, { label: 'Changelog' }] },
  { label: 'Company', children: [{ label: 'About' }, { label: 'Contact' }] },
  { label: 'Legal', children: [{ label: 'Privacy' }, { label: 'Terms' }] }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <div class="w-full overflow-hidden rounded-card bg-default shadow-card">
        <UFooter>
          <template #top>
            <UContainer>
              <UFooterColumns :columns="columns" />
            </UContainer>
          </template>
          <template #left>
            <p class="text-sm text-muted">
              © 2026 Acme
            </p>
          </template>
          <template #right>
            <UButton color="neutral" variant="ghost" icon="i-simple-icons-github" aria-label="GitHub" />
          </template>
        </UFooter>
      </div>
    </Row>
  </div>
</template>
