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

const router = useRouter();

function navigateToAbout() {
  router.push({ name: "About" });
}
</script>
<template>
  <div
    class="bg-background-200 flex w-full flex-col items-center justify-start gap-6 px-[10vw] py-[10vw] lg:h-[100vh] lg:flex-row-reverse lg:justify-center lg:gap-20 lg:px-[15vw] lg:pt-0"
  >
    <img class="h-auto w-full rounded-xl shadow-2xl lg:w-[30vw]" :src="BlossomFace" alt="Hero Image" />
    <div class="flex w-full max-w-[600px] flex-col gap-4">
      <p class="text-secondary-300 text-4xl font-extrabold uppercase">Hey there, I'm Nathan &#128075;</p>
      <hr class="border-secondary-300 border-t-0.5" />

      <p class="text-justify">
        I'm a passionate <span class="font-bold">fullstack developer</span>, always on the lookout for a
        <span class="font-bold">new discovery</span> !
      </p>
      <p class="text-justify">
        Currently studying at <span class="font-bold">Epitech</span> for my 5th year and working at
        <span class="font-bold">Treefrog Therapeutics</span>.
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
      <ButtonComponent title="About me" :icon="IconUser" colorClass="bg-secondary-300" :link="navigateToAbout" />
    </div>
  </div>
</template>
