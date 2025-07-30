<script setup lang="ts">
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";
import HomeVisual from "@/components/homepage/HomeVisual.vue";
</script>

<template>
  <div class="flex h-full flex-col gap-2">
    <HomeVisual />
    <div class="flex flex-col justify-center gap-4 px-[10vw] py-8 md:px-[15vw]">
      <h1 class="family-momcake mb-8 text-xl font-semibold uppercase md:text-3xl">Explore my experiences</h1>
      <ExperienceSection />
    </div>
  </div>
</template>
