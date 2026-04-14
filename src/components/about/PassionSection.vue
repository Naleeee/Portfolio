<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  imagePath: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="flex flex-row items-center gap-4">
      <img :src="props.imagePath" class="w-15" :alt="`${props.title} icon`" />
      <h2 class="text-xl font-bold">{{ props.title }}</h2>
    </div>
    <div>
      <slot />
    </div>
  </div>
</template>
