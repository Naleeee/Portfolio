<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconExternalLink } from "@tabler/icons-vue";

useHead({ title: "Dotfiles — Nathan LEMALE" });

import DotfilesPreview from "@/assets/images/Projects/Dotfiles/Preview.mp4?url";
import TmuxPreview from "@/assets/images/Projects/Dotfiles/TmuxPreview.png";
import NeovimPreview from "@/assets/images/Projects/Dotfiles/NeoVimPreview.png";

import ProjectHeader from "@/components/projects/ProjectHeader.vue";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import BrowserFrame from "@/components/BrowserFrame.vue";
import ScrollFloat from "@/TextAnimations/ScrollFloat/ScrollFloat.vue";

import ArchLinuxLogo from "@/assets/images/Projects/TechIcons/Arch Linux.svg?url";
import BashLogo from "@/assets/images/Projects/TechIcons/Bash.svg?url";
import LinuxLogo from "@/assets/images/Projects/TechIcons/Linux.svg?url";
import LuaLogo from "@/assets/images/Projects/TechIcons/Lua.svg?url";
import OhMyZshLogo from "@/assets/images/Projects/TechIcons/Oh my zsh.svg?url";
import VimLogo from "@/assets/images/Projects/TechIcons/Vim.svg?url";

function openProject() {
  window.open("https://github.com/Naleeee/Dotfiles", "_blank");
}
</script>

<template>
  <div class="flex flex-col">
    <ProjectHeader
      title="Dotfiles"
      description="Personal configuration of development tools"
      role="Developer"
      duration="Started October 2022"
      :illustration="DotfilesPreview"
      :illustration-type="'video'"
    >
      <AutoSlidingPictures
        :images="[
          { url: VimLogo, name: 'Vim' },
          { url: LuaLogo, name: 'Lua' },
          { url: ArchLinuxLogo, name: 'Arch Linux' },
          { url: BashLogo, name: 'Bash' },
          { url: OhMyZshLogo, name: 'Oh My Zsh' },
          { url: LinuxLogo, name: 'Linux' },
        ]"
      />
      <ButtonComponent
        :icon="IconExternalLink"
        title="Browse configuration"
        color-class="bg-dotfiles-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          children="Project Details"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>
          As a developer, I want to keep a maintainable development configuration. To do so, creating a personalized
          working environment feel important to me since I like to use NeoVim with a custom configuration as a text
          editor.
        </p>
        <BrowserFrame>
          <img :src="TmuxPreview" alt="Tmux preview" class="block w-full border-0" />
        </BrowserFrame>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          children="What are dotfiles ?"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <div class="flex flex-row items-stretch gap-4">
            <div class="bg-dotfiles-primary w-px self-stretch"></div>
            <p>
              Dotfiles are configuration files for various programs, and they help those programs manage their
              functionality.
            </p>
          </div>
          <p>
            What sets them apart from regular files and directories is their prefix. Most programs store their
            configurations in your home directory by default. In my case, I have a specific configuration for NeoVim,
            Zsh, Hyperland, Kitty and much more !
          </p>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          children="NeoVim"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>
            NeoVim is a Vim-based text editor engineered for extensibility and usability. It is not a rewrite but a
            continuation and extension of Vim. It is extremely extensible, tons of plugins and configuration settings
            can be added to NeoVim.
          </p>
          <div class="flex flex-row items-stretch gap-4">
            <div class="bg-dotfiles-primary w-px self-stretch"></div>
            <p>
              I personally started using NeoVim in 2021 for its flexibility and time savings, but also because I found
              it stylish to use. Nowadays, my configuration handle several types of languages and I feel very satisfied
              by using it !
            </p>
          </div>
        </div>
      </div>

      <BrowserFrame>
        <img :src="NeovimPreview" alt="Neovim preview" class="block w-full border-0" />
      </BrowserFrame>
    </div>
  </div>
</template>
