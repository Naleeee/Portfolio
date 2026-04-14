<script setup lang="ts">
import { useHead } from "@unhead/vue";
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
</script>

<template>
  <div class="flex h-full flex-col gap-6 px-[10vw] py-8 md:px-[15vw]">
    <div class="flex flex-col gap-6 md:gap-12">
      <div class="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-20">
        <FadeContent :blur="true">
          <img
            class="h-48 w-48 rounded-full object-cover md:h-[300px] md:w-[300px]"
            :src="BlossomLeft"
            alt="Nathan Lemale portrait"
          />
        </FadeContent>

        <div class="flex w-full max-w-3xl flex-col gap-4">
          <SplitText
            tag="h1"
            class="!text-start !text-4xl font-bold"
            :text="'About me'"
            :duration="0.5"
          />
          <p>
            My name is Nathan. I'm a French
            <DecryptedText text="developer" :speed="90" sequential animate-on="view" class="font-bold" />
            currently studying at Epitech Technology.
            <br /><br />
            My passion for
            <DecryptedText text="technology" :speed="90" sequential animate-on="view" class="font-bold" />
            and
            <DecryptedText text="computing" :speed="90" sequential animate-on="view" class="font-bold" />
            started at a very young age and intensified during my high school years. I was able to discover fascinating
            tools such as programming, voice recognition and 3D modelling, by creating a voice-activated piece of
            furniture. <br /><br />
            I then developed a
            <DecryptedText text="passion" :speed="90" sequential animate-on="view" class="font-bold" />
            for the vast world of programming during my studies, moving on to low-level programming, the web and DevOps.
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
    <h2 class="text-2xl font-bold">Outside work, I'm a ...</h2>
    <div class="flex flex-col gap-6">
      <div class="flex w-full flex-col items-start gap-6 md:flex-row">
        <PassionSection title="Music fan" :imagePath="MusicCd">
          <p>
            I find the
            <DecryptedText text="emotions" :speed="90" sequential animate-on="view" class="font-bold" />
            that music can convey fascinating and the
            <DecryptedText text="diversity" :speed="90" sequential animate-on="view" class="font-bold" />
            of styles that make up this great art. I'm always keen to
            <DecryptedText text="discover" :speed="90" sequential animate-on="view" class="font-bold" />
            new artists and their worlds. My favorite music band are the
            <DecryptedText text="Twenty One Pilots" :speed="90" sequential animate-on="view" class="font-bold" />
            , I find their universe so complete. The themes they tackle are really powerful and the emotions they convey
            very touching. I can't wait for their next album!
          </p>
        </PassionSection>
        <img :src="TopIllustration" alt="Twenty One Pilots illustration" class="rounded-lg shadow-2xl md:w-1/2" />
      </div>
      <div class="flex w-full flex-col gap-6 md:flex-row">
        <PassionSection title="Traveler" :imagePath="EarthGlobe">
          <p>
            I've been lucky enough to
            <DecryptedText text="travel" :speed="90" sequential animate-on="view" class="font-bold" />
            a number of countries, including South Korea, where I spent an exchange year at Keimyung University. I've
            also visited Sweden, Cyprus, the Azores archipelago and England on several occasions. I like to think that
            this has given me the ability to
            <DecryptedText text="adapt" :speed="90" sequential animate-on="view" class="font-bold" />
            and boosted my
            <DecryptedText text="curiosity" :speed="90" sequential animate-on="view" class="font-bold" />
            about the unknown.
          </p>
        </PassionSection>
        <PassionSection title="Gamer" :imagePath="ModernJoystick">
          <p>
            Passionate about video games since a very young age, I love spending time with friends
            <DecryptedText text="exploring" :speed="90" sequential animate-on="view" class="font-bold" />
            beautiful environments or finding the most
            <DecryptedText text="original" :speed="90" sequential animate-on="view" class="font-bold" />
            way to achieve my goal. I really enjoy strategy games like Hearthstone, playing as part of a
            <DecryptedText text="team" :speed="90" sequential animate-on="view" class="font-bold" />
            in Overwatch, exploring the world of Red Dead Redemption 2 or admiring the relationship with the player in
            Undertale.
          </p>
        </PassionSection>
      </div>
    </div>
  </div>
</template>
