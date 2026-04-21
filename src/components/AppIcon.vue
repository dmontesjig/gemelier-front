<script setup lang="ts">
import { computed } from "vue";
import { icons, type IconName } from "../icons";

interface Props {
  name: IconName;
}

const props = defineProps<Props>();

const iconComponent = computed(() => icons[props.name]);
</script>

<template>
  <component :is="iconComponent" />
</template>
