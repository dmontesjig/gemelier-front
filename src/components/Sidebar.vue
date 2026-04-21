<script setup lang="ts">
import { routes } from "vue-router/auto-routes";
import type { menuItemList } from "../types/navigation";
import AppIcon from "./AppIcon.vue";
import LogoArea from "./LogoArea.vue";
import UserProfile from "./UserProfile.vue";
import { useRoute } from "vue-router";

const route = useRoute();
const props = defineProps<{
  menuItemList: menuItemList;
  activeSection: string;
}>();

const config = {
  areaLogoTitle: "Gemelo Digital",
  areaLogoSubtitle: "Logroño.es",
};

const emit = defineEmits<{
  (e: "navigate", sectionKey: string): void;
}>();
</script>

<template>
  <aside
    class="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-(--neutral-300)"
  >
    <LogoArea
      :title="config.areaLogoTitle"
      :subtitle="config.areaLogoSubtitle"
    ></LogoArea>
    <nav class="flex-1 p-4 space-y-1">
      <a
        v-for="menuItem in menuItemList"
        :key="menuItem.key"
        @click="emit('navigate', menuItem.routeName)"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
          menuItem.routeName === route.name
            ? 'bg-(--primary-500) text-white'
            : 'text-[#1A1A1A] hover:bg-(--neutral-100) hover:text-[#1A1A1A]',
        ]"
        style="border-radius: 8px"
      >
        <AppIcon :name="menuItem.icon"></AppIcon>
        <span class="font-medium">{{ menuItem.label }}</span>
      </a>
    </nav>
    <UserProfile />
  </aside>
</template>
