<script setup lang="ts">
import { IconChevronRight } from "@tabler/icons-vue";
import { ref } from "vue";

defineEmits(["click"]);

const props = defineProps({
  isActive: Boolean,
  companyName: String,
  startDate: String,
  endDate: String,
});

const isHovered = ref(false);
</script>

<template>
  <div
    :class="[
      'flex h-full w-full cursor-pointer items-center justify-center transition-colors duration-300 hover:bg-gray-100',
      'flex-row',
      props.isActive ? 'bg-gray-100' : 'bg-transparent',
    ]"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @click="$emit('click')"
  >
    <div
      class="flex items-center transition-transform duration-300"
      :class="{
        'translate-x-0 opacity-100': isHovered || props.isActive,
        '-translate-x-2.5 opacity-0': !(isHovered || props.isActive),
      }"
    >
      <IconChevronRight class="text-secondary-300" :size="30" stroke-width="1" />
    </div>

    <div
      class="flex h-full w-full flex-col items-start border-b border-gray-300 py-2 transition-colors duration-300 md:min-h-[65px] md:flex-row md:items-center md:justify-between md:gap-2.5 md:px-2.5"
    >
      <p class="font-momcake w-full text-lg font-bold whitespace-nowrap md:text-xl xl:text-2xl">
        {{ props.companyName }}
      </p>
      <p class="text-xs whitespace-nowrap md:text-base">{{ props.startDate }} - {{ props.endDate }}</p>
    </div>
  </div>
</template>
