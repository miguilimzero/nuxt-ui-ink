<script setup lang="ts">
const posts = [
  { title: 'The best mini PCs under $500', description: 'Five models worth their price this month.', date: '2026-11-20', badge: { label: 'Guide' }, image: 'https://picsum.photos/seed/ink1/640/360' },
  { title: 'November price report', description: 'Where prices moved, and by how much.', date: '2026-11-27', badge: { label: 'Report' }, image: 'https://picsum.photos/seed/ink2/640/360' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UBlogPosts class="w-full max-w-3xl">
        <UBlogPost v-for="post in posts" :key="post.title" v-bind="post" to="/components" />
      </UBlogPosts>
      <UBlogPost v-bind="posts[0]" variant="subtle" orientation="horizontal" to="/components" class="w-full max-w-3xl" />
    </Row>
  </div>
</template>
