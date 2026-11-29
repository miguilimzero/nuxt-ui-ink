<template>
  <div class="space-y-6">
    <Row>
      <UError :error="{ statusCode: 404, statusMessage: 'Page not found', message: 'The page you are looking for does not exist.' }" class="min-h-0 w-full py-10" />
    </Row>
  </div>
</template>
