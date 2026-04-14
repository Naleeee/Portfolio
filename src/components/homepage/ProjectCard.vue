<script setup lang="ts">
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";

interface ProjectCardProps {
  name: string;
  description: string;
  color: string;
  logo: string;
  route: string;
}

const props = defineProps<ProjectCardProps>();
</script>

<template>
  <FadeContent
    :blur="true"
    class="flex w-full flex-col gap-6 transition-transform duration-300 ease-in-out hover:scale-105"
  >
    <router-link :to="`/projects/${props.route}`" class="flex flex-col gap-6">
      <div class="flex h-[400px] w-full flex-col justify-center rounded-3xl p-[8%] shadow-xl" :class="`${props.color}`">
        <img class="h-full w-full rounded-md object-contain" :src="props.logo" :alt="`${props.name} project logo`" />
      </div>
      <div class="family-momcake flex flex-col uppercase">
        <h3 class="!text-3xl font-bold">{{ props.name }}</h3>
        <p class="text-sm md:text-lg">{{ props.description }}</p>
      </div>
    </router-link>
  </FadeContent>
</template>
