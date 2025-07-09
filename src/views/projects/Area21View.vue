<script setup lang="ts">
import { ref } from 'vue';
import { IconUser, IconClock, IconChevronDown } from '@tabler/icons-vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import AutoSlidingImages from '@/components/AutoSlidingImages.vue';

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
            <h1 class="title">Area 21</h1>
            <p class="description">Mobile app and web page recreating self IFTTT management</p>
          </div>
          <div class="summary">
            <div class="point">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Desktop/mobile front-end developer, UX/UI Designer</p>
            </div>
            <div class="point">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>8 weeks</p>
            </div>
            <AutoSlidingImages
              :images="[
                '/src/assets/images/Projects/TechIcons/React.svg',
                '/src/assets/images/Projects/TechIcons/TypeScript.svg',
                '/src/assets/images/Projects/TechIcons/Android.svg',
                '/src/assets/images/Projects/TechIcons/Next.js.svg',
                '/src/assets/images/Projects/TechIcons/Express.svg',
                '/src/assets/images/Projects/TechIcons/Docker.svg',
                '/src/assets/images/Projects/TechIcons/Jira.svg',
                '/src/assets/images/Projects/TechIcons/Gitlab.svg',
                '/src/assets/images/Projects/TechIcons/Figma.svg',
              ]" />
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover the project'"
            :link="'https://github.com/Naleeee/Area-21'" />
        </div>
        <Transition name="fade" appear>
          <img
            src="/src/assets/images/Projects/Area21/WhatIsAnArea.png"
            alt="Area 21 home illustration" />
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
          <div class="side-image">
            <div class="text-container">
              <p class="section-text">
                Area 21 is my proposal for the Epitech third year project “Area”. As a group of 4,
                we created a mobile application, a website and a backend solution The goal of the
                app is to manage an IFTTT like panel in order to create an element called an AREA
              </p>
            </div>
            <Transition name="fade" appear>
              <img
                src="/src/assets/images/Projects/Area21Logo.png"
                alt="Area 21 home illustration" />
            </Transition>
          </div>
        </div>
      </div>
      <div class="project-section-container">
        <p class="title">What is an area ?</p>
        <div class="content">
          <div class="text-container">
            <div class="quote">
              <div class="vertical-separator" />
              <p class="section-text">
                An AREA is the combination of an action and a reaction. Whenever a specific element
                happened then a specific action is automatically triggered.
              </p>
            </div>
            <p class="section-text">
              For exemple, whenever a mail is received, a new todo is added on my todo list which
              tell me to check my mail.
            </p>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img
          src="/src/assets/images/Projects/Area21/WebPreview.png"
          alt="Area 21 home illustration" />
      </Transition>
    </div>
  </div>
</template>

<style></style>
