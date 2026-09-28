<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import ExperienceSection from "@/components/homepage/ExperienceSection.vue";

const { t } = useI18n();
useHead({
  title: () => t("home.title"),
  meta: [{ name: "description", content: () => t("home.metaDescription") }],
});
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

const GRID_COLUMNS = 6;
const CELL_COLUMNS = 2;
const CELL_HEIGHT_RATIO = 1;

// Placed left to right, top to bottom; cols/rows is the space each card takes in the grid
const projects = [
  { id: "volt", name: "Volt", route: "volt", logo: VoltLogo, color: "bg-volt-secondary", cols: 4, rows: 2 },
  {
    id: "dotfiles",
    name: "Dotfiles",
    route: "dotfiles",
    logo: DotfilesLogo,
    color: "bg-dotfiles-secondary",
    cols: 2,
    rows: 1,
  },
  { id: "flare", name: "Flare", route: "flare", logo: FlareLogo, color: "bg-flare-primary", cols: 2, rows: 1 },
  { id: "medali", name: "Medali", route: "medali", logo: MedaliLogo, color: "bg-medali-secondary", cols: 6, rows: 1 },
  { id: "area21", name: "Area 21", route: "area-21", logo: AreaLogo, color: "bg-area-secondary", cols: 3, rows: 1 },
  {
    id: "bomberman",
    name: "Bomberman",
    route: "bomberman",
    logo: BombermanLogo,
    color: "bg-bomberman-secondary",
    cols: 3,
    rows: 1,
  },
];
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
      <div class="@container">
        <div
          class="project-grid"
          :style="{ '--cols': GRID_COLUMNS, '--cell': CELL_COLUMNS, '--cell-ratio': CELL_HEIGHT_RATIO }"
        >
          <ProjectCard
            v-for="(project, i) in projects"
            :key="project.id"
            :logo="project.logo"
            :description="t(`projects.cards.${project.id}`)"
            :delay="i * 100"
            :cols="project.cols"
            :rows="project.rows"
            :name="project.name"
            :color="project.color"
            :route="project.route"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-grid {
  --gap: 1.5rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--gap);
}

@media (width >= 48rem) {
  .project-grid {
    --col-width: calc((100cqw - (var(--cols) - 1) * var(--gap)) / var(--cols));
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    /* Every row is one cell tall, so a card spanning N rows lines up with N single cards */
    grid-auto-rows: calc((var(--cell) * var(--col-width) + (var(--cell) - 1) * var(--gap)) * var(--cell-ratio));
  }
}

@media (width >= 64rem) {
  .project-grid {
    --gap: 2rem;
  }
}
</style>
