<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { IconExternalLink } from "@tabler/icons-vue";

const { t } = useI18n();
useHead({ title: () => t("projects.bomberman.title") });

import Preview from "@/assets/images/Projects/Bomberman/Preview.mp4?url";
import Gameplay from "@/assets/images/Projects/Bomberman/Gameplay.mp4?url";
import GameIntro from "@/assets/images/Projects/Bomberman/GameIntro.webp";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import BlenderLogo from "@/assets/images/Projects/TechIcons/Blender.svg?url";
import CPlusPlusLogo from "@/assets/images/Projects/TechIcons/C++.svg?url";
import CMakeLogo from "@/assets/images/Projects/TechIcons/CMake.svg?url";
import DockerLogo from "@/assets/images/Projects/TechIcons/Docker.svg?url";
import GitLabLogo from "@/assets/images/Projects/TechIcons/GitLab.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";

function openProject() {
  window.open("https://github.com/Naleeee/Bomberman", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      :key="$i18n.locale"
      title="Bomberman"
      :description="t('projects.bomberman.description')"
      :role="t('projects.bomberman.role')"
      :duration="t('projects.bomberman.duration')"
      :illustration="Preview"
      illustration-type="video"
    >
      <AutoSlidingPictures
        :images="[
          { url: CPlusPlusLogo, name: 'C++' },
          { url: CMakeLogo, name: 'CMake' },
          { url: BlenderLogo, name: 'Blender' },
          { url: DockerLogo, name: 'Docker' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitLabLogo, name: 'GitLab' },
        ]"
      />
      <ButtonComponent
        :icon="IconExternalLink"
        :title="t('projects.bomberman.cta')"
        color-class="bg-bomberman-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.bomberman.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>{{ t("projects.bomberman.detailsText") }}</p>
        <!-- <iframe -->
        <!--   src="https://www.youtube.com/embed/GiqltAQpOHc?si=7TUyjlD1qSIZfrnH" -->
        <!--   title="Bomberman gameplay demo video" -->
        <!--   frameborder="0" -->
        <!--   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;" -->
        <!--   referrerpolicy="strict-origin-when-cross-origin" -->
        <!--   allowfullscreen -->
        <!--   loading="lazy" -->
        <!--   class="aspect-video w-full rounded-2xl" -->
        <!-- /> -->
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.bomberman.designHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.bomberman.designQuote") }}</p>
          <p>{{ t("projects.bomberman.designText") }}</p>
        </div>
      </div>
      <img :src="GameIntro" alt="Bomberman game intro" class="shadow-elevated rounded-2xl" />
      <video class="shadow-elevated h-auto w-full rounded-2xl" autoplay loop muted playsinline preload="metadata">
        <source :src="Gameplay" type="video/mp4" />
      </video>
    </div>
  </div>
</template>
