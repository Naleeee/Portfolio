<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconExternalLink } from "@tabler/icons-vue";

useHead({ title: "Area 21 — Nathan LEMALE" });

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
      title="Area 21"
      description="IFTTT-style automation platform — mobile and web"
      role="Desktop/mobile front-end developer, UX/UI Designer"
      duration="8 weeks"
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
        title="View project"
        color-class="bg-area-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          children="Project Details"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>
          Area 21 is my take on Epitech's third-year “Area” project. As a team of 4, we built a mobile app, a web
          dashboard and a backend API. The platform lets users create automation workflows called AREAs.
        </p>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          children="What is an AREA ?"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>
            An AREA combines a trigger with a reaction. When a specific event occurs, an action is automatically
            executed.
          </p>
          <p>
            For example, when an email is received, a new task is automatically added to your to-do list reminding you
            to check it.
          </p>
        </div>
      </div>

      <BrowserFrame url="area-21.app">
        <img :src="WebPreview" alt="Web preview" class="block w-full border-0" />
      </BrowserFrame>
    </div>
  </div>
</template>
