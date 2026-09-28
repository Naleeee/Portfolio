<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { IconDeviceGamepad2 } from "@tabler/icons-vue";

const { t } = useI18n();
useHead({
  title: () => t("projects.flare.title"),
  meta: [{ name: "description", content: () => t("projects.flare.metaDescription") }],
});

import FlareLogo from "@/assets/images/Projects/FlareLogo.webp";
import MapPreview from "@/assets/images/Projects/Flare/MapPreview.webp";
import FlarePathfinding from "@/assets/images/Projects/Flare/FlarePathfinding.mp4?url";
import PlayerPreview from "@/assets/images/Projects/Flare/PlayerPreview.mp4?url";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import CSharpLogo from "@/assets/images/Projects/TechIcons/CSharp.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import UnityLogo from "@/assets/images/Projects/TechIcons/Unity.svg?url";

function openProject() {
  window.open("https://naleeee.itch.io/flare", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      :key="$i18n.locale"
      :description="t('projects.flare.description')"
      :role="t('projects.flare.role')"
      :duration="t('projects.flare.duration')"
      :illustration="FlareLogo"
      title="Flare"
    >
      <AutoSlidingPictures
        :images="[
          { url: UnityLogo, name: 'Unity', darkInvert: true },
          { url: CSharpLogo, name: 'CSharp' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitHubLogo, name: 'GitHub', darkInvert: true },
        ]"
      />
      <ButtonComponent
        :icon="IconDeviceGamepad2"
        :title="t('projects.flare.cta')"
        color-class="bg-flare-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.flare.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p v-for="(paragraph, i) in t('projects.flare.detailsText').split('|')" :key="i">{{ paragraph }}</p>
        <iframe
          class="aspect-video w-full rounded-2xl"
          src="https://www.youtube.com/embed/qgHc6x0Rla4?si=NofD1YfFMaWvS7OV"
          title="Flare gameplay demo video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          loading="lazy"
        />
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.flare.storyHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.flare.storyQuote") }}</p>
          <p>{{ t("projects.flare.storyText") }}</p>
        </div>
        <div class="flex flex-col justify-center gap-4 md:flex-row">
          <img class="shadow-elevated w-full rounded-2xl md:max-w-[70%]" :src="MapPreview" alt="Map preview" />
          <video class="shadow-elevated rounded-2xl md:max-w-[30%]" autoplay loop muted playsinline preload="metadata">
            <source :src="PlayerPreview" type="video/mp4" />
          </video>
        </div>
      </div>
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.flare.flowHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p v-for="(paragraph, i) in t('projects.flare.flowText').split('|')" :key="i">{{ paragraph }}</p>
        <video class="shadow-elevated w-full rounded-2xl" autoplay loop muted playsinline preload="metadata">
          <source :src="FlarePathfinding" type="video/mp4" />
        </video>
      </div>
    </div>
  </div>
</template>
