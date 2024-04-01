<script setup lang="ts">
import { ref } from 'vue';
import { IconUser, IconClock, IconCode, IconChevronDown } from '@tabler/icons-vue';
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
  <div class="bombermanContainer">
    <div class="bombermanHomeContainer">
      <div class="bombermanHomeContent">
        <div class="bombermanHomePresentation">
          <div class="bombermanHomePresentationTitleContainer">
            <p class="bombermanHomePresentationTitle">Bomberman</p>
            <p class="bombermanHomePresentationSecondaryText">
              3D game created with self developed game engine
            </p>
          </div>
          <div class="bombermanHomeSummaryContainer">
            <div class="bombermanHomeSummaryPoint">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Game Engine Developer, Game Developer</p>
            </div>
            <div class="bombermanHomeSummaryPoint">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>4 weeks</p>
            </div>
            <div class="bombermanHomeSummaryPoint">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>C++, Raylib, Blender</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover project'"
            :link="'https://github.com/Naleeee/Bomberman'"
          />
        </div>
        <div class="bombermanHomeIllustration">
          <video height="100%" width="100%" controls autoplay loop muted>
            <source src="/Projects/Bomberman/Preview.mkv?url" type="video/mp4" />
          </video>
        </div>
      </div>
      <div class="bombermanHomeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToContent"
        />
      </div>
    </div>
    <div class="bombermanContentContainer" ref="content">
      <div class="bombermanContentSectionContainer">
        <div class="bombermanContentSectionTextContainer">
          <div class="bombermanContentSectionHeaderContainer">
            <p>Project details</p>
          </div>
          <p class="sectionText">
            Bomberman is my proposal for the Epitech second year project “Indie Studio”. As a group
            of 6, we created a game engine based on an ECSE style. This game engine is built using
            the Raylib graphic library. With this game engine, we needed to create a 3D game in the
            style of a bomberman.
          </p>
        </div>
        <div class="bombermanContentIllustrationContainer">
          <img
            src="/Projects/BombermanLogo.png"
            alt="Bomberman home illustration"
            style="max-width: 200px"
          />
        </div>
      </div>
      <div class="bombermanContentTrailer">
        <iframe
          src="https://www.youtube.com/embed/GiqltAQpOHc?si=oFTdY-BljoPdoCSM"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="bombermanContentSectionContainer">
        <div class="bombermanContentSectionTextContainer">
          <div class="bombermanContentSectionHeaderContainer">
            <p>Game Design</p>
          </div>
          <div class="bombermanContentSectionQuoteContainer">
            <div class="verticalSeparator" />
            <p class="quoteText">
              The game takes place in a child’s room where everything is modelized in 3D. The camera
              only move between different elements to display the different menus and the game
              scene.
            </p>
          </div>
          <p class="sectionText"></p>
          <div class="bombermanContentSectionIllustrationSubContainer">
            <p class="sectionText">
              Either in solo or multiplayer game, the goal is to drop bombs on the playground to
              kill every enemies and be the last player alive. By breaking walls, players can obtain
              power-ups such as increased speed, more range or more bombs.
            </p>
          </div>
        </div>
        <div class="bombermanContentIllustrationContainer">
          <img src="/Projects/Bomberman/GameIntro.png" alt="Bomberman home illustration" />
        </div>
      </div>
      <div class="bombermanContentIllustrationContainer">
        <video autoplay loop muted>
          <source src="/Projects/Bomberman/Gameplay.mkv?url" type="video/mp4" />
        </video>
      </div>
    </div>
  </div>
</template>

<style>
.bombermanContainer {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.bombermanHomeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.bombermanHomeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
  width: 100%;
}

.bombermanHomeIllustration {
  display: flex;
  width: 100%;

  img {
    border-radius: 20px;
    object-fit: cover;
    width: 100%;
    height: 100%;
  }
}

.bombermanHomePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.bombermanHomePresentationTitleContainer {
  display: flex;
  flex-direction: column;
}

.bombermanHomePresentationTitle {
  font-weight: 800;
  font-size: 26px;
  color: var(--independance);
  font-family: Montserrat;
  text-transform: uppercase;
}

.bombermanHomePresentationSecondaryText {
  font-size: 12px;
  color: var(--independance);
  font-family: Montserrat;
}

.bombermanHomeSummaryContainer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bombermanHomeSummaryPoint {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;

  p {
    font-weight: 500;
    font-size: 14px;
    color: var(--black);
    font-family: Montserrat;
  }
}

.bombermanHomeSubSection {
  display: flex;
}

.bombermanContentContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  gap: 70px;
  width: 100%;
}

.bombermanContentIllustrationContainer {
  display: flex;
  width: 100%;
  justify-content: center;

  img {
    max-width: 100%;
    height: auto;
  }

  video {
    max-width: 100%;
    height: auto;
  }
}

.bombermanContentSectionContainer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.bombermanContentSectionHeaderContainer {
  p {
    font-weight: 900;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
  }
}

.bombermanContentSectionIllustrationSubContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

.bombermanContentSectionQuoteContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.bombermanContentSectionIllustrationSubImageContainer {
  display: flex;
  width: 100px;
  height: 100px;
}

.bombermanContentTrailer {
  display: flex;
  width: 100%;
  height: 200px;

  iframe {
    width: 100%;
    height: 100%;
  }
}

.bombermanContentSectionTextContainer {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

@media (min-width: 1401px) {
  .bombermanHomeContainer {
    height: calc(100vh - 80px);
    padding: 50px 0px 0px 0px;
  }

  .bombermanHomeContent {
    gap: 100px;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .bombermanHomeIllustration {
    width: 800px;
    height: 500px;
  }

  .bombermanHomePresentation {
    width: 420px;
    padding: 0px 0px;
  }

  .bombermanHomePresentationTitle {
    font-size: 40px;
  }

  .bombermanHomeSummaryPoint {
    p {
      font-size: 16px;
    }
  }

  .bombermanHomePresentationSecondaryText {
    font-size: 16px;
  }

  .bombermanHomeSubSection {
    max-width: 1320px;
  }

  .bombermanContentContainer {
    padding: 50px 0px 50px 0px;
  }

  .bombermanContentReverseContainer {
    display: flex;
    align-items: center;
    gap: 50px;
    flex-direction: row-reverse;
    width: 1320px;
  }

  .bombermanContentSectionContainer {
    width: 1320px;
    flex-direction: row;
    align-items: center;
    gap: 50px;
  }

  .bombermanContentSectionTextContainer {
    min-width: 620px;
  }

  .bombermanContentSectionHeaderContainer {
    width: 620px;
    p {
      font-size: 36px;
    }
  }

  .bombermanContentTrailer {
    display: flex;
    width: 1320px;
    height: 690px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .bombermanContentIllustrationContainer {
    width: 1320px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .bombermanHomeContent {
    width: 729px;
  }

  .bombermanContentSectionContainer {
    width: 729px;
  }

  .bombermanContentTrailer {
    display: flex;
    width: 729px;
    height: 380px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .bombermanContentIllustrationContainer {
    width: 729px;
  }
}

@media (max-width: 768px) {
  .bombermanHomeIllustration {
    img {
      object-fit: cover;
      min-width: 100px;
      width: 100%;
      height: auto;
      display: block;
      margin: 0 auto;
    }
  }
}
</style>
