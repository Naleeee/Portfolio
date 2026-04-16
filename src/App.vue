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
    <div class="bg-primary-400/8 absolute -top-[40%] -left-[30%] h-[50vw] w-[50vw] rounded-full blur-[160px]" />
    <div
      class="bg-medali-secondary/12 absolute -right-[20%] -bottom-[30%] h-[40vw] w-[40vw] rounded-full blur-[160px]"
    />
    <div class="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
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
