<script setup lang="ts">
import ArchLinuxLogo from '@/assets/images/Projects/TechIcons/Arch Linux.svg?url';
import BashLogo from '@/assets/images/Projects/TechIcons/Bash.svg?url';
import LinuxLogo from '@/assets/images/Projects/TechIcons/Linux.svg?url';
import LuaLogo from '@/assets/images/Projects/TechIcons/Lua.svg?url';
import OhMyZshLogo from '@/assets/images/Projects/TechIcons/Oh my zsh.svg?url';
import VimLogo from '@/assets/images/Projects/TechIcons/Vim.svg?url';
import AutoSlidingPictures from '@/components/AutoSlidingPictures.vue';
import { IconChevronDown, IconClock, IconCode, IconUser } from '@tabler/icons-vue';
import { ref } from 'vue';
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
  <div class="project-container">
    <div class="project-home-container">
      <div class="project-home-content">
        <div class="project-home-presentation">
          <div class="header">
            <h1 class="title">Dotfiles</h1>
            <p class="description">Personal configuration of development tools</p>
          </div>
          <div class="summary">
            <div class="point">
              <IconUser color="var(--black)" :size="40" stroke-width="1" />
              <p>Developer</p>
            </div>
            <div class="point">
              <IconClock color="var(--black)" :size="40" stroke-width="1" />
              <p>Started October 2022</p>
            </div>
            <AutoSlidingPictures
              :images="[
                { url: VimLogo, name: 'Vim' },
                { url: LuaLogo, name: 'Lua' },
                { url: ArchLinuxLogo, name: 'Arch Linux' },
                { url: BashLogo, name: 'Bash' },
                { url: OhMyZshLogo, name: 'Oh My Zsh' },
                { url: LinuxLogo, name: 'Linux' },
              ]" />
            <div class="point">
              <IconCode color="var(--black)" :size="40" stroke-width="1" />
              <p>Lua, Shell, Vim Script</p>
            </div>
          </div>
          <ButtonComponent
            style="margin-top: 20px"
            :text="'Discover the project'"
            :link="'https://github.com/Naleeee/Dotfiles'" />
        </div>
        <Transition name="fade" appear>
          <video controls autoplay loop muted>
            <source src="/src/assets/images/Projects/Dotfiles/Preview.mkv?url" type="video/mp4" />
          </video>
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
                As a developer, I want to keep a maintainable development configuration. To do so,
                creating a personalized working environment feel important to me since I like to use
                NeoVim with a custom configuration as a text editor.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Dotfiles/TmuxPreview.png" alt="Tmux preview" />
      </Transition>
      <div class="project-section-container">
        <p class="title">What are Dotfiles ?</p>
        <div class="content">
          <div class="text-container">
            <div class="quote">
              <div class="vertical-separator" />
              <p class="section-text">
                Dotfiles are configuration files for various programs, and they help those programs
                manage their functionality.
              </p>
            </div>
            <p class="section-text">
              What sets them apart from regular files and directories is their prefix. Most programs
              store their configurations in your home directory by default. In my case, I have a
              specific configuration for NeoVim, Zsh and Terminator.
            </p>
          </div>
        </div>
      </div>
      <div class="project-section-container">
        <p class="title">NeoVim</p>
        <div class="content">
          <div class="text-container">
            <p class="section-text">
              NeoVim is a Vim-based text editor engineered for extensibility and usability. It is
              not a rewrite but a continuation and extension of Vim. It is extremely extensible,
              tons of plugins and configuration settings can be added to NeoVim.
            </p>
            <div class="quote">
              <div class="vertical-separator" />
              <p class="section-text">
                I personally started using NeoVim in 2021 for its flexibility and time savings, but
                also because I found it stylish to use. Nowadays, my configuration handle several
                types of languages and I feel very satisfied by using it !
              </p>
            </div>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Dotfiles/NeoVimPreview.png" alt="NeoVim preview" />
      </Transition>
      <div class="project-section-container">
        <p class="title">Zsh</p>
        <div class="content">
          <div class="text-container">
            <p class="section-text">
              Zsh (Z Shell) is a Unix shell that can be used as a command interpreter for shell
              scripting. It combine various features from Bash, Ksh and other making it a good tool
              in my opinion.
            </p>
          </div>
        </div>
      </div>
      <Transition name="fade" appear>
        <img src="/src/assets/images/Projects/Dotfiles/ZshPreview.png" alt="Zsh preview" />
      </Transition>
    </div>
  </div>
</template>

<style></style>
