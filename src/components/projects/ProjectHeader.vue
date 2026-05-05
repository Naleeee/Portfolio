<script setup lang="ts">
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import SplitText from "@/TextAnimations/SplitText/SplitText.vue";
import { IconClock, IconUser } from "@tabler/icons-vue";
import AnimatedContent from "@/Animations/AnimatedContent/AnimatedContent.vue";

interface ProjectHeaderProps {
  title: string;
  description: string;
  role: string;
  duration: string;
  illustration?: string;
  illustrationFallback?: string;
  illustrationType?: "image" | "video";
}

const props = withDefaults(defineProps<ProjectHeaderProps>(), {
  illustration: "",
  illustrationFallback: "",
  illustrationType: "image",
});

function videoMime(url: string) {
  return /\.webm(\?|$)/i.test(url) ? "video/webm" : "video/mp4";
}
</script>

<template>
  <section class="lg:flex lg:min-h-[calc(100dvh-70px)] lg:items-center">
    <div
      class="page-container flex w-full flex-col justify-start gap-6 py-16 md:py-20 lg:flex-row-reverse lg:items-center lg:justify-center lg:gap-20 lg:py-0"
    >
      <div class="flex w-full flex-col gap-4 lg:max-w-112.5">
        <div class="flex w-full flex-col gap-4">
          <div class="flex flex-col gap-2">
            <SplitText
              class="!text-start !text-5xl font-bold md:!text-[4rem]"
              :text="props.title"
              :duration="0.5"
              tag="h1"
            />
            <SplitText class="!text-start" :text="props.description" :delay="30" />
          </div>
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <IconUser class="h-auto min-w-10" stroke-width="1" />
              <DecryptedText :text="props.role" :speed="90" sequential animate-on="view" use-original-chars-only />
            </div>
            <div class="flex items-center gap-2">
              <IconClock class="h-auto min-w-10" stroke-width="1" />
              <DecryptedText :text="props.duration" :speed="90" sequential animate-on="view" use-original-chars-only />
            </div>
          </div>
        </div>
        <slot class="w-full" />
      </div>
      <AnimatedContent
        v-if="props.illustrationType == 'image'"
        :distance="120"
        :reverse="true"
        :duration="0.8"
        :initial-opacity="0"
        :animate-opacity="true"
        :scale="0.97"
        :threshold="0.1"
        :delay="0"
        direction="horizontal"
        ease="power3.out"
      >
        <img
          class="shadow-elevated h-auto w-full rounded-2xl lg:w-[40vw]"
          :src="props.illustration"
          :alt="`${props.title} illustration`"
        />
      </AnimatedContent>
      <video
        v-else
        class="shadow-elevated h-auto w-full rounded-2xl lg:w-[40vw]"
        autoplay
        loop
        muted
        playsinline
        preload="metadata"
      >
        <source :src="illustration" :type="videoMime(illustration)" />
        <source
          v-if="illustrationFallback"
          :src="illustrationFallback"
          :type="videoMime(illustrationFallback)"
        />
      </video>
    </div>
  </section>
</template>
