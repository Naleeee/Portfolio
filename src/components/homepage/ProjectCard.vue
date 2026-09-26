<script setup lang="ts">
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";

interface ProjectCardProps {
  name: string;
  description: string;
  color: string;
  logo: string;
  route: string;
  cols?: number;
  rows?: number;
  delay?: number;
}

const props = withDefaults(defineProps<ProjectCardProps>(), {
  cols: 1,
  rows: 1,
  delay: 0,
});
</script>

<template>
  <FadeContent
    class="flex w-full flex-col gap-4 transition-transform duration-300 ease-in-out hover:scale-102 md:col-span-(--cols) md:row-span-(--rows)"
    :style="{ '--cols': props.cols, '--rows': props.rows }"
    :blur="true"
    :delay="props.delay"
  >
    <router-link class="flex h-full flex-col gap-4" :to="`/projects/${props.route}`">
      <div
        class="shadow-card flex aspect-4/3 min-h-0 w-full flex-col justify-center rounded-3xl p-6 md:aspect-auto md:flex-1"
        :class="props.color"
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
