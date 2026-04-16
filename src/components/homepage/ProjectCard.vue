<script setup lang="ts">
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";

interface ProjectCardProps {
  name: string;
  description: string;
  color: string;
  logo: string;
  route: string;
  delay?: number;
  hero?: boolean;
}

const props = withDefaults(defineProps<ProjectCardProps>(), {
  delay: 0,
  hero: false,
});
</script>

<template>
  <FadeContent
    :blur="true"
    :delay="props.delay"
    class="flex w-full flex-col gap-4 transition-transform duration-300 ease-in-out hover:scale-[1.02]"
  >
    <router-link :to="`/projects/${props.route}`" class="flex h-full flex-col gap-4">
      <div
        class="shadow-card flex w-full flex-col justify-center rounded-3xl p-[8%]"
        :class="[props.color, props.hero ? 'aspect-[4/3] md:aspect-auto md:flex-1' : 'aspect-[4/3]']"
      >
        <img
          class="mx-auto max-h-[60%] w-auto max-w-full rounded-md object-contain"
          :src="props.logo"
          :alt="`${props.name} project logo`"
        />
      </div>
      <div class="family-momcake flex min-w-0 flex-col uppercase">
        <h3 class="truncate text-xl font-bold md:text-2xl lg:text-3xl">{{ props.name }}</h3>
        <p class="truncate text-xs md:text-sm lg:text-base">{{ props.description }}</p>
      </div>
    </router-link>
  </FadeContent>
</template>
