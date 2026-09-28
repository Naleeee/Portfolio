<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { IconExternalLink } from "@tabler/icons-vue";

const { t } = useI18n();
useHead({
  title: () => t("projects.volt.title"),
  meta: [{ name: "description", content: () => t("projects.volt.metaDescription") }],
});

import VoltLogo from "@/assets/images/Projects/VoltLogo.webp";
import EditExercise from "@/assets/images/Projects/Volt/EditExercise.jpg";
import ExercisesList from "@/assets/images/Projects/Volt/ExercisesList.jpg";
import RepExerciseInProgress from "@/assets/images/Projects/Volt/RepExerciseInProgress.jpg";
import TimeExerciseInProgress from "@/assets/images/Projects/Volt/TimeExerciseInProgress.jpg";
import WorkoutActive from "@/assets/images/Projects/Volt/WorkoutActive.jpg";
import WorkoutList from "@/assets/images/Projects/Volt/WorkoutList.jpg";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import AndroidLogo from "@/assets/images/Projects/TechIcons/Android.svg?url";
import DrizzleLogo from "@/assets/images/Projects/TechIcons/Drizzle.svg?url";
import ExpoLogo from "@/assets/images/Projects/TechIcons/Expo.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import JestLogo from "@/assets/images/Projects/TechIcons/Jest.svg?url";
import ReactLogo from "@/assets/images/Projects/TechIcons/React.svg?url";
import SQLiteLogo from "@/assets/images/Projects/TechIcons/SQLite.svg?url";
import TailwindLogo from "@/assets/images/Projects/TechIcons/Tailwind CSS.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";
import ZustandLogo from "@/assets/images/Projects/TechIcons/Zustand.svg?url";

const libraryShots = [
  { src: WorkoutList, alt: "Volt home screen with weekly stats and routines" },
  { src: ExercisesList, alt: "Volt exercise library with search and type filters" },
  { src: EditExercise, alt: "Volt edit exercise form with a GIF preview" },
];

const sessionShots = [
  { src: WorkoutActive, alt: "Volt session checklist with the current exercise set table" },
  { src: RepExerciseInProgress, alt: "Volt rep focus view with the rep stepper" },
  { src: TimeExerciseInProgress, alt: "Volt hold timer focus view" },
];

function openProject() {
  window.open("https://github.com/Naleeee/Volt", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      :key="$i18n.locale"
      :description="t('projects.volt.description')"
      :role="t('projects.volt.role')"
      :duration="t('projects.volt.duration')"
      :illustration="VoltLogo"
      title="Volt"
    >
      <AutoSlidingPictures
        :images="[
          { url: ReactLogo, name: 'React' },
          { url: TypeScriptLogo, name: 'TypeScript' },
          { url: ExpoLogo, name: 'Expo', darkInvert: true },
          { url: SQLiteLogo, name: 'SQLite' },
          { url: DrizzleLogo, name: 'Drizzle' },
          { url: TailwindLogo, name: 'Tailwind' },
          { url: ZustandLogo, name: 'Zustand', darkInvert: true },
          { url: JestLogo, name: 'Jest' },
          { url: AndroidLogo, name: 'Android' },
          { url: GitHubLogo, name: 'GitHub', darkInvert: true },
        ]"
      />
      <ButtonComponent
        :icon="IconExternalLink"
        :title="t('projects.volt.cta')"
        color-class="bg-volt-primary"
        text-class="text-volt-ink"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.volt.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p v-for="(paragraph, i) in t('projects.volt.detailsText').split('|')" :key="i">{{ paragraph }}</p>
        <div class="grid grid-cols-3 gap-3 md:gap-6">
          <img
            v-for="shot in libraryShots"
            :key="shot.src"
            class="shadow-card w-full rounded-2xl ring-1 ring-black/10 dark:ring-white/10"
            :src="shot.src"
            :alt="shot.alt"
            loading="lazy"
          />
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.volt.whatHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.volt.whatQuote") }}</p>
          <p>{{ t("projects.volt.whatText") }}</p>
        </div>
        <div class="grid grid-cols-3 gap-3 md:gap-6">
          <img
            v-for="shot in sessionShots"
            :key="shot.src"
            class="shadow-card w-full rounded-2xl ring-1 ring-black/10 dark:ring-white/10"
            :src="shot.src"
            :alt="shot.alt"
            loading="lazy"
          />
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.volt.offlineHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.volt.offlineQuote") }}</p>
          <p>{{ t("projects.volt.offlineText") }}</p>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.volt.buildHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.volt.buildText") }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
