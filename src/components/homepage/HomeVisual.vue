<script setup lang="ts">
import { useRouter } from "vue-router";

import BlossomFace from "@/assets/images/BlossomFace.jpg";
import ExpressLogo from "@/assets/images/Projects/TechIcons/Express.svg?url";
import FigmaLogo from "@/assets/images/Projects/TechIcons/Figma.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import LuaLogo from "@/assets/images/Projects/TechIcons/Lua.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";
import VimLogo from "@/assets/images/Projects/TechIcons/Vim.svg?url";
import VueLogo from "@/assets/images/Projects/TechIcons/Vue.js.svg?url";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import { IconUser } from "@tabler/icons-vue";

import TextType from "@/TextAnimations/TextType/TextType.vue";
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import AnimatedContent from "@/Animations/AnimatedContent/AnimatedContent.vue";

const router = useRouter();

function navigateToAbout() {
  router.push({ name: "About" });
}
</script>
<template>
  <div
    class="bg-background-200 flex w-full flex-col items-center justify-start gap-6 px-[10vw] py-[10vw] lg:h-[100vh] lg:flex-row-reverse lg:justify-center lg:gap-20 lg:px-[15vw] lg:pt-0"
  >
    <AnimatedContent
      :distance="700"
      direction="horizontal"
      :reverse="false"
      :duration="1.4"
      ease="power3.out"
      :initial-opacity="0"
      :animate-opacity="true"
      :scale="1"
      :threshold="0.1"
      :delay="0"
    >
      <img
        class="h-auto w-full rounded-xl shadow-2xl lg:w-[30vw]"
        :src="BlossomFace"
        alt="Nathan Lemale portrait with cherry blossoms"
      />
    </AnimatedContent>
    <div class="flex w-full max-w-[600px] flex-col gap-4">
      <TextType
        as="h1"
        :text="['Hey there, I\'m Nathan !', 'I am a french developer', 'Welcome on my website !']"
        :typing-speed="75"
        :pause-duration="1500"
        :show-cursor="true"
        cursor-character="_"
        :text-colors="['var(--color-secondary-300)']"
        class="text-xl font-extrabold uppercase md:text-4xl"
      />
      <hr class="border-secondary-300 border-t-0.5" />

      <p>
        I'm a passionate
        <DecryptedText text="fullstack developer" :speed="90" class="font-bold" sequential animate-on="view" />
        always on the lookout for a
        <DecryptedText text="new discovery" :speed="90" class="font-bold" sequential animate-on="view" />
        !
      </p>
      <p>
        Currently studying at
        <DecryptedText text="Epitech" :speed="90" class="font-bold" sequential animate-on="view" />
        for my 5th year and working at
        <DecryptedText text="Treefrog Therapeutics" :speed="90" class="font-bold" sequential animate-on="view" />
        .
      </p>
      <p>Favorite technologies:</p>
      <AutoSlidingPictures
        :images="[
          { url: VueLogo, name: 'Vue.js' },
          { url: TypeScriptLogo, name: 'TypeScript' },
          { url: ExpressLogo, name: 'Express' },
          { url: LuaLogo, name: 'Lua' },
          { url: VimLogo, name: 'Vim' },
          { url: JiraLogo, name: 'Jira' },
          { url: GitHubLogo, name: 'GitHub' },
          { url: FigmaLogo, name: 'Figma' },
        ]"
      />
      <ButtonComponent title="About me" :icon="IconUser" color-class="bg-secondary-300" @click="navigateToAbout" />
    </div>
  </div>
</template>
