<script setup lang="ts">
import type { IconName } from "../../icons";
import AppIcon from "../AppIcon.vue";
const props = defineProps<{
  iconName: IconName;
}>();
</script>

<template>
  <div class="flex-1 flex flex-col min-w-0">
    <main class="flex-1 overflow-auto">
      <div class="p-4 lg:p-8 space-y-6 bg-[var(--neutral-100)]">
        <div class="flex items-center justify-between">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <div
                class="w-12 h-12 bg-[var(--primary-500)] rounded-lg flex items-center justify-center"
                style="border-radius: 8px"
              >
                <AppIcon :name="iconName"></AppIcon>
              </div>
              <div>
                <h1 class="text-3xl font-bold text-[var(--neutral-900)]">
                  Logroño al Día
                </h1>
                <p class="text-[var(--neutral-600)] text-sm">
                  Noticias, eventos y comunicados oficiales del Ayuntamiento
                </p>
              </div>
            </div>
          </div>
          <div
            class="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[var(--neutral-300)]"
            style="border-radius: 8px"
          >
            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-semibold text-[var(--neutral-900)]"
              >En vivo</span
            >
          </div>
        </div>
        <slot />
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"></div>
      </div>
    </main>
  </div>
</template>

<style scoped></style>
