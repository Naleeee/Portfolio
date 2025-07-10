<script setup lang="ts">
import { ref, computed } from 'vue';
import TagComponent from '@/components/TagComponent.vue';
import ExperienceRow from '@/components/Homepage/ExperienceRow.vue';
import { ExperiencesList } from '@/staticData/experiences';
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';

const activeExperience = ref(0);

const currentExperience = computed(() => ExperiencesList[activeExperience.value]);

const logoUrl = computed(() =>
  currentExperience.value.logo
    ? new URL(`/src/assets/images/Experiences/${currentExperience.value.logo}`, import.meta.url)
        .href
    : '',
);

function setActiveExperience(index: number) {
  console.log('Setting active experience to:', index);
  activeExperience.value = index;
}
</script>

<template>
  <div class="experience-container">
    <div class="details-container">
      <img
        v-if="logoUrl"
        :src="logoUrl"
        :alt="currentExperience.title + ' logo'"
        style="max-width: 100%; max-height: 200px" />
      <div class="description-container">
        <h2>{{ currentExperience.title }}</h2>
        <p v-html="currentExperience.description"></p>
        <AutoSlidingPictures v-if="currentExperience.technos" :images="currentExperience.technos" />
        <div v-if="currentExperience.tags" class="tags">
          <TagComponent v-for="(tag, idx) in currentExperience.tags" :key="idx" :title="tag" />
        </div>
      </div>
    </div>
    <div class="list-container">
      <ExperienceRow
        v-for="(experience, idx) in ExperiencesList"
        :key="experience.company + '-' + idx"
        :companyName="experience.company"
        :startDate="experience.startDate"
        :endDate="experience.endDate"
        :isActive="activeExperience === idx"
        @click="setActiveExperience(idx)" />
    </div>
  </div>
</template>

<style scoped>
.experience-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30px;
  width: 100%;
  max-width: 1400px;
}

.details-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.description-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 30px;
  height: 100%;
  width: 100%;

  p {
    text-align: justify;
    font-size: 16px;
    line-height: 1.5;
  }
}

.list-container {
  display: flex;
  flex-direction: column;
  max-height: 350px;
  overflow-y: auto;
}

.logo-container {
  width: 100%;
  height: 200px;
  background-color: var(--independance);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}
.tags {
  display: flex;
  width: 25vw;
  flex-wrap: wrap;
  gap: 10px;
}

@media (min-width: 1401px) {
  .experience-container {
    flex-direction: row;
    gap: 50px;
  }

  .details-container {
    width: 24vw;
  }

  .list-container {
    width: 100%;
    max-height: 520px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .experience-container {
    flex-direction: row;
    gap: 30px;
  }

  .details-container {
    width: 24vw;
  }

  .list-container {
    width: 100%;
    max-height: 520px;
  }
}
</style>
