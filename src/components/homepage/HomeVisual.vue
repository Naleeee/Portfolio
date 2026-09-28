<script setup lang="ts">
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";

const { t, tm } = useI18n();

import BlossomFace from "@/assets/images/BlossomFace.webp";
import ExpressLogo from "@/assets/images/Projects/TechIcons/Express.svg?url";
import FigmaLogo from "@/assets/images/Projects/TechIcons/Figma.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import LuaLogo from "@/assets/images/Projects/TechIcons/Lua.svg?url";
import NestLogo from "@/assets/images/Projects/TechIcons/Nest.js.svg?url";
import NextLogo from "@/assets/images/Projects/TechIcons/Next.js.svg?url";
import ReactLogo from "@/assets/images/Projects/TechIcons/React.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";
import VimLogo from "@/assets/images/Projects/TechIcons/Vim.svg?url";
import VueLogo from "@/assets/images/Projects/TechIcons/Vue.js.svg?url";
import AutoSlidingPictures from "@/components/AutoSlidingPictures.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import { IconUser, IconCode } from "@tabler/icons-vue";

import { IconChevronDown } from "@tabler/icons-vue";
import TextType from "@/TextAnimations/TextType/TextType.vue";
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import AnimatedContent from "@/Animations/AnimatedContent/AnimatedContent.vue";

const router = useRouter();

function navigateToAbout() {
  router.push({ name: "About" });
}

function scrollToProjects() {
  const el = document.getElementById("projects");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}
</script>
<template>
  <section class="relative lg:flex lg:min-h-[calc(100dvh-70px)] lg:items-center">
    <div
      class="page-container flex w-full flex-col-reverse items-center justify-start gap-6 py-16 md:py-20 lg:flex-row-reverse lg:justify-center lg:gap-20 lg:py-0"
    >
      <AnimatedContent
        :distance="120"
        :reverse="false"
        :duration="0.8"
        :initial-opacity="0"
        :animate-opacity="true"
        :scale="0.97"
        :threshold="0.1"
        :delay="0"
        direction="horizontal"
        ease="power3.out"
      >
        <img
          class="img-skeleton shadow-elevated h-auto w-full cursor-pointer rounded-2xl ring-1 ring-black/5 transition-all duration-500 hover:scale-103 hover:-rotate-1 hover:shadow-[0_20px_60px_-20px_rgba(69,80,95,0.2)] lg:w-[30vw]"
          :src="BlossomFace"
          alt="Nathan Lemale portrait with cherry blossoms"
          width="800"
          height="533"
          fetchpriority="high"
          @click="navigateToAbout"
        />
      </AnimatedContent>
      <div class="flex w-full max-w-150 flex-col gap-4">
        <h1 class="grid text-xl font-extrabold uppercase md:text-4xl">
          <span class="sr-only">{{ t("hero.heading") }}</span>
          <!-- Invisible copies of every phrase reserve the tallest height so the typewriter never shifts the layout -->
          <span
            v-for="phrase in tm('hero.typing') as string[]"
            :key="phrase"
            class="invisible col-start-1 row-start-1 tracking-tight whitespace-pre-wrap"
            aria-hidden="true"
            >{{ phrase }}<span class="ml-1 inline-block">_</span></span
          >
          <TextType
            class="col-start-1 row-start-1"
            :text="tm('hero.typing') as string[]"
            :typing-speed="75"
            :pause-duration="1500"
            :show-cursor="true"
            :text-colors="['var(--color-secondary-300)']"
            as="span"
            cursor-character="_"
            aria-hidden="true"
          />
        </h1>
        <hr class="border-secondary-300 border-t-0.5" />

        <i18n-t keypath="hero.description1" tag="p">
          <template #developer>
            <DecryptedText
              class="font-bold"
              :text="t('hero.developer')"
              :speed="90"
              sequential
              animate-on="view"
              use-original-chars-only
            />
          </template>
          <template #curiosity>
            <DecryptedText
              class="font-bold"
              :text="t('hero.curiosity')"
              :speed="90"
              sequential
              animate-on="view"
              use-original-chars-only
            />
          </template>
        </i18n-t>
        <i18n-t keypath="hero.description2" tag="p">
          <template #epitech>
            <DecryptedText
              class="font-bold"
              :text="t('hero.epitech')"
              :speed="90"
              sequential
              animate-on="view"
              use-original-chars-only
            />
          </template>
          <template #company>
            <DecryptedText
              class="font-bold"
              :text="t('hero.company')"
              :speed="90"
              sequential
              animate-on="view"
              use-original-chars-only
            />
          </template>
        </i18n-t>
        <p>{{ t("hero.techTitle") }}</p>
        <AutoSlidingPictures
          :images="[
            { url: VueLogo, name: 'Vue.js' },
            { url: ReactLogo, name: 'React.js' },
            { url: NextLogo, name: 'Next.js', darkInvert: true },
            { url: TypeScriptLogo, name: 'TypeScript' },
            { url: NestLogo, name: 'Nest.js' },
            { url: ExpressLogo, name: 'Express', darkInvert: true },
            { url: LuaLogo, name: 'Lua' },
            { url: VimLogo, name: 'Vim' },
            { url: JiraLogo, name: 'Jira' },
            { url: GitHubLogo, name: 'GitHub', darkInvert: true },
            { url: FigmaLogo, name: 'Figma' },
          ]"
        />
        <div class="flex flex-col gap-3 md:flex-row">
          <ButtonComponent
            :title="t('hero.ctaProjects')"
            :icon="IconCode"
            color-class="bg-primary-400"
            @click="scrollToProjects"
          />
          <ButtonComponent
            :title="t('hero.ctaAbout')"
            :icon="IconUser"
            color-class="bg-secondary-300"
            @click="navigateToAbout"
          />
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden="true">
      <IconChevronDown class="text-subtitle animate-bounce" :size="28" stroke-width="1.5" />
    </div>
  </section>
</template>
