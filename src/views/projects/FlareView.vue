<script setup lang="ts">
import { ref } from 'vue';
import { IconUser, IconClock, IconBrandUnity, IconChevronDown } from '@tabler/icons-vue';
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
  <div class="projectContainer">
    <div class="flareHomeContainer">
      <div class="flareHomeContent">
        <div class="flareHomePresentation">
          <div class="flareHomePresentationTitleContainer">
            <p class="flareHomePresentationTitle">Flare</p>
            <p class="flareHomePresentationSecondaryText">
              A 2D platformer game based on light management
            </p>
          </div>
          <div class="flareHomeSummaryContainer">
            <div class="flareHomeSummaryPoint">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Game designer, game developer</p>
            </div>
            <div class="flareHomeSummaryPoint">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>12 weeks</p>
            </div>
            <div class="flareHomeSummaryPoint">
              <IconBrandUnity color="var(--black)" :size="40" stroke-width="1" />
              <p>Unity Game Engine</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Try it now !'"
            :link="'https://naleeee.itch.io/flare'"
          />
        </div>
        <div class="flareHomeIllustration">
          <img src="/Projects/FlareLogo.png" alt="Flare home illustration" />
        </div>
      </div>
      <div class="flareHomeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToContent"
        />
      </div>
    </div>
    <div class="flareContentContainer" ref="content">
      <div class="flareContentSectionContainer">
        <div class="flareContentSectionTextContainer">
          <div class="flareContentSectionHeaderContainer">
            <p>Project details</p>
          </div>
          <p class="sectionText">
            The purpose of the project is to create a complete game, it includes the main concept,
            the graphics and everything linked to a videogame. As a group of 4, we created a
            complete game with its design, story and mechanics.
          </p>
          <p class="sectionText">
            Flare has been created during the fall semester 2023 of my exchange with the Keimyung
            University in South Korea.
          </p>
        </div>
        <img src="/KeimyungLogo.jpg" alt="Keimyung logo" />
      </div>
      <div class="flareContentTrailer">
        <iframe
          src="https://www.youtube.com/embed/qgHc6x0Rla4?si=NofD1YfFMaWvS7OV"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="flareContentSectionContainer">
        <div class="flareContentSectionTextContainer">
          <div class="flareContentSectionHeaderContainer">
            <p>Game story</p>
          </div>
          <div class="flareContentSectionQuoteContainer">
            <div class="verticalSeparator" />
            <p class="quoteText">
              Five thousand years ago, five suns ruled the world. However, one grew jealous of his
              brothers and attempted to take all the power. As they fought, one of his brothers
              pushed him off the sky right into a deep cavern. Fuming with desire for revenge, the
              fallen sun now wants to go back up to the sky and beat his brothers.
            </p>
          </div>
          <p class="sectionText"></p>
          <div class="flareContentSectionIllustrationSubContainer">
            <p class="sectionText">
              To do so, he will need to travel through many caverns, avoid obstacles and fight his
              way back to the top, acquiring more power and abilities on his quest for revenge.
            </p>
          </div>
        </div>
        <div class="flareContentIllustrationContainer">
          <img src="/Projects/Flare/PlayerPreview.gif" alt="Flare home illustration" />
        </div>
      </div>
      <div class="flareContentIllustrationContainer">
        <img src="/Projects/Flare/MapPreview.png" alt="Flare home illustration" />
      </div>

      <div class="flareContentSectionContainer">
        <div class="flareContentSectionTextContainer">
          <div class="flareContentSectionHeaderContainer">
            <p>Game Flow</p>
          </div>
          <p class="sectionText">
            The player embarks on a quest for revenge against his four brothers, each tied to a
            specific element (movement, water, wind and cheetah), in a desire to take the power
            back. In this 2D platformer, he will have to explore different caverns, avoid obstacles
            and fight different enemies on his way to the top.
          </p>
          <p class="quoteText">
            However, weakened from falling from the sun, the player’s health, represented through
            light, decreases when using attacks and movement. He will have to carefully think and
            navigate in this labyrinth of caverns !
          </p>
        </div>
      </div>
      <div class="flareContentIllustrationContainer">
        <img src="/Projects/Flare/FlarePathfinding.gif" alt="Flare pathfinding" />
      </div>
    </div>
  </div>
</template>

<style>
@import '../../styles/project.scss';
/* .flareContainer { */
/* 	display: flex; */
/* 	justify-content: center; */
/* 	flex-direction: column; */
/* 	width: 100%; */
/* } */

.flareHomeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.flareHomeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
  width: 100%;
}

.flareHomeIllustration {
  display: flex;
  width: 100%;
  justify-content: center;

  img {
    max-width: 100%;
    height: auto;
    border-radius: 20px;
    object-fit: contain;
  }
}

.flareHomePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.flareHomePresentationTitleContainer {
  display: flex;
  flex-direction: column;
}

.flareHomePresentationTitle {
  font-weight: 800;
  font-size: 26px;
  color: var(--independance);
  font-family: Montserrat;
  text-transform: uppercase;
}

.flareHomePresentationSecondaryText {
  font-size: 12px;
  color: var(--independance);
  font-family: Montserrat;
}

.flareHomeSummaryContainer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.flareHomeSummaryPoint {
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

.flareHomeSubSection {
  display: flex;
}

.flareContentContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  gap: 70px;
  width: 100%;
}

.flareContentIllustrationContainer {
  display: inline-block;
  width: fit-content;
  img {
    max-width: 100%;
    height: auto;
    border-radius: 20px;
  }
}

.flareContentSectionContainer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.flareContentSectionHeaderContainer {
  p {
    font-weight: 900;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
  }
}

.flareContentSectionIllustrationSubContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

.flareContentSectionQuoteContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.flareContentSectionIllustrationSubImageContainer {
  display: flex;
  width: 200px;
  height: 200px;
}

.flareContentTrailer {
  display: flex;
  width: 100%;
  height: 200px;

  iframe {
    width: 100%;
    height: 100%;
  }
}

.flareContentSectionTextContainer {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

@media (min-width: 1401px) {
  .flareHomeContainer {
    height: calc(100vh - 80px);
    padding: 50px 0px 0px 0px;
  }

  .flareHomeContent {
    gap: 100px;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .flareHomeIllustration {
    width: 800px;
    height: 500px;
  }

  .flareHomePresentation {
    width: 420px;
    padding: 0px 0px;
  }

  .flareHomePresentationTitle {
    font-size: 40px;
  }

  .flareHomeSummaryPoint {
    p {
      font-size: 16px;
    }
  }

  .flareHomePresentationSecondaryText {
    font-size: 16px;
  }

  .flareHomeSubSection {
    max-width: 1320px;
  }

  .flareContentContainer {
    padding: 50px 0px 50px 0px;
  }

  .flareContentSectionContainer {
    width: 1320px;
    flex-direction: row;
    gap: 50px;
  }

  .flareContentSectionTextContainer {
    min-width: 620px;
  }

  .flareContentSectionHeaderContainer {
    p {
      font-size: 36px;
    }
  }

  .flareContentTrailer {
    display: flex;
    width: 1320px;
    height: 690px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .flareHomeContent {
    width: 729px;
  }

  .flareContentSectionContainer {
    width: 729px;
  }

  .flareContentTrailer {
    display: flex;
    width: 729px;
    height: 380px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }
  .flareContentIllustrationContainer {
    width: 729px;
  }
}

@media (max-width: 768px) {
  .flareHomeIllustration {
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
