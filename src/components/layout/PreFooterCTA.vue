<script setup lang="ts">
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-vue";
</script>

<template>
  <section class="pt-16 pb-8 md:pt-24 md:pb-12">
    <div class="page-container flex flex-col items-center gap-8 text-center">
      <p class="text-subtitle font-mono text-xs font-medium tracking-[0.3em] uppercase">{{ $t("cta.eyebrow") }}</p>
      <h2 class="font-momcake text-[clamp(2.5rem,7vw,6rem)] leading-tight font-bold tracking-tight">
        {{ $t("cta.heading") }} <span class="text-primary-400 italic">{{ $t("cta.headingHighlight") }}</span>
      </h2>
      <a
        href="mailto:nthn.lemale@gmail.com"
        class="group text-text-primary inline-flex items-center gap-2 text-xl font-semibold md:text-2xl"
      >
        <span
          class="from-primary-400 to-primary-400 bg-gradient-to-r bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]"
        >
          nthn.lemale@gmail.com
        </span>
        <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </a>
      <div class="flex items-center gap-4">
        <a
          href="https://github.com/Naleeee"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          class="text-subtitle hover:text-text-primary p-2 transition-colors"
        >
          <IconBrandGithub :size="28" stroke-width="1.5" />
        </a>
        <a
          href="https://www.linkedin.com/in/nathan-lemale/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          class="text-subtitle hover:text-text-primary p-2 transition-colors"
        >
          <IconBrandLinkedin :size="28" stroke-width="1.5" />
        </a>
      </div>
    </div>
  </section>
</template>
