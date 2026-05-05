<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute } from "vue-router";
import { gsap } from "gsap";
import FooterComponent from "@/components/layout/FooterComponent.vue";
import HeaderComponent from "@/components/layout/HeaderComponent.vue";
import PreFooterCTA from "@/components/layout/PreFooterCTA.vue";
import ScrollToTop from "@/components/layout/ScrollToTop.vue";

const route = useRoute();
const showPreFooter = computed(() => route.name !== "NotFound");

const prefersReducedMotion =
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

function onEnter(el: Element, done: () => void) {
  if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  if (prefersReducedMotion) {
    done();
    return;
  }
  gsap.from(el, {
    opacity: 0,
    y: 20,
    duration: 0.4,
    ease: "power2.out",
    onComplete: done,
  });
}

function onLeave(el: Element, done: () => void) {
  if (prefersReducedMotion) {
    done();
    return;
  }
  gsap.to(el, {
    opacity: 0,
    y: -20,
    duration: 0.25,
    ease: "power2.in",
    onComplete: done,
  });
}
</script>

<template>
  <!-- Gradient mesh + grain noise backdrop -->
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div
      class="bg-primary-400/8 dark:bg-primary-400/5 absolute top-[-40%] left-[-30%] h-[50vw] w-[50vw] rounded-full blur-[160px]"
    />
    <div
      class="bg-medali-secondary/12 dark:bg-medali-secondary/6 absolute right-[-20%] bottom-[-30%] h-[40vw] w-[40vw] rounded-full blur-[160px]"
    />
    <div class="absolute inset-0 bg-[url('/noise.png')] opacity-3 mix-blend-overlay dark:opacity-6" />
  </div>

  <a
    class="focus:bg-primary-400 sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-4 focus:py-2 focus:text-white"
    href="#main-content"
  >
    Skip to content
  </a>
  <HeaderComponent />
  <main id="main-content" class="no-scrollbar h-full pt-17.5">
    <RouterView v-slot="{ Component, route: viewRoute }">
      <Transition :css="false" mode="out-in" @enter="onEnter" @leave="onLeave">
        <component :is="Component" :key="viewRoute.fullPath" />
      </Transition>
    </RouterView>
    <PreFooterCTA v-if="showPreFooter" />
  </main>
  <FooterComponent />
  <ScrollToTop />
</template>
