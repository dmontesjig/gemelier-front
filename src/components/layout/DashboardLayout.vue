<script setup lang="ts">
import DashboardContent from "../ui/DashboardContent.vue";
import DashboardHeader from "../ui/DashboardHeader.vue";
</script>

<template>
  <div class="flex-1 flex flex-col min-w-0">
    <main class="flex-1 overflow-auto">
      <div class="min-h-screen bg-[var(--neutral-100)]">
        <div class="bg-white border-b border-[var(--neutral-300)]">
          <div class="p-4 lg:p-6">
            <section class="dashboard-section">
              <DashboardHeader />
              <DashboardContent />
            </section>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped></style>
