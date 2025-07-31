<script setup lang="ts">
import { IconUser, IconArrowRight } from "@tabler/icons-vue";

const props = defineProps({
  title: {
    type: String,
  },
  icon: {
    type: Object,
    default: IconUser,
  },
  link: {
    type: Function,
  },
  colorClass: {
    type: String,
  },
});
</script>

<template>
  <button
    class="whitespace-no-wrap relative flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-4xl px-5 py-3 font-semibold transition duration-300 outline-none md:w-[300px]"
    :class="colorClass"
    type="button"
    @click="props.link && props.link()"
  >
    <component :is="icon" class="text-text-secondary h-7 w-7" v-if="icon" />
    <span class="!text-text-secondary">{{ props.title }}</span>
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
