<script setup lang="ts">
import { ref } from 'vue';
import { IconChevronDown } from '@tabler/icons-vue';
import IconButtonComponent from '../components/IconButtonComponent.vue';
import ProjectCard from '../components/ProjectCardComponent.vue';

// Variables
const projectsList = ref<null | HTMLDivElement>(null);

// Methods
function scrollToProjectsList() {
  if (projectsList.value != null) {
    projectsList.value.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <div class="homeContainer">
    <div class="homeMeContainer">
      <div class="homeMeContent">
        <div class="homeMeIllustration">
          <img
            class="homeMeIllustrationImage"
            src="../assets/images/ProfilePicture.jpg"
            alt="SelfPicture"
          />
        </div>
        <div class="homeMePresentation">
          <p class="homeMePresentationTitle">Hey there, I'm Nathan &#128075;</p>
          <div class="horizontalSeparator" />
          <p class="homeMePresentationPrimaryText">
            I'm a passionate <span class="highlighted">developer</span>, always on the lookout for a
            <span class="highlighted">new discovery</span> !
          </p>
          <p class="homeMePresentationSecondaryText">
            Currently studying at Epitech and exchange student at Keimyung University in South
            Korea.
          </p>
          <IconButtonComponent style="margin-top: 20px" :about="true" :link="'/about'" />
        </div>
      </div>
      <div class="homeMeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToProjectsList"
        />
      </div>
    </div>
    <div class="homeWorkContainer" ref="projectsList">
      <div class="homeWorkHeader">
        <p class="homeWorkTitle">Discover my work</p>
      </div>
      <div class="homeWorkProjectsContainer">
        <ProjectCard
          class="medaliProjectCard"
          :title="'Medali'"
          :description="'Hospital bed management software'"
          :projectPage="'medali'"
          :imagePath="'MedaliLogo'"
          :imageAlt="'Medali project card'"
        />
        <div class="homeWorkDoubleProjectContainer">
          <ProjectCard
            class="flareProjectCard"
            :title="'Flare'"
            :description="'2D Platformer Video Game'"
            :projectPage="'flare'"
            :imagePath="'FlareLogo'"
            :imageAlt="'Flare project card'"
          />
          <ProjectCard
            class="area21ProjectCard"
            :title="'Area 21'"
            :description="'IFTTT like web page and mobile app'"
            :projectPage="'area21'"
            :imagePath="'Area21Logo'"
            :imageAlt="'Area 21 project card'"
          />
        </div>
        <div class="homeWorkDoubleProjectContainer">
          <ProjectCard
            class="dotfilesProjectCard"
            :title="'Dotfiles'"
            :description="'Personal work configuration'"
            :projectPage="'dotfiles'"
            :imagePath="'FlareLogo'"
            :imageAlt="'Dotfiles project card'"
          />
          <ProjectCard
            class="bombermanProjectCard"
            :title="'Bomberman'"
            :description="'3D video game + game engine'"
            :projectPage="'bomberman'"
            :imagePath="'BombermanLogo'"
            :imageAlt="'Bomberman Project'"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.homeContainer {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.homeMeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 50px 20px 0px 20px;
}

.homeMeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
}

.homeMeIllustration {
  display: flex;
  width: 300px;
  height: 300px;
}

.homeMeIllustrationImage {
  border-radius: 10%;
  object-fit: cover;
}

.homeMePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
}

.homeMePresentationTitle {
  font-weight: 600;
  font-size: 26px;
  color: black;
  font-family: Montserrat;
}

.homeMePresentationPrimaryText {
  font-size: 18px;
  line-height: 28px;
  color: black;
  font-family: Montserrat;
}

.homeMePresentationSecondaryText {
  font-size: 14px;
  color: black;
  font-family: Montserrat;
}

.homeMeSubSection {
  display: flex;
}

.homeWorkContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px 20px 50px 20px;
  gap: 70px;
}

.homeWorkHeader {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.homeWorkTitle {
  font-weight: 500;
  font-size: 32px;
  font-family: Momcake;
  color: var(--black);
}

.homeWorkProjectsContainer {
  display: flex;
  flex-direction: column;
  gap: 70px;
}

.homeWorkDoubleProjectContainer {
  display: flex;
  flex-direction: column;
  gap: 70px;
}

.medaliProjectCard {
  --primary-color: var(--medali-secondary);
}

.flareProjectCard {
  --primary-color: var(--flare-primary);
}

.area21ProjectCard {
  --primary-color: var(--area-secondary);
}

.dotfilesProjectCard {
  --primary-color: var(--dotfiles-secondary);
}

.bombermanProjectCard {
  --primary-color: var(--bomberman-secondary);
}

@media (min-width: 1401px) {
  .homeMeContent {
    gap: 150px;
    padding-top: 100px;
    flex-direction: row-reverse;
    align-items: flex-start;
  }

  .homeMeIllustration {
    width: 550px;
    height: 550px;
  }

  .homeMePresentationTitle {
    font-size: 40px;
  }

  .homeMePresentationPrimaryText {
    font-size: 24px;
    line-height: 32px;
  }

  .homeMePresentationSecondaryText {
    font-size: 16px;
  }

  .homeMePresentation {
    width: 620px;
  }

  .homeMeSubSection {
    max-width: 1320px;
  }

  .homeWorkContainer {
    padding-top: 50px;
  }

  .homeWorkTitle {
    font-size: 40px;
  }

  .homeWorkHeader {
    max-width: 1320px;
  }

  .homeWorkProjectsContainer {
    max-width: 1320px;
  }

  .homeWorkDoubleProjectContainer {
    flex-direction: row;
    max-width: 1320px;
    gap: 70px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .homeMeContent {
    flex-direction: row-reverse;
  }

  .homeMeIllustration {
    width: 320px;
    height: 320px;
  }

  .homeMePresentation {
    max-width: 368px;
  }

  .homeMeSubSection {
    max-width: 749px;
    padding: 50px 50px;
  }

  .homeWorkContainer {
    padding: 50px 0px 0px 0px;
  }

  .homeWorkHeader {
    max-width: 748px;
  }

  .homeWorkProjectsContainer {
    max-width: 748px;
  }

  .homeWorkDoubleProjectContainer {
    flex-direction: row;
    max-width: 748px;
    gap: 70px;
  }
}

@media (max-width: 768px) {
  .homeMeIllustrationImage {
    object-fit: cover;
    min-width: 100px;
    width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }
}
</style>
