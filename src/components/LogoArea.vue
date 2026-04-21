<script setup lang="ts">
const props = defineProps<{
  title: string;
  subtitle: string;
}>();
</script>

<template>
  <div class="p-6 border-b border-[var(--neutral-300)]">
    <h1 class="text-xl font-bold text-[#1A1A1A]">{{ title }}</h1>
    <p class="text-sm text-[var(--neutral-600)] mt-1">{{ subtitle }}</p>
  </div>
</template>
