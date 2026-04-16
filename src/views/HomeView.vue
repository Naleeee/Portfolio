<script setup lang="ts">
import { useHead } from "@unhead/vue";
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";

useHead({ title: "Nathan LEMALE — Fullstack Developer Portfolio" });
import HomeVisual from "@/components/homepage/HomeVisual.vue";
import ProjectCard from "@/components/homepage/ProjectCard.vue";
import AreaLogo from "@/assets/images/Projects/Area21Logo.png";
import BombermanLogo from "@/assets/images/Projects/BombermanLogo.png";
import DotfilesLogo from "@/assets/images/Projects/DotfilesLogoOutline.svg?url";
import FlareLogo from "@/assets/images/Projects/FlareLogo.png";
import MedaliLogo from "@/assets/images/Projects/MedaliLogo.png";

import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";
</script>

<template>
  <div class="flex h-full flex-col gap-2">
    <HomeVisual />
    <div class="page-container flex flex-col justify-center gap-16 py-12 md:py-20">
      <ScrollFloat
        children="Explore my experiences"
        :scroll-start="'center bottom+=30%'"
        :scroll-end="'bottom bottom-=60%'"
        :text-class-name="'family-momcake font-bold uppercase'"
      />
      <ExperienceSection />
      <ScrollFloat
        id="projects"
        children="Discover my projects"
        :scroll-start="'center bottom+=30%'"
        :scroll-end="'bottom bottom-=60%'"
        :text-class-name="'family-momcake font-bold uppercase'"
      />
      <div class="flex flex-col gap-12 md:gap-16">
        <ProjectCard
          :logo="MedaliLogo"
          name="Medali"
          description="Hospital bed management software"
          color="bg-medali-secondary"
          route="medali"
          :delay="0"
        />
        <div class="flex flex-col gap-12 md:flex-row md:gap-8">
          <ProjectCard
            :logo="FlareLogo"
            name="Flare"
            description="2D platformer video game"
            color="bg-flare-primary"
            route="flare"
            :delay="100"
          />
          <ProjectCard
            :logo="DotfilesLogo"
            name="Dotfiles"
            description="Personal configuration environment"
            color="bg-dotfiles-secondary"
            route="dotfiles"
            :delay="200"
          />
        </div>
        <div class="flex flex-col gap-12 md:flex-row md:gap-8">
          <ProjectCard
            :logo="AreaLogo"
            name="Area 21"
            description="IFTTT like web page and mobile app"
            color="bg-area-secondary"
            route="area-21"
            :delay="300"
          />
          <ProjectCard
            :logo="BombermanLogo"
            name="Bomberman"
            description="3D video game + game engine"
            color="bg-bomberman-secondary"
            route="bomberman"
            :delay="400"
          />
        </div>
      </div>
    </div>
  </div>
</template>
