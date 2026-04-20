<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconDeviceGamepad2 } from "@tabler/icons-vue";

useHead({ title: "Flare — Nathan LEMALE" });

import FlareLogo from "@/assets/images/Projects/FlareLogo.webp";
import MapPreview from "@/assets/images/Projects/Flare/MapPreview.webp";
import FlarePathfinding from "@/assets/images/Projects/Flare/FlarePathfinding.mp4?url";
import PlayerPreview from "@/assets/images/Projects/Flare/PlayerPreview.mp4?url";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import CSharpLogo from "@/assets/images/Projects/TechIcons/CSharp.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import UnityLogo from "@/assets/images/Projects/TechIcons/Unity.svg?url";

function openProject() {
  window.open("https://naleeee.itch.io/flare", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      title="Flare"
      description="2D platformer game based on light management"
      role="Game developer, game designer"
      duration="12 weeks"
      :illustration="FlareLogo"
    >
      <AutoSlidingPictures
        :images="[
          { url: UnityLogo, name: 'Unity', darkInvert: true },
          { url: CSharpLogo, name: 'CSharp' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitHubLogo, name: 'GitHub', darkInvert: true },
        ]"
      />
      <ButtonComponent
        :icon="IconDeviceGamepad2"
        title="Try the game"
        color-class="bg-flare-primary text-text-secondary"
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
          The purpose of the project is to create a complete game, it includes the main concept, the graphics and
          everything linked to a videogame. As a group of 4, we created a complete game with its design, story and
          mechanics.<br /><br />Flare has been created during the fall semester 2023 of my exchange with the Keimyung
          University in South Korea.
        </p>
        <iframe
          src="https://www.youtube.com/embed/qgHc6x0Rla4?si=NofD1YfFMaWvS7OV"
          title="Flare gameplay demo video"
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
          children="Game story"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>
            Five thousand years ago, five suns ruled the world. However, one grew jealous of his brothers and attempted
            to take all the power. As they fought, one of his brothers pushed him off the sky right into a deep cavern.
            Fuming with desire for revenge, the fallen sun now wants to go back up to the sky and beat his brothers.
          </p>
          <p>
            To do so, he will need to travel through many caverns, avoid obstacles and fight his way back to the top,
            acquiring more power and abilities on his quest for revenge.
          </p>
        </div>
        <div class="flex flex-col justify-center gap-4 md:flex-row">
          <img :src="MapPreview" alt="Map preview" class="shadow-elevated w-full rounded-2xl md:max-w-[70%]" />
          <video class="shadow-elevated rounded-2xl md:max-w-[30%]" autoplay loop muted playsinline preload="metadata">
            <source :src="PlayerPreview" type="video/mp4" />
          </video>
        </div>
      </div>
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          children="Game flow"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>
          The player embarks on a quest for revenge against his four brothers, each tied to a specific element
          (movement, water, wind and cheetah), in a desire to take the power back. In this 2D platformer, he will have
          to explore different caverns, avoid obstacles and fight different enemies on his way to the top.
          <br /><br />
          However, weakened from falling from the sun, the player’s health, represented through light, decreases when
          using attacks and movement. He will have to carefully think and navigate in this labyrinth of caverns.
        </p>
        <video class="shadow-elevated w-full rounded-2xl" autoplay loop muted playsinline preload="metadata">
          <source :src="FlarePathfinding" type="video/mp4" />
        </video>
      </div>
    </div>
  </div>
</template>
