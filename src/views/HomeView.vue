<script setup lang="ts">
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import ExperienceSection from '@/components/Homepage/ExperienceSection.vue';
import IconButtonComponent from '@/components/IconButtonComponent.vue';
import ProjectCard from '@/components/ProjectCardComponent.vue';
import { IconChevronDown } from '@tabler/icons-vue';
import { ref } from 'vue';
import ExpressLogo from '/src/assets/images/Projects/TechIcons/Express.svg?url';
import FigmaLogo from '/src/assets/images/Projects/TechIcons/Figma.svg?url';
import GitHubLogo from '/src/assets/images/Projects/TechIcons/GitHub.svg?url';
import JiraLogo from '/src/assets/images/Projects/TechIcons/Jira.svg?url';
import LuaLogo from '/src/assets/images/Projects/TechIcons/Lua.svg?url';
import TypeScriptLogo from '/src/assets/images/Projects/TechIcons/TypeScript.svg?url';
import VimLogo from '/src/assets/images/Projects/TechIcons/Vim.svg?url';
import VueLogo from '/src/assets/images/Projects/TechIcons/Vue.js.svg?url';

const projectsList = ref<null | HTMLDivElement>(null);

function scrollToProjectsList() {
  if (projectsList.value != null) {
    projectsList.value.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <div class="home-container">
    <div class="home-me-container">
      <div class="home-me-content">
        <Transition name="fade" appear>
          <img src="/src/assets/images/BlossomFace.jpg" alt="Home profile picture" />
        </Transition>
        <div class="home-me-presentation">
          <div class="header">
            <h1 class="title">Hey there, I'm Nathan &#128075;</h1>
            <div class="horizontal-separator" />
            <p class="quote">
              I'm a passionate <span class="highlighted">fullstack developer</span>, always on the
              lookout for a <span class="highlighted">new discovery</span> !
            </p>
            <p class="quote">
              Currently studying at <span class="highlighted">Epitech</span> for my 5th year and
              working at <span class="highlighted">Treefrog Therapeutics</span>.
            </p>
            <p class="quote">Favorite technologies:</p>
            <AutoSlidingPictures
              :images="[
                { url: VueLogo, name: 'Vue.js' },
                { url: TypeScriptLogo, name: 'TypeScript' },
                { url: ExpressLogo, name: 'Express' },
                { url: LuaLogo, name: 'Lua' },
                { url: VimLogo, name: 'Vim' },
                { url: JiraLogo, name: 'Jira' },
                { url: GitHubLogo, name: 'GitHub' },
                { url: FigmaLogo, name: 'Figma' },
              ]" />
          </div>
          <IconButtonComponent style="margin-top: 20px" :about="true" :link="'/about'" />
        </div>
      </div>
      <IconChevronDown
        color="var(--independance)"
        :size="100"
        stroke-width="0.5"
        @click="scrollToProjectsList"
        class="icon" />
    </div>

    <div class="home-work-container" ref="projectsList">
      <div class="header">
        <p class="title">Explore my experiences</p>
      </div>
      <ExperienceSection />
    </div>
    <div class="home-work-container">
      <div class="header">
        <p class="title">Discover my work</p>
      </div>
      <Transition name="fade" appear>
        <div class="home-work-projects-container">
          <ProjectCard
            class="medaliProjectCard"
            :title="'Medali'"
            :description="'Hospital bed management software'"
            :projectPage="'medali'"
            :imagePath="'MedaliLogo'"
            :imageAlt="'Medali project card'" />
          <div class="double">
            <ProjectCard
              class="flareProjectCard"
              :title="'Flare'"
              :description="'2D Platformer Video Game'"
              :projectPage="'flare'"
              :imagePath="'FlareLogo'"
              :imageAlt="'Flare project card'" />
            <ProjectCard
              class="area21ProjectCard"
              :title="'Area 21'"
              :description="'IFTTT like web page and mobile app'"
              :projectPage="'area21'"
              :imagePath="'Area21Logo'"
              :imageAlt="'Area 21 project card'" />
          </div>
          <div class="double">
            <ProjectCard
              class="dotfilesProjectCard"
              :title="'Dotfiles'"
              :description="'work configuration environment'"
              :projectPage="'dotfiles'"
              :imagePath="'DotfilesLogoOutline.svg'"
              :imageAlt="'Dotfiles project card'" />
            <ProjectCard
              class="bombermanProjectCard"
              :title="'Bomberman'"
              :description="'3D video game + game engine'"
              :projectPage="'bomberman'"
              :imagePath="'BombermanLogo'"
              :imageAlt="'Bomberman Project'" />
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style lang="scss">
.home-container {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.home-me-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.home-me-content {
  display: flex;
  gap: 30px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;

  img {
    width: 80%;
    height: auto;
    border-radius: 20px;
    object-fit: contain;
    box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.4);
  }
}

.home-me-presentation {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;

  .header {
    display: flex;
    flex-direction: column;
    gap: 10px;

    .title {
      font-weight: 800;
      font-size: 30px;
      color: var(--independance);
      font-family: Montserrat;
      text-transform: uppercase;
    }

    .quote {
      font-size: 18px;
      line-height: 28px;
      color: black;
      font-family: Montserrat;
    }

    .situation {
      font-size: 14px;
      color: black;
      font-family: Montserrat;
    }
  }
}

.home-work-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px 20px;
  gap: 70px;

  .header {
    display: flex;
    flex-direction: column;
    width: 100%;

    .title {
      font-weight: 500;
      font-size: 32px;
      font-family: Momcake;
      color: var(--black);
    }
  }
}

.home-work-projects-container {
  display: flex;
  flex-direction: column;
  gap: 70px;
  width: 100%;

  .double {
    display: flex;
    flex-direction: column;
    gap: 70px;
  }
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
  .home-me-container {
    height: calc(100vh - 80px);
    padding: 0px;
  }

  .home-me-content {
    gap: 150px;
    align-items: center;
    flex-direction: row-reverse;
    flex-grow: 1;
    width: 1320px;
    padding-top: 50px;

    img {
      width: 40%;
    }
  }

  .home-me-presentation {
    width: 620px;
    padding: 0px 0px;
    gap: 40px;

    .header .title {
      font-size: 40px;
    }
  }

  .home-work-container {
    padding: 50px 0px;

    .header {
      max-width: 1320px;

      .title {
        font-size: 40px;
      }
    }
  }

  .home-work-projects-container {
    max-width: 1320px;

    .double {
      flex-direction: row;
      gap: 70px;
    }
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .home-me-container {
    padding: 20px 0px 0px 0px;
  }

  .home-me-content {
    gap: 100px;
    align-items: center;
    flex-direction: row-reverse;
    width: 729px;
    padding-top: 50px;

    img {
      width: 30%;
    }
  }

  .home-work-container {
    padding: 50px 0px;

    .header {
      max-width: 748px;
    }
  }

  .home-work-projects-container {
    max-width: 748px;

    .double {
      flex-direction: row;
      gap: 70px;
    }
  }
}
</style>
