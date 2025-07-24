<script setup lang="ts">
import CSharpLogo from '@/assets/images/Projects/TechIcons/CSharp.svg?url';
import GitHubLogo from '@/assets/images/Projects/TechIcons/GitHub.svg?url';
import JiraLogo from '@/assets/images/Projects/TechIcons/Jira.svg?url';
import UnityLogo from '@/assets/images/Projects/TechIcons/Unity.svg?url';
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { IconBrandUnity, IconChevronDown, IconClock, IconUser } from '@tabler/icons-vue';
import { ref } from 'vue';

const content = ref<null | HTMLDivElement>(null);

// Methods
function scrollToContent() {
  if (content.value != null) {
    content.value.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <div class="project-container">
    <div class="project-home-container">
      <div class="project-home-content">
        <div class="project-home-presentation">
          <div class="header">
            <h1 class="title">Flare</h1>
            <p class="description">A 2D platformer game based on light management</p>
          </div>
          <div class="summary">
            <div class="point">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Game designer, game developer</p>
            </div>
            <div class="point">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>12 weeks</p>
            </div>
            <AutoSlidingPictures
              :images="[
                { url: UnityLogo, name: 'Unity' },
                { url: CSharpLogo, name: 'CSharp' },
                { url: JiraLogo, name: 'Jira' },
                { url: GitHubLogo, name: 'GitHub' },
              ]" />
            <div class="point">
              <IconBrandUnity color="var(--black)" :size="40" stroke-width="1" />
              <p>Unity Game Engine, C#</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Try it now !'"
            :link="'https://naleeee.itch.io/flare'" />
        </div>
        <Transition name="fade" appear>
          <img src="/src/assets/images/Projects/FlareLogo.png" alt="Flare logo" />
        </Transition>
      </div>
      <IconChevronDown
        color="var(--independance)"
        :size="100"
        stroke-width="0.5"
        @click="scrollToContent"
        class="icon" />
    </div>
    <div class="project-content-container" ref="content">
      <div class="project-section-container">
        <p class="title">Project details</p>
        <div class="content">
          <div class="side-image">
            <div class="text-container">
              <p class="section-text">
                The purpose of the project is to create a complete game, it includes the main
                concept, the graphics and everything linked to a videogame. As a group of 4, we
                created a complete game with its design, story and mechanics.
              </p>
              <p class="section-text">
                Flare has been created during the fall semester 2023 of my exchange with the
                Keimyung University in South Korea.
              </p>
            </div>
            <Transition name="fade" appear>
              <img src="/src/assets/images/KeimyungLogo.jpg" alt="Keimyung logo" />
            </Transition>
          </div>
        </div>
      </div>
      <iframe
        src="https://www.youtube.com/embed/qgHc6x0Rla4?si=NofD1YfFMaWvS7OV"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen />
      <div class="project-section-container">
        <p class="title">Game story</p>
        <div class="content">
          <div class="text-container">
            <div class="quote">
              <div class="vertical-separator" />
              <p class="section-text">
                Five thousand years ago, five suns ruled the world. However, one grew jealous of his
                brothers and attempted to take all the power. As they fought, one of his brothers
                pushed him off the sky right into a deep cavern. Fuming with desire for revenge, the
                fallen sun now wants to go back up to the sky and beat his brothers.
              </p>
            </div>
            <p class="section-text">
              To do so, he will need to travel through many caverns, avoid obstacles and fight his
              way back to the top, acquiring more power and abilities on his quest for revenge.
            </p>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Flare/PlayerPreview.gif" alt="Player preview" />
      </Transition>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Flare/MapPreview.png" alt="Map preview" />
      </Transition>
      <div class="project-section-container">
        <p class="title">Game flow</p>
        <div class="content">
          <div class="text-container">
            <p class="section-text">
              The player embarks on a quest for revenge against his four brothers, each tied to a
              specific element (movement, water, wind and cheetah), in a desire to take the power
              back. In this 2D platformer, he will have to explore different caverns, avoid
              obstacles and fight different enemies on his way to the top.
            </p>
            <p class="section-text">
              However, weakened from falling from the sun, the player’s health, represented through
              light, decreases when using attacks and movement. He will have to carefully think and
              navigate in this labyrinth of caverns.
            </p>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Flare/FlarePathfinding.gif" alt="Flare pathfinding" />
      </Transition>
    </div>
  </div>
</template>

<style>
.player-preview {
  width: 100%;
  height: auto;
}

@media (min-width: 1401px) {
  .player-preview {
    width: 500px;
    height: 500px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .player-preview {
    width: 300px;
    height: 300px;
  }
}
</style>
