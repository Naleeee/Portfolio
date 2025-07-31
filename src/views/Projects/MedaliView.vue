<script setup lang="ts">
import MedaliIllustration from "@/assets/images/Projects/Medali/Service.png";
import ProjectHeader from "@/components/projects/ProjectHeader.vue";

import BulmaLogo from "@/assets/images/Projects/TechIcons/Bulma.svg?url";
import ConfluenceLogo from "@/assets/images/Projects/TechIcons/Confluence.svg";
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
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import { IconExternalLink } from "@tabler/icons-vue";
import ButtonComponent from "@/components/ButtonComponent.vue";

function openProject() {
  window.open("https://medali.fr", "_blank");
}
</script>

<template>
  <div class="flex">
    <ProjectHeader
      title="Medali"
      description="Hostpital bed management tool optimizer"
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
        colorClass="bg-medali-primary text-text-secondary"
        :link="openProject"
      />
    </ProjectHeader>
  </div>
</template>
