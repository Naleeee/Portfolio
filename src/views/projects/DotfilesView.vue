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
  <div class="dotfilesContainer">
    <div class="dotfilesHomeContainer">
      <div class="dotfilesHomeContent">
        <div class="dotfilesHomePresentation">
          <div class="dotfilesHomePresentationTitleContainer">
            <p class="dotfilesHomePresentationTitle">Dotfiles</p>
            <p class="dotfilesHomePresentationSecondaryText">
              Personal configuration of development tools
            </p>
          </div>
          <div class="dotfilesHomeSummaryContainer">
            <div class="dotfilesHomeSummaryPoint">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Developer</p>
            </div>
            <div class="dotfilesHomeSummaryPoint">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>Started October 2022</p>
            </div>
            <div class="dotfilesHomeSummaryPoint">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>Lua, Shell, Vim Script</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover project'"
            :link="'https://github.com/Naleeee/Dotfiles'"
          />
        </div>
        <div class="dotfilesHomeIllustration">
          <video height="100%" width="100%" controls autoplay loop muted>
            <source src="/Projects/Dotfiles/Preview.mkv?url" type="video/mp4" />
          </video>
        </div>
      </div>
      <div class="dotfilesHomeSubSection">
        <IconChevronDown
          color="var(--independance)"
          :size="100"
          stroke-width="0.5"
          @click="scrollToContent"
        />
      </div>
    </div>
    <div class="dotfilesContentContainer" ref="content">
      <div class="dotfilesContentSectionContainer">
        <div class="dotfilesContentSectionTextContainer">
          <div class="dotfilesContentSectionHeaderContainer">
            <p>Project details</p>
          </div>
          <p class="sectionText">
            As a developer, I want to keep a maintainable development configuration. To do so,
            creating a personalized working environment feel important to me since I like to use
            NeoVim with a custom configuration as a text editor.
          </p>
        </div>
      </div>

      <div class="dotfilesContentIllustrationContainer">
        <img src="/Projects/Dotfiles/TmuxPreview.png" alt="dotfiles home illustration" />
      </div>
      <div class="dotfilesContentSectionContainer">
        <div class="dotfilesContentSectionTextContainer">
          <div class="dotfilesContentSectionHeaderContainer">
            <p>What are Dotfiles ?</p>
          </div>
          <div class="dotfilesContentSectionQuoteContainer">
            <div class="verticalSeparator" />
            <p class="quoteText">
              Dotfiles are configuration files for various programs, and they help those programs
              manage their functionality.
            </p>
          </div>
          <p class="sectionText"></p>
          <div class="dotfilesContentSectionIllustrationSubContainer">
            <p class="sectionText">
              What sets them apart from regular files and directories is their prefix. Most programs
              store their configurations in your home directory by default. In my case, I have a
              specific configuration for NeoVim, Zsh and Terminator.
            </p>
          </div>
        </div>
      </div>
      <div class="area21ContentSectionContainer">
        <div class="area21ContentReverseContainer">
          <div class="area21ContentSectionTextContainer">
            <div class="area21ContentSectionHeaderContainer">
              <p>NeoVim</p>
            </div>
            <div class="area21ContentSectionIllustrationSubContainer">
              <p class="sectionText">
                NeoVim is a Vim-based text editor engineered for extensibility and usability. It is
                not a rewrite but a continuation and extension of Vim. It is extremely extensible,
                tons of plugins and configuration settings can be added to NeoVim.
              </p>
            </div>
            <div class="area21ContentSectionQuoteContainer">
              <div class="verticalSeparator" />
              <p class="quoteText">
                I personally started using NeoVim in 2021 for its flexibility and time savings, but
                also because I found it stylish to use. Nowadays, my configuration handle several
                types of languages and I feel very satisfied by using it !
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="dotfilesContentIllustrationContainer">
        <img src="/Projects/Dotfiles/NeoVimPreview.png" alt="dotfiles home illustration" />
      </div>
      <div class="dotfilesContentSectionContainer">
        <div class="dotfilesContentSectionTextContainer">
          <div class="dotfilesContentSectionHeaderContainer">
            <p>Zsh</p>
          </div>
          <p class="sectionText">
            Zsh (Z Shell) is a Unix shell that can be used as a command interpreter for shell
            scripting. It combine various features from Bash, Ksh and other making it a good tool in
            my opinion.
          </p>
        </div>
        <div class="dotfilesContentIllustrationContainer">
          <img src="/Projects/Dotfiles/ZshPreview.png" alt="dotfiles home illustration" />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.dotfilesContainer {
  display: flex;
  justify-content: center;
  flex-direction: column;
  width: 100%;
}

.dotfilesHomeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 0px 20px;
  background-color: var(--dark-white);
}

.dotfilesHomeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  flex-grow: 1;
  width: 100%;
}

.dotfilesHomeIllustration {
  display: flex;
  width: 100%;

  img {
    border-radius: 20px;
    object-fit: cover;
    width: 100%;
    height: 100%;
  }
}

.dotfilesHomePresentation {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.dotfilesHomePresentationTitleContainer {
  display: flex;
  flex-direction: column;
}

.dotfilesHomePresentationTitle {
  font-weight: 800;
  font-size: 26px;
  color: var(--independance);
  font-family: Montserrat;
  text-transform: uppercase;
}

.dotfilesHomePresentationSecondaryText {
  font-size: 12px;
  color: var(--independance);
  font-family: Montserrat;
}

.dotfilesHomeSummaryContainer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dotfilesHomeSummaryPoint {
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

.dotfilesHomeSubSection {
  display: flex;
}

.dotfilesContentContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  gap: 70px;
  width: 100%;
}

.dotfilesContentIllustrationContainer {
  display: inline-block;
  width: fit-content;
  img {
    max-width: 100%;
    height: auto;
  }
}

.dotfilesContentSectionContainer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 20px;
  width: 100%;
}

.dotfilesContentSectionHeaderContainer {
  p {
    font-weight: 900;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
  }
}

.dotfilesContentSectionIllustrationSubContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
}

.dotfilesContentSectionQuoteContainer {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.dotfilesContentSectionIllustrationSubImageContainer {
  display: flex;
  width: 100px;
  height: 100px;
}

.dotfilesContentTrailer {
  display: flex;
  width: 100%;
  height: 200px;

  iframe {
    width: 100%;
    height: 100%;
  }
}

.dotfilesContentSectionTextContainer {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

@media (min-width: 1401px) {
  .dotfilesHomeContainer {
    height: calc(100vh - 80px);
    padding: 50px 0px 0px 0px;
  }

  .dotfilesHomeContent {
    gap: 100px;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .dotfilesHomeIllustration {
    width: 800px;
    height: 500px;
  }

  .dotfilesHomePresentation {
    width: 420px;
    padding: 0px 0px;
  }

  .dotfilesHomePresentationTitle {
    font-size: 40px;
  }

  .dotfilesHomeSummaryPoint {
    p {
      font-size: 16px;
    }
  }

  .dotfilesHomePresentationSecondaryText {
    font-size: 16px;
  }

  .dotfilesHomeSubSection {
    max-width: 1320px;
  }

  .dotfilesContentContainer {
    padding: 50px 0px 50px 0px;
  }

  .dotfilesContentReverseContainer {
    display: flex;
    align-items: center;
    gap: 50px;
    flex-direction: row-reverse;
    width: 1320px;
  }

  .dotfilesContentSectionContainer {
    width: 1320px;
    flex-direction: row;
    align-items: center;
    gap: 50px;
  }

  .dotfilesContentSectionTextContainer {
    min-width: 620px;
  }

  .dotfilesContentSectionHeaderContainer {
    width: 620px;
    p {
      font-size: 36px;
    }
  }

  .dotfilesContentTrailer {
    display: flex;
    width: 1320px;
    height: 690px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }

  .dotfilesContentIllustrationContainer {
    width: 1320px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .dotfilesHomeContent {
    width: 729px;
  }

  .dotfilesContentSectionContainer {
    width: 729px;
  }

  .dotfilesContentTrailer {
    display: flex;
    width: 729px;
    height: 380px;

    iframe {
      width: 100%;
      height: 100%;
    }
  }
  .dotfilesContentIllustrationContainer {
    width: 729px;
  }
}

@media (max-width: 768px) {
  .dotfilesHomeIllustration {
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
