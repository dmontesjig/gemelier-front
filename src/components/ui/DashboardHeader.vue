<script setup lang="ts">
import CurrentTime from "./CurrentTime.vue";
import SystemHealth from "./SystemHealth.vue";
</script>

<template>
  <div
    class="dashboard-header flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
  >
    <div class="">
      <h1 class="text-3xl font-bold text-[var(--neutral-900)]">
        Gemelo Digital de Logroño.es
      </h1>
      <CurrentTime />
    </div>
    <SystemHealth />
  </div>
</template>

<style scoped></style>
