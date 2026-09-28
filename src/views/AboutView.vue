<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import { ref, onMounted } from "vue";
import BlossomLeft from "@/assets/images/BlossomLeft.webp";

const { t } = useI18n();
useHead({
  title: () => t("about.title"),
  meta: [{ name: "description", content: () => t("about.metaDescription") }],
});
import TopIllustration from "@/assets/images/BreachTop.jpg";
import VinylPlayer from "@/components/about/VinylPlayer.vue";
import MiniTetris from "@/components/about/MiniTetris.vue";
import InteractiveGlobe from "@/components/about/InteractiveGlobe.vue";

import SplitText from "@/TextAnimations/SplitText/SplitText.vue";
import DecryptedText from "@/TextAnimations/DecryptedText/DecryptedText.vue";
import FadeContent from "@/Animations/FadeContent/FadeContent.vue";
import SectionDivider from "@/components/layout/SectionDivider.vue";
import { observe, unobserve } from "@/composables/useSharedObserver";

// Stats count-up
const yearsCoding = new Date().getFullYear() - 2020;

const stats = [
  { value: yearsCoding, suffix: "+", labelKey: "about.statsYears" },
  { value: 12, labelKey: "about.statsCountries" },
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
            class="h-48 w-48 rounded-full object-cover md:h-55 md:w-55 xl:h-75 xl:w-75"
            :src="BlossomLeft"
            alt="Nathan Lemale portrait"
          />
        </FadeContent>

        <div class="flex w-full max-w-3xl flex-col gap-4">
          <SplitText class="text-start! text-4xl! font-bold" :text="t('about.heading')" :duration="0.5" tag="h1" />
          <i18n-t keypath="about.bio1" tag="p">
            <template #developer>
              <DecryptedText
                class="font-bold"
                :text="t('about.developer')"
                :speed="90"
                sequential
                animate-on="view"
                use-original-chars-only
              />
            </template>
            <template #technology>
              <DecryptedText
                class="font-bold"
                :text="t('about.technology')"
                :speed="90"
                sequential
                animate-on="view"
                use-original-chars-only
              />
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
          <DecryptedText
            class="font-bold"
            :text="t('about.possibilities')"
            :speed="90"
            sequential
            animate-on="view"
            use-original-chars-only
          />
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

      <div class="flex flex-col gap-5">
        <!-- Music card -->
        <FadeContent :blur="true" :delay="0">
          <div
            class="bg-secondary-300/5 flex flex-col items-center gap-6 overflow-hidden rounded-3xl p-6 md:flex-row md:p-8"
          >
            <div class="flex flex-1 flex-col gap-3">
              <div class="flex items-center gap-4">
                <span class="text-primary-400 font-mono text-2xl font-bold opacity-40">01</span>
                <div>
                  <h3 class="text-lg font-bold">{{ t("about.musicTitle") }}</h3>
                  <p class="text-subtitle text-sm italic">{{ t("about.musicTagline") }}</p>
                </div>
              </div>
              <p class="text-sm leading-relaxed md:text-base">{{ t("about.musicText") }}</p>
            </div>
            <div class="flex h-40 w-40 shrink-0 items-center justify-center">
              <VinylPlayer :album-art="TopIllustration" :size="140" />
            </div>
          </div>
        </FadeContent>

        <!-- Travel card -->
        <FadeContent :blur="true" :delay="100">
          <div
            class="bg-secondary-300/5 flex flex-col items-center gap-6 overflow-hidden rounded-3xl p-6 md:flex-row md:p-8"
          >
            <div class="flex flex-1 flex-col gap-3">
              <div class="flex items-center gap-4">
                <span class="text-primary-400 font-mono text-2xl font-bold opacity-40">02</span>
                <div>
                  <h3 class="text-lg font-bold">{{ t("about.travelerTitle") }}</h3>
                  <p class="text-subtitle text-sm italic">{{ t("about.travelerTagline") }}</p>
                </div>
              </div>
              <p class="text-sm leading-relaxed md:text-base">{{ t("about.travelerText") }}</p>
            </div>
            <div class="flex shrink-0 items-center justify-center">
              <InteractiveGlobe :size="180" />
            </div>
          </div>
        </FadeContent>

        <!-- Gamer card -->
        <FadeContent :blur="true" :delay="200">
          <div
            class="bg-secondary-300/5 flex flex-col items-center gap-6 overflow-hidden rounded-3xl p-6 md:flex-row md:p-8"
          >
            <div class="flex flex-1 flex-col gap-3">
              <div class="flex items-center gap-4">
                <span class="text-primary-400 font-mono text-2xl font-bold opacity-40">03</span>
                <div>
                  <h3 class="text-lg font-bold">{{ t("about.gamerTitle") }}</h3>
                  <p class="text-subtitle text-sm italic">{{ t("about.gamerTagline") }}</p>
                </div>
              </div>
              <p class="text-sm leading-relaxed md:text-base">{{ t("about.gamerText") }}</p>
            </div>
            <div class="flex h-40 w-40 shrink-0 items-center justify-center">
              <MiniTetris :size="70" :speed="80" />
            </div>
          </div>
        </FadeContent>
      </div>
    </div>
  </div>
</template>
