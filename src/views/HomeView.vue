<script setup lang="ts">
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";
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
    <div class="flex flex-col justify-center gap-16 px-[10vw] py-8 md:px-[15vw]">
      <ScrollFloat
        children="Explore my experiences"
        :scrollStart="'center bottom+=30%'"
        :scrollEnd="'bottom bottom-=60%'"
        :textClassName="'family-momcake font-extrabold uppercase'"
      />
      <ExperienceSection />
      <ScrollFloat
        children="Discover my projects"
        :scrollStart="'center bottom+=30%'"
        :scrollEnd="'bottom bottom-=60%'"
        :textClassName="'family-momcake font-extrabold uppercase'"
      />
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

<style scoped>
.my-big-text {
  font-size: 40px !important;
}

.scroll-float-text {
  display: inline-block;
  font-size: 40px;
  font-weight: 600;
  text-transform: uppercase;
}
.text-override-size {
  font-size: 3rem !important; /* or whatever size you want */
}
</style>
