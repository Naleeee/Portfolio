<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconExternalLink } from "@tabler/icons-vue";

useHead({ title: "Medali — Nathan LEMALE" });

import MedaliIllustration from "@/assets/images/Projects/Medali/Service.png";
import MedaliLogin from "@/assets/images/Projects/Medali/Login.png";
import MedaliAdmin from "@/assets/images/Projects/Medali/Admin.png";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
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

function openProject() {
  window.open("https://medali.fr", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      title="Medali"
      description="Hospital bed management tool optimizer"
      role="Front-end developer, UX/UI Designer"
      duration="Started September 2022"
      :illustration="MedaliIllustration"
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
          { url: CypressLogo, name: 'Cypress' },
          { url: SonarQubeLogo, name: 'SonarQube' },
          { url: MySQLLogo, name: 'MySQL' },
          { url: ConfluenceLogo, name: 'Confluence' },
        ]"
      />
      <ButtonComponent
        :icon="IconExternalLink"
        title="Discover the project"
        color-class="bg-medali-primary text-text-secondary"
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
          Medali is a project still on going, it’s my Epitech Innovative Project proposal (EIP). This is a graduation
          project students have to work on from 3rd year to 5th year.<br /><br />
          The aim is to respond to a concrete problem with an innovative project in its entirety. This includes not only
          the development of the solution, but also a market survey, a business model and a brand image for example.
          Everything that is required to build a great project.
        </p>
        <BrowserFrame url="medali.fr/login">
          <img :src="MedaliLogin" alt="Medali Login Page" class="block w-full border-0" />
        </BrowserFrame>

        <iframe
          src="https://www.youtube.com/embed/a5Z54PQd0UQ?si=2jkA-rbk2zEy8lII"
          title="Medali product demo video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          loading="lazy"
          class="aspect-video w-full rounded-2xl"
        />
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          children="What is Medali ?"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <div class="flex flex-row items-stretch gap-4">
            <div class="bg-medali-primary w-px self-stretch"></div>
            <p>
              Our goal was to get a real impact with our project. Give some strong solution to a concrete issue. After
              some research, we realized that hospitals and clinics in France were lagging behind technologically in a
              field where time is precious.
            </p>
          </div>
          <p>
            That's why, with the advice of specialists, we decided to create a website to manage and optimize hospital
            beds.
          </p>
        </div>
      </div>

      <BrowserFrame url="medali.fr/admin">
        <img :src="MedaliAdmin" alt="Medali admin page" class="block w-full border-0" />
      </BrowserFrame>
    </div>
  </div>
</template>
