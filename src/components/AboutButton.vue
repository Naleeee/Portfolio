<script setup lang="ts">
import { IconUser, IconArrowRight } from "@tabler/icons-vue";
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <button
    class="text-text-secondary bg-secondary-300 relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-4xl border px-5 py-3 font-semibold transition duration-300 outline-none md:w-[250px]"
    type="button"
    @click="router.push('/about')"
  >
    <IconUser class="h-7 w-7 flex-shrink-0" />
    <span class="!text-text-secondary">About me</span>
    <span
      class="text-text-secondary absolute top-1/2 right-5 flex -translate-y-1/2 items-center overflow-visible"
      aria-hidden="true"
    >
      <IconArrowRight
        class="text-text-secondary relative h-5 w-5 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:opacity-0"
      />
    </span>
  </button>
</template>

<style scoped>
button:hover .group-hover\:translate-x-0 {
  transform: translateX(0) !important;
  opacity: 1 !important;
}
</style>
