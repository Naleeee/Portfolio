<script setup lang="ts">
import { IconClock, IconUser } from "@tabler/icons-vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
  illustration: {
    type: String,
  },
  illustrationType: {
    type: String as () => "image" | "video",
    default: "image",
  },
});
</script>

<template>
  <div
    class="bg-background-200 flex w-full flex-col items-center justify-start gap-6 px-[10vw] py-[10vw] lg:h-[100vh] lg:flex-row-reverse lg:justify-center lg:gap-20 lg:px-[15vw] lg:pt-[10vh]"
  >
    <div class="flex w-full max-w-[450px] flex-col gap-4">
      <div class="flex w-full flex-col gap-4">
        <div class="flex flex-col gap-2">
          <h1 class="text-3xl font-bold uppercase">{{ props.title }}</h1>
          <p class="!text-start">{{ props.description }}</p>
        </div>
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2">
            <IconUser class="h-auto min-w-[40px]" stroke-width="1" />
            <p class="!text-start !text-base text-gray-600">{{ props.role }}</p>
          </div>
          <div class="flex items-center gap-2">
            <IconClock class="h-auto min-w-[40px]" stroke-width="1" />
            <p class="!text-start !text-base text-gray-600">{{ props.duration }}</p>
          </div>
        </div>
      </div>
      <slot class="w-full" />
    </div>
    <img
      v-if="props.illustrationType == 'image'"
      class="h-auto w-full rounded-xl shadow-2xl lg:w-[40vw]"
      :src="props.illustration"
      alt="Medali illustration"
    />
    <video class="h-auto w-full rounded-xl shadow-2xl lg:w-[40vw]" v-else autoplay loop muted>
      <source :src="illustration" type="video/mp4" />
    </video>
  </div>
</template>
