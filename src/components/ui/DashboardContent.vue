<script setup lang="ts"></script>

<template>
  <div
    dir="ltr"
    data-orientation="horizontal"
    data-slot="tabs"
    class="flex flex-col gap-2 w-full"
  >
    <div
      data-state="active"
      data-orientation="horizontal"
      role="tabpanel"
      aria-labelledby="radix-:rk:-trigger-monitorizacion"
      id="radix-:rk:-content-monitorizacion"
      tabindex="0"
      data-slot="tabs-content"
      class="flex-1 outline-none mt-0"
      style="animation-duration: 0s"
    >
      CONTENIDO
    </div>
  </div>
</template>

<style scoped></style>
