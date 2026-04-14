<script setup lang="ts">
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import TagComponent from "@/components/TagComponent.vue";
import ExperienceRow from "@/components/homepage/ExperienceRow.vue";
import { ExperiencesList } from "@/staticData/Experiences";
import { computed, ref } from "vue";

const activeExperience = ref(0);

const currentExperience = computed(() => ExperiencesList[activeExperience.value]);

const logoUrl = computed(() =>
  currentExperience.value.logo
    ? new URL(`/src/assets/images/Experiences/${currentExperience.value.logo}`, import.meta.url).href
    : "",
);

function setActiveExperience(index: number) {
  activeExperience.value = index;
}

</script>

<template>
  <div class="flex w-full flex-col justify-center gap-5 md:flex-row md:gap-7 xl:gap-12">
    <div class="flex flex-col items-center justify-between gap-7  md:w-[300px]">
      <a
        v-if="logoUrl"
        :href="currentExperience.link"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Visit ${currentExperience.company} website`"
        class="transition-transform duration-300 ease-in-out hover:scale-105"
      >
        <img
          class="max-h-[200px] max-w-full"
          :src="logoUrl"
          :alt="currentExperience.company + ' logo'"
        />
      </a>

      <div class="flex h-full w-full flex-col gap-5">
        <h2 class="text-xl font-semibold">{{ currentExperience.title }}</h2>
        <p class="text-justify text-base leading-relaxed" v-html="currentExperience.description"></p>
        <AutoSlidingPictures
          v-if="currentExperience.technos"
          :images="currentExperience.technos"
        />
        <div v-if="currentExperience.tags" class="flex w-full flex-wrap gap-2.5 ">
          <TagComponent v-for="(tag, idx) in currentExperience.tags" :key="idx" :title="tag" />
        </div>
      </div>
    </div>

    <div class="flex max-h-[350px] w-full flex-col overflow-y-auto md:max-h-[520px] md:w-[70%]">
      <ExperienceRow
        v-for="(experience, idx) in ExperiencesList"
        :key="experience.company + '-' + idx"
        class="cursor-pointer"
        :companyName="experience.company"
        :startDate="experience.startDate"
        :endDate="experience.endDate"
        :isActive="activeExperience === idx"
        @click="setActiveExperience(idx)"
      />
    </div>
  </div>
</template>
