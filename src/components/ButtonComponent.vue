<script setup lang="ts">
import { IconArrowRight } from "@tabler/icons-vue";
import type { Component } from "vue";

interface ButtonProps {
  title?: string;
  icon?: Component;
  colorClass?: string;
}

defineProps<ButtonProps>();

const emit = defineEmits<{
  click: [];
}>();
</script>

<template>
  <button
    class="group whitespace-no-wrap relative flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-4xl px-5 py-3 pr-12 font-semibold transition duration-300 outline-none md:w-auto md:min-w-[240px]"
    :class="colorClass"
    type="button"
    @click="emit('click')"
  >
    <component :is="icon" v-if="icon" class="text-text-secondary h-7 w-7" />
    <span class="!text-text-secondary">{{ title }}</span>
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
