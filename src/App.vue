<script setup lang="ts">
import { RouterView } from "vue-router";
import FooterComponent from "@/components/layout/FooterComponent.vue";
import HeaderComponent from "./components/layout/HeaderComponent.vue";
</script>

<template>
  <HeaderComponent />
  <main class="no-scrollbar h-full pt-[70px]">
    <RouterView />
  </main>
  <FooterComponent />
</template>
