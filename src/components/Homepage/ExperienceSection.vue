<script setup lang="ts">
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import ExperienceRow from '@/components/Homepage/ExperienceRow.vue';
import TagComponent from '@/components/TagComponent.vue';
import { ExperiencesList } from '@/staticData/experiences';
import { computed, ref } from 'vue';

const activeExperience = ref(0);

const currentExperience = computed(() => ExperiencesList[activeExperience.value]);

const logoUrl = computed(() =>
  currentExperience.value.logo
    ? new URL(`/src/assets/images/Experiences/${currentExperience.value.logo}`, import.meta.url)
        .href
    : '',
);

function setActiveExperience(index: number) {
  activeExperience.value = index;
}
function OpenLink(link: string) {
  window.open(link, '_blank');
}
</script>

<template>
  <div class="experience-container">
    <div class="details-container">
      <img
        v-if="logoUrl"
        :src="logoUrl"
        :alt="currentExperience.title + ' logo'"
        style="max-width: 100%; max-height: 200px"
        @click="OpenLink(currentExperience.link)" />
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
  padding: 20px;
  width: 100%;
  max-width: 1400px;
  gap: 20px;
}

.details-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 30px;

  img {
    cursor: pointer;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.05);
    }
  }
}

.description-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.tags {
  display: flex;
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

  .description-container {
    padding: 0px 30px;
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

  .description-container {
    padding: 0px 30px;
  }

  .list-container {
    width: 100%;
    max-height: 520px;
  }
}
</style>
