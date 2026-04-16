<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { ref, onMounted } from "vue";
import BlossomLeft from "@/assets/images/BlossomLeft.jpg";

useHead({ title: "About — Nathan LEMALE" });
import PassionSection from "@/components/about/PassionSection.vue";

import MusicCd from "@/assets/icons/MusicCd.svg?url";
import EarthGlobe from "@/assets/icons/EarthGlobe.svg?url";
import ModernJoystick from "@/assets/icons/ModernJoystick.svg?url";
import TopIllustration from "@/assets/images/TwentyOnePilots.png";

import SplitText from "@/TextAnimations/SplitText/SplitText.vue";
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";
import SectionDivider from "@/components/layout/SectionDivider.vue";
import { observe, unobserve } from "@/composables/useSharedObserver";

// Stats count-up
const yearsCoding = new Date().getFullYear() - 2020;

const stats = [
  { value: yearsCoding, suffix: "+", label: "Years coding" },
  { value: 7, label: "Countries" },
  { value: 5, label: "Projects shipped" },
];

const counters = ref(stats.map(() => 0));
const statsRef = ref<HTMLDivElement | null>(null);
let counted = false;

function animateCounters() {
  if (counted) return;
  counted = true;
  stats.forEach((stat, i) => {
    const duration = 1500;
    const steps = 40;
    const increment = stat.value / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= stat.value) {
        counters.value[i] = stat.value;
        clearInterval(interval);
      } else {
        counters.value[i] = Math.floor(current);
      }
    }, duration / steps);
  });
}

onMounted(() => {
  if (statsRef.value) {
    observe(statsRef.value, (entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        if (statsRef.value) unobserve(statsRef.value);
      }
    });
  }
});
</script>

<template>
  <div class="page-container flex h-full flex-col gap-10 py-12 md:gap-16 md:py-16">
    <!-- Bio section -->
    <div class="flex flex-col gap-6 md:gap-12">
      <div class="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-16">
        <FadeContent :blur="true">
          <img
            class="h-48 w-48 rounded-full object-cover md:h-[220px] md:w-[220px] xl:h-[300px] xl:w-[300px]"
            :src="BlossomLeft"
            alt="Nathan Lemale portrait"
          />
        </FadeContent>

        <div class="flex w-full max-w-3xl flex-col gap-4">
          <SplitText tag="h1" class="!text-start !text-4xl font-bold" :text="'About me'" :duration="0.5" />
          <p>
            I'm Nathan, a French
            <DecryptedText text="developer" :speed="90" sequential animate-on="view" class="font-bold" />
            currently completing my studies at Epitech. My interest in
            <DecryptedText text="technology" :speed="90" sequential animate-on="view" class="font-bold" />
            and <strong>computing</strong> started early and grew throughout high school, where I explored programming,
            voice recognition and 3D modeling — eventually building a voice-controlled piece of furniture.
          </p>
          <p>
            That curiosity led me deeper into <strong>software engineering</strong> — from low-level systems to web
            development and DevOps.
          </p>
        </div>
      </div>
      <p>
        Today, I'm driven by the
        <DecryptedText text="possibilities" :speed="90" sequential animate-on="view" class="font-bold" />
        that technology creates. I thrive on projects that solve real problems, and I'm always looking for the next
        challenge.
      </p>
    </div>

    <SectionDivider />

    <!-- Stats strip -->
    <FadeContent :blur="true" :delay="200">
      <div
        ref="statsRef"
        class="bg-secondary-300/5 flex flex-col items-center justify-center gap-8 rounded-3xl py-8 md:flex-row md:gap-16 md:py-10"
      >
        <div v-for="(stat, i) in stats" :key="stat.label" class="flex flex-col items-center gap-1">
          <span class="font-momcake text-primary-400 text-4xl font-bold md:text-5xl">
            {{ counters[i] }}{{ stat.suffix || "" }}
          </span>
          <span class="text-subtitle font-mono text-sm font-medium tracking-wide uppercase">{{ stat.label }}</span>
        </div>
      </div>
    </FadeContent>

    <!-- Pull quote -->
    <FadeContent :blur="true" :delay="100">
      <blockquote class="text-center">
        <p class="font-momcake text-text-primary text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-bold italic">
          "I thrive on building things that make a
          <span class="text-primary-400">real difference</span>."
        </p>
      </blockquote>
    </FadeContent>

    <SectionDivider />

    <!-- Passions -->
    <div class="flex flex-col gap-6">
      <h2 class="text-2xl font-bold">Beyond the code...</h2>

      <!-- Bento grid: Music (wide + photo) | Travel / Gaming stacked -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-5">
        <!-- Music: spans 3 cols -->
        <div class="flex flex-col gap-4 md:col-span-3">
          <PassionSection title="Music lover" :image-path="MusicCd">
            <p>
              I'm fascinated by the <strong>emotions</strong> music conveys and the sheer <strong>diversity</strong> of
              genres that exist. I'm always eager to <strong>discover</strong> new artists and dive into their worlds.
              My all-time favorite band is <strong>Twenty One Pilots</strong> — their universe feels incredibly
              complete. The themes they explore are powerful, and the emotions they convey are deeply moving.
            </p>
          </PassionSection>
          <img
            :src="TopIllustration"
            alt="Twenty One Pilots illustration"
            class="shadow-elevated w-full rounded-2xl object-cover"
          />
        </div>

        <!-- Travel + Gaming: stacked in right 2 cols -->
        <div class="flex flex-col gap-6 md:col-span-2">
          <PassionSection title="Traveler" :image-path="EarthGlobe">
            <p>
              I've had the chance to <strong>travel</strong> to several countries, including South Korea for an exchange
              year at Keimyung University, as well as Sweden, Cyprus, the Azores and England. These experiences have
              sharpened my ability to <strong>adapt</strong> and fueled my <strong>curiosity</strong> for the
              unfamiliar.
            </p>
          </PassionSection>
          <PassionSection title="Gamer" :image-path="ModernJoystick">
            <p>
              A lifelong gamer, I enjoy <strong>exploring</strong> vast open worlds and finding the most
              <strong>creative</strong> solutions to challenges. Whether it's strategy in Hearthstone,
              <strong>teamwork</strong> in Overwatch, roaming Red Dead Redemption 2 or experiencing the unique
              storytelling of Undertale — games inspire me.
            </p>
          </PassionSection>
        </div>
      </div>
    </div>
  </div>
</template>
