<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";

const now = ref(new Date());

const formatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Europe/Madrid",
});

const formattedDateTime = computed(() => formatter.format(now.value));

let intervalId: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  intervalId = setInterval(() => {
    now.value = new Date();
  }, 1000);
});

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});
</script>

<template>
  <div class="current-time">
    <p class="text-[var(--neutral-600)] mt-1">{{ formattedDateTime }}</p>
  </div>
</template>

<style scoped></style>
