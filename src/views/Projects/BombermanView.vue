<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconExternalLink } from "@tabler/icons-vue";

useHead({ title: "Bomberman — Nathan LEMALE" });

import Preview from "@/assets/images/Projects/Bomberman/Preview.mp4?url";
import Gameplay from "@/assets/images/Projects/Bomberman/Gameplay.mp4?url";
import GameIntro from "@/assets/images/Projects/Bomberman/GameIntro.png";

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
      title="Bomberman"
      description="3D game created with self developed game engine"
      role="Game engine developer, game developer"
      duration="4 weeks"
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
        title="Discover the project"
        color-class="bg-bomberman-primary text-text-secondary"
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
          Bomberman is my proposal for the Epitech second year project “Indie Studio”. As a group of 6, we created a
          game engine based on an ECSE style. This game engine is built using the Raylib graphic library. With this game
          engine, we needed to create a 3D game in the style of a bomberman.
        </p>
        <iframe
          src="https://www.youtube.com/embed/GiqltAQpOHc?si=7TUyjlD1qSIZfrnH"
          title="Bomberman gameplay demo video"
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
          children="Game design"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <div class="flex flex-row items-stretch gap-4">
            <div class="bg-bomberman-primary w-px self-stretch"></div>
            <p>
              The game takes place in a child’s room where everything is modelized in 3D. The camera only moves between
              different elements to display the different menus and the game scene.
            </p>
          </div>
          <p>
            Either in solo or multiplayer game, the goal is to drop bombs on the playground to kill every enemy and be
            the last player alive. By breaking walls, players can obtain power-ups such as increased speed, more range
            or more bombs.
          </p>
        </div>
      </div>
      <img :src="GameIntro" alt="Bomberman game intro" class="shadow-elevated rounded-2xl" />
      <video class="shadow-elevated h-auto w-full rounded-2xl" autoplay loop muted playsinline preload="metadata">
        <source :src="Gameplay" type="video/mp4" />
      </video>
    </div>
  </div>
</template>
