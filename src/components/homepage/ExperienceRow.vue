<script setup lang="ts">
import { IconChevronRight } from "@tabler/icons-vue";

defineEmits<{ click: [] }>();

interface ExperienceRowProps {
  isActive?: boolean;
  companyName: string;
  startDate: string;
  endDate: string;
}

const props = withDefaults(defineProps<ExperienceRowProps>(), {
  isActive: false,
});
</script>

<template>
  <button
    :class="[
      'group flex min-h-[48px] w-full cursor-pointer items-center justify-center transition-colors duration-300 hover:bg-gray-50 dark:hover:bg-white/5',
      'flex-row',
      props.isActive
        ? 'bg-primary-400/10 border-primary-400 border-l-2'
        : 'border-l-2 border-transparent bg-transparent',
    ]"
    type="button"
    @click="$emit('click')"
  >
    <div
      class="flex items-center transition-transform duration-300"
      :class="{
        'translate-x-0 opacity-100': props.isActive,
        '-translate-x-2.5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100': !props.isActive,
      }"
    >
      <IconChevronRight class="text-secondary-300" :size="30" stroke-width="1" aria-hidden="true" />
    </div>

    <div
      class="flex h-full w-full flex-col items-start border-b border-gray-300 py-2 transition-colors duration-300 md:min-h-[65px] md:flex-row md:items-center md:justify-between md:gap-2.5 md:px-2.5"
    >
      <p class="font-momcake w-full text-start text-lg font-bold whitespace-nowrap md:text-xl xl:text-2xl">
        {{ props.companyName }}
      </p>
      <p class="text-start text-xs whitespace-nowrap md:text-base">{{ props.startDate }} - {{ props.endDate }}</p>
    </div>
  </button>
</template>
