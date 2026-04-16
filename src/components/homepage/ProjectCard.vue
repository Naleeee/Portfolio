<script setup lang="ts">
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";

interface ProjectCardProps {
  name: string;
  description: string;
  color: string;
  logo: string;
  route: string;
  delay?: number;
}

const props = withDefaults(defineProps<ProjectCardProps>(), {
  delay: 0,
});
</script>

<template>
  <FadeContent
    :blur="true"
    :delay="props.delay"
    class="flex w-full flex-col gap-6 transition-transform duration-300 ease-in-out hover:scale-[1.02]"
  >
    <router-link :to="`/projects/${props.route}`" class="flex flex-col gap-6">
      <div
        class="shadow-card flex aspect-[4/3] w-full flex-col justify-center rounded-3xl p-[8%] md:min-h-[280px]"
        :class="`${props.color}`"
      >
        <img
          class="mx-auto max-h-[60%] w-auto max-w-full rounded-md object-contain"
          :src="props.logo"
          :alt="`${props.name} project logo`"
        />
      </div>
      <div class="family-momcake flex flex-col uppercase">
        <h3 class="!text-3xl font-bold">{{ props.name }}</h3>
        <p class="text-sm md:text-lg">{{ props.description }}</p>
      </div>
    </router-link>
  </FadeContent>
</template>
