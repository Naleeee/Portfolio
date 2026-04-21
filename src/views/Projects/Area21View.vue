<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { IconExternalLink } from "@tabler/icons-vue";

const { t } = useI18n();
useHead({ title: () => t("projects.area21.title") });

import WhatIsAnArea from "@/assets/images/Projects/Area21/WhatIsAnArea.png";
import WebPreview from "@/assets/images/Projects/Area21/WebPreview.webp";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import BrowserFrame from "@/components/BrowserFrame.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import AndroidLogo from "@/assets/images/Projects/TechIcons/Android.svg?url";
import DockerLogo from "@/assets/images/Projects/TechIcons/Docker.svg?url";
import ExpressLogo from "@/assets/images/Projects/TechIcons/Express.svg?url";
import FigmaLogo from "@/assets/images/Projects/TechIcons/Figma.svg?url";
import GitLabLogo from "@/assets/images/Projects/TechIcons/GitLab.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import NextJsLogo from "@/assets/images/Projects/TechIcons/Next.js.svg?url";
import ReactLogo from "@/assets/images/Projects/TechIcons/React.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";

function openProject() {
  window.open("https://github.com/Naleeee/Area-21", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      :key="$i18n.locale"
      title="Area 21"
      :description="t('projects.area21.description')"
      :role="t('projects.area21.role')"
      :duration="t('projects.area21.duration')"
      :illustration="WhatIsAnArea"
    >
      <AutoSlidingPictures
        :images="[
          { url: ReactLogo, name: 'React' },
          { url: TypeScriptLogo, name: 'TypeScript' },
          { url: AndroidLogo, name: 'Android' },
          { url: NextJsLogo, name: 'Next.js', darkInvert: true },
          { url: ExpressLogo, name: 'Express.js', darkInvert: true },
          { url: DockerLogo, name: 'Docker' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitLabLogo, name: 'GitLab' },
          { url: FigmaLogo, name: 'Figma' },
        ]"
      />
      <ButtonComponent
        :icon="IconExternalLink"
        :title="t('projects.area21.cta')"
        color-class="bg-area-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.area21.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>{{ t("projects.area21.detailsText") }}</p>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.area21.whatHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.area21.whatQuote") }}</p>
          <p>{{ t("projects.area21.whatText") }}</p>
        </div>
      </div>

      <BrowserFrame url="area-21.app">
        <img :src="WebPreview" alt="Web preview" class="block w-full border-0" />
      </BrowserFrame>
    </div>
  </div>
</template>
