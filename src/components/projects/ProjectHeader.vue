<script setup lang="ts">
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import SplitText from "@/TextAnimations/SplitText/SplitText.vue";
import { IconClock, IconUser } from "@tabler/icons-vue";
import AnimatedContent from "@/Animations/AnimatedContent/AnimatedContent.vue";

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
          <SplitText
            tag="h1"
            class="!text-start !text-[3rem] font-bold md:!text-[4rem]"
            :text="props.title"
            :duration="0.5"
          />
          <SplitText class="!text-start" :text="props.description" :delay="30" />
        </div>
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2">
            <IconUser class="h-auto min-w-[40px]" stroke-width="1" />
            <DecryptedText :text="props.role" :speed="90" sequential animate-on="view" useOriginalCharsOnly />
          </div>
          <div class="flex items-center gap-2">
            <IconClock class="h-auto min-w-[40px]" stroke-width="1" />
            <DecryptedText :text="props.duration" :speed="90" sequential animate-on="view" useOriginalCharsOnly />
          </div>
        </div>
      </div>
      <slot class="w-full" />
    </div>
    <AnimatedContent
      v-if="props.illustrationType == 'image'"
      :distance="700"
      direction="horizontal"
      :reverse="true"
      :duration="1.4"
      ease="power3.out"
      :initial-opacity="0"
      :animate-opacity="true"
      :scale="1"
      :threshold="0.1"
      :delay="0"
    >
      <img
        class="h-auto w-full rounded-xl shadow-2xl lg:w-[40vw]"
        :src="props.illustration"
        :alt="`${props.title} illustration`"
      />
    </AnimatedContent>
    <video class="h-auto w-full rounded-xl shadow-2xl lg:w-[40vw]" v-else autoplay loop muted playsinline preload="metadata">
      <source :src="illustration" type="video/mp4" />
    </video>
  </div>
</template>
