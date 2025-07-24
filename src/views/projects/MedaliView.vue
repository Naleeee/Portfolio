<script setup lang="ts">
import BulmaLogo from '@/assets/images/Projects/TechIcons/Bulma.svg?url';
import ConfluenceLogo from '@/assets/images/Projects/TechIcons/Confluence.svg';
import CypressLogo from '@/assets/images/Projects/TechIcons/Cypress.svg?url';
import DockerLogo from '@/assets/images/Projects/TechIcons/Docker.svg?url';
import FigmaLogo from '@/assets/images/Projects/TechIcons/Figma.svg?url';
import GitLabLogo from '@/assets/images/Projects/TechIcons/GitLab.svg?url';
import JiraLogo from '@/assets/images/Projects/TechIcons/Jira.svg?url';
import MySQLLogo from '@/assets/images/Projects/TechIcons/MySQL.svg?url';
import DotNetLogo from '@/assets/images/Projects/TechIcons/NET core.svg?url';
import SonarQubeLogo from '@/assets/images/Projects/TechIcons/SonarQube.svg?url';
import TypeScriptLogo from '@/assets/images/Projects/TechIcons/TypeScript.svg?url';
import ViteLogo from '@/assets/images/Projects/TechIcons/Vite.js.svg?url';
import VueLogo from '@/assets/images/Projects/TechIcons/Vue.js.svg?url';
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import { IconChevronDown, IconClock, IconUser } from '@tabler/icons-vue';
import { ref } from 'vue';

// Variables
const content = ref<null | HTMLDivElement>(null);

// Methods
function scrollToContent() {
  if (content.value != null) {
    content.value.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <div class="project-container">
    <div class="project-home-container">
      <div class="project-home-content">
        <div class="project-home-presentation">
          <div class="header">
            <h1 class="title">Medali</h1>
            <p class="description">Hospital bed management tool optimizer</p>
          </div>
          <div class="summary">
            <div class="point">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Front-end developer, UX/UI Designer</p>
            </div>
            <div class="point">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>Started September 2022</p>
            </div>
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
              ]" />
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover the project'"
            :link="'https://medali.fr/'" />
        </div>
        <Transition name="fade" appear>
          <img
            src="/src/assets/images/Projects/Medali/Service.png"
            alt="Medali home illustration" />
        </Transition>
      </div>
      <IconChevronDown
        color="var(--independance)"
        :size="100"
        stroke-width="0.5"
        @click="scrollToContent"
        class="icon" />
    </div>
    <div class="project-content-container" ref="content">
      <div class="project-section-container">
        <p class="title">Project details</p>
        <div class="content">
          <div class="text-container">
            <p class="section-text">
              Medali is a project still on going, it’s my Epitech Innovative Project proposal (EIP).
              This is a graduation project students have to work on from 3rd year to 5th year.
            </p>
            <p class="section-text">
              The aim is to respond to a concrete problem with an innovative project in its
              entirety. This includes not only the development of the solution, but also a market
              survey, a business model and a brand image for example. Everything that is required to
              build a great project.
            </p>
          </div>
          <Transition name="fade" appear>
            <img
              src="/src/assets/images/Projects/Medali/Login.png"
              alt="medali home illustration" />
          </Transition>
        </div>
      </div>
      <iframe
        src="https://www.youtube.com/embed/a5Z54PQd0UQ?si=2jkA-rbk2zEy8lII"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen />
      <div class="project-section-container">
        <p class="title">What is MEDALI ?</p>
        <div class="content">
          <div class="side-image">
            <div class="text-container">
              <div class="quote">
                <div class="vertical-separator" />
                <p class="section-text">
                  Our objective was to get a real impact with our project. Give some strong solution
                  to a concrete issue. After some research, we realized that hospitals and clinics
                  in France were lagging behind technologically in a field where time is precious.
                </p>
              </div>

              <p class="section-text">
                That's why, with the advice of specialists, we decided to create a website to manage
                and optimize hospital beds.
              </p>
            </div>
            <Transition name="fade" appear>
              <img
                src="/src/assets/images/Projects/Medali/LogoSmall.png"
                alt="medali home illustration" />
            </Transition>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Medali/Admin.png" alt="medali home illustration" />
      </Transition>
    </div>
  </div>
</template>

<style></style>
