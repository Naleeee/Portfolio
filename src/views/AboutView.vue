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
            My name is Nathan. I'm a French
            <DecryptedText text="developer" :speed="90" sequential animate-on="view" class="font-bold" />
            currently studying at Epitech Technology. My passion for
            <DecryptedText text="technology" :speed="90" sequential animate-on="view" class="font-bold" />
            and <strong>computing</strong> started at a very young age and intensified during my high school years. I
            was able to discover fascinating tools such as programming, voice recognition and 3D modelling, by creating
            a voice-activated piece of furniture.
          </p>
          <p>
            I then developed a <strong>passion</strong> for the vast world of programming during my studies, moving on
            to low-level programming, the web and DevOps.
          </p>
        </div>
      </div>
      <p>
        Nowadays, I'm fascinated by the almost infinite
        <DecryptedText text="possibilities" :speed="90" sequential animate-on="view" class="font-bold" />
        that technology offers. I love working on great projects that have a real impact on society and I'm always ready
        to discover new and exciting horizons.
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
          "I love working on projects that have a
          <span class="text-primary-400">real impact</span> on society."
        </p>
      </blockquote>
    </FadeContent>

    <SectionDivider />

    <!-- Passions -->
    <div class="flex flex-col gap-6">
      <h2 class="text-2xl font-bold">Outside work, I'm a ...</h2>

      <!-- Bento grid: Music (wide + photo) | Travel / Gaming stacked -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-5">
        <!-- Music: spans 3 cols -->
        <div class="flex flex-col gap-4 md:col-span-3">
          <PassionSection title="Music fan" :image-path="MusicCd">
            <p>
              I find the <strong>emotions</strong> that music can convey fascinating and the
              <strong>diversity</strong> of styles that make up this great art. I'm always keen to
              <strong>discover</strong> new artists and their worlds. My favorite music band are the
              <strong>Twenty One Pilots</strong>, I find their universe so complete. The themes they tackle are really
              powerful and the emotions they convey very touching. I can't wait for their next album!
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
              I've been lucky enough to <strong>travel</strong> a number of countries, including South Korea, where I
              spent an exchange year at Keimyung University. I've also visited Sweden, Cyprus, the Azores archipelago
              and England on several occasions. I like to think that this has given me the ability to
              <strong>adapt</strong> and boosted my <strong>curiosity</strong> about the unknown.
            </p>
          </PassionSection>
          <PassionSection title="Gamer" :image-path="ModernJoystick">
            <p>
              Passionate about video games since a very young age, I love spending time with friends
              <strong>exploring</strong> beautiful environments or finding the most <strong>original</strong> way to
              achieve my goal. I really enjoy strategy games like Hearthstone, playing as part of a
              <strong>team</strong> in Overwatch, exploring the world of Red Dead Redemption 2 or admiring the
              relationship with the player in Undertale.
            </p>
          </PassionSection>
        </div>
      </div>
    </div>
  </div>
</template>
