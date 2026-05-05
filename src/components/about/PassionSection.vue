<script setup lang="ts">
interface PassionSectionProps {
  title: string;
  imagePath: string;
}

const props = defineProps<PassionSectionProps>();
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="flex flex-row items-center gap-4">
      <img class="w-15" :src="props.imagePath" :alt="`${props.title} icon`" />
      <h2 class="text-xl font-bold">{{ props.title }}</h2>
    </div>
    <div>
      <slot />
    </div>
  </div>
</template>
