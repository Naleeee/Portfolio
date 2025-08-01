<script setup lang="ts">
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";
import HomeVisual from "@/components/homepage/HomeVisual.vue";
import ProjectCard from "@/components/homepage/ProjectCard.vue";
import AreaLogo from "@/assets/images/Projects/Area21Logo.png";
import BombermanLogo from "@/assets/images/Projects/BombermanLogo.png";
import DotfilesLogo from "@/assets/images/Projects/DotfilesLogoOutline.svg?url";
import FlareLogo from "@/assets/images/Projects/FlareLogo.png";
import MedaliLogo from "@/assets/images/Projects/MedaliLogo.png";
</script>

<template>
  <div class="flex h-full flex-col gap-2">
    <HomeVisual />
    <div class="flex flex-col justify-center gap-4 px-[10vw] py-8 md:px-[15vw]">
      <h1 class="family-momcake mb-8 text-xl font-semibold uppercase md:text-3xl">Explore my experiences</h1>
      <ExperienceSection />
      <h1 class="family-momcake mb-8 text-xl font-semibold uppercase md:text-3xl">Explore my projects</h1>
      <div class="flex flex-col gap-20">
        <ProjectCard
          :logo="MedaliLogo"
          name="Medali"
          description="Hospital bed management software"
          color="bg-medali-secondary"
          route="medali"
        />
        <div class="flex flex-col gap-20 md:flex-row">
          <ProjectCard
            :logo="FlareLogo"
            name="Flare"
            description="2D platformer video game"
            color="bg-flare-primary"
            route="flare"
          />
          <ProjectCard
            :logo="DotfilesLogo"
            name="Dotfiles"
            description="Personal configuration environment"
            color="bg-dotfiles-secondary"
            route="dotfiles"
          />
        </div>
        <div class="flex flex-col gap-20 md:flex-row">
          <ProjectCard
            :logo="AreaLogo"
            name="Area 21"
            description="IFTTT like web page and mobile app"
            color="bg-area-secondary"
            route="area-21"
          />
          <ProjectCard
            :logo="BombermanLogo"
            name="Bomberman"
            description="3D video game + game engine"
            color="bg-bomberman-secondary"
            route="bomberman"
          />
        </div>
      </div>
    </div>
  </div>
</template>
