<script setup lang="ts">
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-vue";

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-secondary-300 text-text-secondary py-12 md:py-8">
    <div class="page-container flex flex-col items-center justify-center gap-8 md:flex-row-reverse md:gap-12">
      <div class="flex justify-center gap-6 md:max-lg:gap-4">
        <a
          href="https://github.com/Naleeee"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          class="p-1"
        >
          <IconBrandGithub :size="40" stroke-width="1" />
        </a>
        <a
          href="https://www.linkedin.com/in/nathan-lemale/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          class="p-1"
        >
          <IconBrandLinkedin :size="40" stroke-width="1" />
        </a>
      </div>
      <nav
        class="flex flex-col items-center justify-center gap-2 whitespace-nowrap md:flex-row md:max-lg:gap-4"
        aria-label="Footer navigation"
      >
        <router-link class="!text-text-secondary hover:text-primary-400 py-2 transition-colors" to="/"
          >Home</router-link
        >
        <router-link class="!text-text-secondary hover:text-primary-400 py-2 transition-colors" to="/about"
          >About</router-link
        >
        <a
          class="!text-text-secondary hover:text-primary-400 py-2 transition-colors"
          href="/CV_EN_Nathan_LEMALE.pdf"
          download="CV Nathan LEMALE.pdf"
          >Resume</a
        >
        <a
          class="!text-text-secondary hover:text-primary-400 py-2 transition-colors"
          href="mailto:nthn.lemale@gmail.com"
          >Contact me</a
        >
      </nav>
      <p class="!text-text-secondary md:w-full">Nathan LEMALE - {{ currentYear }}</p>
    </div>
  </footer>
</template>
