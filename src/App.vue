<script setup lang="ts">
import { ref, computed } from "vue";
import type { menuItemList } from "./types/navigation";
import Sidebar from "./components/Sidebar.vue";
import { RouterView, useRouter } from "vue-router";

const activeSection = ref("dashboard");
const routerKey = useRouter();

const menuItemsList: menuItemList = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: "dashboard",
    routeName: "dashboard",
  },
  {
    key: "Dia",
    label: "Logroño al Día",
    icon: "alDia",
    routeName: "alDia",
  },
  {
    key: "comercio",
    label: "Comercio",
    icon: "comercio",
    routeName: "comercio",
  },
  {
    key: "movilidad",
    label: "Movilidad",
    icon: "movilidad",
    routeName: "movilidad",
  },
  {
    key: "ayuntamiento",
    label: "Hay-Untamiento",
    icon: "ayuntamiento",
    routeName: "ayuntamiento",
  },
  {
    key: "ldp",
    label: "Logroño deporte",
    icon: "ldp",
    routeName: "ldp",
  },
  {
    key: "turismo",
    label: "Turismo",
    icon: "turismo",
    routeName: "turismo",
  },
  {
    key: "servicios",
    label: "Servicios",
    icon: "servicios",
    routeName: "servicios",
  },
  {
    key: "directorio",
    label: "Directorio",
    icon: "directorio",
    routeName: "directorio",
  },
  {
    key: "notificaciones",
    label: "Notificaciones",
    icon: "notificaciones",
    routeName: "notificaciones",
  },
  {
    key: "simulacion",
    label: "Simulación",
    icon: "simulacion",
    routeName: "simulacion",
  },
];

function handleNaviate(routeName: string) {
  routerKey.push({ name: routeName });
}
</script>

<template>
  <div class="min-h-screen bg-[var(--neutral-100)] flex">
    <Sidebar
      :menu-item-list="menuItemsList"
      :active-section="activeSection"
      @navigate="handleNaviate"
    ></Sidebar>
    <RouterView></RouterView>
  </div>
</template>
