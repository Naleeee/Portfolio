<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";

const { t } = useI18n();
useHead({ title: () => t("home.title") });
import HomeVisual from "@/components/homepage/HomeVisual.vue";
import ProjectCard from "@/components/homepage/ProjectCard.vue";
import AreaLogo from "@/assets/images/Projects/Area21Logo.webp";
import BombermanLogo from "@/assets/images/Projects/BombermanLogo.webp";
import DotfilesLogo from "@/assets/images/Projects/DotfilesLogoOutline.svg?url";
import FlareLogo from "@/assets/images/Projects/FlareLogo.webp";
import MedaliLogo from "@/assets/images/Projects/MedaliLogo.webp";
import VoltLogo from "@/assets/images/Projects/VoltLogo.webp";

import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";
import SectionDivider from "@/components/layout/SectionDivider.vue";
</script>

<template>
  <div class="flex h-full flex-col gap-2">
    <HomeVisual />
    <div class="page-container flex flex-col justify-center gap-16 py-12 md:py-20">
      <ScrollFloat
        :children="t('home.experiences')"
        :scroll-start="'center bottom+=30%'"
        :scroll-end="'bottom bottom-=60%'"
        :text-class-name="'family-momcake font-bold uppercase'"
      />
      <ExperienceSection />
      <SectionDivider />
      <ScrollFloat
        id="projects"
        :children="t('home.projects')"
        :scroll-start="'center bottom+=30%'"
        :scroll-end="'bottom bottom-=60%'"
        :text-class-name="'family-momcake font-bold uppercase'"
      />
      <div class="grid grid-cols-1 gap-6 md:grid-cols-6 md:gap-6 lg:gap-8">
        <!-- Medali: hero, spans left 4 cols + 2 rows -->
        <ProjectCard
          class="md:col-span-4 md:row-span-2"
          :logo="MedaliLogo"
          :description="t('projects.cards.medali')"
          :hero="true"
          :delay="0"
          name="Medali"
          color="bg-medali-secondary"
          route="medali"
        />
        <!-- Flare: top-right -->
        <ProjectCard
          class="md:col-span-2"
          :logo="FlareLogo"
          :description="t('projects.cards.flare')"
          :delay="100"
          name="Flare"
          color="bg-flare-primary"
          route="flare"
        />
        <!-- Dotfiles: below Flare -->
        <ProjectCard
          class="md:col-span-2"
          :logo="DotfilesLogo"
          :description="t('projects.cards.dotfiles')"
          :delay="200"
          name="Dotfiles"
          color="bg-dotfiles-secondary"
          route="dotfiles"
        />
        <!-- Volt: bottom-left -->
        <ProjectCard
          class="md:col-span-2"
          :logo="VoltLogo"
          :description="t('projects.cards.volt')"
          :delay="300"
          name="Volt"
          color="bg-volt-secondary"
          route="volt"
        />
        <!-- Area 21: bottom-center -->
        <ProjectCard
          class="md:col-span-2"
          :logo="AreaLogo"
          :description="t('projects.cards.area21')"
          :delay="400"
          name="Area 21"
          color="bg-area-secondary"
          route="area-21"
        />
        <!-- Bomberman: bottom-right -->
        <ProjectCard
          class="md:col-span-2"
          :logo="BombermanLogo"
          :description="t('projects.cards.bomberman')"
          :delay="500"
          name="Bomberman"
          color="bg-bomberman-secondary"
          route="bomberman"
        />
      </div>
    </div>
  </div>
</template>
