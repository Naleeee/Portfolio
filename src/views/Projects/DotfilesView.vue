<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { IconExternalLink } from "@tabler/icons-vue";

const { t } = useI18n();
useHead({
  title: () => t("projects.dotfiles.title"),
  meta: [{ name: "description", content: () => t("projects.dotfiles.metaDescription") }],
});

import DotfilesPreviewWebm from "@/assets/images/Projects/Dotfiles/Preview.webm?url";
import DotfilesPreviewMp4 from "@/assets/images/Projects/Dotfiles/Preview.mp4?url";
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
      :key="$i18n.locale"
      :description="t('projects.dotfiles.description')"
      :role="t('projects.dotfiles.role')"
      :duration="t('projects.dotfiles.duration')"
      :illustration="DotfilesPreviewWebm"
      :illustration-fallback="DotfilesPreviewMp4"
      :illustration-type="'video'"
      title="Dotfiles"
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
        :title="t('projects.dotfiles.cta')"
        color-class="bg-dotfiles-primary text-text-secondary"
        @click="openProject"
      />
    </ProjectHeader>
    <div class="page-container flex flex-col gap-8 py-12 md:gap-16 md:py-20">
      <div class="flex flex-col gap-4 md:gap-8">
        <ScrollFloat
          :children="t('projects.dotfiles.detailsHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <p>{{ t("projects.dotfiles.detailsText") }}</p>
        <BrowserFrame>
          <img class="block w-full border-0" :src="TmuxPreview" alt="Tmux preview" />
        </BrowserFrame>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.dotfiles.whatHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.dotfiles.whatQuote") }}</p>
          <p>{{ t("projects.dotfiles.whatText") }}</p>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <ScrollFloat
          :children="t('projects.dotfiles.neovimHeading')"
          :scroll-start="'center bottom+=30%'"
          :scroll-end="'bottom bottom-=60%'"
          :text-class-name="'family-momcake font-bold uppercase'"
        />
        <div class="flex flex-col gap-4">
          <p>{{ t("projects.dotfiles.neovimText") }}</p>
          <p>{{ t("projects.dotfiles.neovimQuote") }}</p>
        </div>
      </div>

      <BrowserFrame>
        <img class="block w-full border-0" :src="NeovimPreview" alt="Neovim preview" />
      </BrowserFrame>
    </div>
  </div>
</template>
