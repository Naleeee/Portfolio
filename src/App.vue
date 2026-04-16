<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute } from "vue-router";
import FooterComponent from "@/components/layout/FooterComponent.vue";
import HeaderComponent from "@/components/layout/HeaderComponent.vue";
import PreFooterCTA from "@/components/layout/PreFooterCTA.vue";
import ScrollToTop from "@/components/layout/ScrollToTop.vue";

const route = useRoute();
const showPreFooter = computed(() => route.name !== "NotFound");
</script>

<template>
  <!-- Gradient mesh + grain noise backdrop -->
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div class="bg-primary-400/20 absolute -top-1/3 -left-1/4 h-[80vw] w-[80vw] rounded-full blur-[120px]" />
    <div class="bg-medali-secondary/25 absolute right-0 bottom-0 h-[60vw] w-[60vw] rounded-full blur-[140px]" />
    <div class="absolute inset-0 bg-[url('/noise.png')] opacity-[0.035] mix-blend-overlay" />
  </div>

  <a
    href="#main-content"
    class="focus:bg-primary-500 sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-4 focus:py-2 focus:text-white"
  >
    Skip to content
  </a>
  <HeaderComponent />
  <main id="main-content" class="no-scrollbar h-full pt-[70px]">
    <RouterView />
    <PreFooterCTA v-if="showPreFooter" />
  </main>
  <FooterComponent />
  <ScrollToTop />
</template>
