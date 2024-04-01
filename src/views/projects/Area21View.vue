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
  <div class="area21Container">
    <div class="area21HomeContainer">
      <div class="area21HomeContent">
        <div class="area21HomePresentation">
          <div class="area21HomePresentationTitleContainer">
            <p class="area21HomePresentationTitle">Area 21</p>
            <p class="area21HomePresentationSecondaryText">
              Mobile app and web page recreating self IFTTT management
            </p>
          </div>
          <div class="area21HomeSummaryContainer">
            <div class="area21HomeSummaryPoint">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Mobile front-end developer, UX/UI Designer</p>
            </div>
            <div class="area21HomeSummaryPoint">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>8 weeks</p>
            </div>
            <div class="area21HomeSummaryPoint">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>Typescript, React Nativem, Next Js, Express Js</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover project'"
            :link="'https://gitlab.com/epitech-it-2025/benjamin/area-21'"
          />
        </div>
        <div class="area21HomeIllustration">
          <img src="/Projects/Area21/WhatIsAnArea.png" alt="Area 21 home illustration" />
        </div>
      </div>
      <div class="area21HomeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToContent"
        />
      </div>
    </div>
    <div class="area21ContentContainer" ref="content">
      <div class="area21ContentSectionContainer">
        <div class="area21ContentSectionTextContainer">
          <div class="area21ContentSectionHeaderContainer">
            <p>Project details</p>
          </div>
          <p class="sectionText">
            Area 21 is my proposal for the Epitech third year project “Area”. As a group of 4, we
            created a mobile application, a website and a backend solution The goal of the app is to
            manage an IFTTT like panel in order to create an element called an AREA
          </p>
        </div>
        <div class="area21ContentIllustrationContainer">
          <img
            src="/Projects/Area21Logo.png"
            alt="Area 21 home illustration"
            style="max-width: 200px"
          />
        </div>
      </div>
      <div class="area21ContentSectionContainer">
        <div class="area21ContentReverseContainer">
          <div class="area21ContentSectionTextContainer">
            <div class="area21ContentSectionHeaderContainer">
              <p>What is an area ?</p>
            </div>
            <div class="area21ContentSectionQuoteContainer">
              <div class="verticalSeparator" />
              <p class="quoteText">
                An AREA is the combination of an action and a reaction. Whenever a specific element
                happened then a specific action is automatically triggered.
              </p>
            </div>
            <p class="sectionText"></p>
            <div class="area21ContentSectionIllustrationSubContainer">
              <p class="sectionText">
                For exemple, whenever a mail is received, a new todo is added on my todo list which
                tell me to check my mail.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="area21ContentIllustrationContainer">
        <img src="/Projects/Area21/WebPreview.png" alt="Area 21 home illustration" />
      </div>
    </div>
  </div>
</template>

<style>
.area21Container {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.area21HomeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.area21HomeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
  width: 100%;
}

.area21HomeIllustration {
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

.area21HomePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.area21HomePresentationTitleContainer {
  display: flex;
  flex-direction: column;
}

.area21HomePresentationTitle {
  font-weight: 800;
  font-size: 26px;
  color: var(--independance);
  font-family: Montserrat;
  text-transform: uppercase;
}

.area21HomePresentationSecondaryText {
  font-size: 12px;
  color: var(--independance);
  font-family: Montserrat;
}

.area21HomeSummaryContainer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.area21HomeSummaryPoint {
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

.area21HomeSubSection {
  display: flex;
}

.area21ContentContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  gap: 70px;
  width: 100%;
}

.area21ContentIllustrationContainer {
  display: flex;
  width: 100%;
  justify-content: center;
  img {
    max-width: 100%;
    height: auto;
  }
}

.area21ContentSectionContainer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.area21ContentReverseContainer {
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.area21ContentSectionHeaderContainer {
  p {
    font-weight: 900;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
  }
}

.area21ContentSectionIllustrationSubContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

.area21ContentSectionQuoteContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.area21ContentSectionIllustrationSubImageContainer {
  display: flex;
  width: 100px;
  height: 100px;
}

.area21ContentTrailer {
  display: flex;
  width: 100%;
  height: 200px;

  iframe {
    width: 100%;
    height: 100%;
  }
}

.area21ContentSectionTextContainer {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

@media (min-width: 1401px) {
  .area21HomeContainer {
    height: calc(100vh - 80px);
    padding: 50px 0px 0px 0px;
  }

  .area21HomeContent {
    gap: 100px;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .area21HomeIllustration {
    width: 800px;
    height: 500px;
  }

  .area21HomePresentation {
    width: 420px;
    padding: 0px 0px;
  }

  .area21HomePresentationTitle {
    font-size: 40px;
  }

  .area21HomeSummaryPoint {
    p {
      font-size: 16px;
    }
  }

  .area21HomePresentationSecondaryText {
    font-size: 16px;
  }

  .area21HomeSubSection {
    max-width: 1320px;
  }

  .area21ContentContainer {
    padding: 50px 0px 50px 0px;
  }

  .area21ContentReverseContainer {
    display: flex;
    align-items: center;
    gap: 50px;
    flex-direction: row-reverse;
    width: 1320px;
  }

  .area21ContentSectionContainer {
    width: 1320px;
    flex-direction: row;
    align-items: center;
    gap: 50px;
  }

  .area21ContentSectionTextContainer {
    min-width: 620px;
  }

  .area21ContentSectionHeaderContainer {
    width: 620px;
    p {
      font-size: 36px;
    }
  }

  .area21ContentTrailer {
    display: flex;
    width: 1320px;
    height: 690px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .area21ContentIllustrationContainer {
    width: 1320px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .area21HomeContent {
    width: 729px;
  }

  .area21ContentSectionContainer {
    width: 729px;
  }

  .area21ContentReverseContainer {
    width: 729px;
  }

  .area21ContentTrailer {
    display: flex;
    width: 729px;
    height: 380px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .area21ContentIllustrationContainer {
    width: 729px;
  }
}

@media (max-width: 768px) {
  .area21HomeIllustration {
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
