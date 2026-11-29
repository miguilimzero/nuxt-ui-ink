<template>
  <footer class="border-t border-stroke">
    <UContainer class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm text-muted">
      <p>MIT. Icons: Solar by 480 Design, CC BY 4.0.</p>
      <div class="flex gap-5">
        <ULink
          :to="REPO"
          target="_blank"
          class="hover:text-highlighted"
        >
          GitHub
        </ULink>
        <ULink
          :to="NPM"
          target="_blank"
          class="hover:text-highlighted"
        >
          npm
        </ULink>
      </div>
    </UContainer>
  </footer>
</template>
