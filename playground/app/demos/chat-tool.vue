<template>
  <div class="space-y-6">
    <Row>
      <div class="w-full max-w-md space-y-3">
        <UChatTool text="Searched the catalog" suffix="12 results" icon="i-solar-magnifier-linear" />
        <UChatTool text="Reading the price history" loading />
        <UChatTool text="Compared three models" variant="card" default-open>
          <p class="text-sm text-muted">
            SER8, UM890 Pro and K8 Plus, by price and memory.
          </p>
        </UChatTool>
        <UChatTool text="Could not reach the store" error variant="card" />
      </div>
    </Row>
  </div>
</template>
