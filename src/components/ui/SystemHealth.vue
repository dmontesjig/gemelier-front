<script setup lang="ts">
import SystemHealthIcon from "../../icons/SystemHealth.vue";
</script>

<template>
  <div
    class="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-[var(--primary-50)] to-white rounded-lg border border-[var(--primary-200)]"
    style="border-radius: 8px"
  >
    <SystemHealthIcon />
    <div>
      <p class="text-sm font-semibold text-[var(--neutral-900)]">
        Estado del Sistema
      </p>
      <p class="text-xs text-[var(--neutral-600)]">Operativo • En vivo</p>
    </div>
  </div>
</template>

<style scoped></style>
