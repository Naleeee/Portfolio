<script setup lang="ts">
import { RouterView } from "vue-router";
import FooterComponent from "@/components/layout/FooterComponent.vue";
import HeaderComponent from "@/components/layout/HeaderComponent.vue";
</script>

<template>
  <a
    href="#main-content"
    class="focus:bg-primary-500 sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-4 focus:py-2 focus:text-white"
  >
    Skip to content
  </a>
  <HeaderComponent />
  <main id="main-content" class="no-scrollbar h-full pt-[70px]">
    <RouterView />
  </main>
  <FooterComponent />
</template>
