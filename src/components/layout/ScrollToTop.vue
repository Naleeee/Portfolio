<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { IconArrowUp } from "@tabler/icons-vue";

const visible = ref(false);

function onScroll() {
  visible.value = window.scrollY > 600;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <Transition name="fade">
    <button
      v-if="visible"
      class="bg-primary-400 hover:bg-primary-400/80 fixed right-6 bottom-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:scale-110"
      type="button"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <IconArrowUp :size="24" stroke-width="2" />
    </button>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
