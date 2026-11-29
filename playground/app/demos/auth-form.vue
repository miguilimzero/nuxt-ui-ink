<script setup lang="ts">
const fields = [
  { name: 'email', type: 'email' as const, label: 'Email', placeholder: 'you@example.com' },
  { name: 'password', type: 'password' as const, label: 'Password' },
  { name: 'remember', type: 'checkbox' as const, label: 'Remember me' }
]
</script>

<template>
  <div class="space-y-6">
    <Row>
      <UCard class="w-96">
        <UAuthForm title="Sign in" description="Enter your details to continue." icon="i-solar-user-bold" :fields="fields" :providers="[{ label: 'Continue with GitHub', icon: 'i-simple-icons-github', color: 'neutral', variant: 'outline' }]" />
      </UCard>
    </Row>
  </div>
</template>
