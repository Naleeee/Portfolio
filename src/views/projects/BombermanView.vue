<script setup lang="ts">
import BlenderLogo from '@/assets/images/Projects/TechIcons/Blender.svg?url';
import CPlusPlusLogo from '@/assets/images/Projects/TechIcons/C++.svg?url';
import CMakeLogo from '@/assets/images/Projects/TechIcons/CMake.svg?url';
import DockerLogo from '@/assets/images/Projects/TechIcons/Docker.svg?url';
import GitLabLogo from '@/assets/images/Projects/TechIcons/Gitlab.svg?url';
import JiraLogo from '@/assets/images/Projects/TechIcons/Jira.svg?url';
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import { IconChevronDown, IconClock, IconCode, IconUser } from '@tabler/icons-vue';
import { ref } from 'vue';
import ButtonComponent from '../../components/ButtonComponent.vue';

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
            <h1 class="title">Bomberman</h1>
            <p class="description">3D game created with self developed game engine</p>
          </div>
          <div class="summary">
            <div class="point">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Game Engine Developer, Game Developer</p>
            </div>
            <div class="point">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>4 weeks</p>
            </div>
            <AutoSlidingPictures
              :images="[
                { url: CPlusPlusLogo, name: 'C++' },
                { url: CMakeLogo, name: 'CMake' },
                { url: BlenderLogo, name: 'Blender' },
                { url: DockerLogo, name: 'Docker' },
                { url: JiraLogo, name: 'Jira' },
                { url: GitLabLogo, name: 'GitLab' },
              ]" />
            <div class="point">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>C++, Raylib, Blender</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover the project'"
            :link="'https://github.com/Naleeee/Bomberman'" />
        </div>
        <Transition name="fade" appear>
          <video controls autoplay loop muted>
            <source src="/src/assets/images/Projects/Bomberman/Preview.mkv?url" type="video/mp4" />
          </video>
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
                Bomberman is my proposal for the Epitech second year project “Indie Studio”. As a
                group of 6, we created a game engine based on an ECSE style. This game engine is
                built using the Raylib graphic library. With this game engine, we needed to create a
                3D game in the style of a bomberman.
              </p>
            </div>
            <Transition name="fade" appear>
              <img src="/src/assets/images/Projects/BombermanLogo.png" alt="Bomberman logo" />
            </Transition>
          </div>
        </div>
      </div>
      <iframe
        src="https://www.youtube.com/embed/GiqltAQpOHc?si=7TUyjlD1qSIZfrnH"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen />
      <div class="project-section-container">
        <p class="title">Game Design</p>
        <div class="content">
          <div class="text-container">
            <div class="quote">
              <div class="vertical-separator" />
              <p class="section-text">
                The game takes place in a child’s room where everything is modelized in 3D. The
                camera only move between different elements to display the different menus and the
                game scene.
              </p>
            </div>
            <p class="section-text">
              Either in solo or multiplayer game, the goal is to drop bombs on the playground to
              kill every enemies and be the last player alive. By breaking walls, players can obtain
              power-ups such as increased speed, more range or more bombs.
            </p>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Bomberman/GameIntro.png" alt="Game introduction" />
      </Transition>
      <div class="bombermanContentIllustrationContainer">
        <Transition name="fade" appear>
          <video autoplay loop muted>
            <source src="/src/assets/images/Projects/Bomberman/Gameplay.mkv?url" type="video/mp4" />
          </video>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style></style>
