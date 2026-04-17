<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { ref, onMounted } from "vue";
import BlossomLeft from "@/assets/images/BlossomLeft.webp";

const { t } = useI18n();
useHead({ title: () => t("about.title") });
import PassionSection from "@/components/about/PassionSection.vue";

import MusicCd from "@/assets/icons/MusicCd.svg?url";
import EarthGlobe from "@/assets/icons/EarthGlobe.svg?url";
import ModernJoystick from "@/assets/icons/ModernJoystick.svg?url";
import TopIllustration from "@/assets/images/TwentyOnePilots.webp";
import VinylPlayer from "@/components/about/VinylPlayer.vue";

import SplitText from "@/TextAnimations/SplitText/SplitText.vue";
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";
import SectionDivider from "@/components/layout/SectionDivider.vue";
import { observe, unobserve } from "@/composables/useSharedObserver";

// Stats count-up
const yearsCoding = new Date().getFullYear() - 2020;

const stats = [
  { value: yearsCoding, suffix: "+", labelKey: "about.statsYears" },
  { value: 7, labelKey: "about.statsCountries" },
  { value: 5, labelKey: "about.statsProjects" },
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
          <SplitText tag="h1" class="!text-start !text-4xl font-bold" :text="t('about.heading')" :duration="0.5" />
          <i18n-t keypath="about.bio1" tag="p">
            <template #developer>
              <DecryptedText :text="t('about.developer')" :speed="90" sequential animate-on="view" class="font-bold" />
            </template>
            <template #technology>
              <DecryptedText :text="t('about.technology')" :speed="90" sequential animate-on="view" class="font-bold" />
            </template>
            <template #computing>
              <strong>{{ t("about.computing") }}</strong>
            </template>
          </i18n-t>
          <i18n-t keypath="about.bio2" tag="p">
            <template #engineering>
              <strong>{{ t("about.engineering") }}</strong>
            </template>
          </i18n-t>
        </div>
      </div>
      <i18n-t keypath="about.bio3" tag="p">
        <template #possibilities>
          <DecryptedText :text="t('about.possibilities')" :speed="90" sequential animate-on="view" class="font-bold" />
        </template>
      </i18n-t>
    </div>

    <SectionDivider />

    <!-- Stats strip -->
    <FadeContent :blur="true" :delay="200">
      <div
        ref="statsRef"
        class="bg-secondary-300/5 flex flex-col items-center justify-center gap-8 rounded-3xl py-8 md:flex-row md:gap-16 md:py-10"
      >
        <div v-for="(stat, i) in stats" :key="stat.labelKey" class="flex flex-col items-center gap-1">
          <span class="font-momcake text-primary-400 text-4xl font-bold md:text-5xl">
            {{ counters[i] }}{{ stat.suffix || "" }}
          </span>
          <span class="text-subtitle font-mono text-sm font-medium tracking-wide uppercase">{{
            t(stat.labelKey)
          }}</span>
        </div>
      </div>
    </FadeContent>

    <!-- Pull quote -->
    <FadeContent :blur="true" :delay="100">
      <blockquote class="text-center">
        <p class="font-momcake text-text-primary text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-bold italic">
          {{ t("about.pullQuote", { highlight: "" }) }}
          <span class="text-primary-400">{{ t("about.pullQuoteHighlight") }}</span>
        </p>
      </blockquote>
    </FadeContent>

    <SectionDivider />

    <!-- Passions -->
    <div class="flex flex-col gap-6">
      <h2 class="text-2xl font-bold">{{ t("about.passionsHeading") }}</h2>

      <!-- Bento grid: Music (wide + photo) | Travel / Gaming stacked -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-5">
        <!-- Music: spans 3 cols -->
        <div class="flex flex-col gap-4 md:col-span-3">
          <PassionSection :title="t('about.musicTitle')" :image-path="MusicCd">
            <p>{{ t("about.musicText") }}</p>
          </PassionSection>
          <div class="flex items-center justify-center py-4">
            <VinylPlayer :album-art="TopIllustration" :size="260" />
          </div>
        </div>

        <!-- Travel + Gaming: stacked in right 2 cols -->
        <div class="flex flex-col gap-6 md:col-span-2">
          <PassionSection :title="t('about.travelerTitle')" :image-path="EarthGlobe">
            <p>{{ t("about.travelerText") }}</p>
          </PassionSection>
          <PassionSection :title="t('about.gamerTitle')" :image-path="ModernJoystick">
            <p>{{ t("about.gamerText") }}</p>
          </PassionSection>
        </div>
      </div>
    </div>
  </div>
</template>
