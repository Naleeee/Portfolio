<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { IconExternalLink } from "@tabler/icons-vue";

useHead({ title: "Dotfiles — Nathan LEMALE" });

import DotfilesPreview from "@/assets/images/Projects/Dotfiles/Preview.mp4?url";
import TmuxPreview from "@/assets/images/Projects/Dotfiles/TmuxPreview.webp";
import NeovimPreview from "@/assets/images/Projects/Dotfiles/NeoVimPreview.webp";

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
          { url: BashLogo, name: 'Bash', darkInvert: true },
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
          Having a maintainable, personalized development environment matters to me. I use NeoVim with a custom
          configuration as my primary editor, and I keep all my settings version-controlled.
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
          <p>Dotfiles are configuration files that control how your development tools behave.</p>
          <p>
            Named for their `.` prefix, they typically live in your home directory. My setup includes custom
            configurations for NeoVim, Zsh, Hyprland, Kitty and more.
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
            NeoVim is a Vim-based editor built for extensibility and usability. Rather than a rewrite, it's a
            continuation of Vim — with a rich plugin ecosystem and deep customization options.
          </p>
          <p>
            I switched to NeoVim in 2021 for its flexibility and efficiency — and honestly, because it looks great.
            Today, my configuration handles multiple languages and I couldn't be happier with the workflow.
          </p>
        </div>
      </div>

      <BrowserFrame>
        <img :src="NeovimPreview" alt="Neovim preview" class="block w-full border-0" />
      </BrowserFrame>
    </div>
  </div>
</template>
