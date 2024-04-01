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
  <div class="medaliContainer">
    <div class="medaliHomeContainer">
      <div class="medaliHomeContent">
        <div class="medaliHomePresentation">
          <div class="medaliHomePresentationTitleContainer">
            <p class="medaliHomePresentationTitle">Medali</p>
            <p class="medaliHomePresentationSecondaryText">
              Windows desktop application to optimize hospital bed management
            </p>
          </div>
          <div class="medaliHomeSummaryContainer">
            <div class="medaliHomeSummaryPoint">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Front-end developer, UX/UI Designer</p>
            </div>
            <div class="medaliHomeSummaryPoint">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>Started September 2022</p>
            </div>
            <div class="medaliHomeSummaryPoint">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>C# Maui, Dotnet 7.0, Docker</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover project'"
            :link="'https://medali.fr/'"
          />
        </div>
        <div class="medaliHomeIllustration">
          <img src="/Projects/Medali/Service.png" alt="medali home illustration" />
        </div>
      </div>
      <div class="medaliHomeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToContent"
        />
      </div>
    </div>
    <div class="medaliContentContainer" ref="content">
      <div class="medaliContentSectionContainer">
        <div class="medaliContentSectionTextContainer">
          <div class="medaliContentSectionHeaderContainer">
            <p>Project details</p>
          </div>
          <p class="sectionText">
            Medali is a project still on going, it’s my Epitech Innovative Project proposal (EIP).
            This is a graduation project students have to work on from 3rd year to 5th year.
            <br />
            <br />
            The aim is to respond to a concrete problem with an innovative project in its entirety.
            This includes not only the development of the solution, but also a market survey, a
            business model and a brand image for example. Everything that is required to build a
            great project.
          </p>
        </div>
        <div class="medaliContentIllustrationContainer">
          <img src="/Projects/Medali/Login.png" alt="medali home illustration" />
        </div>
      </div>
      <div class="medaliContentTrailer">
        <iframe
          src="https://www.youtube.com/embed/dCrQlYroNXI?si=NElnwAKqSOgr8HEb"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="medaliContentSectionContainer">
        <div class="medaliContentSectionTextContainer">
          <div class="medaliContentSectionHeaderContainer">
            <p>What is MEDALI ?</p>
          </div>
          <div class="medaliContentSectionQuoteContainer">
            <div class="verticalSeparator" />
            <p class="quoteText">
              Our objective was to get a real impact with our project. Give some strong solution to
              a concrete issue. After some research, we realized that hospitals and clinics in
              France were lagging behind technologically in a field where time is precious.
            </p>
          </div>
          <p class="sectionText"></p>
          <div class="medaliContentSectionIllustrationSubContainer">
            <p class="sectionText">
              That's why, with the advice of specialists, we decided to create a desktop application
              to manage and optimize hospital beds.
            </p>
          </div>
        </div>
        <div class="medaliContentIllustrationContainer">
          <img src="/Projects/MedaliLogo.png" alt="medali home illustration" />
        </div>
      </div>
      <div class="medaliContentIllustrationContainer">
        <img src="/Projects/Medali/Admin.png" alt="medali home illustration" />
      </div>
    </div>
  </div>
</template>

<style>
.medaliContainer {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.medaliHomeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.medaliHomeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
  width: 100%;
}

.medaliHomeIllustration {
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

.medaliHomePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.medaliHomePresentationTitleContainer {
  display: flex;
  flex-direction: column;
}

.medaliHomePresentationTitle {
  font-weight: 800;
  font-size: 26px;
  color: var(--independance);
  font-family: Montserrat;
  text-transform: uppercase;
}

.medaliHomePresentationSecondaryText {
  font-size: 12px;
  color: var(--independance);
  font-family: Montserrat;
}

.medaliHomeSummaryContainer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.medaliHomeSummaryPoint {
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

.medaliHomeSubSection {
  display: flex;
}

.medaliContentContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  gap: 70px;
  width: 100%;
}

.medaliContentIllustrationContainer {
  display: flex;
  width: 100%;
  width: fit-content;

  img {
    max-width: 100%;
    height: auto;
  }
}

.medaliContentSectionContainer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.medaliContentSectionHeaderContainer {
  p {
    font-weight: 900;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
  }
}

.medaliContentSectionIllustrationSubContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

.medaliContentSectionQuoteContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.medaliContentSectionIllustrationSubImageContainer {
  display: flex;
  width: 100px;
  height: 100px;
}

.medaliContentTrailer {
  display: flex;
  width: 100%;
  height: 200px;

  iframe {
    width: 100%;
    height: 100%;
  }
}

.medaliContentSectionTextContainer {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

@media (min-width: 1401px) {
  .medaliHomeContainer {
    height: calc(100vh - 80px);
    padding: 50px 0px 0px 0px;
  }

  .medaliHomeContent {
    gap: 100px;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .medaliHomeIllustration {
    width: 800px;
    height: 500px;
  }

  .medaliHomePresentation {
    width: 420px;
    padding: 0px 0px;
  }

  .medaliHomePresentationTitle {
    font-size: 40px;
  }

  .medaliHomeSummaryPoint {
    p {
      font-size: 16px;
    }
  }

  .medaliHomePresentationSecondaryText {
    font-size: 16px;
  }

  .medaliHomeSubSection {
    max-width: 1320px;
  }

  .medaliContentContainer {
    padding: 50px 0px 50px 0px;
  }

  .medaliContentSectionContainer {
    width: 1320px;
    flex-direction: row;
    align-items: center;
    gap: 50px;
  }

  .medaliContentSectionTextContainer {
    min-width: 620px;
  }

  .medaliContentSectionHeaderContainer {
    p {
      font-size: 36px;
    }
  }

  .medaliContentTrailer {
    display: flex;
    width: 1320px;
    height: 690px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .medaliContentIllustrationContainer {
    width: 1320px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .medaliHomeContent {
    width: 729px;
  }

  .medaliContentSectionContainer {
    width: 729px;
  }

  .medaliContentTrailer {
    display: flex;
    width: 729px;
    height: 380px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .medaliContentIllustrationContainer {
    width: 729px;
  }
}

@media (max-width: 768px) {
  .medaliHomeIllustration {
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
