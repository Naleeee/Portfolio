<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
useHead({
  title: () => t("projects.medali.title"),
  meta: [{ name: "description", content: () => t("projects.medali.metaDescription") }],
});

import MedaliIllustration from "@/assets/images/Projects/Medali/Service.webp";
import MedaliLogin from "@/assets/images/Projects/Medali/Login.webp";
import MedaliAdmin from "@/assets/images/Projects/Medali/Admin.webp";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";
import BrowserFrame from "@/components/BrowserFrame.vue";

import BulmaLogo from "@/assets/images/Projects/TechIcons/Bulma.svg?url";
import ConfluenceLogo from "@/assets/images/Projects/TechIcons/Confluence.svg?url";
import CypressLogo from "@/assets/images/Projects/TechIcons/Cypress.svg?url";
import DockerLogo from "@/assets/images/Projects/TechIcons/Docker.svg?url";
import FigmaLogo from "@/assets/images/Projects/TechIcons/Figma.svg?url";
import GitLabLogo from "@/assets/images/Projects/TechIcons/GitLab.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import MySQLLogo from "@/assets/images/Projects/TechIcons/MySQL.svg?url";
import DotNetLogo from "@/assets/images/Projects/TechIcons/NET core.svg?url";
import SonarQubeLogo from "@/assets/images/Projects/TechIcons/SonarQube.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";
import ViteLogo from "@/assets/images/Projects/TechIcons/Vite.js.svg?url";
import VueLogo from "@/assets/images/Projects/TechIcons/Vue.js.svg?url";
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      :key="$i18n.locale"
      :description="t('projects.medali.description')"
      :role="t('projects.medali.role')"
      :duration="t('projects.medali.duration')"
      :illustration="MedaliIllustration"
      title="Medali"
    >
      <AutoSlidingPictures
        :images="[
          { url: VueLogo, name: 'Vue.js' },
          { url: TypeScriptLogo, name: 'TypeScript' },
          { url: BulmaLogo, name: 'Bulma' },
          { url: ViteLogo, name: 'Vite.js' },
          { url: DotNetLogo, name: '.NET Core' },
          { url: DockerLogo, name: 'Docker' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitLabLogo, name: 'GitLab' },
          { url: FigmaLogo, name: 'Figma' },
          { url: CypressLogo, name: 'Cypress', darkInvert: true },
          { url: SonarQubeLogo, name: 'SonarQube' },
          { url: MySQLLogo, name: 'MySQL' },
          { url: ConfluenceLogo, name: 'Confluence' },
        ]"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.medali.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p v-for="(paragraph, i) in t('projects.medali.detailsText').split('|')" :key="i">
          {{ paragraph }}
        </p>
        <BrowserFrame url="medali.fr/login">
          <img class="block w-full border-0" :src="MedaliLogin" alt="Medali Login Page" />
        </BrowserFrame>

        <iframe
          class="aspect-video w-full rounded-2xl"
          src="https://www.youtube.com/embed/a5Z54PQd0UQ?si=2jkA-rbk2zEy8lII"
          title="Medali product demo video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          loading="lazy"
        />
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.medali.whatHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.medali.whatQuote") }}</p>
          <p>{{ t("projects.medali.whatText") }}</p>
        </div>
      </div>

      <BrowserFrame url="medali.fr/admin">
        <img class="block w-full border-0" :src="MedaliAdmin" alt="Medali admin page" />
      </BrowserFrame>
    </div>
  </div>
</template>
