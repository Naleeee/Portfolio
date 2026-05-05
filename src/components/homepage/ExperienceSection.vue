<script setup lang="ts">
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import TagComponent from "@/components/TagComponent.vue";
import ExperienceRow from "@/components/homepage/ExperienceRow.vue";
import { ExperiencesList, getExperienceLogo } from "@/staticData/Experiences";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const activeExperience = ref(0);

const currentExperience = computed(() => ExperiencesList[activeExperience.value]);

const logoUrl = computed(() => (currentExperience.value.logo ? getExperienceLogo(currentExperience.value.logo) : ""));

function setActiveExperience(index: number) {
  activeExperience.value = index;
}
</script>

<template>
  <div class="flex w-full flex-col justify-center gap-5 md:flex-row md:items-start md:gap-7 xl:gap-12">
    <div class="flex w-full flex-col items-center justify-between gap-7 md:min-w-0 md:basis-1/3">
      <Transition name="xp" mode="out-in">
        <div :key="activeExperience" class="flex w-full flex-col items-center gap-7">
          <a
            v-if="logoUrl"
            class="transition-transform duration-300 ease-in-out hover:scale-105"
            :href="currentExperience.link"
            :aria-label="`Visit ${currentExperience.company} website`"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              class="max-h-50 max-w-full min-w-30 object-contain"
              :class="{ 'dark:invert': currentExperience.logoDarkInvert }"
              :src="logoUrl"
              :alt="currentExperience.company + ' logo'"
            />
          </a>

          <div class="flex h-full w-full flex-col gap-5">
            <h2 class="text-xl font-semibold">{{ t(`experiences.${currentExperience.key}.title`) }}</h2>
            <p class="text-justify text-base leading-relaxed">
              {{ t(`experiences.${currentExperience.key}.description`) }}
            </p>
            <AutoSlidingPictures v-if="currentExperience.technos" :images="currentExperience.technos" />
            <div v-if="currentExperience.tags" class="flex w-full flex-wrap gap-2.5">
              <TagComponent v-for="(tag, idx) in currentExperience.tags" :key="idx" :title="tag" />
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <div class="flex w-full flex-col md:max-h-130 md:min-w-0 md:basis-2/3 md:overflow-y-auto">
      <ExperienceRow
        v-for="(experience, idx) in ExperiencesList"
        :key="experience.company + '-' + idx"
        class="cursor-pointer"
        :company-name="experience.company"
        :start-date="experience.startDate"
        :end-date="experience.endDate"
        :is-active="activeExperience === idx"
        @click="setActiveExperience(idx)"
      />
    </div>
  </div>
</template>

<style scoped>
.xp-enter-active,
.xp-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    filter 0.3s ease;
}

.xp-enter-from {
  opacity: 0;
  transform: translateY(16px);
  filter: blur(4px);
}

.xp-leave-to {
  opacity: 0;
  transform: translateY(-8px);
  filter: blur(4px);
}
</style>
